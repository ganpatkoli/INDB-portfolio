import { createHash } from "node:crypto";
import { copyFile, mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import {
  MIN_VARIANT_SOURCE_WIDTH,
  variantUrl,
  variantWidths,
  type ImageVariantMap,
} from "../src/lib/image-variants.ts";

/**
 * Makes the images in public/images lighter when you run `npm run build`. Nothing in your
 * source files is changed; the lighter copies are written to `dist/` only.
 *
 *   1. JPEG and PNG files are re-encoded (JPEG with mozjpeg, PNG losslessly). The result
 *      replaces the original in `dist/` only when it is at least 5% smaller.
 *   2. Large images (wider than 480 px) also get WebP copies at several widths, in
 *      `dist/images/_opt/`. The `Img` component offers them through `srcset`, so a phone
 *      downloads a small file and a large screen a large one.
 *
 * Images under 20 KB are left alone: there is almost nothing to save and small images show
 * compression artifacts first. Results are cached in node_modules/.vite, so only new or
 * changed images are processed again.
 *
 * It needs the `sharp` package. If sharp cannot be loaded (some unusual systems), the build
 * prints a warning and continues with your original images. Set IMAGE_OPTIMIZE=off to skip it.
 */

const VIRTUAL_ID = "virtual:image-variants";
const RESOLVED_ID = `\0${VIRTUAL_ID}`;
const RASTER = /\.(jpe?g|png|webp)$/i;
const CONCURRENCY = 4;

export interface OptimizeImagesOptions {
  /** JPEG quality, 1 to 100. Default 82. */
  jpegQuality?: number;
  /** WebP quality, 1 to 100. Default 80. */
  webpQuality?: number;
  /** Images smaller than this many bytes are left alone. Default 20 KB. */
  minBytes?: number;
  /** A re-encoded file replaces the original only if it is at least this much smaller. Default 0.05. */
  minSavings?: number;
}

/** The small part of sharp this file uses. */
interface SharpImage {
  metadata(): Promise<{
    width?: number;
    height?: number;
    orientation?: number;
    pages?: number;
    format?: string;
  }>;
  rotate(): SharpImage;
  resize(options: { width: number; withoutEnlargement: boolean }): SharpImage;
  jpeg(options: { quality: number; mozjpeg: boolean; progressive: boolean }): SharpImage;
  png(options: {
    compressionLevel: number;
    effort: number;
    adaptiveFiltering: boolean;
  }): SharpImage;
  webp(options: { quality: number; effort: number }): SharpImage;
  toBuffer(): Promise<Buffer>;
}
interface SharpModule {
  (input: Buffer): SharpImage;
  cache(enabled: boolean): void;
}

interface OutputFile {
  /** File in the cache folder. */
  from: string;
  /** Where it goes, relative to the build output folder, with forward slashes. */
  to: string;
}

interface Prepared {
  map: ImageVariantMap;
  files: OutputFile[];
}

async function listFiles(dir: string): Promise<string[]> {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const nested = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? listFiles(path.join(dir, entry.name))
        : [path.join(dir, entry.name)],
    ),
  );
  return nested.flat();
}

/** Runs `task` for every item, a few at a time. */
async function inBatches<T>(items: T[], task: (item: T) => Promise<void>): Promise<void> {
  let next = 0;
  const worker = async (): Promise<void> => {
    while (next < items.length) {
      const item = items[next++] as T;
      await task(item);
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, worker));
}

const megabytes = (bytes: number): string => `${(bytes / 1_000_000).toFixed(2)} MB`;

export function optimizeImages(options: OptimizeImagesOptions = {}): Plugin {
  const jpegQuality = options.jpegQuality ?? 82;
  const webpQuality = options.webpQuality ?? 80;
  const minBytes = options.minBytes ?? 20 * 1024;
  const minSavings = options.minSavings ?? 0.05;

  let config: ResolvedConfig;
  let prepared: Prepared | null = null;

  async function prepare(): Promise<Prepared> {
    const empty: Prepared = { map: {}, files: [] };
    const log = config.logger;

    if (process.env.IMAGE_OPTIMIZE === "off") {
      log.info("optimize-images: skipped (IMAGE_OPTIMIZE=off)");
      return empty;
    }

    let sharp: SharpModule;
    try {
      const loaded = (await import("sharp")) as unknown as { default?: SharpModule };
      sharp = (loaded.default ?? loaded) as SharpModule;
      sharp.cache(false);
    } catch (error) {
      log.warn(
        "optimize-images: the 'sharp' package could not be loaded, so images are copied as they are.\n" +
          `  Reason: ${error instanceof Error ? error.message.split("\n")[0] : String(error)}\n` +
          "  Run `npm install` again, or set IMAGE_OPTIMIZE=off to hide this message.",
      );
      return empty;
    }

    const publicDir = config.publicDir || path.join(config.root, "public");
    const imagesDir = path.join(publicDir, "images");
    const cacheDir = path.join(config.cacheDir, "indb-react-images");
    await mkdir(cacheDir, { recursive: true });

    const sources = (await listFiles(imagesDir))
      .filter((file) => RASTER.test(file))
      .sort();
    const settings = JSON.stringify({ jpegQuality, webpQuality, v: 1 });
    const result: Prepared = { map: {}, files: [] };
    let reencoded = 0;
    let variantFiles = 0;
    let variantImages = 0;
    let sizeBefore = 0;
    let sizeAfter = 0;
    let variantBytes = 0;
    const problems: string[] = [];

    /** Encodes once per (image, settings) and remembers the result on disk. */
    async function cached(
      key: string,
      extension: string,
      encode: () => Promise<Buffer>,
    ): Promise<{ file: string; bytes: number }> {
      const file = path.join(cacheDir, `${key}.${extension}`);
      try {
        return { file, bytes: (await stat(file)).size };
      } catch {
        const output = await encode();
        await writeFile(file, output);
        return { file, bytes: output.length };
      }
    }

    await inBatches(sources, async (source) => {
      const relative = path.relative(publicDir, source).split(path.sep).join("/");
      const src = `/${relative}`;
      try {
        const input = await readFile(source);
        sizeBefore += input.length;
        sizeAfter += input.length;
        if (input.length < minBytes) return;

        const meta = await sharp(input).metadata();
        // Animated images would lose their animation when resized.
        if (!meta.width || !meta.height || (meta.pages ?? 1) > 1) return;
        // Phones store some photos sideways with a "rotate" note. After rotate() the sides swap.
        const sideways = [5, 6, 7, 8].includes(meta.orientation ?? 1);
        const width = sideways ? meta.height : meta.width;

        const digest = createHash("sha1")
          .update(input)
          .update(settings)
          .digest("hex")
          .slice(0, 20);
        // Go by what the file really is, not by its name: a PNG saved with a ".jpg" name must
        // stay a PNG, because turning it into a JPEG would lose its transparency.
        const isPng = meta.format === "png";
        const isJpeg = meta.format === "jpeg";
        let finalSize = input.length;

        // 1. Lighter version of the file itself (WebP files are already light: leave them).
        if (isPng || isJpeg) {
          const lighter = await cached(`${digest}-orig`, isPng ? "png" : "jpg", () =>
            (isPng
              ? sharp(input)
                  .rotate()
                  .png({ compressionLevel: 9, effort: 10, adaptiveFiltering: true })
              : sharp(input)
                  .rotate()
                  .jpeg({ quality: jpegQuality, mozjpeg: true, progressive: true })
            ).toBuffer(),
          );
          if (lighter.bytes <= input.length * (1 - minSavings)) {
            result.files.push({ from: lighter.file, to: relative });
            finalSize = lighter.bytes;
            reencoded += 1;
          }
        }
        sizeAfter -= input.length - finalSize;

        // 2. WebP copies at several widths.
        const widths = variantWidths(width);
        if (widths.length === 0 || width <= MIN_VARIANT_SOURCE_WIDTH) return;
        const copies: { width: number; file: string; bytes: number }[] = [];
        for (const target of widths) {
          const copy = await cached(`${digest}-${target}`, "webp", () =>
            sharp(input)
              .rotate()
              .resize({ width: target, withoutEnlargement: true })
              .webp({ quality: webpQuality, effort: 4 })
              .toBuffer(),
          );
          copies.push({ width: target, ...copy });
        }
        // The full-size WebP must be lighter than the file it stands in for (flat graphics
        // sometimes compress better as PNG, and WebP files are often already light). If it is
        // not, offer the original file as the largest choice and keep only the smaller copies.
        const full = copies[copies.length - 1];
        if (!full) return;
        const fullIsLighter = full.bytes < finalSize;
        const usable = fullIsLighter ? copies : copies.slice(0, -1);
        if (usable.length === 0) return;

        result.map[src] = {
          widths: usable.map((copy) => copy.width),
          ...(fullIsLighter ? {} : { original: width }),
        };
        for (const copy of usable) {
          result.files.push({
            from: copy.file,
            to: variantUrl(src, copy.width).replace(/^\//, ""),
          });
          variantBytes += copy.bytes;
        }
        variantFiles += usable.length;
        variantImages += 1;
      } catch (error) {
        problems.push(
          `${src}: ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    });

    if (problems.length > 0) {
      log.warn(
        `optimize-images: ${problems.length} image(s) could not be processed and were copied as they are:\n  ${problems.join("\n  ")}`,
      );
    }
    log.info(
      `optimize-images: ${reencoded} of ${sources.length} images made lighter ` +
        `(${megabytes(sizeBefore)} -> ${megabytes(sizeAfter)}); ` +
        `${variantImages} large images got ${variantFiles} WebP copies (${megabytes(variantBytes)}) in images/_opt`,
    );
    return result;
  }

  return {
    name: "indb-react:optimize-images",

    configResolved(resolved) {
      config = resolved;
    },

    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },

    async load(id) {
      if (id !== RESOLVED_ID) return undefined;
      // Only the browser build of a production build optimizes. The dev server and the
      // build-time prerender script get an empty list, which means "use the originals".
      if (config.command !== "build" || config.build.ssr) return "export default {};";
      prepared ??= await prepare();
      return `export default ${JSON.stringify(prepared.map)};`;
    },

    async closeBundle() {
      if (!prepared || prepared.files.length === 0) return;
      const outDir = path.resolve(config.root, config.build.outDir);
      for (const file of prepared.files) {
        const destination = path.join(outDir, ...file.to.split("/"));
        await mkdir(path.dirname(destination), { recursive: true });
        await copyFile(file.from, destination);
      }
    },
  };
}

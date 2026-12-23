import { reveal } from "@/lib/reveal";

interface EyebrowProps {
  children: string;
  /**
   * "pulse": ring with a dot (personal portfolio, client band).
   * "line": short gradient line (creative agency, About statement).
   */
  variant?: "pulse" | "line";
  /** Centre the label above a centred heading. Line variant only. */
  centered?: boolean;
}

/** Small uppercase label shown above a section title. */
export function Eyebrow({ children, variant = "pulse", centered = false }: EyebrowProps) {
  if (variant === "line") {
    return (
      <p
        className={`cs-about-eyebrow${centered ? " is-centered" : ""}`}
        {...reveal("fade-up", { duration: 600 })}
      >
        <span aria-hidden="true" />
        {children}
      </p>
    );
  }
  return (
    <p className="client-band-caption">
      <span className="client-band-pulse" aria-hidden="true" />
      {children}
    </p>
  );
}

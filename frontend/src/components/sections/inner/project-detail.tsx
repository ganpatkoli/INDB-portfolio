import { Img } from "@/components/ui/img";
import type { ProjectBlock, ProjectInfo } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface ProjectDetailProps {
  info: ProjectInfo[];
  blocks: ProjectBlock[];
}

export function ProjectDetail({ info, blocks }: ProjectDetailProps) {
  return (
    <section className="p-tb-10" aria-label="Project details">
      <div className="container">
        <div className="row project-info">
          {info.map((item) => (
            <div className="col-lg-4" key={item.title}>
              <div className="project-inf0-item">
                <h4 aria-level={2}>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
          <div className="details-width-content">
            {blocks.map((block, index) => {
              if (block.type === "image") {
                return (
                  <div
                    className="img-full-container p-t-5"
                    key={index}
                    {...reveal("fade-up", { offset: 0 })}
                  >
                    <Img
                      src={block.src}
                      alt=""
                      width={block.width}
                      height={block.height}
                      sizes="(min-width: 1200px) 1094px, 100vw"
                    />
                  </div>
                );
              }
              if (block.type === "double") {
                return (
                  <div className="double-image p-t-5" key={index}>
                    <div className="image-left" {...reveal("fade-right")}>
                      <Img
                        src={block.left}
                        alt=""
                        width={614}
                        height={621}
                        sizes="(min-width: 992px) 50vw, 100vw"
                      />
                    </div>
                    <div className="image-right" {...reveal("fade-left")}>
                      <Img
                        src={block.right}
                        alt=""
                        width={603}
                        height={621}
                        sizes="(min-width: 992px) 50vw, 100vw"
                      />
                    </div>
                  </div>
                );
              }
              const previousIsText = blocks[index - 1]?.type === "text";
              return (
                <div
                  className={`text-row-full-center ${previousIsText ? "p-t-3" : "p-t-5"}`}
                  key={index}
                >
                  <h3 {...reveal("fade-up", { duration: 500 })}>{block.title}</h3>
                  {block.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

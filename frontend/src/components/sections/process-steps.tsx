import { Img } from "@/components/ui/img";
import type { ProcessStep } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface ProcessStepsProps {
  steps: ProcessStep[];
}

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <section className="p-tb-10" aria-labelledby="process-title">
      <div className="container">
        <div className="cs-work-process-container">
          <div className="row">
            <div className="heading-caption">
              <span>Process</span>
            </div>
            <div className="section-title">
              <h2 id="process-title">Our Working Process</h2>
            </div>
            {steps.map((step, index) => {
              const isLast = index === steps.length - 1;
              const zigzag = index % 2 === 1;
              return (
                <div
                  key={step.number}
                  className={`col-lg-3 col-sm-6${zigzag ? " cs-zigzag" : ""}`}
                >
                  <div className={`process-item${zigzag ? " cs-zigzag" : ""}`}>
                    <Img
                      {...(isLast
                        ? {}
                        : reveal("slide-in-left", {
                            duration: [200, 500, 700][index] ?? 700,
                          }))}
                      src={isLast ? "/images/go.svg" : "/images/right-shape.svg"}
                      alt=""
                      width={isLast ? 60 : 100}
                      height={isLast ? 19 : 62}
                    />
                    <h4 aria-level={3}>
                      <span className="process-number">{step.number}</span> / {step.title}
                    </h4>
                    <p>{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

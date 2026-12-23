import type { AboutValue } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface ValueListProps {
  values: AboutValue[];
}

/** "Value" block: three circles with the headline words, then a numbered description list. */
export function ValueList({ values }: ValueListProps) {
  return (
    <section className="p-t-10" aria-labelledby="value-title">
      <div className="container-fluid cs-full-width cs-skills-wrapper">
        <div className="row">
          <div className="col-lg-2">
            <div className="title-left">
              <h2 id="value-title">VALUE</h2>
              <span>Strength・Feature</span>
            </div>
          </div>
          <div className="col-lg-10">
            <div className="skills-divider" />
            <div className="feature-circle" aria-hidden>
              {values.slice(0, 3).map((value, index) => (
                <div
                  className={`feature-circle-item${index === 1 ? " cirdle-mid" : ""}`}
                  {...reveal("zoom-in")}
                  key={value.title}
                >
                  <h3>{value.title}</h3>
                </div>
              ))}
            </div>
            <div className="feature-items">
              {values.map((value) => (
                <div className="feature-item" key={value.number}>
                  <div className="cs-feature-title">
                    <span>{value.number}</span>
                    <h2 {...reveal("fade-up")}>{value.title}</h2>
                  </div>
                  <div className="cs-feature-text">
                    <p>{value.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

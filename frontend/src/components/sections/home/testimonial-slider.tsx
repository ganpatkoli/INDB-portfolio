import { Img } from "@/components/ui/img";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CarouselArrows, CarouselRoot, CarouselTrack } from "@/components/ui/carousel";
import type { Testimonial } from "@/types/content";

interface TestimonialSliderProps {
  testimonials: Testimonial[];
  caption?: string;
  title?: string;
  /** Creative home page variant. */
  styleTwo?: boolean;
  /**
   * Space the section like the blocks in a `.cs-flow` page: only --section-space above it, nothing below.
   * Use it when the next block adds its own top space, so the two never add up into a double gap.
   */
  flow?: boolean;
}

export function TestimonialSlider({
  testimonials,
  caption = "Testimonials",
  title = "What Our Clients Say",
  styleTwo = false,
  flow = false,
}: TestimonialSliderProps) {
  return (
    <section
      className={`${flow ? "cs-section-top" : "p-tb-10"}${styleTwo ? " cs-testi-style-2 stats" : ""}`}
      aria-label="Testimonials"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12 arrow-middle">
            <CarouselRoot>
              {styleTwo ? (
                <Eyebrow variant="line" centered>
                  {caption}
                </Eyebrow>
              ) : (
                <div className="heading-caption">
                  <span>{caption}</span>
                </div>
              )}
              <div className="section-title">
                <h2>{title}</h2>
              </div>
              <CarouselArrows
                variant="line"
                className="testi-arrow"
                buttonClassNames={["testi-previous-btn", "testi-next-btn"]}
              />
              <CarouselTrack
                className="slider"
                label="Testimonials"
                autoplayMs={5000}
                loop
                slides={testimonials.map((item, index) => (
                  <div className="testi-item" key={`${item.name}-${index}`}>
                    <div className="testi-text">
                      <h5 role="presentation">{item.quote}</h5>
                    </div>
                    <div className="testi-client-info">
                      <Img src={item.avatar} alt="" width={64} height={65} />
                      <h5 role="presentation">{item.name}</h5>
                    </div>
                  </div>
                ))}
              />
            </CarouselRoot>
          </div>
        </div>
      </div>
    </section>
  );
}

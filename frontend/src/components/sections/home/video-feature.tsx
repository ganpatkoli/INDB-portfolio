import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { RoundButton } from "@/components/ui/round-button";
import { bgAttrs } from "@/lib/bg";

interface VideoFeatureProps {
  title: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
  backgroundImage?: string;
  thumbnailImage?: string;
  /** Editorial layout: light headline, text link with an arrow circle, soft photo fade (About page). */
  premium?: boolean;
}

const DEFAULT_FEATURE_BG = "/images/background-fixed.webp";
const DEFAULT_FEATURE_THUMB = "/images/video-thumbnail.jpg";

/** Text on the left, image on the right (digital agency). */
export function VideoFeature({
  title,
  text,
  buttonLabel,
  buttonHref,
  backgroundImage,
  thumbnailImage,
  premium = false,
}: VideoFeatureProps) {
  const bgUrl = backgroundImage?.trim() || DEFAULT_FEATURE_BG;
  const thumbUrl = thumbnailImage?.trim() || DEFAULT_FEATURE_THUMB;

  return (
    <section
      className={`cs-feature p-tb-10${premium ? " cs-feature-premium" : ""}`}
      aria-labelledby="feature-title"
      {...bgAttrs(bgUrl)}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-5 cs-item-middle cs-gutter-20">
            <div className="feature-content">
              <h2 id="feature-title">{title}</h2>
              <p>{text}</p>
              {premium ? (
                <Link className="cs-feature-link" to={buttonHref}>
                  <span className="cs-feature-link-label">{buttonLabel}</span>
                  <span className="cs-feature-link-arrow" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </Link>
              ) : (
                <RoundButton href={buttonHref}>{buttonLabel}</RoundButton>
              )}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="thumbnail-container">
              <Img
                src={thumbUrl}
                alt=""
                width={661}
                height={401}
                sizes="(min-width: 992px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

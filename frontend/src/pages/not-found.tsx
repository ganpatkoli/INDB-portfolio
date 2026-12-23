import { Link } from "react-router";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { reveal } from "@/lib/reveal";

export function NotFoundPage() {
  return (
    <div className="p-tb-10">
      <Seo {...seo.notFound} />
      <div className="container p-t-5">
        <div className="row">
          <div className="error-content-container">
            <div className="error-404" {...reveal("zoom-in")}>
              <h1>
                <span>404</span>
              </h1>
            </div>
            <p>
              The page you requested could not be found. It may have been moved, or the
              address may have been typed incorrectly.
            </p>
            <Link className="cs-btn" to="/">
              Back To Home
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M12.4668 1.15095V8.91349C12.4668 9.19573 12.238 9.42455 11.9557 9.42455C11.6735 9.42455 11.4447 9.19573 11.4447 8.91349V2.38484L1.33926 12.4902C1.23944 12.59 1.10868 12.6399 0.977875 12.6399C0.84707 12.6399 0.716312 12.59 0.616492 12.4902C0.416898 12.2907 0.416898 11.967 0.616492 11.7675L10.7219 1.662H4.1932C3.91096 1.662 3.68214 1.43318 3.68214 1.15095C3.68214 0.868713 3.91096 0.639893 4.1932 0.639893H11.9557C12.238 0.639869 12.4668 0.868713 12.4668 1.15095Z"
                  fill="#FF8A4C"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

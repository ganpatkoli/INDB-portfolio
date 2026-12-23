import { isRouteErrorResponse, Link, useNavigate, useRouteError } from "react-router";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { NotFoundPage } from "@/pages/not-found";

/**
 * Shown when a route fails to load or render (the router's `errorElement`).
 * A missing item (a loader called `notFound()`) shows the 404 page instead.
 * Error details are never shown to visitors.
 */
export function RouteError() {
  const error = useRouteError();
  const navigate = useNavigate();

  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;

  return (
    <div className="p-tb-10">
      <Seo {...seo.routeError} />
      <div className="container p-t-5">
        <div className="row">
          <div className="error-content-container">
            <div className="error-404">
              <h1>
                <span>Oops</span>
              </h1>
            </div>
            <p>Something went wrong while loading this page. Please try again.</p>
            <button
              type="button"
              className="cs-btn cs-submit-btn"
              onClick={() => navigate(0)}
            >
              Try again
            </button>{" "}
            <Link className="cs-btn" to="/">
              Back To Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Brand loading screen. It is pure CSS: it fades out by itself shortly after first paint,
 * never waits for JavaScript, and ignores the pointer so it can never trap a click.
 */
export function Preloader() {
  return (
    <div className="loader" aria-hidden>
      <div className="cs-loader-line" />
    </div>
  );
}

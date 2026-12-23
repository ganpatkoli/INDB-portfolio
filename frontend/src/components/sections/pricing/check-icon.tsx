/** Small check mark used in pricing lists and the comparison table. Decorative. */
export function CheckIcon() {
  return (
    <svg
      className="cs-pricing-check"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="10" cy="10" r="10" fill="currentColor" fillOpacity="0.14" />
      <path
        d="M5.8 10.4l2.7 2.7 5.7-5.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface ArrowIconProps {
  className?: string;
}

/** Diagonal "up-right" arrow used by card and CTA buttons. Decorative. */
export function ArrowIcon({ className }: ArrowIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1"
      stroke="currentColor"
      className={className}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
      />
    </svg>
  );
}

/** Small up-right arrow used inside text links such as "See Project". Decorative. */
export function ArrowSmallIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M12.5367 0.689766V8.45231C12.5367 8.73455 12.3079 8.96337 12.0257 8.96337C11.7435 8.96337 11.5146 8.73455 11.5146 8.45231V1.92366L1.4092 12.0291C1.30938 12.1288 1.17863 12.1787 1.04782 12.1787C0.917017 12.1787 0.786259 12.1288 0.686438 12.0291C0.486845 11.8295 0.486845 11.5059 0.686438 11.3063L10.7919 1.20082H4.26314C3.98091 1.20082 3.75209 0.972 3.75209 0.689766C3.75209 0.407531 3.98091 0.178711 4.26314 0.178711H12.0257C12.3079 0.178688 12.5367 0.407531 12.5367 0.689766Z"
        fill="#E8602E"
      />
    </svg>
  );
}

/** Long right arrow used by text buttons such as "View All News". Decorative. */
export function ArrowLongIcon() {
  return (
    <svg
      width="19"
      height="13"
      viewBox="0 0 19 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M18.5303 7.03033C18.8232 6.73744 18.8232 6.26256 18.5303 5.96967L13.7574 1.1967C13.4645 0.903806 12.9896 0.903806 12.6967 1.1967C12.4038 1.48959 12.4038 1.96447 12.6967 2.25736L16.9393 6.5L12.6967 10.7426C12.4038 11.0355 12.4038 11.5104 12.6967 11.8033C12.9896 12.0962 13.4645 12.0962 13.7574 11.8033L18.5303 7.03033ZM0 7.25H18V5.75H0V7.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

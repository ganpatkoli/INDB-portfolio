/** Social share icons (decorative; the surrounding links carry the accessible name). */
const ICONS = {
  facebook: {
    width: 10,
    height: 17,
    viewBox: "0 0 10 17",
    d: "M8.70801 9.62402L9.14551 6.74902H6.36426V4.87402C6.36426 4.06152 6.73926 3.31152 7.98926 3.31152H9.27051V0.842773C9.27051 0.842773 8.11426 0.624023 7.02051 0.624023C4.73926 0.624023 3.23926 2.03027 3.23926 4.53027V6.74902H0.676758V9.62402H3.23926V16.624H6.36426V9.62402H8.70801Z",
  },
  x: {
    width: 17,
    height: 14,
    viewBox: "0 0 17 14",
    d: "M14.9893 3.37402C15.6143 2.90527 16.1768 2.34277 16.6143 1.68652C16.0518 1.93652 15.3955 2.12402 14.7393 2.18652C15.4268 1.78027 15.9268 1.15527 16.1768 0.374023C15.5518 0.749023 14.833 1.03027 14.1143 1.18652C13.4893 0.530273 12.6455 0.155273 11.708 0.155273C9.89551 0.155273 8.42676 1.62402 8.42676 3.43652C8.42676 3.68652 8.45801 3.93652 8.52051 4.18652C5.80176 4.03027 3.36426 2.71777 1.73926 0.749023C1.45801 1.21777 1.30176 1.78027 1.30176 2.40527C1.30176 3.53027 1.86426 4.53027 2.77051 5.12402C2.23926 5.09277 1.70801 4.96777 1.27051 4.71777V4.74902C1.27051 6.34277 2.39551 7.65527 3.89551 7.96777C3.64551 8.03027 3.33301 8.09277 3.05176 8.09277C2.83301 8.09277 2.64551 8.06152 2.42676 8.03027C2.83301 9.34277 4.05176 10.2803 5.48926 10.3115C4.36426 11.1865 2.95801 11.7178 1.42676 11.7178C1.14551 11.7178 0.895508 11.6865 0.645508 11.6553C2.08301 12.5928 3.80176 13.124 5.67676 13.124C11.708 13.124 14.9893 8.15527 14.9893 3.81152C14.9893 3.65527 14.9893 3.53027 14.9893 3.37402Z",
  },
  linkedin: {
    width: 15,
    height: 15,
    viewBox: "0 0 15 15",
    d: "M4.11426 14.624V5.28027H1.20801V14.624H4.11426ZM2.64551 4.03027C3.58301 4.03027 4.33301 3.24902 4.33301 2.31152C4.33301 1.40527 3.58301 0.655273 2.64551 0.655273C1.73926 0.655273 0.989258 1.40527 0.989258 2.31152C0.989258 3.24902 1.73926 4.03027 2.64551 4.03027ZM14.9893 14.624V9.49902C14.9893 6.99902 14.4268 5.06152 11.4893 5.06152C10.083 5.06152 9.14551 5.84277 8.73926 6.56152H8.70801V5.28027H5.92676V14.624H8.83301V9.99902C8.83301 8.78027 9.05176 7.62402 10.5518 7.62402C12.0518 7.62402 12.083 8.99902 12.083 10.0928V14.624H14.9893Z",
  },
} as const;

type Network = keyof typeof ICONS;

const NETWORKS: {
  id: Network;
  label: string;
  href: (url: string, title: string) => string;
}[] = [
  {
    id: "facebook",
    label: "Facebook",
    href: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    id: "x",
    label: "X",
    href: (url, title) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: (url) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
];

interface ShareLinksProps {
  /** Absolute URL of the page being shared. */
  url: string;
  title: string;
}

/** "Social Share" row with real share links that open in a new tab. */
export function ShareLinks({ url, title }: ShareLinksProps) {
  return (
    <div className="cs-blog-share">
      <p className="cs-blog-share-label">Social Share</p>
      <div className="social-icon-blog">
        {NETWORKS.map((network) => {
          const icon = ICONS[network.id];
          return (
            <a
              key={network.id}
              href={network.href(url, title)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${network.label} (opens in a new tab)`}
            >
              <svg
                width={icon.width}
                height={icon.height}
                viewBox={icon.viewBox}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path d={icon.d} fill="currentColor" />
              </svg>
            </a>
          );
        })}
      </div>
    </div>
  );
}

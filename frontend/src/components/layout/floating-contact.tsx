import { Link, useLocation } from "react-router";
import { useSiteContent } from "@/lib/site-content";

/** Round "Talk to us" button that stays on screen while the page scrolls. Hidden on the contact page itself. */
export function FloatingContact() {
  const { pathname } = useLocation();
  if (pathname === "/contact-us") return null;

  return (
    <Link to="/contact-us" className="talk-float" aria-label="Talk to us">
      <svg className="talk-float-ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="talk-float-circle" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0" />
        </defs>
        <text>
          <textPath href="#talk-float-circle" startOffset="0">
            TALK TO US · TALK TO US · TALK TO US ·
          </textPath>
        </text>
      </svg>
      <span className="talk-float-dot" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}

/** Green WhatsApp button at the bottom-left. It opens a chat with the company number from the admin settings. */
export function WhatsAppButton() {
  const { general } = useSiteContent();
  const number = (general.phone ?? "").replace(/\D/g, "");
  if (!number) return null;
  const text = encodeURIComponent("Hello INDB Tech Solutions, I would like to discuss a project.");
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 1.9 6.6L3 29l7.1-2.1c1.8 1 3.8 1.5 5.9 1.5 7 0 12.7-5.6 12.7-12.5S23 3 16 3zm0 22.8c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.2 1.2 1.3-4-.3-.4a10 10 0 0 1-1.6-5.4C5.5 10 10.2 5.4 16 5.4s10.5 4.600 10.500 10.100S21.800 25.800 16 25.800zm5.800-7.500c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.2-.2.300-.8 1-1 1.200-.2.200-.4.200-.7.100-.3-.2-1.300-.5-2.500-1.500-.9-.8-1.500-1.800-1.700-2.100-.2-.3 0-.5.100-.6l.5-.6c.2-.2.200-.3.300-.5.100-.2.100-.4 0-.6l-1-2.300c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400-.3.300-1.200 1.100-1.200 2.700s1.200 3.100 1.400 3.300c.2.200 2.300 3.600 5.700 4.900 3.400 1.300 3.400.9 4 .8.600-.1 1.900-.8 2.200-1.500.3-.7.300-1.400.2-1.500-.1-.2-.3-.2-.6-.4z"
        />
      </svg>
    </a>
  );
}

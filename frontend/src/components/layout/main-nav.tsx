import { Link, useLocation } from "react-router";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { lockScroll } from "@/lib/smooth-scroll";
import type { NavItem, SiteConfig, SocialLink } from "@/types/site";

interface MainNavProps {
  items: NavItem[];
  /** Pill button at the bottom of the mobile menu. */
  cta?: SiteConfig["menuCta"];
  email: string;
  phone?: string;
  location: string;
  socials: SocialLink[];
}

/** Custom properties (--i, --n) drive the stagger delay and the submenu height in CSS. */
const cssVars = (vars: Record<string, number>) => vars as CSSProperties;

export function MainNav({ items, cta, email, phone, location, socials }: MainNavProps) {
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openLabel, setOpenLabel] = useState<string | null>(null);

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setOpenLabel(null);
  }, []);

  const isCurrent = (href: string) => pathname === href;

  // While the full-screen menu is open the page behind it must not scroll.
  useEffect(() => {
    if (!menuOpen) return;
    document.documentElement.classList.add("cs_menu_lock");
    lockScroll(true);
    return () => {
      document.documentElement.classList.remove("cs_menu_lock");
      lockScroll(false);
    };
  }, [menuOpen]);

  // Escape closes the menu; growing the window to desktop width closes it too.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeAll();
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1200px)");
    const onChange = () => {
      if (desktop.matches) closeAll();
    };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen, closeAll]);

  // Keep Tab inside the open menu (toggle + visible links) like a modal dialog.
  const trapFocus = (event: KeyboardEvent<HTMLElement>) => {
    if (!menuOpen || event.key !== "Tab" || !navRef.current) return;
    const focusable = Array.from(
      navRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    ).filter((node) => getComputedStyle(node).visibility !== "hidden");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <nav className="cs_nav" aria-label="Main" ref={navRef} onKeyDown={trapFocus}>
      <button
        ref={toggleRef}
        type="button"
        className={`cs_munu_toggle${menuOpen ? " cs_toggle_active" : ""}`}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="cs_munu_label" aria-hidden>
          {menuOpen ? "Close" : "Menu"}
        </span>
        <span className="cs_munu_icon" aria-hidden />
      </button>

      <div
        id="primary-menu"
        className={`cs_nav_panel${menuOpen ? " is-open" : ""}`}
        data-lenis-prevent
      >
        <ul className="cs_nav_list">
          {items.map((item, index) => {
            const hasChildren = Boolean(item.children?.length);
            const expanded = openLabel === item.label;
            const childCurrent =
              item.children?.some((child) => isCurrent(child.href)) ?? false;
            const stagger = cssVars({ "--i": index });

            if (!hasChildren) {
              return (
                <li key={item.label} style={stagger}>
                  <Link
                    to={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    onClick={closeAll}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            return (
              <li
                key={item.label}
                className={`menu-item-has-children${expanded ? " is-open" : ""}`}
                style={cssVars({ "--i": index, "--n": item.children?.length ?? 0 })}
              >
                <Link
                  to={item.href}
                  className={`cs_nav_parent${childCurrent ? " is-current" : ""}`}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={closeAll}
                >
                  {item.label}
                  <span className="cs_nav_plus" aria-hidden>
                    +
                  </span>
                </Link>
                {/* Mobile only: the label above is a link, so the submenu needs its own toggle. */}
                <button
                  type="button"
                  className={`cs_munu_dropdown_toggle${expanded ? " active" : ""}`}
                  aria-expanded={expanded}
                  aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label} submenu`}
                  onClick={() => setOpenLabel(expanded ? null : item.label)}
                />
                <ul>
                  {item.children?.map((child) => (
                    <li key={child.href}>
                      <Link
                        to={child.href}
                        aria-current={isCurrent(child.href) ? "page" : undefined}
                        onClick={closeAll}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        {/* Mobile only: call to action, contact details and social links. */}
        <div className="cs_nav_extras" style={cssVars({ "--i": items.length })}>
          {cta ? (
            <Link to={cta.href} className="cs_nav_cta" onClick={closeAll}>
              <span>{cta.label}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12h14m0 0-6-6m6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          ) : null}
          <div className="cs_nav_contact">
            <a href={`mailto:${email}`}>{email}</a>
            {phone ? <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a> : null}
            <p>{location}</p>
          </div>
          <ul className="cs_nav_socials">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

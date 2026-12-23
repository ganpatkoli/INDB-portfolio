import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { useSiteContent } from "@/lib/site-content";
import { MainNav } from "./main-nav";
import { StickyHeader } from "./sticky-header";

export function Header() {
  const { general } = useSiteContent();
  const { logo, name, nav, email, phone, location, socials } = general;

  return (
    <StickyHeader>
      <div className="container">
        <div className="cs_main_header">
          <div className="cs_main_header_in">
            <div className="cs_main_header_left">
              <Link to="/" className="cs_site_branding" aria-label={`${name} home`}>
                <Img
                  src={logo.src}
                  alt={name}
                  width={logo.width}
                  height={logo.height}
                  priority
                />
              </Link>
            </div>
            <div className="cs_main_header_right">
              <MainNav
                items={nav}
                email={email}
                phone={phone}
                location={location}
                socials={socials}
              />
            </div>
          </div>
        </div>
      </div>
    </StickyHeader>
  );
}

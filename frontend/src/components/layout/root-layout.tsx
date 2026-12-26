import { Outlet } from "react-router";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationLd } from "@/lib/page-seo";
import { Cursor } from "./cursor";
import { FloatingContact, WhatsAppButton } from "./floating-contact";
import { EnquiryPopup } from "./enquiry-popup";
import { Footer } from "./footer";
import { Header } from "./header";
import { Preloader } from "./preloader";
import { RevealObserver } from "./reveal-observer";
import { RouteAnnouncer } from "./route-announcer";
import { ScrollToTop } from "./scroll-to-top";
import { SmoothScroll } from "./smooth-scroll";

/** Site shell shared by every route: skip link, header, page content, footer, scroll helpers. */
export function RootLayout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <JsonLd data={organizationLd()} />
      <RevealObserver />
      <Cursor />
      <Preloader />
      <>
        <Header />
      </>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <>
        <Footer />
        <ScrollToTop />
        <FloatingContact />
        <WhatsAppButton />
        <EnquiryPopup />
      </>
      <SmoothScroll />
      <RouteAnnouncer />
    </>
  );
}

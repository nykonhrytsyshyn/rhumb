import type { JSX } from "react";

import { SiteFooterBottom } from "./site-footer-bottom";
import { SiteFooterBrand } from "./site-footer-brand";
import { SiteFooterLinks } from "./site-footer-links";

export function SiteFooter(): JSX.Element {
  return (
    <footer className="border-t max-sm:border-b">
      <div className="mx-auto grid max-w-7xl md:grid-cols-5 xl:border-x">
        <SiteFooterBrand />
        <SiteFooterLinks />
      </div>

      <SiteFooterBottom />
    </footer>
  );
}

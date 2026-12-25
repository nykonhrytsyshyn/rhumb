import type { JSX } from "react";

import { LandingSectionCta } from "./cta";
import { LandingSectionFrame, type LandingSectionFrameProps } from "./frame";
import { LandingSectionHeader } from "./header";
import { LandingSectionLink } from "./link";
import { LandingSectionTitle } from "./title";

interface LandingSectionComponent {
  (props: LandingSectionFrameProps): JSX.Element;
  Header: typeof LandingSectionHeader;
  Title: typeof LandingSectionTitle;
  Link: typeof LandingSectionLink;
  Cta: typeof LandingSectionCta;
}

export const LandingSection: LandingSectionComponent = Object.assign(
  LandingSectionFrame,
  {
    Header: LandingSectionHeader,
    Title: LandingSectionTitle,
    Link: LandingSectionLink,
    Cta: LandingSectionCta,
  },
);

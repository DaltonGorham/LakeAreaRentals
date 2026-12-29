import "./newyears.css";
import {
  PennantStrand,
  HeroFireworks,
  YearBadge,
  PartyHatAccent,
  MarqueeFrame,
  Streamers,
  FooterFireworks,
  FooterToast,
} from "./decor";
import { NEW_YEAR } from "./year";

/** New Year's — vintage New Year's Eve party, fireworks over the lake. */
export const newyears = {
  id: "newyears",
  label: "New Year's",
  slots: {
    headerTrim: <PennantStrand />,
    heroBackdrop: <HeroFireworks />,
    postcardBadge: <YearBadge />,
    cardAccent: <PartyHatAccent />,
    ctaFrame: <MarqueeFrame />,
    footerTrim: <Streamers />,
    footerBackdrop: <FooterFireworks />,
    footerBrand: <FooterToast />,
  },
  copy: {
    "cta.title": `Ready for ${NEW_YEAR}?`,
    "cta.subtitle": "Let's roll in the new year",
  },
};

import "./christmas.css";
import {
  BulbStrand,
  Starbursts,
  GreetingStamp,
  GiftBow,
  CandyCaneFrame,
  SnowDrift,
  SnowFlecks,
  FooterGreeting,
} from "./decor";

/** Christmas — vintage 1950s Christmas card. */
export const christmas = {
  id: "christmas",
  label: "Christmas",
  slots: {
    headerTrim: <BulbStrand />,
    heroBackdrop: <Starbursts />,
    postcardBadge: <GreetingStamp />,
    cardAccent: <GiftBow />,
    ctaFrame: <CandyCaneFrame />,
    footerTrim: <SnowDrift />,
    footerBackdrop: <SnowFlecks />,
    footerBrand: <FooterGreeting />,
  },
  copy: {
    "cta.title": "Home for the holidays?",
    "cta.subtitle": "Let's get you there",
  },
};

import { FOUNDER_OFFER } from "./offer";

export interface NavItem {
  label: string;
  href: string;
}

const standardNav: NavItem[] = [
  { label: "Stack Shrinker", href: "/stack-shrinker" },
  { label: "Implementation Studio", href: "/implementation-studio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

/** While the Founder Offer runs, the site is one page, so the menu jumps within it. */
const offerNav: NavItem[] = [
  { label: "What you get", href: "/#what-you-get" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Terms", href: "/#terms" },
  { label: "Contact", href: "/contact" },
];

export const headerNav: NavItem[] = FOUNDER_OFFER ? offerNav : standardNav;

export const primaryCTA = FOUNDER_OFFER ? { label: "Claim a founder slot", href: "/contact" } : { label: "Book a spend audit", href: "/contact" };

export const footerNav = {
  services: FOUNDER_OFFER
    ? [
        { label: "Founder Offer", href: "/" },
        { label: "What you get", href: "/#what-you-get" },
        { label: "Terms", href: "/#terms" },
      ]
    : [
        { label: "Stack Shrinker + AI Spend Audit", href: "/stack-shrinker" },
        { label: "AI Implementation Studio", href: "/implementation-studio" },
        { label: "Pricing", href: "/pricing" },
      ],
  company: [
    { label: "Contact", href: "/contact" },
    FOUNDER_OFFER ? { label: "Claim a founder slot", href: "/contact" } : { label: "Book a spend audit", href: "/contact" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
    { label: "Accessibility", href: "/accessibility" },
  ],
};

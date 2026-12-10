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
  { label: "The problem", href: "/#problem" },
  { label: "What you get", href: "/#what-you-get" },
  { label: "The offer", href: "/#offer" },
  { label: "FAQ", href: "/#faq" },
];

export const headerNav: NavItem[] = FOUNDER_OFFER ? offerNav : standardNav;

export const primaryCTA = FOUNDER_OFFER ? { label: "Claim a founder slot", href: "/contact" } : { label: "Book a spend audit", href: "/contact" };

export const footerNav = {
  services: FOUNDER_OFFER
    ? [
        { label: "Founder Offer", href: "/" },
        { label: "What you get", href: "/#what-you-get" },
        { label: "Terms", href: "/#terms" },
        { label: "FAQ", href: "/#faq" },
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

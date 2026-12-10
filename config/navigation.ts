export interface NavItem {
  label: string;
  href: string;
}

export const headerNav: NavItem[] = [
  { label: "Stack Shrinker", href: "/stack-shrinker" },
  { label: "Implementation Studio", href: "/implementation-studio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const primaryCTA = { label: "Book a spend audit", href: "/contact" };

export const footerNav = {
  services: [
    { label: "Stack Shrinker + AI Spend Audit", href: "/stack-shrinker" },
    { label: "AI Implementation Studio", href: "/implementation-studio" },
    { label: "Pricing", href: "/pricing" },
  ],
  company: [
    { label: "Contact", href: "/contact" },
    { label: "Book a spend audit", href: "/contact" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
    { label: "Accessibility", href: "/accessibility" },
  ],
};

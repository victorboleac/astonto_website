export interface NavItem {
  label: string;
  href: string;
}

export const headerNav: NavItem[] = [
  { label: "Research", href: "/research" },
  { label: "AI Search Visibility", href: "/ai-search-visibility" },
  { label: "PULSE Method", href: "/pulse-method" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const primaryCTA = {
  label: "Book a 20-minute check",
  href: "/contact?service=check",
};

export const footerNav = {
  research: [
    { label: "Research", href: "/research" },
    { label: "PULSE Method", href: "/pulse-method" },
    { label: "Ethics & independence", href: "/research#ethics" },
    { label: "Citing our research", href: "/research#citation" },
  ],
  services: [
    { label: "AI Search Visibility", href: "/ai-search-visibility" },
    { label: "24-Hour AI Visibility Audit", href: "/services/ai-visibility-audit" },
    { label: "90-Day Optimisation Sprint", href: "/services/90-day-optimisation-sprint" },
    { label: "AI Visibility Monitoring", href: "/ai-search-visibility#monitoring" },
    { label: "Pricing", href: "/ai-search-visibility#pricing" },
  ],
  company: [
    { label: "About ASTONTO", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Notice", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Accessibility Statement", href: "/accessibility" },
  ],
};

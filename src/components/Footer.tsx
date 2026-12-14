import Link from "next/link";
import { siteConfig } from "@config/site";
import { Logo } from "@/components/Logo";

const links = [
  { href: "/construction-recruitment", label: "Construction recruitment" },
  { href: "/accountants", label: "Accountants" },
  { href: "/research", label: "Research" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/accessibility", label: "Accessibility" },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page grid gap-10 py-12 md:grid-cols-2">
        <div>
          <Logo />
          <address className="mt-4 space-y-1 text-[16px] not-italic text-slate">
            <p className="font-semibold text-ink">{siteConfig.legalName}</p>
            <p>{siteConfig.address.fullAddress}</p>
            <p>Company No. {siteConfig.companyNumber}. Registered in {siteConfig.registeredIn}.</p>
            <p>
              <a href={`tel:${siteConfig.contact.telephoneClean}`} className="link inline-flex min-h-[44px] items-center">{siteConfig.contact.telephone}</a>
            </p>
          </address>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-x-8 text-[16px] sm:grid-cols-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-[44px] items-center hover:underline">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

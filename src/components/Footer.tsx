import React from "react";
import { RLink as Link } from "@/components/RLink";
import { footerNav } from "@config/navigation";
import { siteConfig } from "@config/site";
import { Logo } from "@/components/Logo";
import { FOUNDER_OFFER } from "@config/offer";

const columns = [
  { heading: FOUNDER_OFFER ? "The offer" : "Services", items: footerNav.services },
  { heading: "Company", items: footerNav.company },
  { heading: "Legal", items: footerNav.legal },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="page py-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-[15px] text-slate">Pay for fewer tools. Build one workflow properly.</p>
            <address className="mt-6 space-y-1 text-[14px] not-italic leading-relaxed text-slate">
              <p className="font-semibold text-ink">{siteConfig.legalName}</p>
              <p>{siteConfig.address.fullAddress}</p>
              <p>Company No. {siteConfig.companyNumber}</p>
              <p>
                <a href={`tel:${siteConfig.contact.telephoneClean}`} className="text-ink hover:underline">
                  {siteConfig.contact.telephone}
                </a>
              </p>
            </address>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.heading}>
                <h2 className="font-mono text-[11px] font-medium uppercase text-slate" style={{ letterSpacing: "0.08em" }}>
                  {col.heading}
                </h2>
                <ul className="mt-4 space-y-3 text-[15px]">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className="text-ink/80 hover:text-ink">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[12px] text-slate sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Registered in {siteConfig.registeredIn}.
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-go-dot" aria-hidden="true" />
            London, United Kingdom
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/context";
import { OPERATOR } from "@/legal/operator";

// Legal links shown at the bottom of every page.
export default function SiteFooter({ className = "" }: { className?: string }) {
  const { locale, d, fill } = useI18n();
  const l = d.legal;
  return (
    <nav aria-label={l.label} className={`relative z-10 mt-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs opacity-60 ${className}`}>
      <span>© {new Date().getFullYear()} Advently</span>
      <a href={OPERATOR.sponsor.url} target="_blank" rel="noreferrer" className="hover:underline">
        {fill(d.about.madeBy, { sponsor: OPERATOR.sponsor.name })}
      </a>
      <Link href={`/${locale}/legal/terms`} className="hover:underline">
        {l.terms}
      </Link>
      <Link href={`/${locale}/legal/privacy`} className="hover:underline">
        {l.privacy}
      </Link>
      <Link href={`/${locale}/legal/imprint`} className="hover:underline">
        {l.imprint}
      </Link>
    </nav>
  );
}

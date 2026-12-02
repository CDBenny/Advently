import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import { fill, getDict } from "@/i18n";
import { isLocale, LOCALES } from "@/i18n/locales";
import { LEGAL, LEGAL_PAGES, LEGAL_UPDATED, type LegalPage } from "@/legal/content";
import { OPERATOR } from "@/legal/operator";

type Props = { params: Promise<{ locale: string; page: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => LEGAL_PAGES.map((page) => ({ locale, page })));
}

function isPage(p: string): p is LegalPage {
  return (LEGAL_PAGES as string[]).includes(p);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page } = await params;
  if (!isLocale(locale) || !isPage(page)) return {};
  return { title: `${LEGAL[locale][page].title} · Advently` };
}

// Turns a URL inside a paragraph into a link.
function withLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]*[^\s).,])/);
  return parts.map((p, i) =>
    /^https?:\/\//.test(p) ? (
      <a key={i} href={p} className="underline" target="_blank" rel="noreferrer">
        {p}
      </a>
    ) : (
      p
    ),
  );
}

export default async function LegalPage({ params }: Props) {
  const { locale, page } = await params;
  if (!isLocale(locale) || !isPage(page)) notFound();
  const d = getDict(locale);
  const doc = LEGAL[locale][page];
  const vars = {
    name: OPERATOR.name,
    address: OPERATOR.address.join(", "),
    email: OPERATOR.email,
    country: OPERATOR.country[locale],
    updated: LEGAL_UPDATED,
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <Link href={`/${locale}`} className="text-sm opacity-70 hover:opacity-100">
        {d.nav.back}
      </Link>
      <h1 className="display mb-8 mt-4 text-3xl">{doc.title}</h1>
      <div className="flex flex-col gap-6">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2 className="display mb-2 text-xl">{s.h}</h2>
            {s.p.map((p, i) => (
              <p key={i} className="mb-2 leading-relaxed opacity-90">
                {withLinks(fill(p, vars))}
              </p>
            ))}
          </section>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}

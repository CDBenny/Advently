"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/i18n/context";
import { createClient } from "@/lib/supabase/client";
import { KIND_ICON, THEMES, type Calendar } from "@/lib/types";

export default function CalendarCard({ calendar: c }: { calendar: Calendar }) {
  const { locale, d, fill, fmtDate } = useI18n();
  const t = d.dash;
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const filled = c.days.filter((x) => x.title || x.body || x.url || x.code).length;

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/${locale}/c/${c.slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  async function remove() {
    if (!confirm) {
      setConfirm(true);
      setTimeout(() => setConfirm(false), 4000);
      return;
    }
    await createClient().from("calendars").delete().eq("id", c.id);
    router.refresh();
  }

  return (
    <li className="panel flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="display text-xl">{c.title || t.untitled}</h2>
          <p className="text-sm opacity-70">
            {c.to && `${fill(d.view.forName, { name: c.to })} · `}
            {fill(t.startsOn, { date: fmtDate(c.start) })} · {fill(t.filled, { n: filled })}
          </p>
        </div>
        <span
          aria-hidden
          className="mt-1 inline-block h-6 w-6 shrink-0 rounded-full border border-white/30"
          style={{ background: `linear-gradient(135deg, ${THEMES[c.theme].vars["--bg"]}, ${THEMES[c.theme].vars["--door"]})` }}
        />
      </div>
      <div className="flex flex-wrap gap-1 text-base" aria-hidden>
        {c.days.slice(0, 24).map((x) => (
          <span key={x.n} className={x.title || x.body || x.url || x.code ? "" : "opacity-20"}>
            {KIND_ICON[x.kind]}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href={`/${locale}/edit/${c.id}`} className="btn">
          {t.edit}
        </Link>
        <Link href={`/${locale}/c/${c.slug}`} className="btn-ghost">
          {t.view}
        </Link>
        <button onClick={copy} className="btn-ghost">
          {copied ? t.copied : t.copyLink}
        </button>
        <button onClick={remove} className="btn-ghost ml-auto" aria-live="polite">
          {confirm ? t.deleteConfirm : t.delete}
        </button>
      </div>
    </li>
  );
}

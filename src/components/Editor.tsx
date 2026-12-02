"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SiteFooter from "@/components/SiteFooter";
import { useI18n } from "@/i18n/context";
import { createClient } from "@/lib/supabase/client";
import { addDays } from "@/lib/date";
import { removeImage, uploadImage, type UploadError } from "@/lib/upload";
import { KIND_ICON, THEMES, toRow, type Calendar, type Day, type DayKind, type ThemeId } from "@/lib/types";

const KINDS: DayKind[] = ["text", "image", "video", "coupon"];

function isFilled(d: Day) {
  return Boolean(d.title || d.body || d.url || d.code);
}

type SaveState = "idle" | "saving" | "saved" | "error" | "tooLong";

// Edits are saved to the database about a second after the last keystroke.
export default function Editor({ initial }: { initial: Calendar }) {
  const { locale, d, fill, fmtDate } = useI18n();
  const e = d.editor;
  const [cal, setCal] = useState<Calendar>(initial);
  const [selected, setSelected] = useState(1);
  const [copied, setCopied] = useState(false);
  const [save, setSave] = useState<SaveState>("idle");
  const [upload, setUpload] = useState<"idle" | "busy" | UploadError>("idle");
  const dirty = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!dirty.current) return;
    if (timer.current) clearTimeout(timer.current);
    setSave("saving");
    timer.current = setTimeout(async () => {
      const { error } = await createClient().from("calendars").update(toRow(cal)).eq("id", cal.id);
      if (error) setSave(error.code === "23514" ? "tooLong" : "error");
      else setSave("saved");
    }, 900);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [cal]);

  // Warn before leaving with an unsaved change.
  useEffect(() => {
    const onLeave = (ev: BeforeUnloadEvent) => {
      if (save === "saving") ev.preventDefault();
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [save]);

  function update(p: Partial<Calendar>) {
    dirty.current = true;
    setCal((c) => ({ ...c, ...p }));
  }

  function patchDay(p: Partial<Day>) {
    dirty.current = true;
    setCal((c) => ({ ...c, days: c.days.map((x) => (x.n === selected ? { ...x, ...p } : x)) }));
  }
  async function onPickImage(file: File | undefined) {
    if (!file) return;
    setUpload("busy");
    const old = cal.days[selected - 1]?.url;
    const r = await uploadImage(file, cal.id, selected);
    if ("error" in r) {
      setUpload(r.error);
      return;
    }
    patchDay({ url: r.url });
    setUpload("idle");
    void removeImage(old);
  }


  const day = cal.days[selected - 1];
  const filled = cal.days.filter(isFilled).length;
  const link = useMemo(() => (typeof window === "undefined" ? "" : `${window.location.origin}/${locale}/c/${cal.slug}`), [cal.slug, locale]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  const status =
    save === "saving" ? e.saving : save === "saved" ? e.saved : save === "error" ? e.saveError : save === "tooLong" ? e.tooLong : "";

  return (
    <div className="themed" style={THEMES[cal.theme].vars as React.CSSProperties}>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link href={`/${locale}/dashboard`} className="text-sm opacity-70 hover:opacity-100">
            ← {d.nav.myCalendars}
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <LanguageSwitcher />
            <span className="opacity-70">{fill(e.filled, { n: filled })}</span>
            <span role="status" aria-live="polite" className={save === "error" || save === "tooLong" ? "font-semibold" : "opacity-70"}>
              {status}
            </span>
          </div>
        </header>

        <h1 className="display mb-6 text-3xl">{e.title}</h1>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Left: calendar settings + day tiles */}
          <section className="flex flex-col gap-4">
            <div className="panel grid gap-3 sm:grid-cols-2">
              <label className="field sm:col-span-2">
                {e.calTitle}
                <input id="cal-title" maxLength={80} value={cal.title} onChange={(ev) => update({ title: ev.target.value })} />
              </label>
              <label className="field">
                {e.forWhom}
                <input id="cal-to" maxLength={60} placeholder={d.demo.to} value={cal.to} onChange={(ev) => update({ to: ev.target.value })} />
              </label>
              <label className="field">
                {e.fromWhom}
                <input id="cal-from" maxLength={60} placeholder={d.demo.from} value={cal.from} onChange={(ev) => update({ from: ev.target.value })} />
              </label>
              <label className="field sm:col-span-2">
                {e.startDate}
                <input id="cal-start" type="date" value={cal.start} onChange={(ev) => ev.target.value && update({ start: ev.target.value })} />
                <span className="text-xs opacity-60">{fill(e.startNote, { n: 24, date: fmtDate(addDays(cal.start, 23)) })}</span>
              </label>
              <div className="field sm:col-span-2">
                {e.theme}
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(THEMES) as ThemeId[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => update({ theme: t })}
                      className={`btn-ghost flex items-center gap-2 ${cal.theme === t ? "ring-2" : ""}`}
                      style={{ ["--tw-ring-color" as string]: "var(--accent)" }}
                    >
                      <span
                        className="inline-block h-4 w-4 rounded-full border border-white/40"
                        style={{ background: `linear-gradient(135deg, ${THEMES[t].vars["--bg"]}, ${THEMES[t].vars["--door"]})` }}
                      />
                      {d.theme[t]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="panel">
              <p className="mb-3 text-sm opacity-70">{e.pickDay}</p>
              <div className="grid grid-cols-6 gap-2">
                {cal.days.map((x) => (
                  <button
                    key={x.n}
                    onClick={() => setSelected(x.n)}
                    className={`tile ${isFilled(x) ? "tile-filled" : ""} ${selected === x.n ? "tile-active" : ""}`}
                    aria-label={fill(e.dayAria, { n: x.n })}
                  >
                    <span>{x.n}</span>
                    {isFilled(x) && <span className="text-xs">{KIND_ICON[x.kind]}</span>}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Right: day editor + share */}
          <section className="flex flex-col gap-4">
            <div className="panel flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="display text-xl">{fill(e.dayAria, { n: selected })}</h2>
                  <p className="text-xs opacity-60">{fmtDate(addDays(cal.start, selected - 1))}</p>
                </div>
                <div className="flex gap-1">
                  <button className="btn-ghost" onClick={() => setSelected(Math.max(1, selected - 1))} disabled={selected === 1}>
                    ‹
                  </button>
                  <button className="btn-ghost" onClick={() => setSelected(Math.min(24, selected + 1))} disabled={selected === 24}>
                    ›
                  </button>
                </div>
              </div>

              <div className="field">
                {e.kind}
                <div className="flex flex-wrap gap-2">
                  {KINDS.map((k) => (
                    <button
                      key={k}
                      onClick={() => patchDay({ kind: k })}
                      className={`btn-ghost ${day.kind === k ? "ring-2" : ""}`}
                      style={{ ["--tw-ring-color" as string]: "var(--accent)" }}
                    >
                      {KIND_ICON[k]} {d.kind[k]}
                    </button>
                  ))}
                </div>
              </div>

              <label className="field">
                {e.dayTitle}
                <input id="day-title" maxLength={120} placeholder={e.dayTitlePh} value={day.title ?? ""} onChange={(ev) => patchDay({ title: ev.target.value })} />
              </label>

              {day.kind === "image" && (
                <>
                  {day.url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={day.url} alt="" className="max-h-48 w-full rounded-xl object-cover" />
                  )}
                  <label className="btn-ghost inline-flex cursor-pointer items-center gap-2 self-start">
                    {upload === "busy" ? e.uploading : e.upload}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={upload === "busy"}
                      onChange={(ev) => {
                        void onPickImage(ev.target.files?.[0]);
                        ev.target.value = "";
                      }}
                    />
                  </label>
                  {(upload === "failed" || upload === "tooBig") && <p className="text-sm text-red-300">{upload === "tooBig" ? e.uploadTooBig : e.uploadError}</p>}
                  <label className="field">
                    {e.imageUrl}
                    <input id="day-url" maxLength={600} placeholder="https://..." value={day.url ?? ""} onChange={(ev) => patchDay({ url: ev.target.value })} />
                  </label>
                </>
              )}
              {day.kind === "video" && (
                <label className="field">
                  {e.videoUrl}
                  <input id="day-url" maxLength={600} placeholder="https://youtube.com/watch?v=..." value={day.url ?? ""} onChange={(ev) => patchDay({ url: ev.target.value })} />
                </label>
              )}
              {day.kind === "coupon" && (
                <label className="field">
                  {e.code}
                  <input id="day-code" maxLength={60} placeholder="CIOCO-03" value={day.code ?? ""} onChange={(ev) => patchDay({ code: ev.target.value })} />
                </label>
              )}

              <label className="field">
                {e.message}
                <textarea id="day-body" rows={4} maxLength={3000} placeholder={e.messagePh} value={day.body ?? ""} onChange={(ev) => patchDay({ body: ev.target.value })} />
              </label>
            </div>

            <div className="panel flex flex-col gap-3">
              <h2 className="display text-lg">{e.send}</h2>
              <p className="text-sm opacity-70">{e.sendNote}</p>
              <div className="flex flex-wrap gap-2">
                <button onClick={copy} className="btn">
                  {copied ? e.copied : e.copy}
                </button>
                <a href={link} target="_blank" rel="noreferrer" className="btn-ghost">
                  {e.preview}
                </a>
              </div>
              <input id="share-link" readOnly value={link} className="w-full rounded-lg bg-black/20 px-3 py-2 text-xs opacity-70" onFocus={(ev) => ev.target.select()} />
            </div>
          </section>
        </div>
        <SiteFooter />
      </main>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/context";
import { OPERATOR } from "@/legal/operator";

// A small popup that says who is behind Advently, with a button to Zelna.
export default function AboutDialog({ label, className = "hover:underline" }: { label: string; className?: string }) {
  const { d, fill } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>
      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="about-title" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm uppercase tracking-widest opacity-60">Advently</span>
              <button onClick={() => setOpen(false)} className="btn-ghost" aria-label={d.modal.close}>
                ✕
              </button>
            </div>
            <h2 id="about-title" className="display mb-3 text-2xl">
              {d.about.title}
            </h2>
            <p className="mb-5 leading-relaxed">{fill(d.about.text, { sponsor: OPERATOR.sponsor.name })}</p>
            <a href={OPERATOR.sponsor.url} target="_blank" rel="noreferrer" className="btn inline-block text-sm">
              {d.about.cta}
            </a>
          </div>
        </div>
      )}
    </>
  );
}

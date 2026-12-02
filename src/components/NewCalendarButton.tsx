"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/context";
import { browserTimeZone } from "@/lib/date";

export default function NewCalendarButton({ className = "btn", label }: { className?: string; label?: string }) {
  const { locale, d } = useI18n();
  const [tz, setTz] = useState("Europe/Bucharest");
  useEffect(() => setTz(browserTimeZone()), []);
  return (
    <form method="post" action={`/${locale}/create`}>
      <input type="hidden" name="tz" value={tz} />
      <button type="submit" className={className}>
        {label ?? d.dash.newCal}
      </button>
    </form>
  );
}

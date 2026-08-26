"use client";

import { useEffect, useState } from "react";

const timeZone = "America/Sao_Paulo";

function getDateData() {
  const now = new Date();
  const iso = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const short = new Intl.DateTimeFormat("pt-BR", {
    timeZone,
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
    .format(now)
    .replace(".", "")
    .toUpperCase();
  const long = new Intl.DateTimeFormat("pt-BR", {
    timeZone,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  return { iso, short, long };
}

export function CurrentDate({
  format = "short",
  prefix,
}: {
  format?: "short" | "long";
  prefix?: string;
}) {
  const [date, setDate] = useState(getDateData);

  useEffect(() => {
    const interval = window.setInterval(() => setDate(getDateData()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <time dateTime={date.iso}>
      {prefix}
      {format === "short" ? date.short : date.long}
    </time>
  );
}

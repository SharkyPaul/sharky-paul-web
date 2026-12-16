"use client";

import { useState } from "react";


const AIRPORT_RE = /^[A-Za-z]{3}$/;

function buildGoogleFlightsUrl(from: string, to: string, date: string, back: string) {
  const parts = [`Flights from ${from} to ${to} on ${date}`];
  if (back) parts.push(`return ${back}`);
  const q = encodeURIComponent(parts.join(" "));
  return `https://www.google.com/travel/flights?q=${q}`;
}

export default function LetenkyPage() {
  const [from, setFrom] = useState("PRG");
  const [to, setTo] = useState("SSH");
  const [date, setDate] = useState("");
  const [back, setBack] = useState("");
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = from.trim().toUpperCase();
    const t = to.trim().toUpperCase();
    if (!AIRPORT_RE.test(f) || !AIRPORT_RE.test(t)) {
      setError("Kódy letišť zadej jako tři písmena, např. PRG (Praha) nebo SSH (Sharm El Sheikh).");
      setUrl("");
      return;
    }
    if (!date) {
      setError("Vyber datum odletu.");
      setUrl("");
      return;
    }
    setError("");
    setUrl(buildGoogleFlightsUrl(f, t, date, back));
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold">Hledání letenek</h1>
      <p className="mt-3 text-neutral-300">
        Vyhledám nabídky na Google Flights. Cenu sleduješ tam, kde je aktuální. Nic neobcházíme a platbu děláš u prodejce.
      </p>

      <form onSubmit={onSubmit} className="mt-8 grid gap-4">
        <label className="grid gap-1">
          <span>Odlet z (kód letiště)</span>
          <input value={from} onChange={(e) => setFrom(e.target.value)} maxLength={3} className="rounded border border-neutral-600 bg-transparent px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span>Let do (kód letiště)</span>
          <input value={to} onChange={(e) => setTo(e.target.value)} maxLength={3} className="rounded border border-neutral-600 bg-transparent px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span>Datum odletu</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded border border-neutral-600 bg-transparent px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span>Datum návratu (nepovinné)</span>
          <input type="date" value={back} onChange={(e) => setBack(e.target.value)} className="rounded border border-neutral-600 bg-transparent px-3 py-2" />
        </label>
        <button type="submit" className="rounded bg-sky-700 px-4 py-2 font-semibold">Hledat</button>
      </form>

      {error && <p className="mt-4 text-red-400">{error}</p>}
      {url && (
        <p className="mt-6">
          <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
            Otevřít nabídky na Google Flights
          </a>
        </p>
      )}
    </main>
  );
}

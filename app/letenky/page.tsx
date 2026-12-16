"use client";

import { useState } from "react";
import { DESTINATIONS, ORIGINS } from "./airports";
import { buildGoogleFlightsUrl, todayLocal, validateTrip, type FieldErrors, type TripInput } from "./validate";

const FIELD = "rounded border border-neutral-600 bg-transparent px-3 py-2";

function ErrorText({ field, errors }: { field: keyof FieldErrors; errors: FieldErrors }) {
  return errors[field] ? (
    <span id={`${field}-error`} role="alert" className="text-sm text-red-400">
      {errors[field]}
    </span>
  ) : null;
}

export default function LetenkyPage() {
  const [input, setInput] = useState<TripInput>({ from: "PRG", to: "RMF", depart: "", back: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [url, setUrl] = useState("");
  const today = todayLocal();

  function update(field: keyof TripInput, value: string) {
    setInput((prev) => ({ ...prev, [field]: value }));
    // Po změně vstupu starý odkaz už neplatí.
    setUrl("");
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateTrip(input, todayLocal());
    setErrors(found);
    setUrl(Object.keys(found).some((k) => found[k as keyof FieldErrors]) ? "" : buildGoogleFlightsUrl(input));
  }

  function errorProps(field: keyof FieldErrors) {
    return errors[field] ? { "aria-invalid": true as const, "aria-describedby": `${field}-error` } : {};
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold">Hledání letenek</h1>
      <p className="mt-3 text-neutral-300">
        Zadejte trasu a termín. Připravíme odkaz na Google Flights, kde si můžete prohlédnout dostupnost a ceny.
        Rezervace a platba probíhají přímo u vybraného poskytovatele.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-4">
        <label className="grid gap-1">
          <span>Odlet z</span>
          <select value={input.from} onChange={(e) => update("from", e.target.value)} className={FIELD} {...errorProps("from")}>
            {ORIGINS.map((group) => (
              <optgroup key={group.country} label={group.country}>
                {group.airports.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <ErrorText field="from" errors={errors} />
        </label>

        <label className="grid gap-1">
          <span>Let do</span>
          <select value={input.to} onChange={(e) => update("to", e.target.value)} className={FIELD} {...errorProps("to")}>
            {DESTINATIONS.map((a) => (
              <option key={a.code} value={a.code}>
                {a.label}
              </option>
            ))}
          </select>
          <ErrorText field="to" errors={errors} />
        </label>

        <label className="grid gap-1">
          <span>Datum odletu</span>
          <input type="date" min={today} value={input.depart} onChange={(e) => update("depart", e.target.value)} className={FIELD} {...errorProps("depart")} />
          <ErrorText field="depart" errors={errors} />
        </label>

        <label className="grid gap-1">
          <span>Datum návratu (nepovinné)</span>
          <input type="date" min={input.depart || today} value={input.back} onChange={(e) => update("back", e.target.value)} className={FIELD} {...errorProps("back")} />
          <ErrorText field="back" errors={errors} />
        </label>

        <button type="submit" className="rounded bg-sky-700 px-4 py-2 font-semibold">
          Připravit odkaz
        </button>
      </form>

      {url && (
        <p className="mt-6">
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block rounded border border-sky-600 px-4 py-2 font-semibold">
            Otevřít Google Flights
          </a>
        </p>
      )}
    </main>
  );
}

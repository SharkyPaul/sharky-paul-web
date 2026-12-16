"use client";

import { useState } from "react";
import { DESTINATIONS, ORIGINS } from "./airports";
import { buildGoogleFlightsUrl, todayLocal, validateTrip, type FieldErrors, type TripInput } from "./validate";
import s from "./letenky.module.css";

function ErrorText({ field, errors }: { field: keyof FieldErrors; errors: FieldErrors }) {
  return errors[field] ? (
    <span id={`${field}-error`} role="alert" className={s.error}>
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
    <main className="app">
      <h1>Hledání letenek</h1>
      <p className="app-lead">
        Zadejte trasu a termín. Připravíme odkaz na Google Flights, kde si můžete prohlédnout dostupnost a ceny.
        Rezervace a platba probíhají přímo u vybraného poskytovatele.
      </p>

      <form onSubmit={onSubmit} noValidate className={s.form}>
        <label className={s.field}>
          <span className={s.label}>Odlet z</span>
          <select value={input.from} onChange={(e) => update("from", e.target.value)} className={s.control} {...errorProps("from")}>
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

        <label className={s.field}>
          <span className={s.label}>Let do</span>
          <select value={input.to} onChange={(e) => update("to", e.target.value)} className={s.control} {...errorProps("to")}>
            {DESTINATIONS.map((a) => (
              <option key={a.code} value={a.code}>
                {a.label}
              </option>
            ))}
          </select>
          <ErrorText field="to" errors={errors} />
        </label>

        <label className={s.field}>
          <span className={s.label}>Datum odletu</span>
          <input type="date" min={today} value={input.depart} onChange={(e) => update("depart", e.target.value)} className={s.control} {...errorProps("depart")} />
          <ErrorText field="depart" errors={errors} />
        </label>

        <label className={s.field}>
          <span className={s.label}>Datum návratu (nepovinné)</span>
          <input type="date" min={input.depart || today} value={input.back} onChange={(e) => update("back", e.target.value)} className={s.control} {...errorProps("back")} />
          <ErrorText field="back" errors={errors} />
        </label>

        <button type="submit" className={`btn solid ${s.submit}`}>
          Připravit odkaz
        </button>
      </form>

      {url && (
        <p className="app-actions">
          <a href={url} target="_blank" rel="noopener noreferrer" className="btn">
            Otevřít Google Flights
          </a>
        </p>
      )}
      {url && (
        <p className="app-note">
          Odkaz se otevře v nové kartě. Po otevření ověřte předvyplněnou trasu a termín; pokud údaje chybí, zadejte je
          ručně. Cenu a podmínky vždy ověřte u poskytovatele.
        </p>
      )}
      <p className="app-note">
        Nefunguje předvyplnění?{" "}
        <a href="https://www.google.com/travel/flights" target="_blank" rel="noopener noreferrer" className="link">
          Otevřít Google Flights bez předvyplnění
        </a>
      </p>
    </main>
  );
}

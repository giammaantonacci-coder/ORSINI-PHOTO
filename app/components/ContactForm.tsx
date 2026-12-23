"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Invio non riuscito");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Nome e cognome *</span>
          <input name="name" type="text" autoComplete="name" required placeholder="Come ti chiami?" />
        </label>
        <label>
          <span>Email *</span>
          <input name="email" type="email" autoComplete="email" required placeholder="La tua email" />
        </label>
        <label>
          <span>Telefono</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+39" />
        </label>
        <label>
          <span>Tipo di progetto *</span>
          <select name="project" required defaultValue="">
            <option value="" disabled>Seleziona</option>
            <option value="Matrimonio">Matrimonio</option>
            <option value="Brand / Fashion">Brand / Fashion</option>
            <option value="Ritratto / Shooting">Ritratto / Shooting</option>
            <option value="Altro">Altro</option>
          </select>
        </label>
        <label>
          <span>Data indicativa</span>
          <input name="date" type="date" />
        </label>
        <label>
          <span>Luogo</span>
          <input name="location" type="text" autoComplete="address-level2" placeholder="Città o location" />
        </label>
      </div>
      <label className="form-message">
        <span>Raccontami la tua idea *</span>
        <textarea name="message" rows={5} required placeholder="Atmosfera, persone, obiettivo: più dettagli mi dai, meglio è." />
      </label>
      <label className="honeypot" aria-hidden="true">
        Lascia vuoto
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="privacy-check">
        <input name="privacy" value="accepted" type="checkbox" required />
        <span>
          Dichiaro di aver letto la <a href="/privacy-policy">Privacy policy</a> e
          autorizzo il trattamento dei dati necessario a rispondere alla richiesta.
        </span>
      </label>
      <div className="form-submit">
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Invio in corso…" : "Invia la richiesta"}
          <span className="arrow-glyph" aria-hidden="true">↗︎</span>
        </button>
        <p aria-live="polite">
          {status === "success" && "Ricevuto. Ti ricontatterò presto per il primo confronto."}
          {status === "error" && "Qualcosa non ha funzionato. Riprova tra poco."}
        </p>
      </div>
    </form>
  );
}

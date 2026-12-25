"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";

type HelpMessageFormProps = {
  labels: {
    title: string;
    intro: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    error: string;
    hint: string;
  };
};

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Sends directly to support through /api/help-message; the visitor stays
 * on the page and sees a clear confirmation or error.
 */
export function HelpMessageForm({ labels }: HelpMessageFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const ready =
    name.trim().length > 0 &&
    email.includes("@") &&
    message.trim().length > 0 &&
    status !== "sending";

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!ready) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/help-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website })
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean } | null;
      if (response.ok && data?.ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="help-form-card" aria-labelledby="help-form-title">
      <h2 id="help-form-title">{labels.title}</h2>
      <p>{labels.intro}</p>
      <form onSubmit={onSubmit}>
        <label>
          <span>{labels.name}</span>
          <input
            autoComplete="name"
            onChange={(event) => setName(event.target.value)}
            required
            type="text"
            value={name}
          />
        </label>
        <label>
          <span>{labels.email}</span>
          <input
            autoComplete="email"
            inputMode="email"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </label>
        <label>
          <span>{labels.message}</span>
          <textarea
            onChange={(event) => setMessage(event.target.value)}
            required
            rows={5}
            value={message}
          />
        </label>
        <input
          aria-hidden="true"
          autoComplete="off"
          onChange={(event) => setWebsite(event.target.value)}
          style={{ display: "none" }}
          tabIndex={-1}
          type="text"
          value={website}
        />
        <button
          className={ready ? "help-form-send" : "help-form-send help-form-send-off"}
          disabled={!ready}
          type="submit"
        >
          <Send aria-hidden="true" size={20} />{" "}
          {status === "sending" ? labels.sending : labels.send}
        </button>
      </form>
      {status === "sent" ? (
        <p className="help-form-hint" role="status">
          <CheckCircle2 aria-hidden="true" size={20} /> {labels.sent}
        </p>
      ) : status === "error" ? (
        <p className="help-form-hint" role="alert">
          {labels.error}
        </p>
      ) : (
        <p className="help-form-hint">{labels.hint}</p>
      )}
    </section>
  );
}

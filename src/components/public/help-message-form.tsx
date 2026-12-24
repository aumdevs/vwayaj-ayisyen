"use client";

import { Send } from "lucide-react";
import { useState } from "react";

type HelpMessageFormProps = {
  supportEmail: string;
  labels: {
    title: string;
    intro: string;
    name: string;
    email: string;
    message: string;
    send: string;
    hint: string;
  };
};

/**
 * No mail server is configured for the public site, so the form opens the
 * visitor's own email app with the message ready to send to support.
 * It never pretends the message was already sent.
 */
export function HelpMessageForm({ supportEmail, labels }: HelpMessageFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subject = encodeURIComponent("Mesaj depi sit Vwayaj Ayisyen");
  const body = encodeURIComponent([`Non: ${name}`, `Imèl mwen: ${email}`, "", message].join("\n"));
  const mailto = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
  const ready = name.trim().length > 0 && email.includes("@") && message.trim().length > 0;

  return (
    <section className="help-form-card" aria-labelledby="help-form-title">
      <h2 id="help-form-title">{labels.title}</h2>
      <p>{labels.intro}</p>
      <label>
        <span>{labels.name}</span>
        <input
          autoComplete="name"
          onChange={(event) => setName(event.target.value)}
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
          type="email"
          value={email}
        />
      </label>
      <label>
        <span>{labels.message}</span>
        <textarea onChange={(event) => setMessage(event.target.value)} rows={5} value={message} />
      </label>
      <a
        aria-disabled={!ready}
        className={ready ? "help-form-send" : "help-form-send help-form-send-off"}
        href={ready ? mailto : undefined}
        onClick={(event) => {
          if (!ready) event.preventDefault();
        }}
      >
        <Send aria-hidden="true" size={20} /> {labels.send}
      </a>
      <p className="help-form-hint">{labels.hint}</p>
    </section>
  );
}

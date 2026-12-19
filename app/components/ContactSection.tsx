"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { email, github, linkedIn, youtube } from "../links";

import LocalTime from "./LocalTime";

const social = [["GitHub", github], ["LinkedIn", linkedIn], ["YouTube", youtube]];

function draftEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name")).trim();
  const reply = String(data.get("email")).trim();
  const note = String(data.get("project")).trim();
  const subject = name ? `Message from ${name}` : "Portfolio enquiry";
  const body = [note, name, reply && `Reply to ${reply}`].filter(Boolean).join("\n\n");
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactSection() {
  const [status, setStatus] = useState("");
  const reset = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setStatus(""), 3000);
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-heading">
      <div className="wrap contact-inner">
        <div>
          <p className="eyebrow">04 / Contact</p>
          <h2 id="contact-heading">Let’s <em>talk.</em></h2>
          <p>Hiring for an AI or backend role? Have a workflow you’d like to automate? I’d love to hear about it.</p>
          <div className="address">
            <a href={`mailto:${email}`}>{email}</a>
            <button type="button" className="copy" onClick={copy} aria-label="Copy email address">
              {status === "Email copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            </button>
          </div>
          <p className="copy-status" role="status">{status}</p>
          <div className="social">
            {social.map(([label, url]) => (
              <a key={label} href={url} className="text-link" target="_blank" rel="noopener noreferrer">
                {label} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
          <LocalTime />
        </div>
        <form onSubmit={draftEmail} action={`mailto:${email}`} method="post" encType="text/plain" aria-label="Draft a message">
          <label>Your name<input name="name" autoComplete="name" maxLength={100} /></label>
          <label>Email (optional)<input type="email" name="email" autoComplete="email" maxLength={254} /></label>
          <label>Your message<textarea placeholder="Tell me a little about the role or project…" required name="project" rows={3} maxLength={1500} /></label>
          <button className="button" type="submit">Draft email <ArrowUpRight size={18} aria-hidden="true" /></button>
          <small>Opens your mail app. You decide when to send.</small>
        </form>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { email, github, linkedIn, youtube } from "../links";

const social = [["GitHub", github], ["LinkedIn", linkedIn], ["YouTube", youtube]];

function draftEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name")).trim();
  const reply = String(data.get("email")).trim();
  const note = String(data.get("project")).trim();
  const subject = name ? `Project note from ${name}` : "Project enquiry";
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
          <h2 id="contact-heading">Get in <em>touch</em></h2>
          <p>For roles, project ideas or questions about my work, email me directly.</p>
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
        </div>
        <form onSubmit={draftEmail} action={`mailto:${email}`} method="post" encType="text/plain" aria-label="Draft a project enquiry">
          <label>Your name<input name="name" autoComplete="name" maxLength={100} /></label>
          <label>Email (optional)<input type="email" name="email" autoComplete="email" maxLength={254} /></label>
          <label>Project note<textarea required name="project" rows={3} maxLength={1500} /></label>
          <button className="button" type="submit">Draft email <ArrowUpRight size={18} aria-hidden="true" /></button>
          <small>Opens your mail app. You decide when to send.</small>
        </form>
      </div>
    </section>
  );
}

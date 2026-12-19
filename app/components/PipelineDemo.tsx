"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";

// Reserved example domains keep the demonstration separate from real listings.
const input = [
  { name: "Pine & Paper", url: "https://www.pinepaper.example/" },
  { name: "North Studio", url: "http://north.example/contact" },
  { name: "Pine and Paper", url: "http://pinepaper.example/books" },
  { name: "North studio", url: "https://www.north.example/" },
];

const normalised = input.map(({ name, url }) => ({
  name,
  url: new URL(url).hostname.replace(/^www\./, ""),
}));
const unique = normalised.filter((row, i) => normalised.findIndex(item => item.url === row.url) === i);
const steps = [
  { label: "Raw listings", data: input, action: "Clean URLs", note: "Four example listings, each with a different URL. Can you spot the duplicates?" },
  { label: "Normalised domains", data: normalised, action: "Merge duplicates", note: "Removing protocols, paths and www reveals two matching pairs of domains." },
  { label: "Clean export", data: unique, action: "Reset example", note: "Two rows remain. The full pipeline checks phones and addresses too, since branches can share a website." },
];

export default function PipelineDemo() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  return (
    <section className="pipeline" aria-labelledby="pipeline-title">
      <div className="pipeline-copy">
        <p className="eyebrow"><span />Automation · Try it</p>
        <h3 id="pipeline-title">One business, <em>two listings.</em></h3>
        <p>At Relu Consultancy, I built a Python pipeline to collect business listings, catch duplicates and sync clean records to a CRM. Try one part of it with sample data.</p>
        <details className="notes">
          <summary>Inside the pipeline</summary>
          <p>Playwright workers retry interrupted pages. I standardise phone numbers, addresses and domains, validate each record with Pydantic, then send the results through FastAPI webhooks.</p>
        </details>
      </div>
      <div className="demo">
        <div aria-live="polite" aria-atomic="true">
          <div className="demo-title">
            <span>0{index + 1} / 03</span> {step.label}
          </div>
          <ul key={index}>
            {step.data.map(({ name, url }) => (
              <li key={name}><strong>{name}</strong><span>{url}</span></li>
            ))}
          </ul>
          <p>{step.note}</p>
        </div>
        <button className="button" type="button" onClick={() => setIndex((index + 1) % steps.length)}>
          {step.action}
          {index === steps.length - 1 ? <RotateCcw size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}

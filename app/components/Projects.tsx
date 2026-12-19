import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { github } from "../links";

const projects = [
  {
    name: "VYRN",
    area: "Fitness coach · Mobile prototype",
    cover: "/projects/vyrn.png",
    alt: "Readiness, recovery and training load on the VYRN dashboard",
    summary: "Should I push harder today or take it easy? I built a coach that looks at recent sessions and recovery before suggesting a workout.",
    stack: "React Native, FastAPI, LangGraph",
    repo: "Fitness-Ai",
    notes: "The coach can read training logs and draft a change to a workout. I separated those two actions so a suggestion only becomes a change to the plan once the user approves it.",
  },
  {
    name: "MindCare",
    area: "Guided reflection · Web app",
    cover: "/projects/mindcare-room-hero.webp",
    alt: "MindCare’s check-in and conversation options",
    summary: "A private space for guided check-ins and conversations. People decide which details the app can remember next time.",
    stack: "React, FastAPI, Supabase",
    repo: "Mindcare",
    demo: "https://mindcare-opal.vercel.app/",
    notes: "I made memory opt-in. The API checks the preference before bringing personal context into a chat. Database policies also restrict saved memories to the account that owns them.",
  },
  {
    name: "LegalMind AI",
    area: "Document analysis · Web app",
    cover: "/projects/project-3.png",
    alt: "LegalMind’s contract upload screen",
    summary: "Finding a renewal deadline can mean digging through pages of a contract. LegalMind pulls out the clauses and puts key dates on a timeline.",
    stack: "Document AI, Vertex AI, FastAPI",
    repo: "legal-doc-demystifier",
    demo: "https://legal-doc-demystifier.vercel.app/",
    notes: "Document AI reads the uploaded pages. Vertex AI extracts clauses and dates, and a filter flags prescriptive language in the summaries. The same results feed a timeline and an audio version.",
  },
  {
    name: "Innovix Studio",
    area: "Creative studio · Website",
    cover: "/projects/project-1.png",
    alt: "The burgundy and gold Innovix Studio homepage",
    summary: "A website for a creative studio in Jammu. I organised its services and portfolio around the questions a client asks before starting a project.",
    stack: "Next.js, TypeScript, CSS",
    repo: "innovix-studio",
    demo: "https://innovix-branding-studio.vercel.app/",
    notes: "The challenge was keeping the studio’s large type and imagery legible on a phone. I sized the media for each layout and kept the enquiry form within easy reach of the service descriptions.",
  },
];

function ClauseExamples() {
  return (
    <div className="examples">
      <h4>How the filter changes a summary</h4>
      <details>
        <summary>Automatic renewal</summary>
        <p><strong>Flagged</strong> “Send a termination letter today.”</p>
        <p><strong>Rewritten</strong> “The agreement renews for 24 months unless written notice arrives 90 days before renewal.”</p>
      </details>
      <details>
        <summary>Indemnity</summary>
        <p><strong>Flagged</strong> “Refuse to sign clause 14.2.”</p>
        <p><strong>Rewritten</strong> “Clause 14.2 sets no cap on liability for indirect losses.”</p>
      </details>
    </div>
  );
}

function DataPipeline() {
  return (
    <details className="pipeline">
      <summary>
        <span className="eyebrow">Automation</span>
        <span>Business directory pipeline</span>
        <Plus aria-hidden="true" />
      </summary>
      <div>
        <p>I built this pipeline to replace copying business listings into spreadsheets by hand.</p>
        <ol>
          <li><strong>Collect.</strong> A Python worker uses Playwright to read paginated listings. The queue retries interrupted pages without restarting the entire job.</li>
          <li><strong>Clean.</strong> I standardise phone numbers, domains and addresses before comparing records for duplicates. Pydantic validates each entry.</li>
          <li><strong>Sync.</strong> FastAPI sends the cleaned records to spreadsheets and CRM tools through webhooks.</li>
        </ol>
      </div>
    </details>
  );
}

export default function Projects() {
  return (
    <section id="work" className="wrap section" aria-labelledby="work-heading">
      <div className="section-heading">
        <h2 id="work-heading">Selected <em>work</em></h2>
        <a className="text-link" href={github + "?tab=repositories"} target="_blank" rel="noopener noreferrer">
          All repositories <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="project-grid">
        {projects.map(({ name, area, cover, alt, summary, stack, repo, demo, notes }) => {
          const source = github + "/" + repo;
          return (
            <article className="project" key={repo} aria-labelledby={repo}>
              <a className="project-cover" href={demo || source} target="_blank" rel="noopener noreferrer"
                aria-label={`Open ${name} ${demo ? "demo" : "on GitHub"}`}>
                <span>
                  <Image src={cover} alt={alt} fill
                    sizes="(max-width: 760px) 76vw, (max-width: 1360px) 36vw, 490px" />
                </span>
              </a>
              <p className="eyebrow">{area}</p>
              <h3 id={repo}>{name}</h3>
              <p>{summary}</p>
              <p className="stack">{stack}</p>
              <div className="project-links">
                {demo && (
                  <a className="text-link" href={demo} target="_blank" rel="noopener noreferrer"
                    aria-label={`Live demo of ${name}`}>
                    Live demo <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                <a className="text-link" href={source} target="_blank" rel="noopener noreferrer"
                  aria-label={`Source code for ${name} on GitHub`}>
                  Source code <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
              <details className="notes">
                <summary>How I built it <Plus size={18} aria-hidden="true" /></summary>
                <p>{notes}</p>
                {repo === "legal-doc-demystifier" && <ClauseExamples />}
              </details>
            </article>
          );
        })}
      </div>
      <DataPipeline />
    </section>
  );
}

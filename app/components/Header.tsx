import { ArrowUpRight } from "lucide-react";

export default function Header() {
  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <a href="#home" aria-label="Mohit Aggarwal home" className="monogram">
          <svg viewBox="0 0 83 54" width="71" height="46" aria-hidden="true" fill="none">
            <g stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 40C15 18 24 4 26 7S17 41 19 40C22 38 44 3 46 6S33 42 38 43C44 44 63 5 67 5C69 5 57 43 68 40" />
              <path d="M41 32Q55 26 72 25" />
              <path d="M12 50Q36 43 74 45" strokeWidth="1.5" />
            </g>
            <circle cx="77" cy="38" r="3" fill="var(--brass)" />
          </svg>
          <span>Mohit Aggarwal</span>
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#youtube">Videos</a>
          <a href="#contact" className="nav-contact">
            <span>Get in touch</span><span>Contact</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

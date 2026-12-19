import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github, MapPin } from "lucide-react";
import portrait from "../../public/assets/mohit-story.jpg";
import { github } from "../links";
import Soundtrack from "./Soundtrack";

function Mountains() {
  return (
    <svg className="mountains" viewBox="0 0 134 40" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M2 35l14-11 7 3 13-12 7 6 3-1 6 4M23 35l14-8 7 1 12-7L68 7l6 8 4-1 9 13 5-3 11 7 7-4 9 6 13 2" />
      <path d="M78 15l9-9 13 14 4-2 9 8M51 31l8-6 9-18-3 12 4-2 2 6 4-6 3 6-1-4 5 7M29 27l7-12-2 9 4-3M86 15l1-9 5 14M15 37q23-4 50-2t55 1" />
      <circle cx="111" cy="10" r="5.25" stroke="none" fill="#b76936" />
    </svg>
  );
}

export default function HeroScene() {
  return (
    <section id="home" className="hero" aria-labelledby="name">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Software engineer · AI &amp; automation</p>
          <h1 id="name">
            <span>I turn messy </span><span>inputs into </span>
            <em>useful systems.</em>
          </h1>
          <p className="intro">
            I’m Mohit Aggarwal. I build AI tools that find deadlines in contracts, plan workouts and take the repetition out of data entry.
          </p>
          <div className="hero-links">
            <a className="button" href="#work">See my work <ArrowDown size={18} aria-hidden="true" /></a>
            <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
              <Github size={19} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <Soundtrack>
          <figure className="sleeve">
            <div className="print">
              <Image src={portrait} alt="Mohit Aggarwal sitting outdoors in a black suit"
                sizes="(max-width: 760px) min(50vw, 228px), (max-width: 1400px) 25vw, 334px"
                preload placeholder="blur" quality={85} />
            </div>
            <figcaption>
              <span><MapPin size={15} aria-hidden="true" /> Jammu, India</span>
              <Mountains />
            </figcaption>
          </figure>
        </Soundtrack>
      </div>
    </section>
  );
}

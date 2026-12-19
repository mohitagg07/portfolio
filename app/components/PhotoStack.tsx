"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

const photos = [
  { src: "/about/friends-memory.png", alt: "Mohit with friends outdoors", caption: "With the crew" },
  { src: "/about/mountain-memory.jpg", alt: "Two friends looking out over the hills", caption: "Up in the hills" },
  { src: "/about/about-waterfall.webp", alt: "Mohit standing near a waterfall", caption: "By the falls" },
];

export default function PhotoStack() {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const swiped = useRef(false);
  const change = (step: number) => setIndex(i => (i + photos.length + step) % photos.length);

  return (
    <div className="memories" role="group" aria-label="Personal photographs">
      <button type="button" className="photos" aria-label="Show next photograph"
        onPointerDown={event => {
          start.current = event.clientX;
          swiped.current = false;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={event => {
          const dx = event.clientX - start.current;
          if (Math.abs(dx) > 40) {
            swiped.current = true;
            change(dx > 0 ? -1 : 1);
          }
        }}
        onClick={event => { if (!swiped.current || !event.detail) change(1); }}>
        {photos.map((photo, i) => (
          <span className="photo" key={photo.src} data-position={(i - index + photos.length) % photos.length}>
            <Image src={photo.src} alt="" fill draggable={false}
              sizes="(max-width: 760px) 55vw, (max-width: 1360px) 26vw, 355px" />
          </span>
        ))}
      </button>
      <div className="photo-nav">
        <button type="button" onClick={() => change(-1)} aria-label="Previous photo"><ArrowLeft size={18} /></button>
        <p aria-live="polite">
          <span>0{index + 1} / 03</span> {photos[index].caption}
          <span className="sr-only">. {photos[index].alt}</span>
        </p>
        <button type="button" onClick={() => change(1)} aria-label="Next photo"><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function Soundtrack() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const track = audio.current;
    if (!track) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) track.pause();
    });
    const pauseWhenHidden = () => {
      if (document.hidden) track.pause();
    };
    observer.observe(track.parentElement!);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      track.pause();
    };
  }, []);

  function toggle() {
    const track = audio.current;
    if (!track) return;
    if (track.paused) {
      track.play().catch((error) => {
        if (error.name !== "AbortError") setFailed(true);
      });
    } else track.pause();
  }

  return (
    <div className="track">
      <audio ref={audio} src="/audio/blinding_lights.mp3" preload="none"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)} onError={() => setFailed(true)} />
      <button type="button" onClick={toggle} disabled={failed}
        aria-label={playing ? "Pause Blinding Lights" : "Play Blinding Lights"}>
        {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
      </button>
      <div>
        <p className="eyebrow" aria-live="polite">{failed ? "Audio unavailable" : playing ? "Playing" : "On my playlist"}</p>
        <p>Blinding Lights · The Weeknd</p>
      </div>
    </div>
  );
}

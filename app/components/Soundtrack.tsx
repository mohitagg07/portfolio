"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { createTurntable } from "./record/turntable";

const duration = 27.925;
const bars = [21, 25, 21, 25, 17, 22, 22, 21, 22, 21, 16, 21, 17, 18, 17, 18, 15, 25, 19, 9, 15, 16, 12, 20, 21, 24, 24, 24, 18, 27, 25, 21, 23, 23, 12, 21, 22, 18, 19, 19, 16, 23, 24, 21, 20, 22, 26, 29, 25, 26, 25, 27, 17, 27, 24, 15];
const clock = (s: number) => "0:" + String(Math.round(s)).padStart(2, "0");

export default function Soundtrack({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof createTurntable> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [away, setAway] = useState(false);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const track = audio.current;
    if (!track || !controls.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setAway(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    }, { rootMargin: "-84px 0px 0px" });
    observer.observe(controls.current);
    const pauseWhenHidden = () => {
      if (document.hidden) track.pause();
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      track.pause();
    };
  }, []);

  useEffect(() => {
    const track = audio.current;
    const canvas = surface.current;
    if (!enhanced || !track || !canvas) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = false;
    const update = () => {
      if (motion.matches) {
        engine.current?.dispose();
        engine.current = null;
        return;
      }
      if (!window.WebGL2RenderingContext) return;
      // Keep the CSS record until a WebGL frame has actually been drawn.
      import("./record/turntable").then(({ createTurntable }) => {
        if (!stopped && !motion.matches && !engine.current) {
          engine.current = createTurntable(canvas, track);
        }
      }).catch(() => { /* The CSS record remains playable without WebGL. */ });
    };
    update();
    motion.addEventListener("change", update);
    return () => {
      stopped = true;
      motion.removeEventListener("change", update);
      engine.current?.dispose();
      engine.current = null;
    };
  }, [enhanced]);

  function toggle() {
    const track = audio.current;
    if (!track) return;
    if (track.paused) {
      setEnhanced(true);
      if (failed) track.load();
      setFailed(false);
      track.play().catch((error) => {
        if (error.name !== "AbortError") setFailed(true);
      });
    } else track.pause();
  }

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !panel.current) return;
    const box = panel.current.getBoundingClientRect();
    const x = 2 * (event.clientX - box.left) / box.width - 1;
    const y = 2 * (event.clientY - box.top) / box.height - 1;
    panel.current.style.setProperty("--pitch", `${-y * 7}deg`);
    panel.current.style.setProperty("--yaw", `${x * 9}deg`);
    engine.current?.tilt(x, y);
  }

  function resetTilt() {
    panel.current?.style.removeProperty("--pitch");
    panel.current?.style.removeProperty("--yaw");
    engine.current?.tilt(0, 0);
  }

  const action = playing ? "Pause" : failed ? "Retry" : "Play";
  return (
    <div className="turntable" data-playing={playing}>
      <audio ref={audio} src="/audio/blinding_lights.mp3" preload="none"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={e => setElapsed(e.currentTarget.currentTime)}
        onEnded={() => { setPlaying(false); setElapsed(0); }}
        onError={() => { setFailed(true); setPlaying(false); }} />
      <div className="album" ref={panel} onPointerEnter={e => {
        if (e.pointerType === "mouse") setEnhanced(true);
      }} onPointerMove={tilt} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
        <div className="vinyl">
          <button type="button" onClick={toggle} aria-label={`${action} record`}>
            <canvas aria-hidden="true" ref={surface} />
            <span className="disc" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
      <div ref={controls} className="player" role="group" aria-label="Blinding Lights preview">
        <button type="button" onClick={toggle} className="play" aria-label={`${action} Blinding Lights`}>
          {failed ? <RotateCcw size={17} /> : playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
        <div className="song">
          <strong>Blinding Lights</strong>
          <span aria-live="polite">{failed ? "Tap to retry" : "The Weeknd"}</span>
        </div>
        <div className="seek">
          <svg viewBox="0 0 224 34" preserveAspectRatio="none" aria-hidden="true">
            {bars.map((height, index) => (
              <rect key={index} x={index * 4 + 1} y={(34 - height) / 2} width="2.25" height={height}
                rx="1.12" fill={index / bars.length <= elapsed / duration ? "var(--brass)" : "#a3b6a9"} />
            ))}
          </svg>
          <input type="range" min={0} max={duration} step={.1} value={Math.min(elapsed, duration)}
            aria-label="Seek in Blinding Lights" aria-valuetext={`${clock(elapsed)} of ${clock(duration)}`}
            onChange={e => {
              if (!audio.current) return;
              const next = e.target.valueAsNumber;
              audio.current.currentTime = next;
              setElapsed(next);
            }} />
        </div>
        <time>{clock(playing || elapsed ? elapsed : duration)}</time>
      </div>
      {playing && away && (
        <button className="dock" type="button" onClick={toggle} aria-label="Pause Blinding Lights">
          <Pause size={15} fill="currentColor" /> Blinding Lights
        </button>
      )}
    </div>
  );
}

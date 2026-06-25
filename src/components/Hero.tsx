"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

const PROMPTS = [
  "Make a house song about quitting your job",
  "Make a jazz song about watering my plants",
  "Make a country song about Jess being late",
  "Make a lo-fi track about Sunday mornings",
  "Make an indie anthem about chasing your dreams",
  "Make a bossa nova about forgotten umbrellas",
];

const MEDIA_LOGOS = [
  { name: "Rolling Stone", text: "RollingStone" },
  { name: "Variety", text: "VARIETY" },
  { name: "Wired", text: "WIRED" },
  { name: "Billboard", text: "billboard" },
  { name: "Complex", text: "COMPLEX" },
  { name: "Forbes", text: "Forbes" },
];

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [promptIdx, setPromptIdx] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pause" | "erasing">("typing");
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = PROMPTS[promptIdx];

    if (phase === "typing") {
      if (displayText.length < current.length) {
        frameRef.current = setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length + 1));
        }, 40);
      } else {
        frameRef.current = setTimeout(() => setPhase("pause"), 2200);
      }
    } else if (phase === "pause") {
      frameRef.current = setTimeout(() => setPhase("erasing"), 300);
    } else if (phase === "erasing") {
      if (displayText.length > 0) {
        frameRef.current = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 18);
      } else {
        setPromptIdx((i) => (i + 1) % PROMPTS.length);
        setPhase("typing");
      }
    }

    return () => {
      if (frameRef.current) clearTimeout(frameRef.current);
    };
  }, [displayText, phase, promptIdx]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-bg grain">
      {/* Album card — left */}
      <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-[200px] md:w-[260px] -translate-x-12 md:translate-x-0 rotate-[-8deg] rounded-2xl overflow-hidden shadow-2xl opacity-90">
        <Image
          src="/images/album-left.png"
          alt="Know You by Wheygazer album cover"
          width={260}
          height={330}
          className="w-full h-auto object-cover"
          priority
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-3">
          <p className="text-white text-xs font-semibold truncate">&apos;Know You&apos; by Wheygazer</p>
          <p className="text-white/60 text-[11px] truncate">KakerMix</p>
        </div>
        <div className="absolute top-3 left-3 bg-white/10 backdrop-blur-sm rounded-full p-2">
          <PlayIcon />
        </div>
      </div>

      {/* Album card — right */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[200px] md:w-[260px] translate-x-12 md:translate-x-0 rotate-[8deg] rounded-2xl overflow-hidden shadow-2xl opacity-90">
        <Image
          src="/images/album-right.png"
          alt="How Could A Movie Die album cover"
          width={260}
          height={330}
          className="w-full h-auto object-cover"
          priority
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-3">
          <p className="text-white text-xs font-semibold truncate">How Could A Movie Die?</p>
          <p className="text-white/60 text-[11px] truncate">sonoa</p>
        </div>
        <div className="absolute top-3 left-3 bg-white/10 backdrop-blur-sm rounded-full p-2">
          <PlayIcon />
        </div>
      </div>

      {/* Centre content */}
      <div className="relative z-10 flex flex-col items-center text-center px-5 max-w-[1020px] mx-auto">
        {/* Animated heading */}
        <h1 className="font-sans text-[48px] md:text-[72px] leading-[1.0] font-medium tracking-[-0.96px] text-white min-h-[150px] md:min-h-[144px] flex items-center justify-center">
          <span>{displayText}</span>
          <span className="ml-2 inline-block w-[2px] h-[44px] md:h-[64px] bg-white align-middle animate-blink" aria-hidden="true" />
        </h1>

        {/* Sub-heading */}
        <p className="mt-3 text-base font-light text-white/80 max-w-[410px] leading-6">
          Start with a simple prompt or dive into our pro editing tools, your next track is just a step away.
        </p>

        {/* Chat input */}
        <div className="mt-8 w-full max-w-[720px] bg-surface-input rounded-2xl border border-white/8 px-4 py-3 flex flex-col gap-3">
          <input
            type="text"
            placeholder="Chat to make music"
            className="w-full bg-transparent text-foreground placeholder:text-foreground-inactive text-[15px] outline-none"
            aria-label="Chat to make music"
          />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button className="flex items-center justify-center w-8 h-8 rounded-full border border-white/15 hover:border-white/30 transition-colors text-foreground-secondary" aria-label="Add attachment">
                <PlusIcon />
              </button>
              <button className="flex items-center gap-1.5 px-3 h-8 rounded-full border border-white/15 hover:border-white/30 transition-colors text-foreground-secondary text-[13px]">
                <SlidersIcon />
                <span>Advanced</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-foreground-secondary hover:text-foreground transition-colors" aria-label="Random">
                <DiceIcon />
              </button>
              <button className="flex items-center gap-2 bg-accent-orange hover:bg-accent-orange-hover text-white text-[14px] font-semibold rounded-full px-4 h-9 transition-colors">
                <MusicNoteIcon />
                Create
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Press logo marquee */}
      <div className="absolute bottom-10 left-0 right-0 flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-0 select-none">
          {[...MEDIA_LOGOS, ...MEDIA_LOGOS].map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center w-28 md:w-36 h-12 md:h-16 px-4 opacity-40 hover:opacity-70 transition-opacity grayscale"
            >
              <span className="text-white font-bold text-sm md:text-base tracking-tight whitespace-nowrap">
                {logo.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="white" aria-hidden="true">
      <path d="M3 2.5L11 7L3 11.5V2.5Z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M7 1v12M1 7h12" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <path d="M1 3h11M1 7h11M1 11h11" />
      <circle cx="4" cy="3" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="9" cy="7" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="4" cy="11" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function DiceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="14" height="14" rx="2.5" />
      <circle cx="6" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="6" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="9" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MusicNoteIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <path d="M5.5 10.5V3.5l6-1.5v7M5.5 10.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM11.5 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" fill="none" />
    </svg>
  );
}

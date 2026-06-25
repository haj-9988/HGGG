"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 transition-all duration-300 ${
        scrolled
          ? "h-14 bg-background/90 backdrop-blur-md border-b border-border"
          : "h-16 bg-transparent"
      }`}
    >
      {/* Logo */}
      <a href="/" className="flex items-center" aria-label="Suno home">
        <svg
          width="64"
          height="22"
          viewBox="0 0 64 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <text
            x="0"
            y="18"
            fontFamily="inherit"
            fontSize="22"
            fontWeight="600"
            letterSpacing="-0.5"
            fill="white"
          >
            SUNO
          </text>
        </svg>
      </a>

      {/* CTA Buttons */}
      <div className="flex items-center gap-3">
        <a
          href="#"
          className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors px-3 py-2"
        >
          Log in
        </a>
        <a
          href="#"
          className="text-sm font-semibold text-background bg-foreground hover:bg-foreground/90 rounded-full px-4 py-2 transition-colors"
        >
          Join Suno for free
        </a>
      </div>
    </nav>
  );
}

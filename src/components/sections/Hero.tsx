"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Play, X } from "lucide-react";

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [leftBgBroken, setLeftBgBroken] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoOpen]);

  return (
    <section
      id="home"
      className="relative isolate w-full scroll-mt-28 overflow-x-clip bg-[#0B192C] text-white"
    >
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Left Column */}
        <div className="relative isolate flex min-w-0 flex-col justify-center overflow-hidden px-4 py-12 sm:px-8 sm:py-16 lg:col-span-6 lg:px-14">
          {!leftBgBroken && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
              <img
                src="/hero-left-background.png"
                alt=""
                onError={() => setLeftBgBroken(true)}
                className="h-full w-full object-cover object-left-bottom opacity-95"
              />
              <div className="absolute inset-0 bg-[#0B192C]/20" />
            </div>
          )}

          <div className="relative z-10">
            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[48px]">
              How Road Workers
              <br />
              Shape <span className="text-[#E53922]">Our Daily</span>
              <br />
              Commute
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              We face each project as a new challenge and with our ability to build
              and innovate we overcome all barriers to using content.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 bg-[#E53922] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#c92f1b] sm:px-6 sm:text-sm"
              >
                <span>Explore More</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-label="Play intro video"
                className="relative flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#E53922] shadow-lg ring-8 ring-white/10 transition hover:scale-105"
              >
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Machine Image */}
        <div className="min-w-0 lg:col-span-6">
          <div className="h-64 w-full overflow-hidden sm:h-80 lg:h-full lg:min-h-[420px]">
            <img
              src="/hero.png"
              alt="Road construction machinery on highway"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hero-video-title"
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-sm bg-[#0B192C] p-6 text-white shadow-xl"
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video preview"
              className="absolute top-4 right-4 cursor-pointer text-white/70 transition hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 id="hero-video-title" className="pr-8 text-lg font-semibold">
              Roadly Project Overview
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Add your video embed or MP4 player here.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
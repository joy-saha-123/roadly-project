"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Space_Grotesk } from "next/font/google";
import { ArrowLeft, ArrowRight } from "lucide-react";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"] });

type ProjectItem = {
  title: string;
  category: string;
  image: string;
};

const PROJECTS: ProjectItem[] = [
  {
    title: "Coastal Highway Resurfacing",
    category: "Highway Paving",
    image: "/projects/project-1.png",
  },
  {
    title: "Mountain Corridor Grading",
    category: "Site Preparation",
    image: "/projects/project-2.png",
  },
  {
    title: "Metro Viaduct Asphalt Work",
    category: "Urban Infrastructure",
    image: "/projects/project-3.png",
  },
  {
    title: "Regional Freight Bypass",
    category: "Seal Coating",
    image: "/projects/project-1.png",
  },
];

export default function Projects() {
  const [startIndex, setStartIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);

  useEffect(() => {
    const updateSlidesPerView = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(1);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };

    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, []);

  const maxIndex = Math.max(0, PROJECTS.length - slidesPerView);
  const safeIndex = Math.min(startIndex, maxIndex);

  const handlePrev = () => {
    setStartIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped <= 0 ? maxIndex : clamped - 1;
    });
  };

  const handleNext = () => {
    setStartIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped >= maxIndex ? 0 : clamped + 1;
    });
  };

  // The track is 30px wider than the container (-15px on each side),
  // so every card keeps 15px padding on both sides = 30px gap between cards.
  const trackOffsetPercent = safeIndex * (100 / slidesPerView);

  return (
    <section
      id="projects"
      className="relative isolate w-full scroll-mt-28 overflow-x-clip bg-[#0F1E3A] px-4 pb-20 pt-20 text-white sm:px-6 lg:pb-[134px] lg:pt-[106px]"
    >
      {/* Decorative squares (left) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[150px] z-0 hidden h-20 w-20 bg-white/[0.07] md:block"
        style={{ left: "2.7%" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[230px] z-0 hidden h-20 w-20 bg-white/[0.07] md:block"
        style={{ left: "calc(2.7% + 80px)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Decorative ring (top right) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 451 246"
          className="pointer-events-none absolute -top-[89px] left-[70%] -z-10 hidden w-[42%] fill-white/[0.07] sm:block"
        >
          <path d="M0 0V21A225.5 225.5 0 0 0 451 21V0H394V21A168.5 168.5 0 0 1 57 21V0Z" />
        </svg>

        {/* Header */}
        <div className="border-b border-white/15 pb-9 lg:pb-11">
          <span
            className={`${grotesk.className} inline-flex items-center gap-3 rounded-full bg-[#1B2A48] px-5 py-1.5 text-[13px] font-medium uppercase tracking-wide text-white`}
          >
            <span aria-hidden="true" className="h-[2px] w-6 bg-white" />
            Recent Project
          </span>

          <div className="mt-4 flex items-center justify-between gap-6">
            <h2
              className={`${grotesk.className} text-3xl font-medium tracking-tight sm:text-4xl lg:text-[44px]`}
            >
              Newest Project Overview
            </h2>

            <div className="flex shrink-0 items-center gap-[18px]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-[#E8EEF6] text-[#0F1E3A] transition hover:bg-[#E53922] hover:text-white"
              >
                <ArrowLeft className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-[#E53922] text-white transition hover:bg-[#C92F1B]"
              >
                <ArrowRight className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        </div>

        {/* Sliding carousel */}
        <div className="mt-10 overflow-hidden lg:mt-[50px]">
          <div
            className="-mx-[15px] flex transition-transform duration-500 ease-out"
            style={{ transform: `translate3d(-${trackOffsetPercent}%, 0, 0)` }}
          >
            {PROJECTS.map((project, idx) => (
              <div
                key={`${project.title}-${idx}`}
                className="w-full shrink-0 px-[15px] sm:w-1/2 lg:w-1/3"
              >
                <article className="group relative aspect-[340/415] overflow-hidden bg-[#111827]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 364px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center transition duration-500 group-hover:scale-105"
                  />

                  {/* Red triangle (right angle at bottom-left) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-[16.8%] h-[10.6%] w-[27.9%] bg-[#E53922] [clip-path:polygon(0_0,0_100%,100%_100%)]"
                  />

                  {/* Not visible (same as the design), kept for screen readers */}
                  <h3 className="sr-only">
                    {project.category}: {project.title}
                  </h3>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
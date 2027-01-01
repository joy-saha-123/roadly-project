"use client";

import { useState } from "react";
import { ClipboardList, Layers, HardHat, ShieldCheck } from "lucide-react";
import { processSteps } from "@/data/siteData";

const PROCESS_IMAGES = [
  "/projects/project-icon-1.png",
  "/projects/project-icon-2.png",
  "/projects/project-icon-3.png",
  "/projects/project-icon-4.png",
];

const FALLBACK_ICONS = [ClipboardList, Layers, HardHat, ShieldCheck];

function RedCurvedArrow() {
  return (
    <svg
      viewBox="0 0 92 32"
      fill="none"
      aria-hidden="true"
      className="h-6 w-16 text-[#E53922] sm:h-7 sm:w-20"
    >
      <path
        d="M4 25C26 7 58 7 82 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M73 10L84 19L71 24"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WorkProcess() {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  return (
    <section
      id="process"
      className="w-full scroll-mt-28 overflow-x-clip bg-[#F4F5F7] px-4 py-14 sm:px-6 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Mobile & Tablet Grid */}
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:hidden">
          {processSteps.map((step, index) => {
            const imgSrc =
              PROCESS_IMAGES[index] ?? "/projects/project-icon-4.png";
            const isImageBroken = Boolean(failedImages[index]);
            const FallbackIcon = FALLBACK_ICONS[index] ?? ShieldCheck;
            const showMobileArrow = index < processSteps.length - 1;

            return (
              <div
                key={step.step}
                className="flex min-w-0 flex-col items-center"
              >
                <div className="flex h-36 w-48 items-center justify-center overflow-hidden sm:h-40 sm:w-52">
                  {!isImageBroken ? (
                    <img
                      src={imgSrc}
                      alt={step.title}
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [index]: true,
                        }))
                      }
                      className="h-full w-full scale-105 object-contain object-center"
                    />
                  ) : (
                    <div className="relative flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-full border border-dashed border-slate-300 bg-white text-[#0B192C] shadow-xs">
                      <span className="absolute -top-2 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#E53922] text-[11px] font-bold text-white">
                        {step.step}
                      </span>
                      <FallbackIcon className="h-8 w-8 text-[#0B192C]" />
                      <span className="px-2 text-[11px] font-semibold">
                        {step.title}
                      </span>
                    </div>
                  )}
                </div>

                {showMobileArrow && (
                  <div className="mt-3 flex items-center justify-center sm:hidden">
                    <div className="rotate-90">
                      <RedCurvedArrow />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop 4-Step Flow with Red Curved Arrows */}
        <div className="hidden items-center justify-center text-center lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-3">
          {processSteps.map((step, index) => {
            const imgSrc =
              PROCESS_IMAGES[index] ?? "/projects/project-icon-4.png";
            const isImageBroken = Boolean(failedImages[index]);
            const FallbackIcon = FALLBACK_ICONS[index] ?? ShieldCheck;
            const showArrowAfter = index < processSteps.length - 1;

            return (
              <div key={step.step} className="contents">
                <div className="flex min-w-0 flex-col items-center">
                  <div className="flex h-40 w-52 items-center justify-center overflow-hidden">
                    {!isImageBroken ? (
                      <img
                        src={imgSrc}
                        alt={step.title}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [index]: true,
                          }))
                        }
                        className="h-full w-full scale-105 object-contain object-center"
                      />
                    ) : (
                      <div className="relative flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-full border border-dashed border-slate-300 bg-white text-[#0B192C] shadow-xs">
                        <span className="absolute -top-2 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#E53922] text-[11px] font-bold text-white">
                          {step.step}
                        </span>
                        <FallbackIcon className="h-8 w-8 text-[#0B192C]" />
                        <span className="px-2 text-[11px] font-semibold">
                          {step.title}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {showArrowAfter && (
                  <div className="-mt-6 flex items-center justify-center px-1">
                    <RedCurvedArrow />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type TestimonialItem = {
  quote: string;
  author: string;
  role: string;
  image: string;
  rating: number;
};

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Vestibulum mauris morbi porttitor sagittis aptent hendrerit for gravida senectus venenatis conubia mattis vestibulum. Proin vel vulputati clien cursus massa elementum diam varius torquent.",
    author: "Alva Edision",
    role: "REGULAR CUSTOMER",
    image: "/testi/testi-thumb.png",
    rating: 4.5,
  },
  {
    quote:
      "Roadly delivered our highway resurfacing ahead of schedule with clean drainage grading and durable asphalt finish across every lane.",
    author: "Ronald Richards",
    role: "PROJECT DIRECTOR",
    image: "/team/team1.png",
    rating: 5,
  },
  {
    quote:
      "From seal coating to line striping, their crew kept traffic disruptions minimal and communication clear throughout the entire contract.",
    author: "Saifur Rahman",
    role: "SITE MANAGER",
    image: "/team/team2.png",
    rating: 4.5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [bgBroken, setBgBroken] = useState(false);

  const current = TESTIMONIALS[activeIndex];
  const isPortraitBroken = Boolean(failedImages[activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="testimonials"
      className="relative isolate w-full scroll-mt-28 overflow-x-clip bg-[#0B192C] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-16"
    >
      {/* Section Background Image */}
      {!bgBroken && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src="/testi/testi-background.png"
            alt=""
            onError={() => setBgBroken(true)}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0B192C]/25" />
        </div>
      )}

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
        {/* Left Portrait with Ruler Accent */}
        <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[300px] lg:col-span-4 lg:mx-0">
          <img
            src="/testi/left-scroll.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-5 -left-4 hidden h-[88%] w-3 object-contain opacity-50 sm:block"
          />
          <div className="relative overflow-hidden border-t-4 border-[#1E3352] bg-[#11223A] shadow-2xl">
            {!isPortraitBroken ? (
              <img
                src={current.image}
                alt={current.author}
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [activeIndex]: true }))
                }
                className="h-[310px] w-full object-cover object-top sm:h-[370px]"
              />
            ) : (
              <div className="flex h-[310px] w-full items-center justify-center text-2xl font-bold text-white/70 sm:h-[370px]">
                {current.author
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
            )}
          </div>
        </div>

        {/* Center Feedback Content */}
        <div className="min-w-0 lg:col-span-7 lg:pl-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#13253E] px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-white/90 uppercase">
            <span className="h-px w-4 bg-[#E53922]" />
            CLIENT FEEDBACK
          </span>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            What Clients About Say
          </h2>

          <blockquote className="mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-base">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            <span className="text-base font-bold text-white">
              {current.author}
            </span>
            <img
              src="/testi/white-line.png"
              alt=""
              aria-hidden="true"
              className="h-0.5 w-6 object-contain opacity-75"
            />
            <span className="text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase">
              {current.role}
            </span>
          </div>

          {/* Rating Stars */}
          <div
            className="mt-4 flex items-center gap-1.5"
            aria-label={`${current.rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((starIndex) => {
              const isFull = current.rating >= starIndex;
              const isHalf = !isFull && current.rating >= starIndex - 0.5;

              return (
                <span
                  key={starIndex}
                  className="flex h-6 w-6 items-center justify-center bg-[#152844]"
                >
                  <img
                    src={
                      isHalf
                        ? "/testi/testi-half-star.png"
                        : "/testi/testi-star.png"
                    }
                    alt=""
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 object-contain ${
                      !isFull && !isHalf ? "opacity-35" : ""
                    }`}
                  />
                </span>
              );
            })}
          </div>
        </div>

        {/* Right Vertical Slider Controls with Top & Bottom Fade Lines */}
        <div className="relative flex items-center justify-center gap-4 before:hidden before:h-24 before:w-px before:bg-gradient-to-b before:from-transparent before:via-white/35 before:to-white/70 after:hidden after:h-24 after:w-px after:bg-gradient-to-t after:from-transparent after:via-white/35 after:to-white/70 lg:col-span-1 lg:flex-col lg:py-4 lg:before:block lg:after:block">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E53922] text-white shadow-md transition hover:bg-[#c92f1b]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#0B192C] shadow-md transition hover:bg-white/90"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
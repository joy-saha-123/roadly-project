import Link from "next/link";
import Image from "next/image";
import { Space_Grotesk } from "next/font/google";
import { ArrowUpRight, ChevronsRight } from "lucide-react";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const leftFeatures = [
  "Quality material",
  "Professional Worker",
  "120 Expert Engineer",
];

const rightFeatures = [
  "High Quality material",
  "Fast product Shipping",
  "24/7 Site Support",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate w-full scroll-mt-28 overflow-x-clip bg-white px-4 py-14 text-[#0B192C] sm:px-6 sm:py-20 lg:px-16"
      // Optional: place public/about-background.png and uncomment below if you add a dedicated image
      // style={{
      //   backgroundImage: "url('/about-background.png')",
      //   backgroundRepeat: "no-repeat",
      //   backgroundPosition: "right top",
      //   backgroundSize: "cover",
      // }}
    >
      {/* Subtle decorative backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#F8FAFC] via-white to-[#F4F6F9]"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="min-w-0 lg:col-span-6">
          <span
            className={`${grotesk.className} inline-flex items-center gap-2 rounded-full bg-[#F4F6F9] px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#E53922] uppercase`}
          >
            <span className="h-px w-4 bg-[#E53922]" aria-hidden="true" />
            ABOUT ROADLY
          </span>

          <h2
            className={`${grotesk.className} mt-4 text-2xl leading-tight font-bold tracking-tight text-[#0B192C] sm:text-4xl lg:text-[42px]`}
          >
            How Road Construction{" "}
            <span className="text-[#E53922]">Shapes Our Cities</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#64748B]">
            Reliable paving, durable asphalt surfaces, and experienced field
            crews built for municipal highways, commercial lots, and long-term
            infrastructure projects.
          </p>

          {/* Feature Card with Red Left Accent */}
          <div className="mt-7 border-l-4 border-[#E53922] bg-[#F4F6F9] px-4 py-5 text-[#0B192C] sm:px-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              <ul className="space-y-3">
                {leftFeatures.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <ChevronsRight className="h-4 w-4 shrink-0 text-[#E53922]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ul className="space-y-3">
                {rightFeatures.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <ChevronsRight className="h-4 w-4 shrink-0 text-[#E53922]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-[#E53922] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c92f1b]"
            >
              <span>Discover More</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Right Column: Main Image + Overlapping Truck + 55 Years Ribbon */}
        <div className="relative min-w-0 pb-2 lg:col-span-6 lg:pb-6">
          <div className="relative ml-auto aspect-[4/4.2] w-full max-w-md overflow-hidden bg-[#111827]">
            <Image
              src="/about-thumb.png"
              alt="Road roller working on asphalt"
              fill
              sizes="(min-width: 1024px) 448px, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Mobile Row / Desktop Overlapping Elements */}
          <div className="mt-4 flex items-center justify-between gap-4 sm:mt-0 sm:block">
            {/* Overlapping Truck Image */}
            <div className="relative h-28 w-40 shrink-0 overflow-hidden border-4 border-white bg-[#111827] shadow-xl sm:absolute sm:top-1/2 sm:left-0 sm:z-10 sm:h-44 sm:w-56 sm:-translate-y-1/2 lg:left-2">
              <Image
                src="/service-thumb-3.png"
                alt="Dump truck on road site"
                fill
                sizes="(min-width: 640px) 224px, 160px"
                className="object-cover object-center"
              />
            </div>

            {/* 55 Years Ribbon Badge */}
            <Image
              src="/55years.png"
              alt="55 Years of Experience"
              width={176}
              height={176}
              className="pointer-events-none h-auto w-28 shrink-0 object-contain sm:absolute sm:right-0 sm:-bottom-2 sm:z-20 sm:w-44"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
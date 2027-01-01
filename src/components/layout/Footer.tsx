"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { ChevronsRight } from "lucide-react";

type RecentNewsItem = {
  title: string;
  date: string;
  image: string;
  href: string;
};

const SERVICE_LINKS = [
  { label: "About Company", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Project", href: "/#projects" },
  { label: "Why Choose Us", href: "/#about" },
];

const RECENT_NEWS: RecentNewsItem[] = [
  {
    title: "How to add battery backup...",
    date: "Date : May 10, 2024",
    image: "/footer/footer-thumb1.png",
    href: "/#blogs",
  },
  {
    title: "How to add battery Low...",
    date: "Date : May 11, 2024",
    image: "/footer/footer-thumb2.png",
    href: "/#blogs",
  },
];

const SOCIAL_LINKS = [
  { label: "Facebook", icon: "/footer/facebook.png", href: "#facebook" },
  { label: "LinkedIn", icon: "/footer/lnk.png", href: "#linkedin" },
  { label: "Instagram", icon: "/footer/insta.png", href: "#instagram" },
  { label: "Pinterest", icon: "/footer/printest.png", href: "#pinterest" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "subscribed">("idle");
  const [bgBroken, setBgBroken] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative isolate w-full scroll-mt-28 overflow-x-clip bg-[#0B192C] pt-14 pb-7 text-white sm:pt-16"
    >
      {/* World-map footer background */}
      {!bgBroken && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src="/footer/background-footer.png"
            alt=""
            onError={() => setBgBroken(true)}
            className="h-full w-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-[#0B192C]/35" />
        </div>
      )}

      {/* Subtle decorative arcs & geometric grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 z-[1] h-72 w-72 rounded-full border-[32px] border-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-10 z-[1] hidden grid-cols-2 gap-1 opacity-20 sm:grid"
      >
        <span className="h-12 w-12 bg-[#1E3352]" />
        <span className="h-12 w-12 bg-transparent" />
        <span className="h-12 w-12 bg-transparent" />
        <span className="h-12 w-12 bg-[#1E3352]" />
      </div>

      {/* Bottom-right bulldozer footer shape */}
      <img
        src="/footer/div.footer-shape.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-10 z-[1] hidden w-32 object-contain opacity-90 lg:block xl:w-40"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="min-w-0 lg:col-span-3">
            <Link href="/#home" className="inline-flex items-center gap-2.5">
              <img
                src="/footer/footer-logo.png"
                alt="Roadly logo"
                className="h-9 w-auto object-contain"
              />
              <span className="text-2xl font-bold tracking-tight text-white">
                Road<span className="text-[#E53922]">ly</span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Evolve professional intellectual capital from fantastic shop! Great
              selection fair profesio need and clean develop
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] transition hover:border-[#E53922] hover:bg-[#E53922]"
                >
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-4 w-4 object-contain brightness-0 invert"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Our Services Column */}
          <div className="min-w-0 lg:col-span-2">
            <h3 className="text-base font-bold text-white">Our Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 transition hover:text-[#E53922]"
                  >
                    <ChevronsRight className="h-3.5 w-3.5 shrink-0 text-white/45" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent News Column */}
          <div className="min-w-0 lg:col-span-4">
            <h3 className="text-base font-bold text-white">Recent News</h3>
            <div className="mt-5 space-y-4">
              {RECENT_NEWS.map((post) => (
                <Link
                  key={post.title}
                  href={post.href}
                  className="group flex items-center gap-3.5"
                >
                  <div className="h-14 w-16 shrink-0 overflow-hidden bg-[#13253E]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white transition group-hover:text-[#E53922]">
                      {post.title}
                    </p>
                    <p className="mt-1 text-xs text-white/55">{post.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info / Newsletter Column */}
          <div className="min-w-0 lg:col-span-3">
            <h3 className="text-base font-bold text-white">Contact Info</h3>
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              Subscribe our newsletter to get our latest Update &amp; news
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Enter your email"
                aria-label="Email address for newsletter"
                className="w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#E53922] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full cursor-pointer bg-[#E53922] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c92f1b]"
              >
                Subscribe Now
              </button>
              {status === "subscribed" && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-xs text-emerald-400"
                >
                  Subscription recorded for updates.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/60 sm:mt-14">
          Copyright ©2024 Roadly. All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MapPin,
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  Globe,
} from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "HOME",
    href: "/",
    children: [
      { label: "Home Main", href: "/" },
      { label: "Highway Paving", href: "/#services" },
    ],
  },
  { label: "ABOUT US", href: "/#about" },
  { label: "SERVICE", href: "/#services" },
  {
    label: "PAGES",
    href: "/#projects",
    children: [
      { label: "Projects", href: "/#projects" },
      { label: "Work Process", href: "/#process" },
      { label: "Team", href: "/#team" },
    ],
  },
  {
    label: "BLOG",
    href: "/#blogs",
    children: [
      { label: "News & Blogs", href: "/#blogs" },
      { label: "Testimonials", href: "/#testimonials" },
    ],
  },
  { label: "CONTACT", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header id="sticky-header" className="sticky top-0 z-50 w-full shadow-md">
      <div className="mx-auto flex max-w-[1440px] items-stretch overflow-x-clip bg-[#0B192C]">
        {/* Left Red Brand Block */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="relative flex shrink-0 items-center gap-2.5 overflow-hidden bg-[#E53922] px-4 py-3.5 text-white sm:px-7 lg:w-[260px] lg:justify-center lg:py-4"
        >
          {/* Subtle dashed road curves */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -left-2 h-28 w-28 text-white/35"
            viewBox="0 0 120 120"
            fill="none"
          >
            <path
              d="M-10 22 C 25 22, 22 65, 58 65 C 82 65, 92 48, 118 42"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M-14 8 C 35 8, 34 50, 68 50 C 90 50, 102 36, 124 28"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Roadly Triangle Arrow Logo */}
          <svg
            className="relative z-10 h-8 w-9 shrink-0 sm:h-10 sm:w-11"
            viewBox="0 0 52 46"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M26 4L47 40H29L26 34L23 40H5L26 4Z"
              stroke="white"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M15 26H33M29 21L35 26L29 31"
              stroke="white"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="relative z-10 text-xl font-bold tracking-tight sm:text-3xl">
            Roadly
          </span>
        </Link>

        {/* Right Topbar + Main Nav */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Red Info Bar */}
          <div className="hidden items-center justify-between gap-4 bg-[#E53922] px-5 py-2 text-xs font-medium text-white md:flex lg:px-8">
            <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-1 xl:gap-7">
              <a
                href="tel:1-414-425-5353"
                className="flex items-center gap-2 whitespace-nowrap transition hover:opacity-85"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span>1-414-425-5353</span>
              </a>
              <span className="flex min-w-0 items-center gap-2 truncate">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  11251 W. Forest Home Ave. Franklin, WI 53132
                </span>
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="text-[11px] tracking-wide whitespace-nowrap text-white/95">
                Follow Us
              </span>
              <span className="hidden h-px w-8 bg-white/45 xl:block" />
              <div className="flex items-center gap-1.5">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/60 text-xs font-semibold transition hover:bg-white hover:text-[#E53922]"
                >
                  f
                </a>
                <a
                  href="#social"
                  aria-label="Website"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/60 transition hover:bg-white hover:text-[#E53922]"
                >
                  <Globe className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/60 text-[11px] font-bold transition hover:bg-white hover:text-[#E53922]"
                >
                  in
                </a>
              </div>
            </div>
          </div>

          {/* Dark Navy Navigation Bar */}
          <div className="flex min-w-0 flex-1 items-center justify-between bg-[#0B192C] pl-3 text-white sm:pl-5 lg:pl-8">
            <nav
              aria-label="Primary"
              className="hidden min-w-0 items-center gap-5 py-2.5 lg:flex xl:gap-7"
            >
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="group relative shrink-0">
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 py-2 text-xs font-semibold tracking-[0.08em] whitespace-nowrap text-white/90 transition hover:text-[#E53922]"
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                    )}
                  </Link>

                  {item.children && (
                    <div className="invisible absolute top-full left-0 z-50 pt-1 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <div className="min-w-44 rounded border border-white/10 bg-[#0B192C] py-2 shadow-xl">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-4 py-2 text-xs text-white/85 transition hover:bg-white/5 hover:text-[#E53922]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-2 self-stretch sm:gap-3">
              <Link
                href="/#contact"
                className="inline-flex h-full items-center gap-1.5 bg-[#E53922] px-3.5 py-3 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-[#c92f1b] sm:gap-2 sm:px-5 sm:text-sm lg:px-7"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                aria-expanded={mobileOpen}
                className="mr-2.5 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded border border-white/15 text-white transition hover:bg-white/10 sm:mr-3 lg:hidden"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-[#0B192C] px-4 py-4 text-white sm:px-5 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="border-b border-white/5 pb-2 last:border-b-0"
              >
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 text-xs font-semibold tracking-wider text-white/90 hover:text-[#E53922]"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mt-1 flex flex-col gap-1 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-1 text-xs text-white/70 hover:text-[#E53922]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="mt-2 flex flex-wrap items-center gap-4 border-t border-white/10 pt-3 text-xs text-white/75 md:hidden">
              <a
                href="tel:1-414-425-5353"
                className="flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#E53922]" />
                <span>1-414-425-5353</span>
              </a>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E53922]" />
                <span>Franklin, WI 53132</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
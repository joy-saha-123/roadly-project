"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";

const SERVICE_OPTIONS = [
  "Highway Paving & Resurfacing",
  "Site Grading & Preparation",
  "Asphalt Seal Coating",
  "Drainage & Line Striping",
];

export default function CtaBanner() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleOpen = () => {
    setSubmitted(false);
    setOpen(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="appointment"
      className="relative isolate w-full scroll-mt-28 overflow-x-clip bg-[#E53922] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-16"
    >
      {/* Background Roadwork Image */}
      <img
        src="/hero.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-25 mix-blend-multiply"
      />

      {/* Red Tint Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[#E53922]/75"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-xs">
            <span className="h-px w-4 bg-white/80" />
            NEED ANY HELP
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Need Road services
          </h2>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 bg-white px-7 py-3.5 text-sm font-semibold text-[#E53922] shadow-md transition hover:bg-[#0B192C] hover:text-white sm:w-auto sm:py-4"
        >
          <span>Make Appointment</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" />
        </button>
      </div>

      {/* Appointment Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-sm border border-white/10 bg-[#0B192C] p-6 text-white shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close appointment modal"
              className="absolute top-4 right-4 cursor-pointer text-white/70 transition hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <>
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#E53922] uppercase">
                  Site Inspection
                </span>
                <h3
                  id="appointment-modal-title"
                  className="mt-3 pr-8 text-xl font-bold sm:text-2xl"
                >
                  Book a Road Service Appointment
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Share your project details and our engineering team will follow
                  up to schedule a visit.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/80">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E53922] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-white/80">
                        Phone or Email
                      </label>
                      <input
                        type="text"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E53922] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-white/80">
                        Service Type
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full border border-white/15 bg-[#122540] px-3.5 py-2.5 text-sm text-white focus:border-[#E53922] focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/80">
                      Location / Notes
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Road length, site area, or preferred date..."
                      className="w-full border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E53922] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <Link
                      href="/#contact"
                      onClick={() => setOpen(false)}
                      className="text-xs text-white/65 underline underline-offset-4 hover:text-white"
                    >
                      Go to contact footer
                    </Link>

                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 bg-[#E53922] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c92f1b]"
                    >
                      <span>Confirm Request</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-400" />
                <h3
                  id="appointment-modal-title"
                  className="mt-3 text-xl font-bold"
                >
                  Appointment Request Received
                </h3>
                <p className="mt-2 text-sm text-white/75">
                  Thanks, <span className="font-semibold text-white">{name}</span>.
                  We noted your request for{" "}
                  <span className="font-semibold text-white">{service}</span> and
                  will reach out via{" "}
                  <span className="font-semibold text-white">{phone}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setName("");
                    setPhone("");
                    setNotes("");
                    setSubmitted(false);
                    setOpen(false);
                  }}
                  className="mt-6 inline-flex cursor-pointer items-center justify-center bg-[#E53922] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c92f1b]"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
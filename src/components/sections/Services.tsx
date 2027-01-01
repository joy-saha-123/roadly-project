import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/siteData";

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-28 w-full overflow-x-clip bg-[#F4F6F9] px-4 py-14 text-[#0B192C] sm:px-6 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#E53922] uppercase shadow-xs">
            <span className="h-px w-4 bg-[#E53922]" />
            OUR SERVICES
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-4xl lg:text-[42px]">
            Our Awesome Services
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {servicesData.slice(0, 3).map((service, idx) => (
            <article
              key={service.title}
              className={`group flex h-full min-w-0 flex-col justify-between bg-white px-5 pt-6 pb-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:px-7 sm:pt-8 sm:pb-7 ${
                idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="min-w-0">
                <h3 className="text-xl font-bold tracking-tight text-[#0B192C] sm:text-[22px]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748B] break-words sm:mt-3.5">
                  {service.description}
                </p>

                <Link
                  href="/#contact"
                  className="mt-5 inline-flex items-center gap-3 text-sm font-medium text-[#0B192C] transition hover:text-[#E53922] sm:mt-6"
                >
                  <span>Read More</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F6F9] transition group-hover:bg-[#E53922]">
                    <ArrowUpRight className="h-4 w-4 text-[#E53922] transition group-hover:text-white" />
                  </span>
                </Link>
              </div>

              {/* Thumbnail + Overlapping Ribbon */}
              <div className="relative mt-6">
                <div className="relative overflow-hidden bg-[#0B192C]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="aspect-[16/10] w-full object-cover object-center transition duration-300 group-hover:scale-105 lg:h-52 lg:aspect-auto"
                  />
                </div>

                {service.icon && (
                  <img
                    src={service.icon}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-4 right-0 z-20 h-14 w-auto object-contain sm:h-16 lg:h-20"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
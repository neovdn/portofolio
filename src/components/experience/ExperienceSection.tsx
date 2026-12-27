import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { experiences, projects } from "@/data/portfolioData";
import { Experience } from "@/types";
import { cn } from "@/lib/utils";
import { RiseIn } from "@/components/ui/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "03/2026 – Present" menjadi "Mar 2026 to present" */
function readablePeriod(period: string) {
  return period
    .replace(/(\d{2})\/(\d{4})/g, (_, month, year) => `${MONTHS[Number(month) - 1]} ${year}`)
    .replace(" – ", " to ")
    .replace("Present", "present");
}

function Logo({ exp, className }: { exp: Experience; className?: string }) {
  if (!exp.logo) return null;
  return (
    <div className={cn("relative shrink-0 overflow-hidden rounded-2xl bg-white", className)}>
      <Image
        src={exp.logo}
        alt=""
        fill
        sizes="160px"
        className={cn("object-contain", exp.logoFill ? "scale-[1.04]" : "p-2")}
      />
    </div>
  );
}

function CurrentRole({ exp }: { exp: Experience }) {
  const project = projects.find((p) => p.slug === exp.projectSlug);

  return (
    <RiseIn as="article" className="relative flex flex-col overflow-hidden rounded-3xl bg-[#111111] p-7 text-[#F5F5F3] lg:p-9">
      <div className="flex items-center gap-4">
        <Logo exp={exp} className="h-16 w-16" />
        <p className="text-base leading-snug text-[#C9C9C6]">
          <span className="block font-medium text-[#F5F5F3]">{exp.company}</span>
          {readablePeriod(exp.period)}
        </p>
      </div>
      <h3 className="mt-6 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] lg:text-[2.5rem]">
        {exp.role}
      </h3>
      <div className="mt-4 max-w-[34rem] space-y-3 text-base leading-relaxed text-[#D9D9D6]">
        {exp.highlights.map((highlight) => (
          <p key={highlight}>{highlight}</p>
        ))}
      </div>

      {/* Bukti kerjanya langsung menempel di kartunya */}
      {project && (
        <Link href={`/work/${project.slug}`} className="group mt-auto block pt-8">
          <span className="text-[15px] font-medium underline decoration-[#F5F5F3]/40 underline-offset-[6px] transition-colors group-hover:decoration-[#F5F5F3]">
            One of the client projects: {project.title}
          </span>
          <div className="relative -mb-7 mt-5 aspect-[2.6/1] overflow-hidden rounded-t-xl transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transform-none lg:-mb-9">
            <Image
              src={project.coverImage}
              alt=""
              fill
              sizes="(max-width: 1023px) 90vw, 560px"
              className="object-cover object-top"
            />
          </div>
        </Link>
      )}
    </RiseIn>
  );
}

/** Semua pekerjaan muat dalam satu layar: yang sekarang di kiri, yang lalu dibuka satu per satu. */
export function ExperienceSection() {
  const [current, ...past] = experiences;

  return (
    <section id="experience" className="px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Experience" />
        <div className="grid gap-4 lg:min-h-[35rem] lg:grid-cols-2">
          <CurrentRole exp={current} />

          <div className="flex flex-col gap-4">
            {past.map((exp, i) => (
              <RiseIn
                as="details"
                key={exp.id}
                name="experience"
                open={i === 0}
                style={{ backgroundColor: exp.tint }}
                className="group rounded-3xl text-[#111111] open:lg:grow"
              >
                <summary className="flex min-h-24 cursor-pointer list-none items-center gap-4 rounded-3xl p-5 pr-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#111111] lg:p-6 [&::-webkit-details-marker]:hidden">
                  <Logo exp={exp} className="h-20 w-20" />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em] lg:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-[15px] leading-snug text-[#3A3A38]">
                      {exp.company}, {readablePeriod(exp.period)}
                    </p>
                  </div>
                  <Plus
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  />
                </summary>
                <ul className="space-y-2.5 px-5 pb-6 text-base leading-relaxed text-[#2E2E2C] lg:pl-30 lg:pr-10">
                  {exp.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </RiseIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

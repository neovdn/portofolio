import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { Project } from "@/types";
import { CaseStudyGallery } from "./CaseStudyGallery";

interface CaseStudyLayoutProps {
  project: Project;
  nextProject?: Project;
}

const PAGE_BG = "#F5F5F3";
const DEFAULT_TINT = "#EAEAE6";

const linkClass =
  "inline-flex h-12 items-center rounded-full px-5 text-[15px] font-medium text-[#111111] underline decoration-[#111111]/30 underline-offset-[6px] transition-colors hover:decoration-[#111111] active:text-[#444444]";
const primaryClass =
  "inline-flex h-12 items-center rounded-full bg-[#111111] px-6 text-[15px] font-medium text-[#F5F5F3] transition-colors hover:bg-[#333333] active:bg-[#000000]";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#111111] lg:text-4xl">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

const bodyClass = "text-lg leading-relaxed text-[#333333]";

export function CaseStudyLayout({ project, nextProject }: CaseStudyLayoutProps) {
  const { caseStudy } = project;
  const tint = project.tint ?? DEFAULT_TINT;
  const images = project.images?.length ? project.images : [project.coverImage];

  return (
    <article className="text-[#111111]">
      {/* Warna project berhenti di tengah screenshot, jadi gambarnya menjembatani header dan isi */}
      <header
        style={{
          backgroundImage: `linear-gradient(to bottom, ${tint} calc(100% - clamp(8rem, 24vw, 18rem)), ${PAGE_BG} 0)`,
        }}
        className="overflow-x-clip px-6 pt-24 sm:px-10 lg:pt-32"
      >
        <div className="mx-auto max-w-5xl">
          <Link
            href="/#work"
            className="group -ml-1 inline-flex h-11 items-center gap-2 px-1 text-[15px] font-medium text-[#3A3A38] transition-colors hover:text-[#111111]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transform-none"
            />
            Back to work
          </Link>
          <h1 className="mt-4 text-[clamp(2.5rem,8vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-[#333333] lg:text-xl lg:leading-relaxed">
            {project.summary}
          </p>
          <div className="mb-10 mt-7 flex flex-wrap items-center gap-3 lg:mb-12">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={primaryClass}>
                Open live site
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={project.liveUrl ? linkClass : primaryClass}
              >
                View source
              </a>
            )}
          </div>
          <CaseStudyGallery title={project.title} images={images} />
        </div>
      </header>

      <div className="px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto grid max-w-5xl gap-14 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
          <aside className="lg:order-last">
            <dl className="grid grid-cols-[auto_1fr] gap-10 text-[15px] leading-relaxed lg:sticky lg:top-28 lg:grid-cols-1 lg:gap-6">
              <div>
                <dt className="text-[#5C5C5A]">Year</dt>
                <dd className="mt-1 tabular-nums">{project.year.replace(" - ", " to ")}</dd>
              </div>
              <div>
                <dt className="text-[#5C5C5A]">Built with</dt>
                <dd className="mt-1">
                  <ul className="flex flex-wrap gap-x-4 lg:block">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>

          <div className="space-y-16 lg:space-y-20">
            <Section title="The problem">
              <p className={bodyClass}>{caseStudy.problem}</p>
            </Section>

            <Section title="What I built">
              <p className={bodyClass}>{caseStudy.solution}</p>
              <p className={`mt-4 ${bodyClass}`}>{caseStudy.myRole}</p>
            </Section>

            <Section title="What it does">
              <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {caseStudy.keyFeatures.map((feature) => (
                  <li key={feature.title}>
                    <h3 className="text-lg font-semibold tracking-[-0.015em]">{feature.title}</h3>
                    <p className="mt-1.5 text-base leading-relaxed text-[#444444]">
                      {feature.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>

            {caseStudy.architecture && (
              <Section title="How it fits together">
                <p className={bodyClass}>{caseStudy.architecture.summary}</p>
                {/* Lapisan sistem digambar bertumpuk, dari yang dilihat pengguna sampai database */}
                <ol className="mt-8">
                  {caseStudy.architecture.components.map((part, i, all) => {
                    const last = i === all.length - 1;
                    return (
                      <li
                        key={part.name}
                        style={{
                          backgroundColor: last
                            ? "#111111"
                            : `color-mix(in srgb, ${tint} ${45 + i * 27}%, #FFFFFF)`,
                        }}
                        className={`relative rounded-3xl px-6 pt-6 shadow-[0_-10px_24px_-18px_rgba(17,17,17,0.45)] sm:px-8 ${
                          last ? "pb-7 text-[#F5F5F3]" : "pb-12"
                        } ${i > 0 ? "-mt-6" : ""}`}
                      >
                        <p className={`text-[15px] ${last ? "text-[#C9C9C6]" : "text-[#444444]"}`}>
                          {part.layer}
                        </p>
                        <h3 className="mt-0.5 text-xl font-semibold tracking-[-0.02em]">
                          {part.name}
                        </h3>
                        <p
                          className={`mt-1.5 text-base leading-relaxed ${
                            last ? "text-[#C9C9C6]" : "text-[#3A3A38]"
                          }`}
                        >
                          {part.description}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </Section>
            )}

            {caseStudy.agenticWorkflow && (
              <Section title={caseStudy.agenticWorkflow.title}>
                <p className={bodyClass}>{caseStudy.agenticWorkflow.description}</p>
                <ol className="mt-7 space-y-6">
                  {caseStudy.agenticWorkflow.steps.map((step, i) => (
                    <li key={step.label} className="flex gap-5">
                      <span
                        style={{ backgroundColor: tint }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-semibold tabular-nums"
                      >
                        {i + 1}
                      </span>
                      <div className="pt-1.5">
                        <h3 className="text-lg font-semibold tracking-[-0.015em]">{step.label}</h3>
                        <p className="mt-1 text-base leading-relaxed text-[#444444]">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Section>
            )}

            <Section title="Decisions along the way">
              <div className="border-t border-[#111111]/15">
                {caseStudy.technicalDecisions.map((item) => (
                  <details key={item.decision} className="group border-b border-[#111111]/15">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium tracking-[-0.01em] transition-colors hover:text-[#444444] [&::-webkit-details-marker]:hidden">
                      {item.decision}
                      <Plus
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-[#5C5C5A] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                      />
                    </summary>
                    <p className="max-w-[36rem] pb-6 text-base leading-relaxed text-[#444444]">
                      {item.reason}
                    </p>
                  </details>
                ))}
              </div>
            </Section>

            {caseStudy.researchOrConference && (
              <Section title="The paper">
                <p className="text-lg font-semibold tracking-[-0.015em]">
                  {caseStudy.researchOrConference.title}
                </p>
                <p className="mt-1 text-[15px] text-[#5C5C5A]">
                  {caseStudy.researchOrConference.venue}
                </p>
                <p className={`mt-3 ${bodyClass}`}>{caseStudy.researchOrConference.summary}</p>
              </Section>
            )}

            <Section title="Where it ended up">
              <p className="text-2xl font-medium leading-snug tracking-[-0.02em] lg:text-[1.75rem]">
                {caseStudy.outcome}
              </p>
            </Section>
          </div>
        </div>
      </div>

      {nextProject && (
        <Link
          href={`/work/${nextProject.slug}`}
          style={{ backgroundColor: nextProject.tint ?? DEFAULT_TINT }}
          className="group block overflow-hidden px-6 pt-14 sm:px-10 lg:pt-20"
        >
          <div className="mx-auto max-w-5xl">
            <p className="text-base text-[#3A3A38]">Next project</p>
            <h2 className="mt-1 text-4xl font-semibold tracking-[-0.035em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors group-hover:decoration-[#111111] sm:text-5xl">
              {nextProject.title}
            </h2>
            <div className="relative mt-10 aspect-[3/1] overflow-hidden rounded-t-2xl bg-white shadow-[0_0_50px_-16px_rgba(17,17,17,0.4)] transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transform-none">
              <Image
                src={nextProject.coverImage}
                alt=""
                fill
                sizes="(max-width: 1100px) 92vw, 1024px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Link>
      )}
    </article>
  );
}

import React from "react";
import { GithubData } from "@/types";
import { RiseIn } from "@/components/ui/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContributionGrid } from "./ContributionGrid";

function lastPush(date?: string) {
  if (!date) return null;
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

export function GithubSection({ data }: { data: GithubData }) {
  const { weeks } = data.contributionCalendar;

  return (
    <section id="github" className="px-6 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="On GitHub">
          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-[15px] font-medium text-[#111111] underline decoration-[#111111]/30 underline-offset-[6px] transition-colors hover:decoration-[#111111] active:text-[#444444]"
          >
            github.com/{data.username}
          </a>
        </SectionHeading>

        <ul className="grid gap-10 lg:grid-cols-3 lg:gap-10">
          {data.featuredRepos.map((repo) => {
            const pushed = lastPush(repo.pushedAt);
            return (
              <RiseIn as="li" key={repo.name}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#111111] underline decoration-transparent underline-offset-[6px] transition-colors group-hover:decoration-[#111111] group-active:text-[#444444]">
                    {repo.name}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#333333]">
                    {repo.description}
                  </p>
                  <p className="mt-3 text-[15px] text-[#5C5C5A]">
                    {repo.language}
                    {pushed && `, last updated ${pushed}`}
                  </p>
                </a>
              </RiseIn>
            );
          })}
        </ul>

        {/* Kalender hanya ada kalau token valid. Tanpa data, lebih baik tidak tampil */}
        {weeks.length > 0 && (
          <div className="mt-14">
            <ContributionGrid weeks={weeks} totalContributions={data.totalContributions} />
          </div>
        )}
      </div>
    </section>
  );
}

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";

interface ProjectIndexProps {
  projects: Project[];
  /** Tingkat heading mengikuti halaman tempat daftar ini dipakai */
  heading?: "h2" | "h3";
}

/** Daftar project: gambar menempel ke teksnya supaya satu baris terbaca sekali pandang. */
export function ProjectIndex({ projects, heading: Heading = "h3" }: ProjectIndexProps) {
  return (
    <ul className="space-y-10 lg:space-y-12">
      {projects.map((project) => (
        <li key={project.id}>
          <Link
            href={`/work/${project.slug}`}
            className="group flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8"
          >
            <div
              style={{ backgroundColor: project.tint }}
              className="shrink-0 overflow-hidden rounded-2xl p-4 sm:w-[17rem] lg:w-[23rem] lg:p-6"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-white shadow-[0_16px_32px_-16px_rgba(17,17,17,0.4)] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03] motion-reduce:transform-none">
                <Image
                  src={project.coverImage}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 90vw, 340px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="min-w-0">
              <Heading className="text-2xl font-semibold tracking-[-0.03em] text-[#111111] underline decoration-transparent underline-offset-[6px] transition-colors group-hover:decoration-[#111111] group-active:text-[#444444] lg:text-3xl">
                {project.title}
              </Heading>
              <p className="mt-2 max-w-[30rem] text-base leading-relaxed text-[#333333] lg:text-[17px]">
                {project.summary}
              </p>
              <p className="mt-3 text-[15px] tabular-nums text-[#5C5C5A]">
                {project.year.replace(" - ", " to ")}, {project.technologies.slice(0, 3).join(", ")}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

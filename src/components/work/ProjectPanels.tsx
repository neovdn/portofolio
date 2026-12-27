"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

const ease = "duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

/**
 * Panel berwarna yang saling berebut lebar: yang ditunjuk melebar dan screenshot-nya
 * bangun dari posisi miring. Di HP semua panel bertumpuk dan terbuka.
 */
export function ProjectPanels({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);

  return (
    <ul className="flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
      {projects.map((project, i) => {
        const open = i === active;
        // Aplikasi HP punya screenshot tegak yang lebih bercerita daripada sampulnya
        const phone = project.images?.find((src) => src.includes("_phone"));

        return (
          <li
            key={project.id}
            style={{ backgroundColor: project.tint }}
            className={cn(
              "relative h-[27rem] overflow-hidden rounded-3xl transition-[flex-grow] lg:h-auto lg:min-w-0 lg:basis-0",
              ease,
              open ? "lg:grow-[2.3]" : "lg:grow"
            )}
          >
            <Link
              href={`/work/${project.slug}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group absolute inset-0 rounded-3xl p-7 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#111111] lg:p-8"
            >
              <h3 className="max-w-[15rem] text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111111] underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-[#111111] xl:text-[2rem]">
                {project.title}
              </h3>
              <p
                className={cn(
                  "mt-3 max-w-[15rem] text-base leading-relaxed text-[#333333] transition-opacity",
                  ease,
                  phone ? "lg:w-[15rem]" : "sm:max-w-[22rem] lg:w-[19rem]",
                  open ? "lg:opacity-100 lg:delay-150" : "lg:opacity-0"
                )}
              >
                {project.summary}
              </p>

              <div
                className={cn(
                  "absolute [perspective:1100px] transition-[left,top]",
                  ease,
                  phone
                    ? cn(
                        "left-[calc(100%-10rem)] top-48 w-52 sm:left-[calc(100%-17rem)] sm:top-10 lg:w-60",
                        open
                          ? "lg:left-[calc(100%-18rem)] lg:top-52 xl:top-10"
                          : "lg:left-8 lg:top-52"
                      )
                    : cn(
                        "left-7 top-52 w-[36rem] lg:left-8 lg:w-[44rem]",
                        open ? "lg:top-48" : "lg:top-60"
                      )
                )}
              >
                <div
                  className={cn(
                    "relative origin-top-left overflow-hidden bg-white shadow-[0_30px_60px_-20px_rgba(17,17,17,0.45)] transition-transform",
                    ease,
                    phone ? "aspect-[786/1638] rounded-[1.75rem]" : "aspect-[16/9] rounded-xl",
                    open
                      ? "lg:transform-none"
                      : "lg:[transform:rotateX(14deg)_rotateY(-24deg)_rotateZ(4deg)]"
                  )}
                >
                  <Image
                    src={phone ?? project.coverImage}
                    alt=""
                    fill
                    sizes={phone ? "240px" : "704px"}
                    className="object-cover object-left-top"
                  />
                </div>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

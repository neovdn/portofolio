"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { Project } from "@/types";
import { useMobileMotion } from "@/lib/mobileMotion";
import { cn } from "@/lib/utils";

const ease = "duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

function Panel({
  index,
  count,
  progress,
  tint,
  className,
  children,
}: {
  index: number;
  count: number;
  progress: MotionValue<number>;
  tint?: string;
  className: string;
  children: React.ReactNode;
}) {
  const on = useMobileMotion();
  // Jarak panel ini dari yang sedang di tengah: -1 sudah lewat, 0 di tengah, 1 berikutnya
  const offset = (p: number) => (on ? Math.max(-1, Math.min(1, index - p * (count - 1))) : 0);
  const rotateY = useTransform(progress, (p) => offset(p) * 38);
  const scale = useTransform(progress, (p) => 1 - Math.abs(offset(p)) * 0.08);
  // Berporos di sisi yang dekat ke tengah, supaya panel tetangga tetap mengintip
  const transformOrigin = useTransform(progress, (p) => `${50 - offset(p) * 50}% 50%`);

  return (
    <motion.li
      style={{ backgroundColor: tint, rotateY, scale, transformOrigin, transformPerspective: on ? 900 : 0 }}
      className={className}
    >
      {children}
    </motion.li>
  );
}

/**
 * Panel berwarna yang saling berebut lebar: yang ditunjuk melebar dan screenshot-nya
 * bangun dari posisi miring. Di HP panelnya digeser ke samping dan berputar seperti roda.
 */
export function ProjectPanels({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollXProgress } = useScroll({ container: listRef, axis: "x" });

  return (
    <ul
      ref={listRef}
      className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 py-5 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:h-[34rem] lg:gap-4 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden"
    >
      {projects.map((project, i) => {
        const open = i === active;
        // Aplikasi HP punya screenshot tegak yang lebih bercerita daripada sampulnya
        const phone = project.images?.find((src) => src.includes("_phone"));

        return (
          <Panel
            key={project.id}
            index={i}
            count={projects.length}
            progress={scrollXProgress}
            tint={project.tint}
            className={cn(
              "relative h-[clamp(27rem,62svh,36rem)] w-[78vw] max-w-[25rem] shrink-0 snap-center overflow-hidden rounded-3xl transition-[flex-grow] lg:h-auto lg:w-auto lg:max-w-none lg:shrink lg:min-w-0 lg:basis-0",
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
                        "left-[calc(100%-10rem)] top-48 w-52 lg:w-60",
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
          </Panel>
        );
      })}
    </ul>
  );
}

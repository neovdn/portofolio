"use client";

import React, { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform, Variants } from "framer-motion";
import { Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { GitHubIcon, LinkedInIcon, InstagramIcon } from "@/components/ui/Icons";
import { usePinned, useScrub } from "@/lib/mobileMotion";
import { BlackHole } from "./BlackHole";

const ease = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const socials = [
  { label: "GitHub", href: personalInfo.socials.github, icon: GitHubIcon },
  { label: "LinkedIn", href: personalInfo.socials.linkedin, icon: LinkedInIcon },
  { label: "Instagram", href: personalInfo.socials.instagram, icon: InstagramIcon },
  { label: "Email", href: personalInfo.socials.email, icon: Mail },
];

/** Di HP isi hero tertarik memanjang ke dalam black hole, yang paling dekat lebih dulu. */
function Pulled({
  progress,
  order,
  children,
}: {
  progress: MotionValue<number>;
  order: number;
  children: React.ReactNode;
}) {
  const pinned = usePinned();
  const range = [0.02 + order * 0.05, 0.36 + order * 0.05];
  const mid = (range[0] + range[1]) / 2;
  const y = useTransform(progress, range, ["0lvh", pinned ? `${-30 - order * 6}lvh` : "0lvh"]);
  const scaleX = useTransform(progress, range, [1, pinned ? 0.03 : 1]);
  const scaleY = useTransform(progress, [range[0], mid, range[1]], pinned ? [1, 1.5, 0.5] : [1, 1, 1]);
  const opacity = useScrub(progress, [mid, range[1]], [1, pinned ? 0 : 1]);

  return (
    // Titik tariknya di tengah layar, sejajar dengan pusat black hole
    <motion.div
      style={{ y, scaleX, scaleY, opacity, transformOrigin: "calc(50vw - 1.5rem) 50%" }}
    >
      {children}
    </motion.div>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const pinned = usePinned();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const dark = useScrub(scrollYProgress, [0.6, 0.74], [0, pinned ? 1 : 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative isolate overflow-x-clip lg:flex lg:min-h-[max(100svh,640px)] lg:items-center pinned:h-[215lvh]"
    >
      {/* Di desktop pembungkus ini tidak ada artinya; di HP ia menahan layar selama menyelam */}
      <div className="lg:contents pinned:sticky pinned:top-0 pinned:flex pinned:h-lvh pinned:flex-col pinned:justify-end pinned:overflow-clip">
        <BlackHole className="relative h-[56svh] min-h-[340px] lg:absolute lg:inset-0 lg:h-auto pinned:absolute pinned:inset-0 pinned:h-auto" />

        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="pointer-events-none relative mx-auto w-full max-w-[86rem] px-6 pb-16 sm:px-10 lg:px-12 lg:pb-0 pinned:pb-[calc(100lvh-100svh+1.5rem)]"
        >
          <div className="pointer-events-auto lg:max-w-[42%]">
            <Pulled progress={scrollYProgress} order={0}>
              <motion.h1
                variants={item}
                className="text-[clamp(2.75rem,12vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#111111] lg:text-[clamp(3.75rem,6.4vw,6.25rem)]"
              >
                Bernhardth
                <br />
                Neo Videan
              </motion.h1>
            </Pulled>

            <Pulled progress={scrollYProgress} order={1}>
              <motion.p
                variants={item}
                className="mt-6 max-w-[24rem] text-lg leading-relaxed text-[#444444] lg:mt-8 lg:text-xl"
              >
                Full-stack developer in Indonesia. I build web apps, mobile apps, and
                AI agents.
              </motion.p>
            </Pulled>

            <Pulled progress={scrollYProgress} order={2}>
              <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3 lg:mt-10">
                <a
                  href="#work"
                  className="inline-flex h-12 items-center rounded-full bg-[#111111] px-6 text-[15px] font-medium text-[#F5F5F3] transition-colors hover:bg-[#333333] active:bg-[#000000]"
                >
                  See my work
                </a>
                <a
                  href="/documents/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center rounded-full px-5 text-[15px] font-medium text-[#111111] underline decoration-[#B5B5B2] underline-offset-[6px] transition-colors hover:decoration-[#111111] active:text-[#444444]"
                >
                  Open CV (PDF)
                </a>
              </motion.div>
            </Pulled>

            <Pulled progress={scrollYProgress} order={3}>
              <motion.ul variants={item} className="-ml-3 mt-6 flex items-center gap-1 lg:mt-12">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(href.startsWith("mailto:")
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      className="flex h-11 w-11 items-center justify-center rounded-full text-[#5C5C5A] transition-colors hover:bg-[#E6E6E2] hover:text-[#111111] active:bg-[#DADAD5]"
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </motion.ul>
            </Pulled>
          </div>
        </motion.div>
        <motion.div
          aria-hidden="true"
          style={{ opacity: dark }}
          className="pointer-events-none absolute inset-0 hidden bg-[#080808] pinned:block"
        />
      </div>
    </section>
  );
}

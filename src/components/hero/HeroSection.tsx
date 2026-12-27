"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { GitHubIcon, LinkedInIcon, InstagramIcon } from "@/components/ui/Icons";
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

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-x-clip lg:flex lg:min-h-[max(100svh,640px)] lg:items-center"
    >
      <BlackHole className="relative h-[56svh] min-h-[340px] lg:absolute lg:inset-0 lg:h-auto" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="pointer-events-none relative mx-auto w-full max-w-[86rem] px-6 pb-16 sm:px-10 lg:px-12 lg:pb-0"
      >
        <div className="pointer-events-auto lg:max-w-[42%]">
          <motion.h1
            variants={item}
            className="text-[clamp(2.75rem,12vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#111111] lg:text-[clamp(3.75rem,6.4vw,6.25rem)]"
          >
            Bernhardth
            <br />
            Neo Videan
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-[24rem] text-lg leading-relaxed text-[#444444] lg:mt-8 lg:text-xl"
          >
            Full-stack developer in Indonesia. I build web apps, mobile apps, and
            AI agents.
          </motion.p>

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
        </div>
      </motion.div>
    </section>
  );
}

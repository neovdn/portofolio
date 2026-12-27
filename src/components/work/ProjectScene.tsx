"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Project } from "@/types";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface ProjectSceneProps {
  project: Project;
  onEnter: (tint: string) => void;
}

const shotClass =
  "overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-24px_rgba(17,17,17,0.35)] lg:rounded-2xl";

function Shot({
  src,
  alt,
  ratio,
  sizes,
}: {
  src: string;
  alt: string;
  ratio: string;
  sizes: string;
}) {
  return (
    <div className={cn("relative", ratio)}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}

export function ProjectText({ project, wide = false }: { project: Project; wide?: boolean }) {
  const external = project.liveUrl ?? project.githubUrl;

  return (
    <div className={cn(wide && "lg:grid lg:grid-cols-12 lg:items-end lg:gap-8")}>
      <div className={cn(wide && "lg:col-span-7")}>
        <h3 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[#111111] sm:text-5xl lg:text-[clamp(3rem,4.6vw,4.5rem)]">
          {project.title}
        </h3>
        <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-[#333333]">
          {project.summary}
        </p>
      </div>
      <div className={cn("mt-6", wide && "lg:col-span-5 lg:mt-0")}>
        <p className="max-w-[30rem] text-[15px] leading-relaxed text-[#4A4A48]">
          {project.technologies.slice(0, 5).join(", ")}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex h-12 items-center rounded-full bg-[#111111] px-6 text-[15px] font-medium text-[#F5F5F3] transition-colors hover:bg-[#333333] active:bg-[#000000]"
          >
            Read case study
          </Link>
          {external && (
            <a
              href={external}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full px-5 text-[15px] font-medium text-[#111111] underline decoration-[#111111]/30 underline-offset-[6px] transition-colors hover:decoration-[#111111] active:text-[#444444]"
            >
              {project.liveUrl ? "Open live site" : "View source"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Satu project per layar. Screenshot mulai miring lalu tegak saat di-scroll,
 * supaya perhatian jatuh ke hasil kerjanya sebelum teksnya dibaca.
 */
export function ProjectScene({ project, onEnter }: ProjectSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();

  // Aktif hanya saat project melewati garis tengah layar
  const enter = {
    onViewportEnter: () => onEnter(project.tint ?? "#F5F5F3"),
    viewport: { margin: "-45% 0px -45% 0px" },
  };

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const amount = reduced ? 0 : 1;
  const rotateY = useTransform(scrollYProgress, [0, 1], [-26 * amount, -5 * amount]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [12 * amount, 2 * amount]);
  const openX = useTransform(scrollYProgress, [0, 1], [38 * amount, 0]);
  const openScale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0.88, 1]);
  const fanLeft = useTransform(scrollYProgress, [0.25, 1], ["0%", reduced ? "0%" : "-13%"]);
  const fanRight = useTransform(scrollYProgress, [0.25, 1], ["0%", reduced ? "0%" : "13%"]);
  const fanRotL = useTransform(scrollYProgress, [0.25, 1], [0, -5 * amount]);
  const fanRotR = useTransform(scrollYProgress, [0.25, 1], [0, 5 * amount]);

  const images = project.images?.length ? project.images : [project.coverImage];

  if (project.scene === "fan" && images.length >= 3) {
    return (
      <motion.article
        ref={ref}
      {...enter}
        className="mx-auto flex min-h-[90svh] max-w-[86rem] flex-col justify-center gap-12 px-6 py-20 sm:px-10 lg:flex-row-reverse lg:items-center lg:gap-16 lg:px-12"
      >
        <div className="lg:w-[34%]">
          <ProjectText project={project} />
        </div>
        <div className="relative px-[8%] py-[6%] lg:w-[66%]">
          <motion.div
            style={{ x: fanLeft, y: "-9%", rotate: fanRotL }}
            className={cn(shotClass, "absolute inset-x-[8%] top-[6%]")}
          >
            <Shot src={images[1]} alt={`${project.title}: stock transfer between branches`} ratio="aspect-[1900/861]" sizes="(max-width: 1023px) 84vw, 640px" />
          </motion.div>
          <motion.div
            style={{ x: fanRight, y: "9%", rotate: fanRotR }}
            className={cn(shotClass, "absolute inset-x-[8%] top-[6%]")}
          >
            <Shot src={images[2]} alt={`${project.title}: sales and margin report`} ratio="aspect-[1900/861]" sizes="(max-width: 1023px) 84vw, 640px" />
          </motion.div>
          <div className={cn(shotClass, "relative")}>
            <Shot src={images[0]} alt={`${project.title}: cashier shift reconciliation`} ratio="aspect-[1900/861]" sizes="(max-width: 1023px) 84vw, 640px" />
          </div>
        </div>
      </motion.article>
    );
  }

  if (project.scene === "open") {
    return (
      <motion.article
        ref={ref}
      {...enter}
        className="mx-auto flex min-h-[90svh] max-w-[86rem] flex-col justify-center gap-12 px-6 py-20 sm:px-10 lg:gap-14 lg:px-12"
      >
        <ProjectText project={project} wide />
        <div className="[perspective:1600px]">
          <motion.div
            style={{ rotateX: openX, scale: openScale }}
            className={cn(shotClass, "origin-bottom")}
          >
            <Shot src={images[0]} alt={`${project.title} dashboard`} ratio="aspect-[1919/858]" sizes="(max-width: 1280px) 100vw, 1180px" />
          </motion.div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      ref={ref}
      {...enter}
      className="mx-auto flex min-h-[90svh] max-w-[1760px] flex-col justify-center gap-12 overflow-x-clip py-20 lg:flex-row lg:items-center lg:gap-16 lg:pl-[max(3rem,calc((100vw-1280px)/2))]"
    >
      <div className="px-6 sm:px-10 lg:w-[34%] lg:shrink-0 lg:px-0">
        <ProjectText project={project} />
      </div>
      <div className="relative pl-6 [perspective:1500px] sm:pl-10 lg:flex-1 lg:pl-0">
        <motion.div
          style={{ rotateY, rotateX }}
          className={cn(shotClass, "origin-left -mr-[6%] lg:-mr-[10%]")}
        >
          <Shot src={images[2] ?? images[0]} alt={`${project.title}: how far applications get in the hiring process`} ratio="aspect-[2880/1840]" sizes="(max-width: 1023px) 100vw, 60vw" />
        </motion.div>
      </div>
    </motion.article>
  );
}

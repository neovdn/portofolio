"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { Project } from "@/types";
import { useScrub } from "@/lib/mobileMotion";
import { cn } from "@/lib/utils";
import { ProjectText } from "./ProjectScene";

const shotClass = "will-change-transform overflow-hidden rounded-xl bg-white shadow-[0_24px_50px_-18px_rgba(17,17,17,0.5)]";

interface VisualProps {
  project: Project;
  images: string[];
  /** 0 saat kartu mulai masuk dari bawah, 1 saat sudah tertutup kartu berikutnya */
  progress: MotionValue<number>;
}

/** Screenshot besar yang tegak dari posisi miring, lalu disusuri dari kiri ke kanan. */
function PanVisual({ project, images, progress }: VisualProps) {
  const rotateY = useTransform(progress, [0.15, 0.55], [-48, -6]);
  const rotateX = useTransform(progress, [0.15, 0.55], [28, 3]);
  const rotateZ = useTransform(progress, [0.15, 0.55], [9, 0]);
  const x = useTransform(progress, [0.2, 0.95], ["14%", "-44%"]);

  return (
    <motion.div
      style={{ rotateY, rotateX, rotateZ, x, transformPerspective: 900 }}
      className={cn(shotClass, "absolute left-6 top-0 aspect-[2880/1840] w-[168vw] sm:w-[125vw]")}
    >
      <Image
        src={images[2] ?? images[0]}
        alt={`${project.title}: how far applications get in the hiring process`}
        fill
        sizes="130vw"
        className="object-cover object-top"
      />
    </motion.div>
  );
}

const deckLabels = ["cashier shift reconciliation", "stock transfer between branches", "sales and margin report"];
const deckTurn = [-3, 2.5, -1.5];

function DeckCard({
  project,
  src,
  index,
  progress,
}: {
  project: Project;
  src: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const range = [0.18, 0.6];
  const y = useTransform(progress, range, [`${60 - index * 16}%`, `${index * 74}%`]);
  const rotateX = useTransform(progress, range, [62, 0]);
  const rotateZ = useTransform(progress, range, [-32, deckTurn[index]]);
  const scale = useTransform(progress, range, [0.82, 1]);

  return (
    <motion.div
      style={{ y, rotateX, rotateZ, scale, transformPerspective: 1000 }}
      className={cn(shotClass, "absolute inset-x-6 top-1 aspect-[1900/861] sm:inset-x-16")}
    >
      <Image
        src={src}
        alt={`${project.title}: ${deckLabels[index]}`}
        fill
        sizes="100vw"
        className="object-cover object-top"
      />
    </motion.div>
  );
}

/** Tumpukan layar yang terbuka satu per satu ke bawah. */
function DeckVisual({ project, images, progress }: VisualProps) {
  return images
    .slice(0, 3)
    .map((src, i) => (
      <DeckCard key={src} project={project} src={src} index={i} progress={progress} />
    ));
}

/** Layar yang bangun dari posisi rebah seperti laptop dibuka, lalu mendekat. */
function LidVisual({ project, images, progress }: VisualProps) {
  const rotateX = useTransform(progress, [0.12, 0.55], [84, 0]);
  const scale = useTransform(progress, [0.12, 0.55], [0.86, 1]);
  const zoom = useTransform(progress, [0.45, 1], [1, 1.35]);

  return (
    <motion.div
      style={{ rotateX, scale, transformPerspective: 800 }}
      className={cn(shotClass, "absolute inset-x-6 top-0 aspect-square origin-bottom sm:inset-x-16 sm:aspect-[16/10]")}
    >
      <motion.div style={{ scale: zoom }} className="absolute inset-0 origin-top-left">
        <Image
          src={images[0]}
          alt={`${project.title} dashboard`}
          fill
          sizes="130vw"
          className="object-cover object-left-top"
        />
      </motion.div>
    </motion.div>
  );
}

const visuals = { tilt: PanVisual, fan: DeckVisual, open: LidVisual };

/**
 * Tinggi 240lvh: satu layar untuk masuk, 40lvh ditahan, satu layar untuk ditutup
 * kartu berikutnya yang naik di atasnya.
 */
function PinnedScene({ project, first }: { project: Project; first: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0.6, 1], [1, 0.9]);
  const shade = useScrub(scrollYProgress, [0.6, 1], [0, 0.5]);

  const images = project.images?.length ? project.images : [project.coverImage];
  const Visual = visuals[project.scene ?? "open"];

  return (
    <article ref={ref} className={cn("relative h-[240lvh]", !first && "-mt-[100lvh]")}>
      <motion.div
        style={{ scale, backgroundColor: project.tint }}
        className="sticky top-0 flex h-lvh origin-top will-change-transform flex-col gap-9 overflow-clip rounded-t-[2rem] pt-20"
      >
        <div className="relative z-10 px-6 sm:px-16">
          <ProjectText project={project} />
        </div>
        <div className="relative flex-1">
          <Visual project={project} images={images} progress={scrollYProgress} />
        </div>
        <motion.div
          aria-hidden="true"
          style={{ opacity: shade }}
          className="pointer-events-none absolute inset-0 z-20 bg-black"
        />
      </motion.div>
    </article>
  );
}

/** Selected work versi HP: lanjutan dari gelapnya black hole di hero. */
export function PinnedScenes({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0.1, 0.55], [0.55, 1]);
  const opacity = useScrub(scrollYProgress, [0.12, 0.4], [0, 1]);

  return (
    // Naik menimpa hero yang sudah gelap, supaya jeda hitamnya tidak terlalu lama
    <div className="relative -mt-[30lvh] hidden bg-[#080808] pinned:block">
      <div ref={ref} className="sticky top-0 flex h-[75svh] items-center px-6 sm:px-16">
        <motion.h2
          style={{ scale, opacity }}
          className="origin-left text-[clamp(4rem,21vw,9rem)] font-semibold leading-[0.88] tracking-[-0.05em] text-[#F5F5F3]"
        >
          Selected
          <br />
          work
        </motion.h2>
      </div>
      {projects.map((project, i) => (
        <PinnedScene key={project.id} project={project} first={i === 0} />
      ))}
    </div>
  );
}

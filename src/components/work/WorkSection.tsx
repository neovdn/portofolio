"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectPanels } from "./ProjectPanels";
import { PinnedScenes } from "./PinnedScenes";
import { ProjectScene } from "./ProjectScene";

const PAGE_BG = "#F5F5F3";
const scenes = projects.filter((p) => p.scene);
const others = projects.filter((p) => !p.scene);

export function WorkSection() {
  // Latar hero dan section ini mengikuti project yang sedang di tengah layar
  const [tint, setTint] = useState(PAGE_BG);

  return (
    <section id="work">
      {/* Diposisikan terhadap pembungkus di page.tsx, jadi ikut menutupi area hero */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: tint }}
        className="absolute inset-0 -z-10 transition-colors duration-1000 ease-out"
      />
      {/* Penanda layar pertama: kembali ke atas berarti kembali ke warna halaman */}
      <motion.div
        aria-hidden="true"
        onViewportEnter={() => setTint(PAGE_BG)}
        viewport={{ margin: "-45% 0px -45% 0px" }}
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-svh"
      />

      <PinnedScenes projects={scenes} />

      <div className="relative mx-auto max-w-[86rem] px-6 pt-24 sm:px-10 lg:px-12 lg:pt-32 pinned:hidden">
        <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#111111] sm:text-5xl lg:text-6xl">
          Selected work
        </h2>
      </div>

      <div className="pinned:hidden">
        {scenes.map((project) => (
          <ProjectScene key={project.id} project={project} onEnter={setTint} />
        ))}
      </div>

      <motion.div
        onViewportEnter={() => setTint(PAGE_BG)}
        viewport={{ margin: "-45% 0px -45% 0px" }}
        className="px-6 pb-20 pt-16 sm:px-10 lg:px-12 lg:pb-28 pinned:relative pinned:-mt-[100lvh] pinned:min-h-lvh pinned:overflow-x-clip pinned:rounded-t-[2rem] pinned:bg-[#F5F5F3]"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="More projects">
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center text-[15px] font-medium text-[#111111] underline decoration-[#111111]/30 underline-offset-[6px] transition-colors hover:decoration-[#111111] active:text-[#444444]"
            >
              All projects
            </Link>
          </SectionHeading>
          <ProjectPanels projects={others} />
        </div>
      </motion.div>
    </section>
  );
}

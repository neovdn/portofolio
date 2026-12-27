"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ContributionDay, ContributionWeek } from "@/types";
import { useMobileMotion } from "@/lib/mobileMotion";
import { cn } from "@/lib/utils";

interface ContributionGridProps {
  weeks: ContributionWeek[];
  totalContributions: number;
}

const LEVELS = ["bg-[#E4E4E0]", "bg-[#BDBDB8]", "bg-[#868682]", "bg-[#4A4A47]", "bg-[#111111]"];

const plural = (n: number) => `${n} contribution${n === 1 ? "" : "s"}`;

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function ContributionGrid({ weeks, totalContributions }: ContributionGridProps) {
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const on = useMobileMotion();
  // Di HP kalendernya tergambar dari kiri ke kanan mengikuti scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.5"] });
  const clipPath = useTransform(
    scrollYProgress,
    (p) => (on ? `inset(-4px ${(1 - p) * 100 - 2}% -4px -4px)` : "none")
  );

  // Sentuhan tidak memicu pointerenter di kotak yang dilewati, jadi kotaknya dicari sendiri
  const scrub = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch") return;
    const cell = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const date = cell?.dataset.date;
    if (!date) return;
    const day = weeks.flatMap((week) => week.days).find((d) => d?.date === date);
    if (day) setHovered(day);
  };

  // Di layar HP hanya separuh tahun terakhir yang tampil supaya kotaknya tetap terbaca
  const hiddenOnMobile = weeks.length - 26;

  return (
    <div>
      <motion.div
        ref={ref}
        style={{ clipPath }}
        role="img"
        aria-label={`GitHub contribution calendar, ${plural(totalContributions)} in the last year`}
        onPointerMove={scrub}
        onPointerLeave={(e) => e.pointerType !== "touch" && setHovered(null)}
        className="flex touch-pan-y gap-[3px] sm:gap-1"
      >
        {weeks.map((week, weekIndex) => (
          <div
            key={weekIndex}
            className={cn(
              "flex-1 flex-col gap-[3px] sm:flex sm:gap-1",
              weekIndex < hiddenOnMobile ? "hidden" : "flex"
            )}
          >
            {week.days.map((day, dayIndex) => (
              <div
                key={dayIndex}
                data-date={day?.date}
                onPointerEnter={() => setHovered(day)}
                className={cn(
                  "aspect-square w-full rounded-[2px] sm:rounded-[3px]",
                  day ? LEVELS[day.level] ?? LEVELS[0] : "invisible",
                  day && hovered?.date === day.date && "outline-2 outline-offset-1 outline-[#111111]"
                )}
              />
            ))}
          </div>
        ))}
      </motion.div>

      <p className="mt-4 text-[15px] tabular-nums text-[#5C5C5A]">
        {hovered
          ? `${plural(hovered.count)} on ${formatDate(hovered.date)}`
          : `${plural(totalContributions)} in the last year`}
      </p>
    </div>
  );
}

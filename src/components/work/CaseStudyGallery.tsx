"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface CaseStudyGalleryProps {
  title: string;
  images: string[];
}

// Screenshot aplikasi HP berdiri tegak, jadi ditampilkan utuh dan tidak dipotong
const isPhone = (src: string) => src.includes("_phone");

export function CaseStudyGallery({ title, images }: CaseStudyGalleryProps) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotionSafe();

  return (
    <div>
      <div className="[perspective:1600px]">
        <motion.div
          initial={reduced ? false : { rotateX: 22, scale: 0.94 }}
          animate={{ rotateX: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[16/9] origin-bottom overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-24px_rgba(17,17,17,0.35)] sm:aspect-[2/1] lg:rounded-2xl"
        >
          {images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={i === active ? `${title}, screenshot ${i + 1} of ${images.length}` : ""}
              fill
              preload={i === 0}
              sizes="(max-width: 1100px) 92vw, 1024px"
              className={cn(
                "transition-opacity duration-300",
                isPhone(src) ? "object-contain p-4" : "object-cover object-top",
                i === active ? "opacity-100" : "opacity-0"
              )}
            />
          ))}
        </motion.div>
      </div>

      {images.length > 1 && (
        <div className="mt-5 flex gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show screenshot ${i + 1}`}
              aria-pressed={i === active}
              className={cn(
                "relative h-14 w-24 overflow-hidden rounded-lg bg-white outline-2 outline-offset-2 transition-opacity focus-visible:opacity-100 focus-visible:outline-[#111111] sm:h-16 sm:w-28",
                i === active ? "outline-[#111111]" : "opacity-60 outline-transparent hover:opacity-100"
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="112px"
                className={isPhone(src) ? "object-contain p-1" : "object-cover object-top"}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

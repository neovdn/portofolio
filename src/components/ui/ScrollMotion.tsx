"use client";

import React, { useRef } from "react";
import { HTMLMotionProps, motion, useScroll, useTransform } from "framer-motion";
import { useMobileMotion, useScrub } from "@/lib/mobileMotion";

type Tag = "div" | "li" | "article" | "details";

/** Bangun dari posisi rebah mengikuti scroll. Hanya bergerak di layar kecil. */
export function RiseIn({
  as = "div",
  style,
  open,
  name,
  ...props
}: HTMLMotionProps<"div"> & { as?: Tag; open?: boolean; name?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useMobileMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.62"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [on ? -50 : 0, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [on ? 90 : 0, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [on ? 0.86 : 1, 1]);

  const Component = motion[as] as typeof motion.div;
  const extra = as === "details" ? { open, name } : {};
  return (
    <Component
      ref={ref}
      style={{
        ...style,
        rotateX,
        y,
        scale,
        transformPerspective: on ? 900 : 0,
        transformOrigin: "50% 0%",
      }}
      {...extra}
      {...props}
    />
  );
}

/** Menyala dari samar ke pekat saat melewati area baca. Hanya di layar kecil. */
export function LightUp(props: HTMLMotionProps<"li">) {
  const ref = useRef<HTMLLIElement>(null);
  const on = useMobileMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.6"] });
  const opacity = useScrub(scrollYProgress, [0, 1], [on ? 0.12 : 1, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [on ? 28 : 0, 0]);

  return <motion.li ref={ref} style={{ opacity, x }} {...props} />;
}

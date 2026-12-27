"use client";

import { useCallback, useSyncExternalStore } from "react";
import { MotionValue, transform, useTransform } from "framer-motion";

/** Sama persis dengan varian `pinned:` di globals.css. Ubah keduanya bersamaan. */
export const PINNED_QUERY =
  "(max-width: 1023px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
const MOBILE_QUERY = "(max-width: 1023px) and (prefers-reduced-motion: no-preference)";

function useMedia(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

/** Layar HP atau tablet yang cukup tinggi untuk adegan yang ditahan saat di-scroll. */
export const usePinned = () => useMedia(PINNED_QUERY);

/** Semua layar kecil yang tidak meminta gerakan dikurangi. */
export const useMobileMotion = () => useMedia(MOBILE_QUERY);

/**
 * useTransform biasa untuk opacity dialihkan framer-motion ke scroll timeline bawaan browser,
 * yang salah menghitung rentang pada elemen sticky. Bentuk fungsi menghindari jalur itu.
 */
export function useScrub(progress: MotionValue<number>, input: number[], output: number[]) {
  return useTransform(progress, (value) => transform(value, input, output));
}

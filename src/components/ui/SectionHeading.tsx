import React from "react";

interface SectionHeadingProps {
  title: string;
  children?: React.ReactNode;
}

/** Judul section: satu gaya untuk seluruh halaman. */
export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 lg:mb-12">
      <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#111111] sm:text-5xl">
        {title}
      </h2>
      {children}
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/portfolioData";
import { Navbar } from "@/components/navigation/Navbar";
import { ContactFooter } from "@/components/contact/ContactFooter";
import { ProjectIndex } from "@/components/work/ProjectIndex";

export const metadata: Metadata = {
  title: "All projects · Bernhardth Neo Videan",
  description: "Every project in one list: web apps, a mobile app, and an AI agent, each with a case study.",
};

export default function WorkIndexPage() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F5F5F3]">
      <Navbar />

      <main className="flex-1 px-6 pb-20 pt-24 sm:px-10 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="group -ml-1 inline-flex h-11 items-center gap-2 px-1 text-[15px] font-medium text-[#444444] transition-colors hover:text-[#111111]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transform-none"
            />
            Back to home
          </Link>
          <h1 className="mb-12 mt-4 text-[clamp(2.5rem,8vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-[#111111] lg:mb-16">
            All projects
          </h1>
          <ProjectIndex projects={projects} heading="h2" />
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}

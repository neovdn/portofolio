import React, { ComponentType } from "react";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiLaravel,
  SiPython,
  SiFlutter,
  SiNodedotjs,
  SiDocker,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiFirebase,
  SiGithub,
  SiAlpinedotjs,
  SiPostman,
  SiGit,
} from "react-icons/si";
import { LightUp } from "@/components/ui/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface TechGroup {
  label: string;
  items: { name: string; icon: ComponentType<{ className?: string }> }[];
}

const groups: TechGroup[] = [
  {
    label: "Web",
    items: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Alpine.js", icon: SiAlpinedotjs },
    ],
  },
  {
    label: "Mobile",
    items: [
      { name: "Flutter", icon: SiFlutter },
      { name: "React Native", icon: SiReact },
    ],
  },
  {
    label: "Backend and data",
    items: [
      { name: "Laravel", icon: SiLaravel },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Python", icon: SiPython },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "Supabase", icon: SiSupabase },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    label: "Tools",
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Docker", icon: SiDocker },
      { name: "Postman", icon: SiPostman },
    ],
  },
];

export function TechStackSection() {
  return (
    <section id="stack" className="bg-[#EAEAE6] px-6 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="What I work with" />
        <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:gap-y-12">
          {groups.map((group) => (
            <div key={group.label}>
              <dt className="text-base text-[#555553]">{group.label}</dt>
              <dd className="mt-4">
                <ul className="flex flex-wrap gap-x-7 gap-y-3.5">
                  {group.items.map(({ name, icon: Icon }) => (
                    <LightUp
                      key={name}
                      className="flex items-center gap-3 text-[1.75rem] font-medium leading-tight tracking-[-0.03em] text-[#111111] lg:gap-2.5 lg:text-[1.375rem] lg:tracking-[-0.02em]"
                    >
                      <span aria-hidden="true">
                        <Icon className="h-6 w-6 lg:h-5 lg:w-5" />
                      </span>
                      {name}
                    </LightUp>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolioData";
import { useToast } from "@/components/ui/Toast";
import { EmailIcon } from "@/components/ui/Icons";
import { Copy, Check, ArrowUpRight, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export function ContactFooter() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    showToast("Email address copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-[#111111] text-[#F5F5F3] px-6 pb-10 pt-20 sm:px-10 lg:pt-28">
      <div className="mx-auto max-w-5xl">
        {/* Top: High-Impact Statement & Contact Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease }}
        >
          <h2 className="font-sans text-5xl sm:text-7xl font-semibold tracking-[-0.045em] text-[#F5F5F3] leading-[0.95] max-w-4xl">
            Let&apos;s build something.
          </h2>

          <p className="font-sans text-lg text-[#A3A3A3] mt-6 max-w-xl leading-relaxed">
            Need a website, a mobile app, or an AI agent built? Send me an email and tell me what it should do.
          </p>

          {/* Email Copy & Direct Mail Action */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 h-12 px-6 bg-[#F5F5F3] text-[#111111] text-[15px] font-medium hover:bg-[#FFFFFF] active:bg-[#D9D9D9] transition-colors rounded-full"
            >
              <EmailIcon className="w-4 h-4" />
              <span>Send an email</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 h-12 px-5 bg-[#1E1E1E] text-[#F5F5F3] border border-[#333333] text-[15px] hover:border-[#737373] transition-colors rounded-full"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#10B981]" />
                  <span className="text-[#10B981]">Address copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#A3A3A3]" />
                  <span>{personalInfo.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Middle: Links Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-12 mt-16 mb-8 border-y border-[#262626] text-[15px]"
        >
          <div>
            <span className="text-[#A3A3A3] block mb-1">
              Pages
            </span>
            <ul className="text-[#D9D9D9] [&_a]:flex [&_a]:min-h-11 [&_a]:items-center sm:[&_a]:min-h-8">
              <li>
                <a href="#hero" className="hover:text-[#FFFFFF] transition-colors">
                  Top / Home
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#FFFFFF] transition-colors">
                  Selected work
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#FFFFFF] transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#stack" className="hover:text-[#FFFFFF] transition-colors">
                  Tech stack
                </a>
              </li>
              <li>
                <a href="#github" className="hover:text-[#FFFFFF] transition-colors">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="text-[#A3A3A3] block mb-1">
              Social
            </span>
            <ul className="text-[#D9D9D9] [&_a]:flex [&_a]:min-h-11 [&_a]:items-center sm:[&_a]:min-h-8">
              <li>
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-[#A3A3A3]" />
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-[#A3A3A3]" />
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3 h-3 text-[#A3A3A3]" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="text-[#A3A3A3] block mb-1">
              Documents
            </span>
            <ul className="text-[#D9D9D9] [&_a]:flex [&_a]:min-h-11 [&_a]:items-center sm:[&_a]:min-h-8">
              <li>
                <Link
                  href="/cv"
                  className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1"
                >
                  <span>Curriculum Vitae</span>
                  <ArrowUpRight className="w-3 h-3 text-[#A3A3A3]" />
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="hover:text-[#FFFFFF] transition-colors flex items-center gap-1"
                >
                  <span>Projects Archive</span>
                  <ArrowUpRight className="w-3 h-3 text-[#A3A3A3]" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <span className="text-[#A3A3A3] block mb-1">
              Availability
            </span>
            <div className="space-y-1.5 text-[#D9D9D9]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                <span>Open for opportunities</span>
              </div>
              <p className="text-[#A3A3A3] text-[15px]">
                Timezone: Asia/Jakarta (GMT+7)
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Colophon */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[15px] text-[#A3A3A3]"
        >
          <div>
            <span>© 2026 Bernhardth Neo Videan.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-[#F5F5F3] transition-colors min-h-11"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>
    </footer>
  );
}

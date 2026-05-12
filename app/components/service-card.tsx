"use client";

import { useRef, type ReactNode } from "react";
import { CheckIcon, ArrowRightIcon } from "./icons";
import DecryptedText from "./DecryptedText";

type Tone = "cyan" | "indigo";

export type ServiceCardProps = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  icon: ReactNode;
  tone: Tone;
};

export function ServiceCard({
  id,
  title,
  tagline,
  description,
  benefits,
  icon,
  tone,
}: ServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const iconBg =
    tone === "cyan"
      ? "from-cyan-electric/25 to-cyan-deep/10 ring-cyan-electric/35 text-cyan-electric"
      : "from-action/30 to-action/5 ring-action/40 text-action-hover";

  const spotlight =
    tone === "cyan"
      ? "rgba(56, 189, 248, 0.18)"
      : "rgba(99, 102, 241, 0.22)";

  return (
    <article
      ref={ref}
      onMouseMove={handleMove}
      className="group glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-7"
      style={
        {
          "--spotlight": spotlight,
        } as React.CSSProperties
      }
      aria-labelledby={`${id}-title`}
    >
      {/* Cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--spotlight), transparent 55%)",
        }}
      />
      {/* Top edge highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-electric/40 to-transparent opacity-60"
      />

      <div className="relative flex items-start justify-between">
        <div
          className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ring-1 ${iconBg} transition-all duration-300 group-hover:scale-105 group-hover:rotate-[-3deg]`}
        >
          {icon}
        </div>
      </div>

      <h3
        id={`${id}-title`}
        className="font-display relative mt-6 w-full overflow-hidden text-[22px] font-semibold leading-tight tracking-tight text-ink-50"
      >
        <DecryptedText
          text={title}
          animateOn="hover"
          sequential
          revealDirection="start"
          speed={40}
          className="text-ink-50"
          encryptedClassName="text-cyan-electric/60"
          parentClassName="block w-full"
          style={{ whiteSpace: 'normal', wordBreak: 'break-word', display: 'block' }}
        />
      </h3>
      <p className="relative mt-1.5 text-[13px] font-medium uppercase tracking-[0.14em] text-cyan-soft/85">
        {tagline}
      </p>

      <p className="relative mt-4 text-[15px] leading-relaxed text-ink-200">
        {description}
      </p>

      <ul className="relative mt-5 space-y-2.5">
        {benefits.map((b) => (
          <li
            key={b}
            className="flex items-start gap-2.5 text-[14px] leading-snug text-ink-200"
          >
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-electric" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-6">
        <a
          href="#contacto"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-50 transition-colors hover:text-cyan-soft cursor-pointer"
        >
          Conocer más
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}

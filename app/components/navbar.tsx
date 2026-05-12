"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, MenuIcon, XIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#industrias", label: "Industrias" },
  { href: "#tecnologia", label: "Tecnología" },
  { href: "#proceso", label: "Proceso" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full max-w-full">

      {/* ════════════════════════════════════
          MOBILE bar — no pill, flat row
          order: toggle | logo | hamburger
          ════════════════════════════════════ */}
      <div className="flex items-center justify-between px-5 py-3 md:hidden">
        {/* Theme toggle — left */}
        <ThemeToggle />

        {/* CNVA logo — center */}
        <a href="#top" className="cursor-pointer">
          <span className="relative block h-7 w-[54px]">
            <Image
              src="/cnva_logo.svg"
              alt="CNVA"
              fill
              className="object-contain nav-logo-themed"
              priority
            />
          </span>
        </a>

        {/* Hamburger — right */}
        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-(--border-strong) bg-(--input-bg) text-ink-50 transition-colors hover:bg-(--input-bg-focus)"
        >
          {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile dropdown sheet */}
      <div
        className={`mx-4 overflow-hidden rounded-2xl transition-all duration-300 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass-strong rounded-2xl p-3">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-[15px] font-medium text-ink-200 transition-colors hover:bg-(--input-bg) hover:text-ink-50"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="px-1 pt-2">
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-action px-4 py-3 text-sm font-semibold text-white"
              >
                Solicitar demo
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ════════════════════════════════════
          DESKTOP pill — glass container
          ════════════════════════════════════ */}
      <nav
        className={`mx-auto mt-4 hidden max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 md:flex ${
          scrolled ? "glass-strong" : "glass"
        }`}
        style={{ marginLeft: "auto", marginRight: "auto", width: "calc(100% - 2rem)" }}
        aria-label="Principal"
      >
        <a href="#top" className="group flex cursor-pointer items-center gap-2.5 pl-1 pr-3">
          <LogoMark />
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink-50">
            Conectiva<span className="text-cyan-electric">.</span>
          </span>
        </a>

        <ul className="flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-200 transition-colors duration-200 hover:text-ink-50 hover:bg-(--input-bg)"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contacto"
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-action px-4 py-2 text-[13px] font-semibold text-white shadow-[0_8px_24px_-12px_rgba(79,70,229,0.9)] transition-all duration-200 hover:bg-action-hover hover:shadow-[0_12px_28px_-10px_rgba(99,102,241,0.95)]"
          >
            Solicitar demo
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </nav>

      <style>{`
        html[data-theme="dark"] .nav-logo-themed {
          filter: brightness(0) invert(1) opacity(0.9);
        }
        html[data-theme="light"] .nav-logo-themed {
          filter: none;
          opacity: 0.9;
        }
      `}</style>
    </header>
  );
}

function LogoMark() {
  return (
    <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-electric/30 via-action/30 to-cyan-deep/20 ring-1 ring-cyan-electric/30">
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] text-cyan-electric drop-shadow-[0_0_6px_rgba(56,189,248,0.7)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="4" cy="6" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="20" cy="6" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="4" cy="18" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="20" cy="18" r="1.4" fill="currentColor" stroke="none" />
        <path d="M5 6.5 11 11" />
        <path d="m13 11 6-4.5" />
        <path d="M5 17.5 11 13" />
        <path d="m13 13 6 4.5" />
      </svg>
    </span>
  );
}

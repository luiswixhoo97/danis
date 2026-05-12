'use client';

import Image from "next/image";
import CircularText from "./CircularText";

const bullets = [
  "Equipo con experiencia consolidada",
  "Confianza que abre puertas",
  "Soluciones hechas a tu medida",
  "Resultados prácticos y asequibles",
];

export function ValueProposition() {
  return (
    <section
      aria-labelledby="value-prop-heading"
      className="relative px-4 pb-16 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="glass relative overflow-hidden rounded-2xl px-8 py-10 sm:px-12 sm:py-12 lg:px-16 lg:py-14">
          {/* Accent glow — top-left */}
          <span
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cyan-electric/10 blur-3xl"
          />
          {/* Accent glow — bottom-right */}
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-action/15 blur-3xl"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">

            {/* ── Text column — first on mobile, right on desktop ── */}
            <div className="flex flex-1 flex-col order-1 lg:order-2">
              {/* Eyebrow */}
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-(--border-subtle) bg-(--input-bg) px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-soft">
                <span className="h-1 w-1 rounded-full bg-cyan-electric" />
                <span className="font-mono">Por qué elegirnos</span>
              </span>

              {/* Heading */}
              <h2
                id="value-prop-heading"
                className="font-display mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-ink-50 sm:text-4xl lg:text-[38px]"
              >
                Convierte la tecnología{" "}
                <span className="text-gradient-cyan">en valor real</span>
              </h2>

              {/* Body copy */}
              <p className="mt-5 max-w-lg text-pretty text-[15px] leading-relaxed text-ink-200">
                En un mercado lleno de opciones, la diferencia no está en quién
                vende más, sino en quién convierte la tecnología en valor real
                para tu negocio.
              </p>

              {/* Bullet list */}
              <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {bullets.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-electric/15 ring-1 ring-cyan-electric/30">
                      <CheckIcon />
                    </span>
                    <span className="text-[13px] font-medium leading-snug text-ink-200">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Logo + circle — below text on mobile, left on desktop ── */}
            <div className="order-2 lg:order-1 flex shrink-0 items-center justify-center">
              {/* Container matches CircularText CSS breakpoints: 160/200/220 px */}
              <div
                className="relative w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] lg:w-[220px] lg:h-[220px]"
                style={{ clipPath: 'inset(-20px)' }}
              >
                <CircularText
                  text="TECNOLOGÍA*VALOR*REAL*"
                  onHover="speedUp"
                  spinDuration={18}
                  className="circular-text-themed"
                />
                {/* Logo centered — scales proportionally with the container */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="relative w-[73%] h-[73%]">
                    <Image
                      src="/cnva_logo.svg"
                      alt="CNVA logo"
                      fill
                      className="object-contain logo-themed"
                      priority={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        html[data-theme="dark"] .logo-themed {
          filter: brightness(0) invert(1) opacity(0.88);
        }
        html[data-theme="light"] .logo-themed {
          filter: none;
          opacity: 0.92;
        }

        /* CircularText color */
        html[data-theme="dark"] .circular-text-themed span {
          color: #ffffff;
        }
        html[data-theme="light"] .circular-text-themed span {
          color: #000000;
        }
      `}</style>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      fill="none"
      className="h-3 w-3"
      aria-hidden
    >
      <path
        d="M2 6.5l2.5 2.5L10 3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-cyan-electric"
      />
    </svg>
  );
}

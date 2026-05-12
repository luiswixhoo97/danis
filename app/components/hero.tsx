import { ArrowRightIcon, SparkleIcon } from "./icons";
import TextType from "./TextType";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-4 pt-32 pb-24 sm:pt-40 lg:pt-48 lg:pb-32"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--input-bg)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] sm:tracking-[0.18em] text-cyan-soft backdrop-blur-md">
          <span className="relative inline-flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inset-0 animate-status rounded-full bg-cyan-electric" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-electric" />
          </span>
          <span className="font-mono truncate">
            Servicios IT · Desarrollo · Ciberseguridad
          </span>
        </div>

        <h1 className="font-display mt-7 text-4xl font-bold uppercase leading-[1.08] tracking-tight text-ink-50 sm:text-6xl lg:text-[76px] lg:leading-[1.06]">
          <span className="block">La tecnología por si sola</span>
          <span className="block">no cambia</span>
          <span className="relative inline-block">
            <TextType
              as="span"
              text={[
                "nada.",
                "tu negocio.",
                "los resultados.",
                "el futuro.",
              ]}
              typingSpeed={65}
              deletingSpeed={38}
              pauseDuration={2200}
              showCursor
              cursorCharacter="_"
              cursorBlinkDuration={0.45}
              className="text-gradient-cyan"
            />
            <span className="absolute inset-x-0 -bottom-2 h-[6px] rounded-full bg-gradient-to-r from-cyan-electric/0 via-cyan-electric/70 to-action/0 blur-sm" />
          </span>
        </h1>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {/* Ver servicios — primary with travelling border */}
          <a href="#servicios" className="group relative cursor-pointer rounded-full p-[1.5px]">
            <span className="btn-border-spin absolute inset-0 rounded-full" />
            <span className="relative flex items-center gap-2 rounded-full bg-[var(--bg-elev)] px-7 py-[15px] text-[14px] font-semibold text-ink-50 backdrop-blur-md transition-colors duration-200 group-hover:text-cyan-soft ring-1 ring-white/10">
              <SparkleIcon className="h-4 w-4 text-cyan-electric transition-transform duration-300 group-hover:rotate-90" />
              Ver servicios
            </span>
          </a>

          {/* Hablemos de tu proyecto — secondary with travelling border */}
          <a href="#contacto" className="group relative cursor-pointer rounded-full p-[1.5px]">
            <span className="btn-border-spin absolute inset-0 rounded-full" style={{ animationDelay: "-1.4s" }} />
            <span className="relative flex items-center gap-2 rounded-full bg-action px-7 py-[15px] text-[14px] font-semibold text-white shadow-[0_18px_50px_-18px_rgba(79,70,229,0.85)] transition-all duration-300 group-hover:bg-action-hover group-hover:shadow-[0_22px_55px_-15px_rgba(99,102,241,0.95)] ring-1 ring-white/15">
              Hablemos de tu proyecto
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        </div>

      </div>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="mt-20 flex justify-center"
      >
        <div className="flex flex-col items-center gap-2 text-ink-400">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
            Scroll
          </span>
          <span className="relative block h-10 w-px bg-gradient-to-b from-cyan-electric/60 to-transparent">
            <span className="absolute inset-x-[-3px] top-0 h-1.5 w-1.5 rounded-full bg-cyan-electric shadow-[0_0_10px_rgba(56,189,248,0.9)] animate-status" />
          </span>
        </div>
      </div>
    </section>
  );
}


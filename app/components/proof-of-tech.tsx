import { techLogos } from "./tech-logos";
import { SectionHeading } from "./services";

export function ProofOfTech() {
  const track = [...techLogos, ...techLogos];

  return (
    <section
      id="tecnologia"
      className="relative overflow-hidden px-4 py-24 sm:py-28"
      aria-labelledby="tecnologia-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
          <SectionHeading
            align="left"
            eyebrow="Stack & Equipo"
            title="Tecnología seria. Equipo que la opera todos los días."
            description="Construimos sobre herramientas estándar de la industria, con personas certificadas y procesos que ya pasaron por producción."
          />
          <div className="glass rounded-3xl p-6">
            <p className="font-display text-lg font-semibold text-ink-50">
              Equipo distribuido, foco regional
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-200">
              Ingenieros senior con experiencia en banca, retail y SaaS B2B.
              Coordinación en tu zona horaria y entregables medibles cada
              sprint.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <AvatarStack />
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-300">
                  Liderado por
                </p>
                <p className="text-[14px] font-semibold text-ink-50">
                  Daniela R. · CTO
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Logo marquee */}
        <div className="relative mt-14">
          <div className="glass overflow-hidden rounded-3xl py-8">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24"
              style={{
                background:
                  "linear-gradient(to right, var(--bg-elev), transparent)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24"
              style={{
                background:
                  "linear-gradient(to left, var(--bg-elev), transparent)",
              }}
            />

            <div className="flex w-max animate-marquee items-center gap-12 px-8">
              {track.map(({ name, Logo }, i) => (
                <div
                  key={`${name}-${i}`}
                  className="group flex shrink-0 items-center gap-3 text-ink-300 transition-colors duration-300 hover:text-cyan-electric"
                  title={name}
                >
                  <Logo className="h-7 w-7" />
                  <span className="font-display text-[15px] font-semibold tracking-tight">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Process */}
        <Process />
      </div>
    </section>
  );
}

function AvatarStack() {
  const colors = [
    "from-cyan-electric/40 to-cyan-deep/30",
    "from-action/40 to-action-hover/30",
    "from-cyan-soft/40 to-action/30",
    "from-action/30 to-cyan-electric/30",
  ];
  return (
    <div className="flex -space-x-2.5">
      {colors.map((c, i) => (
        <span
          key={i}
          className={`relative inline-block h-9 w-9 overflow-hidden rounded-full bg-gradient-to-br ${c} ring-2 ring-night-900`}
        >
          <span className="absolute inset-0 grid place-items-center text-[11px] font-bold text-ink-50">
            {["DR", "MV", "JC", "AS"][i]}
          </span>
        </span>
      ))}
    </div>
  );
}

function Process() {
  const steps = [
    {
      n: "01",
      title: "Diagnóstico",
      copy: "Mapeamos tu stack, tus costos cloud y los procesos que más fricción te generan. Salimos con un plan claro.",
    },
    {
      n: "02",
      title: "Implementación",
      copy: "Squads dedicados ejecutan en sprints cortos. Entregables visibles cada 2 semanas, sin sorpresas.",
    },
    {
      n: "03",
      title: "Operación",
      copy: "Monitoreo 24/7, optimizaciones continuas y reportes mensuales con métricas reales del negocio.",
    },
  ];
  return (
    <div id="proceso" className="mt-24">
      <SectionHeading
        align="left"
        eyebrow="Cómo trabajamos"
        title="Un proceso simple, sin promesas vacías."
      />
      <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.n} className="group relative">
            <div className="glass relative h-full overflow-hidden rounded-3xl p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-soft">
                Paso {s.n}
              </span>
              <h3 className="font-display mt-4 text-2xl font-semibold leading-tight tracking-tight text-ink-50">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-200">
                {s.copy}
              </p>
              <span
                aria-hidden
                className="absolute -right-2 -bottom-4 font-display text-[80px] font-bold leading-none"
                style={{ color: "color-mix(in srgb, var(--text-strong) 5%, transparent)" }}
              >
                {s.n}
              </span>
            </div>
            {i < steps.length - 1 ? (
              <span
                aria-hidden
                className="absolute -right-2.5 top-1/2 hidden h-px w-5 bg-gradient-to-r from-cyan-electric/60 to-transparent md:block"
              />
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

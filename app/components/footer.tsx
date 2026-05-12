const cols = [
  {
    title: "Servicios",
    links: [
      "Desarrollo de Software",
      "Soporte Técnico 24/7",
      "Ciberseguridad",
      "Consultoría IT",
    ],
  },
  {
    title: "Industrias",
    links: [
      "Retail & Comercio",
      "Logística",
      "Salud",
      "Servicios Financieros",
      "Manufactura",
    ],
  },
  {
    title: "Empresa",
    links: ["Sobre nosotros", "Casos de éxito", "Carreras", "Contacto"],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--divider)] px-4 pt-16 pb-10 text-ink-300">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-electric/30 via-action/30 to-cyan-deep/20 ring-1 ring-cyan-electric/30">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-cyan-electric"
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
              <span className="font-display text-lg font-semibold tracking-tight text-ink-50">
                Conectiva<span className="text-cyan-electric">.</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed">
              Servicios de IT y desarrollo de software para empresas que ya
              dejaron de adivinar y empezaron a medir.
            </p>
            <div className="mt-6 flex items-center gap-3 text-[13px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--input-bg)] px-3 py-1 font-mono text-ink-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-status" />
                Disponible para nuevos proyectos
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-50">
                  {c.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-[14px] transition-colors hover:text-cyan-soft"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--divider)] pt-8 text-[12px] text-ink-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Conectiva. Todos los derechos reservados.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-ink-200">
              Privacidad
            </a>
            <a href="#" className="hover:text-ink-200">
              Términos
            </a>
            <a href="#" className="hover:text-ink-200">
              Estado del servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

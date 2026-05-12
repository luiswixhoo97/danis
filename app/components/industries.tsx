import {
  StoreIcon,
  TruckIcon,
  HeartPulseIcon,
  BankIcon,
  FactoryIcon,
  BriefcaseIcon,
} from "./icons";
import { SectionHeading } from "./services";
import type { ComponentType, SVGProps } from "react";

type Industry = {
  id: string;
  title: string;
  copy: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  featured?: boolean;
};

const industries: Industry[] = [
  {
    id: "retail",
    title: "Retail & Comercio",
    copy: "POS, inventario en tiempo real e integraciones con marketplaces. Vende más sin que tu stack se rompa.",
    icon: StoreIcon,
    featured: true,
  },
  {
    id: "logistics",
    title: "Logística",
    copy: "Trazabilidad, optimización de rutas y telemetría para flotas que no pueden parar.",
    icon: TruckIcon,
  },
  {
    id: "health",
    title: "Salud",
    copy: "Expedientes seguros, telemedicina y cumplimiento normativo sin fricción para el paciente.",
    icon: HeartPulseIcon,
  },
  {
    id: "finance",
    title: "Servicios financieros",
    copy: "Pagos, antifraude y cumplimiento PCI DSS con infraestructura altamente disponible.",
    icon: BankIcon,
  },
  {
    id: "manufacturing",
    title: "Manufactura",
    copy: "IoT industrial, MES e indicadores OEE para una planta que se entiende sola.",
    icon: FactoryIcon,
  },
  {
    id: "professional",
    title: "Servicios profesionales",
    copy: "Automatización de procesos, portales de clientes y data unificada para tomar mejores decisiones.",
    icon: BriefcaseIcon,
  },
];

export function Industries() {
  return (
    <section
      id="industrias"
      className="relative px-4 py-24 sm:py-28"
      aria-labelledby="industrias-title"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[280px] w-[760px] -translate-x-1/2 rounded-full bg-action/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Soluciones por industria"
          title="Tu sector. Nuestros casos. Cero adivinar."
          description="Si un dueño de negocio ve que ya resolvimos problemas como el suyo, la conversación deja de ser técnica y empieza a ser sobre resultados."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <IndustryCard key={ind.id} industry={ind} />
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustryCard({ industry }: { industry: Industry }) {
  const { icon: Icon, title, copy, featured } = industry;
  return (
    <article
      className={`group glass relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-electric/30 sm:p-7 ${
        featured ? "ring-1 ring-cyan-electric/30" : ""
      }`}
    >
      {featured ? (
        <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-cyan-electric/12 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-soft">
          <span className="h-1 w-1 rounded-full bg-cyan-electric animate-status" />
          Más solicitado
        </span>
      ) : null}

      <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 text-cyan-electric transition-all duration-300 group-hover:bg-cyan-electric/10 group-hover:ring-cyan-electric/35">
        <Icon className="h-[22px] w-[22px]" />
      </div>

      <h3 className="font-display mt-5 text-xl font-semibold leading-tight tracking-tight text-ink-50">
        {title}
      </h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-200">{copy}</p>

      <div className="mt-5 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-ink-300 transition-colors group-hover:text-cyan-soft">
        <span className="h-px w-6 bg-current" />
        <span className="font-mono">Ver caso</span>
      </div>
    </article>
  );
}

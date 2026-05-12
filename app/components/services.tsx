"use client";

import {
  CodeIcon,
  LifebuoyIcon,
  ShieldLockIcon,
  CompassIcon,
} from "./icons";
import { ServiceCard, type ServiceCardProps } from "./service-card";
import DecryptedText from "./DecryptedText";

const iconClass = "h-6 w-6";

const services: ServiceCardProps[] = [
  {
    id: "dev",
    title: "Desarrollo de Software",
    tagline: "Producto digital a medida",
    description:
      "Construimos aplicaciones web, móviles e integraciones que se adaptan al músculo real de tu operación.",
    benefits: [
      "Equipos full-stack dedicados",
      "Integración con tu ERP, CRM y pasarelas",
      "Entregas continuas con QA automatizado",
    ],
    icon: <CodeIcon className={iconClass} />,
    tone: "cyan",
  },
  {
    id: "support",
    title: "Soporte Técnico",
    tagline: "Disponibilidad 24/7",
    description:
      "Operamos tu mesa de ayuda y monitorizamos tus sistemas para que nada se detenga, ni siquiera en tu hora pico.",
    benefits: [
      "Monitoreo proactivo y alertas",
      "SLA medibles y reportes mensuales",
      "Atención en español y bilingüe",
    ],
    icon: <LifebuoyIcon className={iconClass} />,
    tone: "indigo",
  },
  {
    id: "security",
    title: "Ciberseguridad",
    tagline: "Protección proactiva",
    description:
      "Auditamos, blindamos y respondemos. Tu información y la de tus clientes deja de ser un riesgo y se vuelve confianza.",
    benefits: [
      "Pentesting y hardening de infraestructura",
      "Cumplimiento ISO 27001 / PCI DSS",
      "Plan de respuesta a incidentes",
    ],
    icon: <ShieldLockIcon className={iconClass} />,
    tone: "cyan",
  },
  {
    id: "consulting",
    title: "Consultoría IT",
    tagline: "Estrategia tecnológica",
    description:
      "Diagnosticamos tu stack, simplificamos costos cloud y diseñamos la hoja de ruta para los próximos 24 meses.",
    benefits: [
      "Roadmap tecnológico medible",
      "Optimización de gasto cloud",
      "Adopción de IA y automatización",
    ],
    icon: <CompassIcon className={iconClass} />,
    tone: "indigo",
  },
];

export function Services() {
  return (
    <section
      id="servicios"
      className="relative px-4 py-24 sm:py-28"
      aria-labelledby="servicios-title"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Lo que hacemos"
          title="SERVICIOS DE TECNOLOGÍA"
          description="Cuatro frentes que trabajan en conjunto para que tu negocio gane velocidad, seguridad y claridad sin sobreingeniería."
          animated
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <div
              key={s.id}
              className="opacity-0 animate-[fadeUp_0.7s_ease-out_forwards]"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <ServiceCard {...s} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  animated = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  animated?: boolean;
}) {
  const alignment =
    align === "center"
      ? "mx-auto text-center items-center"
      : "text-left items-start";
  return (
    <div className={`flex max-w-2xl flex-col ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--input-bg)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-soft">
        <span className="h-1 w-1 rounded-full bg-cyan-electric" />
        <span className="font-mono">{eyebrow}</span>
      </span>
      <h2 className="font-display mt-5 w-full max-w-2xl text-3xl font-bold leading-[1.15] tracking-tight text-ink-50 sm:text-4xl lg:text-[44px]">
        {animated ? (
          <DecryptedText
            text={title}
            animateOn="view"
            sequential
            revealDirection="start"
            speed={40}
            repeat
            className="text-ink-50"
            encryptedClassName="text-cyan-electric/50"
            parentClassName="block w-full"
            style={{ whiteSpace: 'normal', wordBreak: 'break-word' }}
          />
        ) : (
          title
        )}
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-pretty text-[16px] leading-relaxed text-ink-200">
          {description}
        </p>
      ) : null}
    </div>
  );
}

import { ArrowRightIcon, CheckIcon } from "./icons";

export function CTA() {
  const bullets = [
    "Diagnóstico inicial gratuito",
    "Propuesta clara en 5 días hábiles",
    "Sin compromiso ni letras chicas",
  ];

  return (
    <section id="contacto" className="relative px-4 pt-12 pb-24 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="glass-strong relative overflow-hidden rounded-[32px] p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-action/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -bottom-24 h-[320px] w-[320px] rounded-full bg-cyan-electric/20 blur-3xl"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-electric/30 bg-cyan-electric/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-soft">
                <span className="h-1 w-1 rounded-full bg-cyan-electric animate-status" />
                <span className="font-mono">Conversemos</span>
              </span>
              <h2 className="font-display mt-5 text-balance text-3xl font-bold leading-[1.05] tracking-tight text-ink-50 sm:text-4xl lg:text-[44px]">
                ¿Listo para que tu tecnología{" "}
                <span className="text-gradient-action">trabaje a tu favor</span>?
              </h2>
              <p className="mt-5 max-w-xl text-pretty text-[16px] leading-relaxed text-ink-200">
                Agenda una llamada de 30 minutos. Sin demo de catálogo: solo
                preguntas inteligentes sobre tu negocio y una propuesta
                concreta.
              </p>
              <ul className="mt-6 space-y-2.5">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2.5 text-[14.5px] text-ink-200"
                  >
                    <CheckIcon className="h-4 w-4 text-cyan-electric" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  return (
    <form
      className="glass relative rounded-2xl p-6 sm:p-7"
      action="#"
      method="post"
      aria-label="Formulario de contacto"
    >
      <div className="grid gap-4">
        <Field label="Nombre" name="name" placeholder="Tu nombre" required />
        <Field
          label="Email corporativo"
          name="email"
          type="email"
          placeholder="tu@empresa.com"
          required
        />
        <Field
          label="Empresa"
          name="company"
          placeholder="Nombre de tu empresa"
        />
        <SelectField
          label="Servicio de interés"
          name="service"
          options={[
            "Desarrollo de software",
            "Soporte técnico 24/7",
            "Ciberseguridad",
            "Consultoría IT",
            "Aún no estoy seguro",
          ]}
        />
      </div>

      <button
        type="submit"
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-action px-5 py-3.5 text-[14px] font-semibold text-white shadow-[0_18px_44px_-16px_rgba(79,70,229,0.9)] transition-all duration-300 hover:bg-action-hover hover:shadow-[0_22px_52px_-14px_rgba(99,102,241,0.95)] cursor-pointer"
      >
        <span className="relative">Solicitar diagnóstico gratis</span>
        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>

      <p className="mt-3 text-center text-[11px] text-ink-400">
        Te respondemos en menos de 24 horas hábiles.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-300">
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="surface-input mt-2 w-full rounded-xl border px-4 py-2.5 text-[14px] text-ink-50 placeholder:text-ink-400 outline-none transition-all duration-200 focus:border-cyan-electric/60 focus:ring-2 focus:ring-cyan-electric/30"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-300">
        {label}
      </span>
      <div className="relative mt-2">
        <select
          name={name}
          defaultValue=""
          className="surface-input peer w-full appearance-none rounded-xl border px-4 py-2.5 pr-10 text-[14px] text-ink-50 outline-none transition-all duration-200 focus:border-cyan-electric/60 focus:ring-2 focus:ring-cyan-electric/30"
        >
          <option value="" disabled>
            Selecciona una opción
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="bg-night-900 text-ink-50">
              {o}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300 transition-colors peer-focus:text-cyan-electric"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </label>
  );
}

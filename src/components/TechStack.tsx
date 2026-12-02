import {
  IconApiCore,
  IconDataCloud,
  IconInterface,
  IconMobileDevice,
} from "@/components/icons/BrandIcons";
import { TECH_STACK } from "@/data/stack";

const CATEGORY_ICONS: Record<string, typeof IconInterface> = {
  frontend: IconInterface,
  mobile: IconMobileDevice,
  backend: IconApiCore,
  "data-infra": IconDataCloud,
};

export function TechStack() {
  return (
    <section
      id="tecnologias"
      className="border-b border-[var(--color-graphite)] bg-[var(--color-black)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-white)] sm:text-4xl">
            Ferramentas modernas para sistemas{" "}
            <span className="text-[var(--color-yellow)]">confiáveis.</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[var(--color-gray)]">
            Tecnologias consolidadas em produção para construir interfaces rápidas, aplicativos
            móveis, back-ends seguros e bancos estruturados.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--color-graphite)] bg-[var(--color-graphite)] md:grid-cols-2">
          {TECH_STACK.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? IconInterface;
            return (
              <article
                key={category.id}
                className="group bg-[#0E0E12] p-7 transition-colors duration-200 ease-out hover:bg-[#141419] sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-graphite)] bg-[var(--color-black)] text-[var(--color-white)] transition-colors duration-200 group-hover:border-banana-yellow/60 sm:h-16 sm:w-16">
                    <Icon className="h-9 w-9 sm:h-10 sm:w-10" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--color-white)]">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-[var(--color-gray)]">
                      {category.summary}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[var(--color-graphite)] pt-5 sm:grid-cols-3">
                  {category.items.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-white)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-yellow)]"
                      />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Check } from "lucide-react";
import { SERVICES, type ServiceIconName } from "@/data/services";

const SERVICE_ICON_IMAGE: Record<ServiceIconName, { src: string; alt: string }> = {
  smartphone: {
    src: "/images/icons/service-mobile.jpg",
    alt: "Ícone 3D de aplicativo móvel",
  },
  building: {
    src: "/images/icons/service-systems.jpg",
    alt: "Ícone 3D de sistemas empresariais modulares",
  },
  globe: {
    src: "/images/icons/service-web.jpg",
    alt: "Ícone 3D de desenvolvimento web",
  },
  workflow: {
    src: "/images/icons/service-api.jpg",
    alt: "Ícone 3D de APIs e integrações",
  },
  wrench: {
    src: "/images/icons/service-maintenance.jpg",
    alt: "Ícone 3D de manutenção e evolução de software",
  },
  compass: {
    src: "/images/icons/service-consulting.jpg",
    alt: "Ícone 3D de consultoria e arquitetura técnica",
  },
};

export function Services() {
  return (
    <section
      id="servicos"
      className="border-b border-[var(--color-graphite)] bg-[var(--color-black)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-white)] sm:text-4xl">
            Soluções digitais sob medida para o{" "}
            <span className="text-[var(--color-yellow)]">seu negócio.</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[var(--color-gray)]">
            Da concepção da interface à integração com banco de dados e APIs, cada entrega resolve
            problemas reais da sua operação.
          </p>
        </div>

        {/* Architectural Hairline Grid with Custom Nano Banana 3D Icons */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--color-graphite)] bg-[var(--color-graphite)] md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const iconAsset = SERVICE_ICON_IMAGE[service.icon];

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between bg-[#0E0E12] p-7 transition-colors duration-200 ease-out hover:bg-[#141419]"
              >
                <div>
                  <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-[var(--color-graphite)] bg-[var(--color-black)] shadow-md transition-[border-color,transform] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-banana-yellow/70 sm:h-24 sm:w-24">
                    <Image
                      src={iconAsset.src}
                      alt={iconAsset.alt}
                      width={192}
                      height={192}
                      className="h-full w-full scale-110 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.16]"
                    />
                  </div>

                  <p className="mt-5 text-sm font-semibold text-[var(--color-yellow)]">
                    {service.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[var(--color-white)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--color-gray)]">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--color-graphite)] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-banana-white/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-yellow)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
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

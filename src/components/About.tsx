import {
  IconCodeFullstack,
  IconCompassVision,
  IconModularBase,
} from "@/components/icons/BrandIcons";

const PILLARS = [
  {
    icon: IconCompassVision,
    title: "Visão orientada ao negócio",
    text: "Cada tela, regra de negócio e integração parte da realidade operacional da empresa, evitando complexidade desnecessária.",
  },
  {
    icon: IconCodeFullstack,
    title: "Construção ponta a ponta",
    text: "Do layout responsivo ao back-end e banco de dados, desenvolvendo aplicativos, sistemas web e APIs com padrão técnico consistente.",
  },
  {
    icon: IconModularBase,
    title: "Base preparada para evoluir",
    text: "Código organizado, tipagem estática e arquitetura modular para que o sistema acompanhe novas demandas com segurança.",
  },
] as const;

const COURSES = ["DevMídia", "DIO.me", "Rocketseat", "Ada School"] as const;

export function About() {
  return (
    <section
      id="sobre"
      className="border-b border-[var(--color-graphite)] bg-[#101014] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[var(--color-white)] sm:text-4xl">
              Tecnologia com propósito.{" "}
              <span className="text-[var(--color-yellow)]">Soluções com resultado.</span>
            </h2>
          </div>

          <div className="min-w-0 max-w-[65ch] space-y-5 text-base leading-relaxed text-[var(--color-gray)] lg:col-span-7">
            <p>
              Sou <strong className="font-semibold text-[var(--color-white)]">Kauan Silva</strong>,
              desenvolvedor Full Stack à frente da{" "}
              <strong className="font-semibold text-[var(--color-white)]">Silva Software</strong>,{" "}
              <strong className="font-semibold text-[var(--color-yellow)]">
                formado em ADS pela UDF
              </strong>
              . Atuo na criação de aplicativos, sistemas empresariais, plataformas web, APIs e{" "}
              <strong className="font-semibold text-[var(--color-white)]">consultorias</strong> para
              empresários e empreendedores que buscam transformar processos manuais ou novas ideias
              em produtos digitais bem estruturados.
            </p>
            <p>
              Acredito que tecnologia só cumpre seu papel quando gera clareza para quem gerencia e
              praticidade para quem usa. Por isso, além do desenvolvimento sob medida, realizo{" "}
              <strong className="font-semibold text-[var(--color-white)]">consultorias</strong>{" "}
              focadas em comunicação direta, código limpo e decisões técnicas coerentes com o
              momento de cada projeto.
            </p>

            <dl className="grid gap-6 border-t border-[var(--color-graphite)] pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-[var(--color-yellow)]">
                  Formação acadêmica & atuação
                </dt>
                <dd className="mt-1 text-sm text-[var(--color-white)]">
                  Formado em ADS pela UDF · Consultorias técnicas
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[var(--color-gray)]">
                  Formação contínua
                </dt>
                <dd className="mt-1 text-sm text-[var(--color-white)]">{COURSES.join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-[var(--color-graphite)] pt-10 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.title} className="flex flex-col">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--color-graphite)] bg-[var(--color-black)] text-[var(--color-white)] sm:h-16 sm:w-16">
                  <Icon className="h-9 w-9 sm:h-10 sm:w-10" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--color-white)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 max-w-[42ch] text-base leading-relaxed text-[var(--color-gray)]">
                  {pillar.text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

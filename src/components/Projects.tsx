import Image from "next/image";
import { ExternalLink, Github, Smartphone } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";

function FeaturedProjectRow({
  project,
  reverse = false,
}: {
  project: ProjectItem;
  reverse?: boolean;
}) {
  return (
    <article className="group grid items-center gap-8 overflow-hidden rounded-2xl border border-banana-yellow/35 bg-[#121216] p-6 transition-colors duration-200 ease-out hover:border-[var(--color-yellow)] sm:p-8 lg:grid-cols-12 lg:gap-10">
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--color-graphite)] bg-[var(--color-black)] lg:col-span-6 ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1440}
          height={900}
          loading="eager"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      <div className={`flex flex-col justify-between lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
        <div>
          <p className="text-sm font-semibold text-[var(--color-yellow)]">
            {project.category} · Destaque
          </p>

          <h3 className="mt-2 font-display text-2xl font-bold text-[var(--color-white)] sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-gray)]">
            {project.description}
          </p>

          <dl className="mt-6 grid gap-5 border-t border-[var(--color-graphite)] pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-[var(--color-yellow)]">
                Problema que resolve
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-gray)]">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[var(--color-white)]">
                Solução desenvolvida
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-banana-white/90">
                {project.solution}
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-sm font-medium text-[var(--color-gray)]">
            {project.technologies.join(" · ")}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[var(--color-graphite)] pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-yellow)] px-5 py-2.5 text-sm font-bold text-[var(--color-black)] transition-colors duration-150 hover:bg-[var(--color-yellow-dark)]"
            >
              Acessar projeto
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {project.secondaryLink && (
            <a
              href={project.secondaryLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-white)] underline-offset-4 transition-colors duration-150 hover:text-[var(--color-yellow)] hover:underline"
            >
              <Smartphone className="h-4 w-4 text-[var(--color-yellow)]" aria-hidden="true" />
              {project.secondaryLink.label}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function SecondaryProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-graphite)] bg-[#121216] transition-colors duration-200 ease-out hover:border-banana-yellow/50">
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-graphite)] bg-[var(--color-black)]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1440}
            height={900}
            loading="eager"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <div className="p-6 sm:p-7">
          <p className="text-sm font-semibold text-[var(--color-yellow)]">{project.category}</p>
          <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--color-white)] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2.5 text-base leading-relaxed text-[var(--color-gray)]">
            {project.description}
          </p>

          <dl className="mt-5 space-y-3 border-t border-[var(--color-graphite)] pt-4">
            <div>
              <dt className="text-sm font-semibold text-[var(--color-yellow)]">
                Problema que resolve
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--color-gray)]">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[var(--color-white)]">
                Solução desenvolvida
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-banana-white/90">
                {project.solution}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-graphite)] px-6 py-4 sm:px-7">
        <p className="text-sm font-medium text-[var(--color-gray)]">
          {project.technologies.join(" · ")}
        </p>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-yellow)] underline-offset-4 transition-colors duration-150 hover:text-[var(--color-white)] hover:underline"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            Repositório
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projetos"
      className="border-b border-[var(--color-graphite)] bg-[#101014] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-white)] sm:text-4xl">
            Sistemas, plataformas e aplicações em{" "}
            <span className="text-[var(--color-yellow)]">portfólio.</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[var(--color-gray)]">
            Soluções publicadas e projetos open source com foco em problema resolvido, arquitetura
            aplicada e código acessível.
          </p>
        </div>

        {/* Featured Editorial Showcase */}
        <div className="mt-12 space-y-8">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectRow key={project.id} project={project} reverse={index % 2 === 1} />
          ))}
        </div>

        {/* Open Source & Repository Projects */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {otherProjects.map((project) => (
            <SecondaryProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

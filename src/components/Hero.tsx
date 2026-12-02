"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  IconApiCore,
  IconDataCloud,
  IconInterface,
  IconShieldBlueprint,
} from "@/components/icons/BrandIcons";

interface ArchitectureLayer {
  id: string;
  label: string;
  title: string;
  stack: string;
  summary: string;
  endpoint: string;
  output: string;
  icon: typeof IconInterface;
}

const LAYERS: ArchitectureLayer[] = [
  {
    id: "interface",
    label: "Interface & Produto",
    title: "Experiência web e mobile responsiva",
    stack: "React · Next.js · React Native · Expo",
    summary:
      "Telas rápidas, acessíveis e desenhadas para o fluxo real de quem opera o sistema todos os dias.",
    endpoint: "UI / Client Layer",
    output: "Renderização híbrida, tipagem estática e foco em conversão.",
    icon: IconInterface,
  },
  {
    id: "api",
    label: "Núcleo & APIs",
    title: "Regras de negócio e integrações REST",
    stack: "Node.js · Fastify · PHP · Laravel · Python",
    summary:
      "Back-end estruturado para conectar aplicativos, painéis administrativos e serviços externos com segurança.",
    endpoint: "POST /api/v1/operacao",
    output: "Validação rigorosa, autenticação segura e respostas previsíveis.",
    icon: IconApiCore,
  },
  {
    id: "data",
    label: "Dados & Cloud",
    title: "Persistência relacional e isolamento",
    stack: "PostgreSQL · Prisma · Supabase · Firebase",
    summary:
      "Modelagem de dados consistente, controle de permissões por usuário e infraestrutura pronta para escalar.",
    endpoint: "PostgreSQL + Row Level Security",
    output: "Integridade transacional, backups e baixa latência.",
    icon: IconDataCloud,
  },
];

export function Hero() {
  const [activeId, setActiveId] = useState<string>(LAYERS[0].id);
  const activeLayer = LAYERS.find((layer) => layer.id === activeId) ?? LAYERS[0];
  const ActiveIcon = activeLayer.icon;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[var(--color-graphite)] bg-[var(--color-black)] bg-tech-grid pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle architectural radial glow bleeding from top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[32rem] w-[48rem] -translate-x-1/2 rounded-full bg-banana-yellow/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Monumental Full-Width Hero Copy */}
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display text-[clamp(2.5rem,6.4vw,5.25rem)] font-bold leading-[0.96] tracking-[-0.035em] text-[var(--color-white)]">
            Transformo ideias em{" "}
            <span className="text-[var(--color-yellow)]">soluções digitais.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-gray)] sm:text-lg">
            Aplicativos móveis, sistemas empresariais, plataformas web e APIs sob medida para
            empresas que precisam de software confiável e rápido.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[var(--color-yellow)] px-7 py-4 text-base font-bold text-[var(--color-black)] shadow-lg shadow-banana-yellow/10 transition-[background-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-yellow-dark)]"
            >
              Solicitar orçamento
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Wide Interactive Architecture Stage */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-[var(--color-graphite)] bg-[#111115] shadow-2xl">
            {/* Stage Header + Segmented Layer Switcher */}
            <div className="flex flex-col gap-4 border-b border-[var(--color-graphite)] bg-[#141419] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-2.5">
                <IconShieldBlueprint className="h-6 w-6" />
                <span className="font-display text-sm font-semibold text-[var(--color-white)]">
                  Arquitetura Silva Software
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Camadas da arquitetura"
                className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--color-graphite)] bg-[var(--color-black)] p-1"
              >
                {LAYERS.map((layer) => {
                  const isSelected = layer.id === activeId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveId(layer.id)}
                      className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-[background-color,color] duration-150 ease-out ${
                        isSelected
                          ? "bg-[var(--color-yellow)] font-bold text-[var(--color-black)]"
                          : "text-[var(--color-gray)] hover:text-[var(--color-white)]"
                      }`}
                    >
                      {layer.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Stage Body */}
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div key={activeLayer.id} className="animate-stage-in lg:col-span-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-graphite)] bg-[var(--color-black)] text-[var(--color-white)] sm:h-16 sm:w-16">
                    <ActiveIcon className="h-9 w-9 sm:h-10 sm:w-10" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-[var(--color-white)] sm:text-2xl">
                      {activeLayer.title}
                    </h2>
                    <p className="text-sm font-medium text-[var(--color-yellow)]">
                      {activeLayer.stack}
                    </p>
                  </div>
                </div>

                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[var(--color-gray)]">
                  {activeLayer.summary}
                </p>

                <div className="mt-6 flex flex-col gap-2 border-t border-[var(--color-graphite)] pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <span className="shrink-0 whitespace-nowrap text-sm font-semibold text-[var(--color-white)]">
                    {activeLayer.endpoint}
                  </span>
                  <span className="text-sm text-[var(--color-gray)] sm:text-right">
                    {activeLayer.output}
                  </span>
                </div>
              </div>

              {/* Architectural Flow Diagram */}
              <div className="lg:col-span-5" aria-hidden="true">
                <div className="space-y-3 rounded-xl border border-[var(--color-graphite)] bg-[var(--color-black)] p-4">
                  {LAYERS.map((layer, index) => {
                    const Icon = layer.icon;
                    const isCurrent = layer.id === activeId;
                    return (
                      <div key={layer.id}>
                        <button
                          type="button"
                          onClick={() => setActiveId(layer.id)}
                          tabIndex={-1}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-[border-color,background-color] duration-150 ${
                            isCurrent
                              ? "border-[var(--color-yellow)] bg-[#16161C]"
                              : "border-[var(--color-graphite)] bg-[#101014] hover:border-banana-yellow/40"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon
                              className={`h-6 w-6 ${
                                isCurrent ? "text-[var(--color-white)]" : "text-[var(--color-gray)]"
                              }`}
                            />
                            <span
                              className={`font-display text-sm font-semibold ${
                                isCurrent ? "text-[var(--color-white)]" : "text-[var(--color-gray)]"
                              }`}
                            >
                              {layer.label}
                            </span>
                          </div>
                          <span
                            className={`h-2 w-2 rounded-full ${
                              isCurrent ? "bg-[var(--color-yellow)]" : "bg-[var(--color-graphite)]"
                            }`}
                          />
                        </button>

                        {index < LAYERS.length - 1 && (
                          <div className="flex justify-center py-1">
                            <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
                              <line
                                x1="12"
                                y1="0"
                                x2="12"
                                y2="16"
                                stroke={isCurrent ? "#FFE135" : "#252529"}
                                strokeWidth="1.5"
                                strokeDasharray="3 3"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

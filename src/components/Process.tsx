"use client";

import { useState } from "react";
import { PROCESS_STEPS } from "@/data/process";

export function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPercent = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section
      id="processo"
      className="border-b border-[var(--color-graphite)] bg-[#101014] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-white)] sm:text-4xl">
            Da ideia à <span className="text-[var(--color-yellow)]">solução.</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[var(--color-gray)]">
            Etapas claras e previsíveis para você acompanhar cada avanço do projeto sem surpresas.
          </p>
        </div>

        {/* Desktop Progress Track */}
        <div className="mt-10 hidden lg:block">
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--color-graphite)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--color-yellow-dark)] to-[var(--color-yellow)] transition-[width] duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 4 Interactive Steps */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = index <= activeIndex;
            const isSelected = index === activeIndex;

            return (
              <article
                key={step.number}
                className={`group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-[border-color,background-color,box-shadow] duration-200 ease-out ${
                  isSelected
                    ? "border-[var(--color-yellow)] bg-[#16161B] shadow-lg shadow-banana-yellow/[0.05]"
                    : isActive
                      ? "border-banana-yellow/45 bg-[#121216]"
                      : "border-[var(--color-graphite)] bg-[var(--color-black)] hover:border-banana-yellow/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold tabular-nums transition-colors duration-150 ${
                        isActive
                          ? "bg-[var(--color-yellow)] text-[var(--color-black)]"
                          : "bg-[var(--color-graphite)] text-[var(--color-white)] group-hover:bg-banana-yellow/20 group-hover:text-[var(--color-yellow)]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full transition-colors duration-150 ${
                        isSelected
                          ? "bg-[var(--color-yellow)]"
                          : isActive
                            ? "bg-[var(--color-yellow-dark)]"
                            : "bg-[var(--color-graphite)]"
                      }`}
                    />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[var(--color-white)]">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isSelected}
                      className="cursor-pointer rounded-md text-left after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                    >
                      <span>{step.title}</span>
                    </button>
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[var(--color-gray)]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--color-graphite)] pt-3.5">
                  <span className="text-sm font-medium text-[var(--color-yellow)]">
                    {step.deliverable}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { translate } from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";
import { homeSection } from "@/lib/portfolio/home-sections";

const stages = ["analyze", "scope", "build", "review", "deliver"] as const;
// A feature branches from the main line and rejoins it after review.
const route =
  "M24 0 V108 C24 140 68 143 68 180 V252 C68 288 24 290 24 324 V360";

function useWorkflowTrace() {
  const graph = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = graph.current;
    if (!element) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const progress = reduce.matches
        ? 1
        : Math.min(
            1,
            Math.max(0, (innerHeight * 0.9 - bounds.top) / bounds.height),
          );
      element.style.setProperty("--draw", String(progress));
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    paint();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);

  return graph;
}

export function FeatureWorkflow() {
  const locale = useLocale();
  const graph = useWorkflowTrace();

  return (
    <section className="feature-workflow" id={homeSection.approach}>
      <div className="page-wrap workflow-layout">
        <div>
          <h2 className="section-heading">
            {translate(locale, "approach.heading")}
          </h2>
        </div>
        <div className="workflow-graph" ref={graph}>
          <svg
            className="workflow-rail"
            viewBox="0 0 100 360"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="workflow-baseline"
              d="M24 108V324"
              strokeDasharray="3 6"
            />
            <path className="workflow-track" d={route} />
            <path className="workflow-trace" d={route} />
          </svg>
          <ol className="workflow-stages">
            {stages.map((id, index) => (
              <li key={id}>
                <span className="workflow-node" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-card font-medium">
                    {translate(locale, `approach.${id}.title`)}
                  </h3>
                  <p>{translate(locale, `approach.${id}.body`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

import { Fragment } from "react";

type GospelFlowProps = {
  steps: readonly string[];
  variant?: "banner" | "large";
  label?: string;
};

export function GospelFlow({ steps, variant, label }: GospelFlowProps) {
  const className = [
    "gospel-flow",
    variant === "banner" ? "gospel-flow--banner" : "",
    variant === "large" ? "gospel-flow--large" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className} aria-label={label} aria-hidden={label ? undefined : true}>
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i > 0 && <span className="gospel-flow__arrow">→</span>}
          <span>{step}</span>
        </Fragment>
      ))}
    </div>
  );
}

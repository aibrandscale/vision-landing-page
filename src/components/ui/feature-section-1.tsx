import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CornerFrame } from "@/components/ui/corner-frame";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

interface CallToAction {
  title: React.ReactNode;
  description?: string;
  primaryLabel: string;
  primaryAction?: () => void;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface FeatureSectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: React.ReactNode;
  mainIcon?: React.ReactNode;
  title: string;
  subtitle: string;
  features: Feature[];
  callToAction?: CallToAction;
}

const FeatureSection = React.forwardRef<HTMLElement, FeatureSectionProps>(
  (
    { eyebrow, mainIcon, title, subtitle, features, callToAction, className, ...props },
    ref
  ) => {
    return (
      <section
        ref={ref}
        className={cn("relative mx-auto max-w-5xl px-5 md:px-8 py-20 md:py-28", className)}
        {...props}
      >
        <div className="flex flex-col items-center text-center">
          {eyebrow}
          {mainIcon && (
            <div className="mt-5 mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-accent-500)]/15 border border-[var(--color-accent-400)]/30 text-[var(--color-accent-400)]">
              {mainIcon}
            </div>
          )}
          <h2 className="mt-3 font-display text-[42px] sm:text-[52px] md:text-[60px] leading-[1.02] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] md:text-[17px] leading-[1.6] text-[var(--color-fg-muted)]">
            {subtitle}
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-8 text-left sm:mt-16 lg:max-w-none lg:grid-cols-2">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-x-5">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[var(--color-accent-500)]/15 border border-[var(--color-accent-400)]/30 text-[var(--color-accent-400)]">
                {feature.icon}
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-[18px] md:text-[18px] font-semibold tracking-[-0.01em] text-white">
                    {feature.title}
                  </h3>
                  {feature.badge && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--color-accent-500)]/15 border border-[var(--color-accent-400)]/40 text-[9px] uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
                      <span className="w-1 h-1 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_8px_rgba(140,69,255,0.8)]" />
                      {feature.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[15px] md:text-[14px] leading-[1.6] text-[var(--color-fg-dim)]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {callToAction && (
          <CornerFrame className="mt-16 rounded-lg p-8 md:p-12 text-center sm:mt-20">
            <h3 className="font-display text-[30px] sm:text-[36px] md:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-white max-w-xl mx-auto">
              {callToAction.title}
            </h3>
            {callToAction.description && (
              <p className="mt-3 text-[14px] md:text-[15px] leading-[1.6] text-[var(--color-fg-muted)]">
                {callToAction.description}
              </p>
            )}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={callToAction.primaryAction}
                className="vs-cta-premium w-full sm:w-auto h-14 px-10 rounded-full text-[16px] font-semibold inline-flex items-center justify-center"
              >
                <span className="relative">{callToAction.primaryLabel}</span>
              </button>
              {callToAction.secondaryLabel && (
                <Button
                  variant="outline"
                  asChild
                  className="w-full sm:w-auto h-11 px-7 rounded-full text-[14px]"
                >
                  <a href={callToAction.secondaryHref ?? "#"}>{callToAction.secondaryLabel}</a>
                </Button>
              )}
            </div>
          </CornerFrame>
        )}
      </section>
    );
  }
);
FeatureSection.displayName = "FeatureSection";

export { FeatureSection };

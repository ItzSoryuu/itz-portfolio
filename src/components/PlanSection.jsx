import { plans } from "@/data/Plan";

export const PlanSection = () => {
  return (
    <section
      id="plan"
      className="py-16 sm:py-20 lg:py-24 border-b border-border bg-secondary/45"
    >
      <div className="page-container">
        <div className="max-w-2xl mb-12">
          <p className="section-eyebrow mb-3">06 / Next Step</p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.015em] leading-[1.15] text-foreground mb-4">
            Target universities
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Undergraduate Industrial Engineering programs I am preparing to
            apply to after graduating from high school.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className="border-t-2 border-foreground/80 pt-6 flex flex-col h-full"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {plan.code}
                </span>
                <span className="font-mono text-xs font-medium text-primary">
                  {plan.pathway}
                </span>
              </div>

              <h3 className="font-display text-2xl font-medium text-foreground leading-snug mb-1">
                {plan.university}
              </h3>
              <p className="text-sm font-medium text-muted-foreground mb-4">
                {plan.major} &middot; {plan.faculty}
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                {plan.description}
              </p>

              <a
                href={plan.more}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sm min-h-11 inline-flex items-center self-start"
              >
                {plan.linkLabel}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

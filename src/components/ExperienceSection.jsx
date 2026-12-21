import { experiences } from "@/data/Experience";

export const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 lg:py-24 border-b border-border bg-secondary/45"
    >
      <div className="page-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="section-eyebrow mb-3">02 / Experience</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.015em] leading-[1.15] text-foreground">
              High school record
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-[44ch]">
            Mentorship, student organizations, research, and competitions from
            2024 to 2026.
          </p>
        </div>

        <ol className="border-t border-border divide-y divide-border">
          {experiences.map((exp, idx) => (
            <li
              key={`${exp.title}-${idx}`}
              className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
            >
              <div className="md:col-span-3 flex flex-wrap items-center gap-2.5 md:pt-1">
                <span className="font-mono text-sm text-foreground tabular-nums">
                  {exp.period}
                </span>
                {exp.ongoing && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-sm border border-primary/40 bg-primary/10 text-primary font-mono text-[11px] font-medium">
                    Current
                  </span>
                )}
              </div>

              <div className="md:col-span-9">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                    {exp.title}
                  </h3>
                  <span className="text-sm font-medium text-muted-foreground">
                    {exp.subtitle}
                  </span>
                </div>

                <p className="mt-2.5 text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-[68ch]">
                  {exp.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-mono text-muted-foreground">
                  {exp.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

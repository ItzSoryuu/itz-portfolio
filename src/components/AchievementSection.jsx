import { achievement } from "@/data/Achievement";

const categoryLabels = {
  champion: "Champion",
  medalist: "Medalist",
  award: "Award",
  participant: "Participant",
};

export const AchievementSection = () => {
  return (
    <section
      id="achievement"
      className="py-16 sm:py-20 lg:py-24 border-b border-border bg-secondary/45"
    >
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="section-eyebrow mb-3">04 / Honors</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.015em] leading-[1.15] text-foreground mb-4">
              Achievements and recognition
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[36ch]">
              Competitions, academic distinctions, and school programs attained
              during high school.
            </p>
          </div>

          <ul className="lg:col-span-8 border-t border-border divide-y divide-border">
            {achievement.map((item) => (
              <li
                key={item.name}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-3 font-mono text-xs uppercase tracking-[0.05em] text-muted-foreground">
                  {categoryLabels[item.category] || item.category}
                </span>
                <div className="sm:col-span-9">
                  <h3 className="text-base sm:text-lg font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

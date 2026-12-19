import { grade } from "@/data/Grade";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const getGradeToneClass = (score) => {
  if (score >= 95) return "text-[var(--color-grade-high)]";
  if (score >= 90) return "text-[var(--color-grade-good)]";
  if (score >= 80) return "text-[var(--color-grade-mid)]";
  return "text-[var(--color-grade-low)]";
};

const getGradeBarColor = (score) => {
  if (score >= 95) return "bg-[var(--color-grade-high)]";
  if (score >= 90) return "bg-[var(--color-grade-good)]";
  if (score >= 80) return "bg-[var(--color-grade-mid)]";
  return "bg-[var(--color-grade-low)]";
};

export const GradeSection = () => {
  const [activeSemester, setActiveSemester] = useState(grade[0]?.id ?? 1);
  const [sortBy, setSortBy] = useState("default");
  const tabRefs = useRef([]);

  const currentSemester = grade.find((s) => s.id === activeSemester);

  const displayedGrades = useMemo(() => {
    const items = currentSemester?.grades ? [...currentSemester.grades] : [];
    if (sortBy === "highest") {
      items.sort((a, b) => b.grade - a.grade);
    }
    return items;
  }, [currentSemester, sortBy]);

  const average = useMemo(() => {
    if (!currentSemester || !currentSemester.grades?.length) return null;
    const sum = currentSemester.grades.reduce((acc, g) => acc + g.grade, 0);
    return (sum / currentSemester.grades.length).toFixed(2);
  }, [currentSemester]);

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % grade.length;
    if (e.key === "ArrowLeft")
      nextIndex = (index - 1 + grade.length) % grade.length;
    if (e.key === "Home") nextIndex = 0;
    if (e.key === "End") nextIndex = grade.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveSemester(grade[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="grade"
      className="py-16 sm:py-20 lg:py-24 border-b border-border"
    >
      <div className="page-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-eyebrow mb-3">05 / Transcript</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.015em] leading-[1.15] text-foreground">
              Academic grades
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-[54ch]">
              Report card scores from Semester 1 through Semester 5. Select a
              semester to inspect subject scores and the average.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-auto">
            <span className="font-mono text-xs text-muted-foreground">
              Order:
            </span>
            <button
              type="button"
              onClick={() => setSortBy("default")}
              aria-pressed={sortBy === "default"}
              className={cn(
                "min-h-11 px-3 rounded-md text-xs font-medium border transition-colors",
                sortBy === "default"
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              Subject list
            </button>
            <button
              type="button"
              onClick={() => setSortBy("highest")}
              aria-pressed={sortBy === "highest"}
              className={cn(
                "min-h-11 px-3 rounded-md text-xs font-medium border transition-colors",
                sortBy === "highest"
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              Highest first
            </button>
          </div>
        </div>

        {/* Underline semester tabs */}
        <div
          role="tablist"
          aria-label="Academic semesters"
          className="flex flex-wrap gap-1 border-b border-border mb-8"
        >
          {grade.map((sem, index) => {
            const isSelected = activeSemester === sem.id;
            return (
              <button
                key={sem.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`semester-tab-${sem.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`semester-panel-${sem.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveSemester(sem.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={cn(
                  "min-h-11 px-4 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap",
                  isSelected
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {sem.label}
              </button>
            );
          })}
        </div>

        {/* Tab panel */}
        <div
          id={`semester-panel-${activeSemester}`}
          role="tabpanel"
          aria-labelledby={`semester-tab-${activeSemester}`}
          className="rounded-sm border border-border bg-card overflow-hidden"
        >
          {!currentSemester || displayedGrades.length === 0 ? (
            <div className="p-10 sm:p-12 text-center">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No scores published for this semester yet
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Scores will appear here once the report card is released. Select
                another semester tab above to view recorded grades.
              </p>
            </div>
          ) : (
            <>
              <div className="px-5 sm:px-6 py-4 border-b border-border bg-secondary/50 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                    {currentSemester.label} Average ({displayedGrades.length}{" "}
                    subjects)
                  </span>
                </div>
                <div className="font-mono text-2xl sm:text-3xl font-medium text-foreground tabular-nums">
                  {average}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-border">
                <ul className="divide-y divide-border">
                  {displayedGrades
                    .slice(0, Math.ceil(displayedGrades.length / 2))
                    .map((item) => (
                      <li
                        key={item.subject}
                        className="px-5 sm:px-6 py-3.5 grid grid-cols-[1fr_4.5rem_2.5rem] sm:grid-cols-[1fr_6.5rem_2.75rem] gap-3 items-center"
                      >
                        <span className="text-sm font-medium text-foreground min-w-0">
                          {item.subject}
                        </span>
                        <div
                          className="h-1.5 rounded-full bg-secondary overflow-hidden"
                          aria-hidden="true"
                        >
                          <div
                            className={cn(
                              "h-full rounded-full transition-[width] duration-300 ease-out",
                              getGradeBarColor(item.grade)
                            )}
                            style={{ width: `${item.grade}%` }}
                          />
                        </div>
                        <span
                          className={cn(
                            "text-right font-mono text-sm font-medium tabular-nums",
                            getGradeToneClass(item.grade)
                          )}
                        >
                          {item.grade}
                        </span>
                      </li>
                    ))}
                </ul>

                <ul className="divide-y divide-border border-t lg:border-t-0 border-border">
                  {displayedGrades
                    .slice(Math.ceil(displayedGrades.length / 2))
                    .map((item) => (
                      <li
                        key={item.subject}
                        className="px-5 sm:px-6 py-3.5 grid grid-cols-[1fr_4.5rem_2.5rem] sm:grid-cols-[1fr_6.5rem_2.75rem] gap-3 items-center"
                      >
                        <span className="text-sm font-medium text-foreground min-w-0">
                          {item.subject}
                        </span>
                        <div
                          className="h-1.5 rounded-full bg-secondary overflow-hidden"
                          aria-hidden="true"
                        >
                          <div
                            className={cn(
                              "h-full rounded-full transition-[width] duration-300 ease-out",
                              getGradeBarColor(item.grade)
                            )}
                            style={{ width: `${item.grade}%` }}
                          />
                        </div>
                        <span
                          className={cn(
                            "text-right font-mono text-sm font-medium tabular-nums",
                            getGradeToneClass(item.grade)
                          )}
                        >
                          {item.grade}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <p className="mt-4 font-mono text-xs text-muted-foreground">
          Scale note: blue 95+, green 90-94, ochre 80-89, red below 80.
        </p>
      </div>
    </section>
  );
};

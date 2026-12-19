import { projects } from "@/data/Projects";

const imageDimensions = {
  1: { width: 1131, height: 637 },
  2: { width: 1920, height: 1080 },
  3: { width: 1599, height: 899 },
};

const demoLabels = {
  1: "View research file",
  2: "Open live app",
  3: "Watch recap reel",
};

export const WorksSection = () => {
  const [featured, ...secondary] = projects;
  const featuredSize = imageDimensions[featured.id] || {
    width: 1280,
    height: 720,
  };

  return (
    <section
      id="works"
      className="py-16 sm:py-20 lg:py-24 border-b border-border"
    >
      <div className="page-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="section-eyebrow mb-3">03 / Selected Works</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.015em] leading-[1.15] text-foreground">
              Projects and research
            </h2>
          </div>
          <a
            href="https://github.com/ItzSoryuu"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-sm min-h-11 inline-flex items-center self-start md:self-auto"
          >
            GitHub profile (@ItzSoryuu)
          </a>
        </div>

        {/* Lead featured work */}
        {featured && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 mb-12 border-b border-border items-center">
            <div className="lg:col-span-7 overflow-hidden rounded-sm border border-border bg-card">
              <img
                src={featured.image}
                alt={`Interface and architectural mockup screenshot of ${featured.title}`}
                width={featuredSize.width}
                height={featuredSize.height}
                loading="lazy"
                className="w-full aspect-video object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-primary mb-2">
                Featured Entry &middot; 01
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-3">
                {featured.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                {featured.description}
              </p>
              <ul className="flex flex-wrap gap-2 mb-6">
                {featured.tags.map((tag) => (
                  <li
                    key={`${featured.id}-${tag}`}
                    className="px-2.5 py-1 rounded-sm bg-secondary text-secondary-foreground font-mono text-xs"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-5 items-center">
                {featured.demoUrlExist && (
                  <a
                    href={featured.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    {demoLabels[featured.id] || "Open project"}
                  </a>
                )}
                {featured.githubUrlExist && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm min-h-11 inline-flex items-center"
                  >
                    Source code
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {/* Secondary works */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {secondary.map((project, idx) => {
            const dims = imageDimensions[project.id] || {
              width: 1280,
              height: 720,
            };
            return (
              <article key={project.id} className="flex flex-col h-full">
                <div className="overflow-hidden rounded-sm border border-border bg-card mb-5">
                  <img
                    src={project.image}
                    alt={`Interface and architectural mockup screenshot of ${project.title}`}
                    width={dims.width}
                    height={dims.height}
                    loading="lazy"
                    className="w-full aspect-video object-cover"
                  />
                </div>

                <p className="font-mono text-xs text-muted-foreground mb-1.5 tabular-nums">
                  0{idx + 2}
                </p>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <li
                      key={`${project.id}-${tag}`}
                      className="px-2.5 py-0.5 rounded-sm bg-secondary text-secondary-foreground font-mono text-xs"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-5 items-center pt-4 border-t border-border">
                  {project.demoUrlExist && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-sm min-h-11 inline-flex items-center"
                    >
                      {demoLabels[project.id] || "Open project"}
                    </a>
                  )}
                  {project.githubUrlExist && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-sm min-h-11 inline-flex items-center"
                    >
                      Source code
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

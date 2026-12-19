const focusAreas = [
  {
    index: "01",
    title: "Web Development",
    description:
      "Building responsive websites and full-stack applications with React, Next.js, and Tailwind CSS.",
  },
  {
    index: "02",
    title: "Collaboration",
    description:
      "Contributing directly inside student organizations and event teams to ship shared programs.",
  },
  {
    index: "03",
    title: "Project Management",
    description:
      "Coordinating tasks, timelines, and documentation from initial concept through delivery.",
  },
];

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 border-b border-border"
    >
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">01 / About</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.015em] leading-[1.15] text-foreground mb-6">
              Balancing academic rigor with hands-on building
            </h2>

            <div className="space-y-4 text-base text-muted-foreground leading-[1.7] max-w-[64ch]">
              <p>
                I am a 12th-grade student at SMAIT Ummul Quro Bogor with a
                strong interest in STEM (Science, Technology, Engineering, and
                Mathematics). Throughout high school, I have worked to balance
                academic performance with active participation in school
                organizations.
              </p>
              <p>
                I intend to study Industrial Engineering to work at the
                intersection of technology, operations, and industrial systems,
                with target universities including Universitas Indonesia,
                Institut Teknologi Bandung, and Institut Teknologi Sepuluh
                Nopember.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground mb-4">
              Core Areas
            </p>
            <dl className="divide-y divide-border border-t border-b border-border">
              {focusAreas.map((area) => (
                <div
                  key={area.index}
                  className="py-5 grid grid-cols-[2.25rem_1fr] gap-3 items-baseline"
                >
                  <span className="font-mono text-xs text-primary tabular-nums">
                    {area.index}
                  </span>
                  <div>
                    <dt className="text-base font-semibold text-foreground">
                      {area.title}
                    </dt>
                    <dd className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {area.description}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="py-14 sm:py-20 lg:py-24 border-b border-border"
    >
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Portrait figure - above headline on phone, right column on desktop */}
          <figure className="order-1 lg:order-2 lg:col-span-4 max-w-[18rem] sm:max-w-[20rem] lg:max-w-none mx-auto lg:mx-0 w-full">
            <div className="overflow-hidden rounded-sm border border-border bg-card p-2">
              <img
                src="/profile-photo.jpg"
                alt="Portrait of Hanif Baihaqi Abdurrahman"
                width="816"
                height="1088"
                fetchPriority="high"
                className="w-full aspect-[3/4] object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
              <span>Hanif Baihaqi A.</span>
              <span>Bogor, ID</span>
            </figcaption>
          </figure>

          {/* Editorial intro */}
          <div className="order-2 lg:order-1 lg:col-span-8 flex flex-col justify-center lg:pt-6">
            <p className="section-eyebrow mb-4">
              Portfolio &middot; STEM &amp; Web Development
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.06] tracking-[-0.02em] font-medium text-foreground mb-6">
              Hanif Baihaqi Abdurrahman
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-[60ch] leading-[1.65] mb-8">
              12th-grade student at SMAIT Ummul Quro Bogor focused on science,
              engineering, and building practical web software. Preparing to
              study Industrial Engineering while documenting projects, research,
              and academic records here.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a href="#works" className="btn-primary">
                View selected works
              </a>
              <a href="#contact" className="btn-secondary">
                Send a message
              </a>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-border max-w-2xl">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                  School
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  SMAIT Ummul Quro Bogor
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  React, Next.js, IoT &amp; STEM
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                  Target Field
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  Industrial Engineering
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

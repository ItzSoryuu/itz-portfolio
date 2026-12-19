export const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/35 py-10">
      <div className="page-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-medium text-foreground">
            itz<span className="text-primary">.</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Hanif Baihaqi Abdurrahman
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
        >
          <a
            href="#about"
            className="hover:text-foreground transition-colors min-h-11 inline-flex items-center"
          >
            About
          </a>
          <a
            href="#works"
            className="hover:text-foreground transition-colors min-h-11 inline-flex items-center"
          >
            Works
          </a>
          <a
            href="#grade"
            className="hover:text-foreground transition-colors min-h-11 inline-flex items-center"
          >
            Grades
          </a>
          <a
            href="#contact"
            className="hover:text-foreground transition-colors min-h-11 inline-flex items-center"
          >
            Contact
          </a>
          <a
            href="#hero"
            className="btn-secondary min-h-11 px-4"
          >
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
};

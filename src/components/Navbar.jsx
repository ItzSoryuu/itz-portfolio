import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ThemeToggle } from "../components/ThemeToggle";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Works", href: "#works" },
  { name: "Honors", href: "#achievement" },
  { name: "Grades", href: "#grade" },
  { name: "Plans", href: "#plan" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus({ preventScroll: true });
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isMenuOpen) {
        const currentScrollY = window.scrollY;
        setIsMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        requestAnimationFrame(() => {
          if (window.scrollY !== currentScrollY) {
            window.scrollTo(0, currentScrollY);
          }
        });
      }
    };

    if (isMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setActiveSection(id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      }
    );

    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    sections.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    const currentScrollY = window.scrollY;
    setIsMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      if (window.scrollY !== currentScrollY) {
        window.scrollTo(0, currentScrollY);
      }
    });
  };

  return (
    <header
      className={cn(
        "sticky top-0 left-0 w-full z-40 border-b transition-colors duration-200",
        isScrolled
          ? "bg-background/92 backdrop-blur-md border-border"
          : "bg-background border-border/60"
      )}
    >
      <div className="page-container h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="font-display text-2xl font-semibold tracking-tight text-foreground hover:text-primary transition-colors min-h-11 inline-flex items-center shrink-0"
          aria-label="Hanif Baihaqi, back to top"
        >
          itz<span className="text-primary">.</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "px-3 min-h-11 inline-flex items-center text-sm rounded-md transition-colors duration-150",
                  isActive
                    ? "text-primary font-semibold underline decoration-2 underline-offset-[14px]"
                    : "text-muted-foreground hover:text-foreground font-medium"
                )}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 h-11 px-3 rounded-md border border-border bg-card text-foreground text-sm font-medium transition-colors duration-150 hover:border-primary hover:text-primary"
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <>
            <div
              className={cn(
                "fixed inset-0 bg-black/50 z-50 transition-opacity duration-200 lg:hidden",
                isMenuOpen
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              )}
              onClick={closeMenu}
              aria-hidden="true"
            />

            <aside
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              aria-hidden={!isMenuOpen}
              className={cn(
                "fixed top-0 right-0 bottom-0 h-dvh w-[min(20rem,88vw)] bg-background border-l border-border z-50 flex flex-col p-6 transition-transform duration-200 ease-out lg:hidden",
                isMenuOpen ? "translate-x-0 visible" : "translate-x-full invisible"
              )}
            >
              <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                <span className="font-display text-xl font-semibold text-foreground">
                  itz<span className="text-primary">.</span>
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center h-11 w-11 rounded-md border border-border bg-card text-foreground hover:border-primary hover:text-primary transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile primary" className="flex flex-col gap-1 overflow-y-auto">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "min-h-11 px-3 flex items-center justify-between rounded-md text-base transition-colors",
                        isActive
                          ? "bg-secondary text-primary font-semibold"
                          : "text-foreground hover:bg-secondary/70"
                      )}
                    >
                      <span>{item.name}</span>
                    </a>
                  );
                })}
              </nav>
            </aside>
          </>,
          document.body
        )}
    </header>
  );
};

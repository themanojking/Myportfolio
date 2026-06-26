import { useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const TABS = [
  { id: "home", label: "home" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "about", label: "about" },
  { id: "contact", label: "contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-bg/90 backdrop-blur-md border-b border-border" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <button
            onClick={() => goTo("home")}
            className="flex items-center gap-2 font-mono text-sm text-text-bright hover:text-cyan transition-colors"
            aria-label="Go to home"
          >
            <Terminal size={16} className="text-cyan" strokeWidth={2} />
            <span>Manojkumar</span>
          </button>

          {/* Desktop tab bar */}
          <div className="hidden md:flex items-center gap-1 font-mono text-sm">
            {TABS.map((tab) => {
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => goTo(tab.id)}
                  className={`relative px-3 py-1.5 rounded-md transition-colors flex items-center gap-2 ${
                    isActive
                      ? "text-text-bright bg-surface-2"
                      : "text-text-dim hover:text-text hover:bg-surface"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? "bg-cyan" : "bg-text-dim/40"
                    }`}
                  />
                  ~/{tab.label}
                </button>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-text-bright p-2 -mr-2"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="px-4 sm:px-6 pb-4 flex flex-col gap-1 font-mono text-sm bg-bg/95 backdrop-blur-md border-b border-border">
          {TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => goTo(tab.id)}
                className={`text-left px-3 py-2.5 rounded-md flex items-center gap-2 ${
                  isActive ? "text-text-bright bg-surface-2" : "text-text-dim"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-cyan" : "bg-text-dim/40"}`} />
                ~/{tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}

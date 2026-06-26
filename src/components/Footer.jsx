import { profile } from "../data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-text-dim">
        <p>
          © {year} {profile.name}. Built with React + Vite + Tailwind.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-cyan transition-colors"
        >
          cd ~/home
        </button>
      </div>
    </footer>
  );
}

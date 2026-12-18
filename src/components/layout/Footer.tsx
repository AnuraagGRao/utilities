import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 mt-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-semibold text-slate-300">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>utils.anuraaggrao.com</span>
          </div>
          <span className="hidden sm:inline text-slate-700">|</span>
          <span className="text-slate-400">Browser-based tools and server-backed lookups.</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://anuraaggrao.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            Built by Anuraag Rao
          </a>
        </div>
      </div>
    </footer>
  );
}

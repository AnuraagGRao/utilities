"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Command, Search, Terminal, ExternalLink, Globe, LogIn, LogOut
} from "lucide-react";
import { CommandPalette } from "../CommandPalette";
import { useAuth } from "@/context/AuthContext";
import { TOOLS } from "@/lib/tools";

export function Navbar() {
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const pathname = usePathname();
  const { user, loading, login, logout } = useAuth();
  const topTools = TOOLS.slice(0, 4);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isHubActive = pathname === "/";

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 sm:gap-6 min-w-0">
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-900 border border-cyan-500/40 flex items-center justify-center">
                <Terminal className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                    utils
                  </span>
                  <span className="text-[11px] sm:text-xs text-slate-500 font-mono hidden xs:inline">
                    .anuraaggrao.com
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 hidden sm:inline">
                  Developer tools
                </span>
              </div>
            </Link>

            {/* Dynamic Navigation Links (Adaptive to Screen & Usage) */}
            <nav className="flex items-center gap-1 min-w-0">
              {/* Always show Hub */}
              <Link
                href="/"
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 ${
                  isHubActive
                    ? "bg-cyan-500/15 text-cyan-200 border border-cyan-500/40"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                }`}
              >
                Hub
              </Link>

              {/* Quick links */}
              {topTools.map((tool, idx) => {
                const isActive = pathname === tool.path;
                
                // Responsive visibility:
                // idx === 0 (Top 1): visible on ALL screens (including mobile)
                // idx === 1 (Top 2): visible on sm+ screens
                // idx === 2 (Top 3): visible on md+ screens
                // idx === 3 (Top 4): visible on lg+ screens
                let visibilityClass = "flex";
                if (idx === 1) visibilityClass = "hidden sm:flex";
                if (idx === 2) visibilityClass = "hidden md:flex";
                if (idx === 3) visibilityClass = "hidden lg:flex";

                return (
                  <Link
                    key={tool.id}
                    href={tool.path}
                    className={`${visibilityClass} items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 ${
                      isActive
                        ? "bg-cyan-500/15 text-cyan-200 border border-cyan-500/40"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                    }`}
                  >
                    <span className="truncate max-w-[90px] sm:max-w-none">{tool.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Quick Search, Auth & Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setIsPaletteOpen(true)}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/40 text-xs text-slate-400 hover:text-slate-200 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-slate-400 border border-slate-700">
                <Command className="w-2.5 h-2.5" /> K
              </kbd>
            </button>

            {/* Firebase Auth User Status */}
            {!loading && (
              user ? (
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-1.5 p-1 pl-1.5 sm:pl-2 pr-2 sm:pr-3 rounded-xl bg-slate-900 border border-slate-800">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || "User"}
                        className="w-5 h-5 rounded-full ring-1 ring-cyan-500/40 shrink-0"
                      />
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                        {user.displayName?.[0] || "U"}
                      </div>
                    )}
                    <span className="text-xs text-slate-200 font-medium hidden sm:inline max-w-[80px] truncate">
                      {user.displayName?.split(" ")[0] || "User"}
                    </span>
                    <button
                      onClick={logout}
                      title="Sign Out"
                      className="p-1 rounded-md text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                    >
                      <LogOut className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={login}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-cyan-500 text-xs font-medium text-slate-950 hover:bg-cyan-400 transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">Sign In</span>
                </button>
              )
            )}

            <a
              href="https://anuraaggrao.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-cyan-400 hover:bg-slate-900/60 border border-transparent hover:border-slate-800 transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>anuraaggrao.com</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>
          </div>
        </div>
      </header>

      <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />
    </>
  );
}

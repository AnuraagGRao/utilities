"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Braces, Ruler, Globe, Tag, KeyRound, GitCompare, 
  Search, ArrowRight, Command,
  Binary, Hash, Clock, History, Code2, Camera
} from "lucide-react";
import { TOOLS, TOOL_CATEGORIES } from "@/lib/tools";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchFilter, setSearchFilter] = useState("");

  const filteredTools = [...TOOLS]
    .filter((tool) => {
      const matchesCat = selectedCategory === "All" || tool.category === selectedCategory;
      const matchesSearch =
        !searchFilter ||
        tool.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
        tool.tags.some((t) => t.toLowerCase().includes(searchFilter.toLowerCase()));
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const getToolIcon = (name: string) => {
    switch (name) {
      case "Braces":
        return <Braces className="w-6 h-6 text-cyan-400" />;
      case "Ruler":
        return <Ruler className="w-6 h-6 text-cyan-400" />;
      case "Globe":
        return <Globe className="w-6 h-6 text-cyan-400" />;
      case "Tag":
        return <Tag className="w-6 h-6 text-cyan-400" />;
      case "KeyRound":
        return <KeyRound className="w-6 h-6 text-cyan-400" />;
      case "GitCompare":
        return <GitCompare className="w-6 h-6 text-cyan-400" />;
      case "Binary":
        return <Binary className="w-6 h-6 text-cyan-400" />;
      case "Hash":
        return <Hash className="w-6 h-6 text-cyan-400" />;
      case "Clock":
        return <Clock className="w-6 h-6 text-cyan-400" />;
      case "History":
        return <History className="w-6 h-6 text-cyan-400" />;
      case "Code2":
        return <Code2 className="w-6 h-6 text-cyan-400" />;
      case "Camera":
        return <Camera className="w-6 h-6 text-cyan-400" />;
      default:
        return <Code2 className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center">
      <section className="w-full pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center relative overflow-hidden">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.15]">
          Developer tools for everyday work
        </h1>

        <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Format and inspect JSON, test regular expressions, compare text, work with hashes, convert timestamps, and more. Most tools process data in your browser; subdomain and deal lookups use server requests.
        </p>

        <div className="mt-8 w-full max-w-lg relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search tools..."
            aria-label="Search tools"
            className="w-full pl-11 pr-24 py-3 rounded-xl bg-slate-900 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-colors"
          />
          <div className="absolute right-3 top-2.5 flex items-center gap-1 text-[11px] font-mono text-slate-500 bg-slate-800/80 px-2 py-1 rounded-lg border border-slate-700/60">
            <Command className="w-3 h-3" /> K
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {TOOL_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? "bg-cyan-500/15 text-cyan-200 border border-cyan-500/40"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

        </div>
      </section>

      <section className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => {
            return (
              <Link
                key={tool.id}
                href={tool.path}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-600 hover:bg-slate-900/90 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      {getToolIcon(tool.iconName)}
                    </div>
                    <span className="text-xs text-slate-500">{tool.category}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                    <span>{tool.name}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400">
                    <span>Launch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

    </div>
  );
}

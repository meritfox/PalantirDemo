"use client";

import { victories, categoryLabels } from "@/lib/data/victories";
import { colonels } from "@/lib/data/colonels";
import { useState } from "react";

const categories = ["all", "war_ops", "internal_security", "peace_missions", "special"] as const;

const categoryIcons: Record<string, string> = {
    all: "📋",
    war_ops: "⚔️",
    internal_security: "🛡️",
    peace_missions: "🕊️",
    special: "🎯",
};

const categoryColorMap: Record<string, string> = {
    war_ops: "accent-red",
    internal_security: "accent-amber",
    peace_missions: "accent-blue",
    special: "accent-cyan",
};

export default function VictoriesPage() {
    const [activeCategory, setActiveCategory] = useState<string>("all");
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const filtered = victories.filter((v) => {
        const matchesCat = activeCategory === "all" || v.category === activeCategory;
        const matchesSearch = searchQuery
            ? v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.location.toLowerCase().includes(searchQuery.toLowerCase())
            : true;
        return matchesCat && matchesSearch;
    });

    return (
        <div className="min-h-screen p-4 md:p-8">
            {/* Header */}
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-accent-red rounded-full animate-pulse"></span>
                    <span className="text-[11px] font-mono text-accent-red uppercase tracking-widest">Intel // Battle Archive</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    Victory & <span className="text-accent-red">Battle</span> Archive
                </h1>
                <p className="text-tactical-100 mt-2">Complete record of operations, engagements, and special missions.</p>
            </header>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {Object.entries(categoryLabels).map(([key, label]) => {
                    const count = victories.filter((v) => v.category === key).length;
                    const color = categoryColorMap[key] || "accent-cyan";
                    return (
                        <button
                            key={key}
                            onClick={() => setActiveCategory(key === activeCategory ? "all" : key)}
                            className={`glass-panel p-4 rounded-lg text-left transition-all ${activeCategory === key ? `border-${color}/50 glow-cyan` : ""
                                }`}
                        >
                            <p className="text-xs font-mono text-tactical-100 uppercase tracking-wider">{label}</p>
                            <p className={`stat-value text-2xl text-${color} mt-1`}>{count}</p>
                        </button>
                    );
                })}
            </div>

            {/* Filters */}
            <div className="glass-panel p-4 rounded-lg mb-8">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="relative flex-1">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tactical-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search operations..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-tactical-700 border border-hud-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-tactical-200 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/30 transition"
                        />
                    </div>

                    {/* Category Tabs */}
                    <div className="flex items-center gap-1 flex-wrap">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${activeCategory === cat
                                        ? "bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30"
                                        : "text-tactical-200 hover:bg-tactical-500/50 border border-transparent"
                                    }`}
                            >
                                <span>{categoryIcons[cat]}</span>
                                <span>{cat === "all" ? "All" : categoryLabels[cat] || cat}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results count */}
            <p className="text-xs font-mono text-tactical-200 mb-4">
                Showing {filtered.length} of {victories.length} operations
            </p>

            {/* Victory Cards */}
            <div className="space-y-4">
                {filtered.map((victory) => {
                    const isExpanded = expandedId === victory.id;
                    const color = categoryColorMap[victory.category] || "accent-cyan";
                    const colonel = colonels.find((c) => c.id === victory.colonelId);

                    return (
                        <div
                            key={victory.id}
                            className="glass-panel glass-panel-hover rounded-lg overflow-hidden cursor-pointer"
                            onClick={() => setExpandedId(isExpanded ? null : victory.id)}
                        >
                            <div className="p-6">
                                <div className="flex items-start gap-4">
                                    {/* Icon */}
                                    <div className={`w-12 h-12 rounded-xl bg-${color}/10 border border-${color}/20 flex items-center justify-center text-xl shrink-0`}>
                                        {categoryIcons[victory.category]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-4 mb-2">
                                            <h3 className="text-lg font-bold text-white">{victory.name}</h3>
                                            <div className="flex items-center gap-2 shrink-0">
                                                <span className="military-badge">{victory.year}</span>
                                                <svg className={`w-4 h-4 text-tactical-200 transition-transform ${isExpanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-3 text-xs text-tactical-200 mb-2">
                                            <span className="flex items-center gap-1">
                                                <svg className="w-3.5 h-3.5 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                                </svg>
                                                {victory.location}
                                            </span>
                                            <span className={`text-${color} font-medium uppercase tracking-wider`}>
                                                {categoryLabels[victory.category] || victory.category}
                                            </span>
                                        </div>

                                        <p className={`text-sm text-tactical-200 ${isExpanded ? "" : "line-clamp-2"}`}>
                                            {victory.description}
                                        </p>

                                        {/* Expanded details */}
                                        {isExpanded && (
                                            <div className="mt-4 pt-4 border-t border-hud-border space-y-4 animate-fade-in-up">
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                    <div>
                                                        <p className="text-[10px] font-mono text-tactical-100 uppercase tracking-wider">Duration</p>
                                                        <p className="text-sm text-white font-semibold mt-1">{victory.duration}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-mono text-tactical-100 uppercase tracking-wider">Casualties</p>
                                                        <p className="text-sm text-accent-red font-semibold mt-1">{victory.casualties}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-mono text-tactical-100 uppercase tracking-wider">Commanding Officer</p>
                                                        <p className="text-sm text-white font-semibold mt-1">{colonel?.name || "—"}</p>
                                                    </div>
                                                </div>

                                                {victory.medal && (
                                                    <div>
                                                        <p className="text-[10px] font-mono text-tactical-100 uppercase tracking-wider mb-2">Recognition</p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {victory.medal.split(", ").map((m, i) => (
                                                                <span key={i} className="military-badge-amber military-badge">🎖️ {m}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <div className="glass-panel p-12 rounded-lg text-center">
                    <p className="text-tactical-200 text-lg">No operations found matching your criteria.</p>
                    <button
                        onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
                        className="mt-4 text-accent-cyan hover:underline text-sm"
                    >
                        Clear all filters
                    </button>
                </div>
            )}
        </div>
    );
}

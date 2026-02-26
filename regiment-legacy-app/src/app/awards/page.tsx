"use client";

import { awards, categoryLabels } from "@/lib/data/awards";
import { useState, useMemo } from "react";

const categories = ["all", "gallantry", "distinguished", "service", "special"] as const;

const categoryIcons: Record<string, string> = {
    all: "📋",
    gallantry: "⚔️",
    distinguished: "🏅",
    service: "🎖️",
    special: "⭐",
};

const categoryColorMap: Record<string, string> = {
    gallantry: "accent-red",
    distinguished: "accent-amber",
    service: "accent-cyan",
    special: "accent-green",
};

function getMedalEmoji(category: string) {
    switch (category) {
        case "gallantry": return "🎖️";
        case "distinguished": return "🏅";
        case "service": return "🎗️";
        case "special": return "⭐";
        default: return "🏆";
    }
}

export default function AwardsPage() {
    const [activeCategory, setActiveCategory] = useState<string>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedAward, setSelectedAward] = useState<number | null>(null);

    const filtered = useMemo(() => {
        return awards.filter((a) => {
            const matchesCat = activeCategory === "all" || a.category === activeCategory;
            const matchesSearch = searchQuery
                ? a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                a.recipient.toLowerCase().includes(searchQuery.toLowerCase())
                : true;
            return matchesCat && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    const statsByCategory = useMemo(() => {
        const stats: Record<string, number> = {};
        for (const a of awards) {
            stats[a.category] = (stats[a.category] || 0) + 1;
        }
        return stats;
    }, []);

    return (
        <div className="min-h-screen p-4 md:p-8">
            {/* Header */}
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-accent-green rounded-full animate-pulse"></span>
                    <span className="text-[11px] font-mono text-accent-green uppercase tracking-widest">Honors // Gallantry Awards</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    Awards & <span className="text-accent-green">Honors</span>
                </h1>
                <p className="text-tactical-100 mt-2">Complete record of gallantry awards, distinguished service medals, and special recognitions.</p>
            </header>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {Object.entries(categoryLabels).map(([key, label]) => {
                    const count = statsByCategory[key] || 0;
                    const color = categoryColorMap[key] || "accent-cyan";
                    return (
                        <button
                            key={key}
                            onClick={() => setActiveCategory(key === activeCategory ? "all" : key)}
                            className={`glass-panel p-4 rounded-lg text-left transition-all ${activeCategory === key ? "border-accent-green/50 glow-cyan" : ""
                                }`}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-lg">{categoryIcons[key]}</span>
                                <p className="text-xs font-mono text-tactical-100 uppercase tracking-wider">{label}</p>
                            </div>
                            <p className={`stat-value text-2xl text-${color}`}>{count}</p>
                        </button>
                    );
                })}
            </div>

            {/* Filters */}
            <div className="glass-panel p-4 rounded-lg mb-8">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tactical-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search by award or recipient..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-tactical-700 border border-hud-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-tactical-200 focus:outline-none focus:border-accent-green focus:ring-1 focus:ring-accent-green/30 transition"
                        />
                    </div>
                    <div className="flex items-center gap-1 flex-wrap">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${activeCategory === cat
                                        ? "bg-accent-green/10 text-accent-green border border-accent-green/30"
                                        : "text-tactical-200 hover:bg-tactical-500/50 border border-transparent"
                                    }`}
                            >
                                <span>{categoryIcons[cat]}</span>
                                <span>{cat === "all" ? "All" : categoryLabels[cat]}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results */}
            <p className="text-xs font-mono text-tactical-200 mb-4">
                {filtered.length} awards on record
            </p>

            {/* Awards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((award) => {
                    const color = categoryColorMap[award.category] || "accent-cyan";
                    const isSelected = selectedAward === award.id;
                    return (
                        <div
                            key={award.id}
                            className={`glass-panel glass-panel-hover rounded-lg overflow-hidden cursor-pointer transition-all ${isSelected ? `border-${color}/50 shadow-lg` : ""
                                }`}
                            onClick={() => setSelectedAward(isSelected ? null : award.id)}
                        >
                            {/* Medal Header */}
                            <div className={`h-2 bg-gradient-to-r from-${color} to-transparent`}></div>
                            <div className="p-5">
                                <div className="flex items-start gap-4">
                                    <div className={`w-14 h-14 rounded-xl bg-${color}/10 border-2 border-${color}/20 flex items-center justify-center text-2xl shrink-0`}>
                                        {getMedalEmoji(award.category)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-white text-lg mb-1">{award.name}</h3>
                                        <p className="text-sm text-accent-amber font-medium">{award.recipient}</p>
                                        <div className="flex items-center gap-3 mt-2">
                                            <span className="military-badge text-[10px]">{award.year}</span>
                                            <span className={`text-[10px] font-mono text-${color} uppercase tracking-wider`}>
                                                {categoryLabels[award.category]}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {isSelected && (
                                    <div className="mt-4 pt-4 border-t border-hud-border animate-fade-in-up">
                                        <p className="text-sm text-tactical-200 leading-relaxed">{award.description}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <div className="glass-panel p-12 rounded-lg text-center">
                    <p className="text-tactical-200 text-lg">No awards found matching your criteria.</p>
                    <button
                        onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
                        className="mt-4 text-accent-green hover:underline text-sm"
                    >
                        Clear all filters
                    </button>
                </div>
            )}

            {/* Legacy Note */}
            <div className="mt-8 glass-panel p-6 rounded-lg text-center">
                <p className="text-sm font-mono text-tactical-100 uppercase tracking-widest mb-2">Total Awards on Record</p>
                <p className="stat-value text-4xl text-accent-green">{awards.length}</p>
                <p className="text-xs text-tactical-200 mt-2">Spanning {Math.min(...awards.map(a => a.year))} – {Math.max(...awards.map(a => a.year))}</p>
                <div className="h-0.5 w-32 mx-auto mt-4 bg-gradient-to-r from-transparent via-accent-green to-transparent"></div>
            </div>
        </div>
    );
}

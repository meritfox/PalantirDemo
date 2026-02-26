"use client";

import { colonels } from "@/lib/data/colonels";
import { useState } from "react";

export default function TimelinePage() {
    const [selectedYear, setSelectedYear] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredColonels = colonels.filter((c) => {
        const matchesYear = selectedYear ? c.year <= selectedYear && c.yearEnd >= selectedYear : true;
        const matchesSearch = searchQuery
            ? c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.posting.toLowerCase().includes(searchQuery.toLowerCase())
            : true;
        return matchesYear && matchesSearch;
    });

    const yearRange = Array.from({ length: 2026 - 1982 + 1 }, (_, i) => 1982 + i);

    return (
        <div className="min-h-screen p-4 md:p-8">
            {/* Header */}
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-accent-amber rounded-full animate-pulse"></span>
                    <span className="text-[11px] font-mono text-accent-amber uppercase tracking-widest">Command // Colonel Timeline</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    Colonel <span className="text-accent-amber">Timeline</span>
                </h1>
                <p className="text-tactical-100 mt-2">Chronological record of Commanding Officers from 1982 to 2026.</p>
            </header>

            {/* Filters */}
            <div className="glass-panel p-4 rounded-lg mb-8 flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tactical-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search by name or posting..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-tactical-700 border border-hud-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-tactical-200 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/30 transition"
                    />
                </div>

                {/* Year Filter */}
                <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-tactical-100 uppercase tracking-wider whitespace-nowrap">Year Filter:</span>
                    <select
                        value={selectedYear || ""}
                        onChange={(e) => setSelectedYear(e.target.value ? Number(e.target.value) : null)}
                        className="bg-tactical-700 border border-hud-border rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-accent-cyan transition appearance-none cursor-pointer"
                    >
                        <option value="">All Years</option>
                        {yearRange.map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                    {selectedYear && (
                        <button
                            onClick={() => setSelectedYear(null)}
                            className="text-xs text-accent-cyan hover:text-accent-cyan/80 transition"
                        >
                            Clear
                        </button>
                    )}
                </div>
            </div>

            {/* Year Labels Bar */}
            <div className="hidden lg:flex items-center justify-between mb-6 px-4 overflow-x-auto">
                <div className="flex items-center gap-1 min-w-max">
                    {[1982, 1990, 2000, 2010, 2020, 2026].map((y) => (
                        <button
                            key={y}
                            onClick={() => setSelectedYear(y)}
                            className={`px-3 py-1 rounded text-xs font-mono transition ${selectedYear === y
                                    ? "bg-accent-amber/20 text-accent-amber border border-accent-amber/30"
                                    : "text-tactical-200 hover:text-white hover:bg-tactical-500/50"
                                }`}
                        >
                            {y}
                        </button>
                    ))}
                </div>
                <span className="text-xs font-mono text-tactical-200">
                    Showing {filteredColonels.length} of {colonels.length} officers
                </span>
            </div>

            {/* Timeline */}
            <div className="relative">
                {/* Timeline center line - desktop */}
                <div className="hidden md:block timeline-line"></div>
                {/* Timeline left line - mobile */}
                <div className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-hud-border to-transparent"></div>

                <div className="space-y-8 md:space-y-12">
                    {filteredColonels.map((colonel, index) => {
                        const isLeft = index % 2 === 0;
                        return (
                            <div
                                key={colonel.id}
                                className="relative"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {/* Timeline dot - desktop */}
                                <div className="hidden md:block timeline-dot" style={{ top: "2rem" }}>
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono text-accent-amber font-bold whitespace-nowrap">
                                        {colonel.year}
                                    </span>
                                </div>

                                {/* Mobile dot */}
                                <div className="md:hidden absolute left-4 top-8 w-4 h-4 bg-tactical-800 border-2 border-accent-amber rounded-full z-10">
                                </div>

                                {/* Card */}
                                <div className={`md:w-[calc(50%-40px)] ${isLeft ? "md:mr-auto" : "md:ml-auto"} ml-12 md:ml-0`}>
                                    <div className="glass-panel glass-panel-hover p-6 rounded-lg group animate-fade-in-up">
                                        {/* Year badge - mobile */}
                                        <div className="md:hidden mb-3">
                                            <span className="military-badge-amber military-badge">{colonel.year} – {colonel.yearEnd}</span>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            {/* Avatar */}
                                            <div className="w-14 h-14 rounded-xl bg-tactical-500 border-2 border-accent-amber/20 flex items-center justify-center text-2xl shrink-0 group-hover:border-accent-amber/50 transition-colors">
                                                👨‍✈️
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2 mb-1">
                                                    <h3 className="font-bold text-white text-lg leading-tight">{colonel.name}</h3>
                                                    <span className="hidden md:inline military-badge-amber military-badge text-[10px] shrink-0">
                                                        {colonel.year}–{colonel.yearEnd}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-tactical-100 mb-3">
                                                    <svg className="w-3.5 h-3.5 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                                    </svg>
                                                    <span>{colonel.posting}</span>
                                                </div>
                                                <p className="text-sm text-accent-amber font-medium mb-2">
                                                    {colonel.achievement}
                                                </p>
                                                <p className="text-sm text-tactical-200 line-clamp-2 group-hover:line-clamp-none transition-all">
                                                    {colonel.description}
                                                </p>
                                                {colonel.awards.length > 0 && (
                                                    <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-hud-border/50">
                                                        {colonel.awards.map((award, ai) => (
                                                            <span key={ai} className="military-badge text-[10px]">🎖️ {award}</span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Timeline end marker */}
                <div className="flex justify-center mt-8">
                    <div className="glass-panel px-6 py-3 rounded-full">
                        <span className="text-xs font-mono text-accent-cyan uppercase tracking-wider">End of Timeline Record</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

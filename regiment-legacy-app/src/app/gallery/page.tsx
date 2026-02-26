"use client";

import { galleryItems, eventLabels } from "@/lib/data/gallery";
import { useState, useMemo } from "react";

const events = ["all", "parade", "operations", "ceremony", "training", "heritage"] as const;
const eventIcons: Record<string, string> = {
    all: "📋",
    parade: "🎖️",
    operations: "⚔️",
    ceremony: "🏛️",
    training: "🎯",
    heritage: "📜",
};

// Generate placeholder gradient colors based on item id
function getGradient(id: number) {
    const gradients = [
        "from-amber-900/60 to-tactical-700",
        "from-cyan-900/60 to-tactical-700",
        "from-red-900/60 to-tactical-700",
        "from-blue-900/60 to-tactical-700",
        "from-emerald-900/60 to-tactical-700",
        "from-purple-900/60 to-tactical-700",
    ];
    return gradients[id % gradients.length];
}

export default function GalleryPage() {
    const [activeEvent, setActiveEvent] = useState<string>("all");
    const [selectedYear, setSelectedYear] = useState<string>("");
    const [lightboxItem, setLightboxItem] = useState<number | null>(null);

    const years = useMemo(() => {
        const uniqueYears = [...new Set(galleryItems.map((g) => g.year))].sort((a, b) => b - a);
        return uniqueYears;
    }, []);

    const filtered = useMemo(() => {
        return galleryItems.filter((g) => {
            const matchesEvent = activeEvent === "all" || g.event === activeEvent;
            const matchesYear = selectedYear ? g.year === parseInt(selectedYear) : true;
            return matchesEvent && matchesYear;
        });
    }, [activeEvent, selectedYear]);

    const currentLightboxItem = lightboxItem !== null ? galleryItems.find((g) => g.id === lightboxItem) : null;

    const navigateLightbox = (direction: "prev" | "next") => {
        if (lightboxItem === null) return;
        const currentIndex = filtered.findIndex((g) => g.id === lightboxItem);
        if (direction === "prev" && currentIndex > 0) {
            setLightboxItem(filtered[currentIndex - 1].id);
        } else if (direction === "next" && currentIndex < filtered.length - 1) {
            setLightboxItem(filtered[currentIndex + 1].id);
        }
    };

    return (
        <div className="min-h-screen p-4 md:p-8">
            {/* Header */}
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-accent-blue rounded-full animate-pulse"></span>
                    <span className="text-[11px] font-mono text-accent-blue uppercase tracking-widest">Archive // Photo Gallery</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    Photo & <span className="text-accent-blue">Media</span> Gallery
                </h1>
                <p className="text-tactical-100 mt-2">Visual archive of regiment history from 1982 to present day.</p>
            </header>

            {/* Filters */}
            <div className="glass-panel p-4 rounded-lg mb-8">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Event Tabs */}
                    <div className="flex items-center gap-1 flex-wrap flex-1">
                        {events.map((ev) => (
                            <button
                                key={ev}
                                onClick={() => setActiveEvent(ev)}
                                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${activeEvent === ev
                                        ? "bg-accent-blue/10 text-accent-blue border border-accent-blue/30"
                                        : "text-tactical-200 hover:bg-tactical-500/50 border border-transparent"
                                    }`}
                            >
                                <span>{eventIcons[ev]}</span>
                                <span>{ev === "all" ? "All" : eventLabels[ev]}</span>
                            </button>
                        ))}
                    </div>

                    {/* Year Filter */}
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-tactical-100 uppercase tracking-wider">Year:</span>
                        <select
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                            className="bg-tactical-700 border border-hud-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-blue transition appearance-none cursor-pointer"
                        >
                            <option value="">All Years</option>
                            {years.map((y) => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Results */}
            <p className="text-xs font-mono text-tactical-200 mb-4">
                {filtered.length} items • {activeEvent === "all" ? "All categories" : eventLabels[activeEvent]}
            </p>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((item) => (
                    <div
                        key={item.id}
                        className="glass-panel glass-panel-hover rounded-lg overflow-hidden cursor-pointer group"
                        onClick={() => setLightboxItem(item.id)}
                    >
                        {/* Image placeholder with gradient */}
                        <div className={`h-48 bg-gradient-to-br ${getGradient(item.id)} relative overflow-hidden`}>
                            <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20">
                                {eventIcons[item.event]}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-tactical-800/80 to-transparent"></div>
                            <div className="absolute bottom-3 left-3 right-3">
                                <span className="military-badge text-[10px]">{item.year}</span>
                            </div>
                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-accent-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <div className="w-10 h-10 rounded-full bg-black/60 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-white text-sm mb-1 line-clamp-1">{item.title}</h3>
                            <p className="text-xs text-tactical-200 line-clamp-2">{item.description}</p>
                            <div className="mt-2">
                                <span className="text-[10px] font-mono text-accent-blue uppercase">{eventLabels[item.event]}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="glass-panel p-12 rounded-lg text-center">
                    <p className="text-tactical-200 text-lg">No gallery items found.</p>
                    <button
                        onClick={() => { setActiveEvent("all"); setSelectedYear(""); }}
                        className="mt-4 text-accent-blue hover:underline text-sm"
                    >
                        Clear filters
                    </button>
                </div>
            )}

            {/* Lightbox */}
            {lightboxItem !== null && currentLightboxItem && (
                <div
                    className="lightbox-overlay"
                    onClick={() => setLightboxItem(null)}
                >
                    <div
                        className="glass-panel p-6 rounded-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <span className="military-badge text-[10px] mb-2">{currentLightboxItem.year}</span>
                                <h3 className="text-xl font-bold text-white mt-2">{currentLightboxItem.title}</h3>
                            </div>
                            <button
                                onClick={() => setLightboxItem(null)}
                                className="p-2 hover:bg-tactical-500/50 rounded-lg transition"
                            >
                                <svg className="w-5 h-5 text-tactical-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Image placeholder */}
                        <div className={`h-64 rounded-lg bg-gradient-to-br ${getGradient(currentLightboxItem.id)} flex items-center justify-center text-8xl opacity-30 mb-4`}>
                            {eventIcons[currentLightboxItem.event]}
                        </div>

                        <p className="text-tactical-200 mb-4">{currentLightboxItem.description}</p>

                        <div className="flex items-center justify-between pt-4 border-t border-hud-border">
                            <span className="text-xs font-mono text-accent-blue uppercase">{eventLabels[currentLightboxItem.event]}</span>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => navigateLightbox("prev")}
                                    className="p-2 hover:bg-tactical-500/50 rounded-lg transition disabled:opacity-30"
                                    disabled={filtered.findIndex((g) => g.id === lightboxItem) === 0}
                                >
                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => navigateLightbox("next")}
                                    className="p-2 hover:bg-tactical-500/50 rounded-lg transition disabled:opacity-30"
                                    disabled={filtered.findIndex((g) => g.id === lightboxItem) === filtered.length - 1}
                                >
                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

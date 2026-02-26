"use client";

import { postings } from "@/lib/data/postings";
import { useState, useMemo } from "react";
import dynamic from "next/dynamic";

const MapContainer = dynamic(
    () => import("react-leaflet").then((mod) => mod.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import("react-leaflet").then((mod) => mod.TileLayer),
    { ssr: false }
);
const Marker = dynamic(
    () => import("react-leaflet").then((mod) => mod.Marker),
    { ssr: false }
);
const Popup = dynamic(
    () => import("react-leaflet").then((mod) => mod.Popup),
    { ssr: false }
);

function MapContent({ filteredPostings, selectedPosting, setSelectedPosting }: {
    filteredPostings: typeof postings;
    selectedPosting: number | null;
    setSelectedPosting: (id: number | null) => void;
}) {
    return (
        <MapContainer
            center={[28.6, 77.2]}
            zoom={5}
            style={{ height: "100%", width: "100%", borderRadius: "8px" }}
            scrollWheelZoom={true}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {filteredPostings.map((posting) => (
                <Marker
                    key={posting.id}
                    position={[posting.lat, posting.lng]}
                    eventHandlers={{
                        click: () => setSelectedPosting(posting.id),
                    }}
                >
                    <Popup>
                        <div className="min-w-[200px]">
                            <h3 className="font-bold text-white text-sm mb-1">{posting.location}</h3>
                            <p className="text-accent-amber text-xs font-mono mb-2">{posting.year} – {posting.yearEnd}</p>
                            <p className="text-tactical-200 text-xs mb-1"><strong className="text-white">CO:</strong> {posting.colonelName}</p>
                            <p className="text-tactical-200 text-xs mb-1"><strong className="text-white">Mission:</strong> {posting.missionType}</p>
                            <p className="text-tactical-200 text-xs">{posting.description}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}

export default function MapPage() {
    const [selectedPosting, setSelectedPosting] = useState<number | null>(null);
    const [viewMode, setViewMode] = useState<"map" | "list">("map");
    const [yearFilter, setYearFilter] = useState<string>("");
    const [isClient, setIsClient] = useState(false);

    const filteredPostings = useMemo(() => {
        if (!yearFilter) return postings;
        const year = parseInt(yearFilter);
        return postings.filter((p) => p.year <= year && p.yearEnd >= year);
    }, [yearFilter]);

    // Ensure client-side rendering for Leaflet
    useState(() => {
        setIsClient(true);
    });

    return (
        <div className="min-h-screen p-4 md:p-8">
            {/* Header */}
            <header className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-accent-cyan rounded-full animate-pulse"></span>
                    <span className="text-[11px] font-mono text-accent-cyan uppercase tracking-widest">Geo-Intel // Operations Map</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    Posting <span className="text-accent-cyan">Locations</span>
                </h1>
                <p className="text-tactical-100 mt-2">Interactive map of all regiment posting locations from 1982 to present.</p>
            </header>

            {/* Controls */}
            <div className="glass-panel p-4 rounded-lg mb-6 flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setViewMode("map")}
                        className={`px-4 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${viewMode === "map"
                                ? "bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30"
                                : "text-tactical-200 hover:bg-tactical-500/50 border border-transparent"
                            }`}
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                        </svg>
                        Map View
                    </button>
                    <button
                        onClick={() => setViewMode("list")}
                        className={`px-4 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${viewMode === "list"
                                ? "bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30"
                                : "text-tactical-200 hover:bg-tactical-500/50 border border-transparent"
                            }`}
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                        </svg>
                        List View
                    </button>
                </div>

                <div className="flex items-center gap-3 md:ml-auto">
                    <span className="text-xs font-mono text-tactical-100 uppercase tracking-wider">Filter Year:</span>
                    <select
                        value={yearFilter}
                        onChange={(e) => setYearFilter(e.target.value)}
                        className="bg-tactical-700 border border-hud-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-cyan transition appearance-none cursor-pointer"
                    >
                        <option value="">All Years</option>
                        {Array.from({ length: 45 }, (_, i) => 1982 + i).map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                    <span className="text-xs font-mono text-tactical-200">
                        {filteredPostings.length} locations
                    </span>
                </div>
            </div>

            {viewMode === "map" ? (
                <div className="glass-panel rounded-lg overflow-hidden" style={{ height: "calc(100vh - 280px)", minHeight: "500px" }}>
                    {typeof window !== "undefined" && (
                        <>
                            <link
                                rel="stylesheet"
                                href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
                                integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
                                crossOrigin=""
                            />
                            <MapContent
                                filteredPostings={filteredPostings}
                                selectedPosting={selectedPosting}
                                setSelectedPosting={setSelectedPosting}
                            />
                        </>
                    )}
                </div>
            ) : (
                /* List View */
                <div className="space-y-3">
                    {filteredPostings.map((posting) => (
                        <div
                            key={posting.id}
                            className={`glass-panel glass-panel-hover p-5 rounded-lg cursor-pointer transition-all ${selectedPosting === posting.id ? "border-accent-cyan/50 glow-cyan" : ""
                                }`}
                            onClick={() => setSelectedPosting(selectedPosting === posting.id ? null : posting.id)}
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-lg shrink-0">
                                    📍
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <h3 className="font-semibold text-white">{posting.location}</h3>
                                        <span className="military-badge text-[10px]">{posting.year}–{posting.yearEnd}</span>
                                    </div>
                                    <p className="text-xs text-accent-amber mb-1">{posting.colonelName}</p>
                                    <p className="text-xs text-tactical-200">{posting.missionType}</p>
                                    {selectedPosting === posting.id && (
                                        <div className="mt-3 pt-3 border-t border-hud-border animate-fade-in-up">
                                            <p className="text-sm text-tactical-200">{posting.description}</p>
                                            <div className="mt-2 flex items-center gap-2 text-xs text-tactical-100">
                                                <span className="font-mono">LAT: {posting.lat.toFixed(4)}</span>
                                                <span className="font-mono">LNG: {posting.lng.toFixed(4)}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

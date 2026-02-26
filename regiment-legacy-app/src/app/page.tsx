"use client";

import Link from "next/link";
import { colonels } from "@/lib/data/colonels";
import { victories } from "@/lib/data/victories";
import { awards } from "@/lib/data/awards";
import { postings } from "@/lib/data/postings";
import { useEffect, useState } from "react";

function AnimatedCounter({ target, duration = 2000, suffix = "" }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <span>{count}{suffix}</span>;
}

const quickLinks = [
  { href: "/timeline", label: "Colonel Timeline", desc: "1982 – 2026", color: "accent-amber", icon: "🎖️" },
  { href: "/victories", label: "Battle Archive", desc: "War & Operations", color: "accent-red", icon: "⚔️" },
  { href: "/map", label: "Operations Map", desc: "Posting Locations", color: "accent-cyan", icon: "🗺️" },
  { href: "/gallery", label: "Photo Archive", desc: "Memories & Heritage", color: "accent-blue", icon: "📸" },
  { href: "/awards", label: "Gallantry Awards", desc: "Honors & Medals", color: "accent-green", icon: "🏅" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 bg-accent-cyan rounded-full animate-pulse"></span>
          <span className="text-[11px] font-mono text-accent-cyan uppercase tracking-widest">Command Center // Dashboard</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Regiment <span className="text-accent-amber">Legacy</span> Archive
        </h1>
        <p className="text-tactical-100 mt-2 max-w-2xl">
          Preserving Our Legacy Since 1982 — A comprehensive digital archive of regiment milestones, victories, commanding officers, and gallantry awards.
        </p>
      </header>

      {/* Regiment Overview Panel */}
      <section className="glass-panel p-6 mb-8 scan-line-effect hud-border rounded-lg">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-accent-amber/10 border-2 border-accent-amber/40 flex items-center justify-center text-3xl">
              🛡️
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">The Iron Regiment</h2>
              <p className="text-sm text-accent-amber font-mono tracking-wider">&ldquo;VALOUR &bull; DUTY &bull; HONOUR&rdquo;</p>
              <p className="text-xs text-tactical-100 mt-1">Established: 15th March, 1982 &bull; Jodhpur, Rajasthan</p>
            </div>
          </div>

          <div className="md:ml-auto flex items-center gap-2">
            <span className="military-badge">
              <span className="w-1.5 h-1.5 bg-accent-green rounded-full"></span>
              Active Service
            </span>
            <span className="military-badge-amber military-badge">44 Years of Service</span>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Commanding Officers", value: colonels.length, icon: "👨‍✈️", color: "accent-amber" },
          { label: "Major Operations", value: victories.length, icon: "⚔️", color: "accent-red" },
          { label: "Gallantry Awards", value: awards.length, icon: "🎖️", color: "accent-cyan" },
          { label: "Posting Locations", value: postings.length, icon: "📍", color: "accent-green" },
        ].map((stat, i) => (
          <div key={i} className="glass-panel glass-panel-hover p-5 rounded-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 opacity-5 text-6xl">{stat.icon}</div>
            <p className="text-xs font-mono text-tactical-100 uppercase tracking-wider mb-2">{stat.label}</p>
            <p className={`stat-value text-3xl md:text-4xl text-${stat.color}`}>
              <AnimatedCounter target={stat.value} />
            </p>
            <div className={`h-0.5 w-full bg-gradient-to-r from-${stat.color} to-transparent mt-3 opacity-30`}></div>
          </div>
        ))}
      </section>

      {/* Quick Access Grid */}
      <section className="mb-8">
        <div className="section-header">
          <h2 className="text-lg font-bold text-white tracking-wide uppercase">Quick Access</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="glass-panel glass-panel-hover p-5 rounded-lg group cursor-pointer block"
            >
              <div className="text-3xl mb-3">{link.icon}</div>
              <h3 className="font-semibold text-white group-hover:text-accent-cyan transition-colors">{link.label}</h3>
              <p className="text-xs text-tactical-100 mt-1">{link.desc}</p>
              <div className="flex items-center gap-1 mt-3 text-xs text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Access</span>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Operations Highlight */}
      <section className="mb-8">
        <div className="section-header">
          <h2 className="text-lg font-bold text-white tracking-wide uppercase">Recent Operations</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {victories.slice(-3).reverse().map((v) => (
            <div key={v.id} className="glass-panel glass-panel-hover p-5 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="military-badge">{v.year}</span>
                <span className={`text-xs font-mono uppercase tracking-wider ${v.category === 'war_ops' ? 'text-accent-red' :
                    v.category === 'internal_security' ? 'text-accent-amber' :
                      v.category === 'peace_missions' ? 'text-accent-blue' :
                        'text-accent-cyan'
                  }`}>
                  {v.category.replace('_', ' ')}
                </span>
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">{v.name}</h3>
              <p className="text-sm text-tactical-100 mb-3 line-clamp-2">{v.description}</p>
              <div className="flex items-center gap-2 text-xs text-tactical-200">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span>{v.location}</span>
              </div>
              {v.medal && (
                <div className="mt-3 pt-3 border-t border-hud-border">
                  <span className="military-badge-amber military-badge text-[10px]">🎖️ {v.medal}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Latest Colonel */}
      <section className="mb-8">
        <div className="section-header">
          <h2 className="text-lg font-bold text-white tracking-wide uppercase">Current Commanding Officer</h2>
        </div>
        <div className="glass-panel p-6 rounded-lg hud-border scan-line-effect">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-24 h-24 rounded-xl bg-tactical-500 border-2 border-accent-amber/30 flex items-center justify-center text-4xl shrink-0">
              👨‍✈️
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold text-white">{colonels[colonels.length - 1].name}</h3>
                <span className="military-badge-green military-badge">Active</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                <div>
                  <p className="text-[10px] font-mono text-tactical-100 uppercase tracking-wider">Tenure</p>
                  <p className="text-sm text-white font-semibold mt-1">{colonels[colonels.length - 1].year} – {colonels[colonels.length - 1].yearEnd}</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-tactical-100 uppercase tracking-wider">Current Posting</p>
                  <p className="text-sm text-white font-semibold mt-1">{colonels[colonels.length - 1].posting}</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-tactical-100 uppercase tracking-wider">Key Achievement</p>
                  <p className="text-sm text-white font-semibold mt-1">{colonels[colonels.length - 1].achievement}</p>
                </div>
              </div>
              <p className="text-sm text-tactical-100 mt-4">{colonels[colonels.length - 1].description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Teaser */}
      <section>
        <div className="glass-panel p-6 rounded-lg text-center">
          <p className="text-sm font-mono text-tactical-100 uppercase tracking-widest mb-2">44 Years of Distinguished Service</p>
          <h3 className="text-2xl font-bold text-white mb-4">
            <span className="text-accent-amber">1982</span> — <span className="text-accent-cyan">2026</span>
          </h3>
          <Link
            href="/timeline"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent-cyan/10 border border-accent-cyan/30 rounded-lg text-accent-cyan font-semibold hover:bg-accent-cyan/20 transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
          >
            <span>Explore Full Timeline</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}

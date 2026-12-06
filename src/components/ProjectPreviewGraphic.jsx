'use client'

import React from 'react'
import {
  IconCar,
  IconShieldCheck,
  IconMapPin,
  IconCreditCard,
  IconUsers,
  IconFileText,
  IconCpu,
  IconLock,
  IconDeviceMobile,
  IconRadar2,
  IconSearch,
} from '@tabler/icons-react'

export default function ProjectPreviewGraphic({ type }) {
  if (type === 'nelaride') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0b1120] via-[#17193b] to-[#1e1b4b] p-4 sm:p-5 flex flex-col justify-between gap-3.5 select-none">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(165,180,252,0.5) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div
          className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
        />

        {/* Top Identity Row */}
        <div className="relative z-10 flex items-center gap-3 pr-20">
          <div className="h-11 w-11 rounded-xl bg-white shadow-md p-1.5 flex items-center justify-center shrink-0">
            <img
              src="/projects/nelaride-icon.png"
              alt="NELA Ride icon"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-indigo-300 truncate">
              nelaride.com · Rideshare Platform
            </div>
            <div className="font-display text-base sm:text-lg font-bold text-white leading-tight truncate">
              NELA Ride
            </div>
          </div>
        </div>

        {/* Center Focal Composition: Live Route + System Stack */}
        <div className="relative z-10 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch min-h-0">
          <div className="sm:col-span-7 rounded-xl bg-[#0f172a]/85 border border-white/10 p-3 flex flex-col justify-between gap-2 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
              <span className="text-slate-200 font-semibold truncate">Highland Park → Eagle Rock</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                4 min
              </span>
            </div>

            <svg viewBox="0 0 220 76" className="w-full h-16 sm:h-20 overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="nelaRouteGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="55%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              <path
                d="M14 58 C 56 12, 128 66, 206 18"
                fill="none"
                stroke="rgba(129,140,248,0.22)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M14 58 C 56 12, 128 66, 206 18"
                fill="none"
                stroke="url(#nelaRouteGrad)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle cx="14" cy="58" r="4.5" fill="#34d399" />
              <circle cx="110" cy="40" r="6.5" fill="rgba(129,140,248,0.28)" />
              <circle cx="110" cy="40" r="3.8" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
              <circle cx="206" cy="18" r="4.5" fill="#f59e0b" />
            </svg>

            <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 pt-1 border-t border-white/10">
              <span>Northeast LA Geofence</span>
              <span className="text-indigo-300">GPS · 1.8 mi</span>
            </div>
          </div>

          <div className="sm:col-span-5 flex flex-col justify-between gap-2">
            {[
              { icon: IconDeviceMobile, title: 'Mobile Apps', sub: 'iOS & Android · Expo' },
              { icon: IconRadar2, title: 'Live Matching', sub: 'Socket.IO · Redis' },
              { icon: IconShieldCheck, title: 'Ops Control', sub: '15 Admin Modules' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="flex-1 rounded-xl bg-white/[0.06] border border-white/10 px-2.5 py-2 flex items-center gap-2.5 backdrop-blur-sm"
                >
                  <div className="h-7 w-7 rounded-lg bg-indigo-500/20 border border-indigo-400/25 flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5 text-indigo-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono font-semibold text-white truncate">
                      {item.title}
                    </div>
                    <div className="text-[9px] font-mono text-slate-400 truncate">{item.sub}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  if (type === 'nelaride-admin') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0b1120] p-3.5 flex gap-2.5 select-none">
        <div className="w-[42%] rounded-xl bg-[#111a2e] border border-white/10 p-2.5 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 pb-2 border-b border-white/10">
            <div className="h-5 w-5 rounded-md bg-white p-0.5 flex items-center justify-center shrink-0">
              <img
                src="/projects/nelaride-icon.png"
                alt="NELA Ride"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="font-mono text-[9px] font-semibold text-white truncate">
              NELA Admin
            </span>
          </div>

          <div className="space-y-1 pt-1">
            <div className="flex items-center gap-1.5 px-1.5 py-1 rounded-md bg-indigo-500/25 border border-indigo-400/30 text-[9px] font-mono text-indigo-200">
              <IconCar className="w-3 h-3 text-indigo-300 shrink-0" />
              <span className="truncate">Live Rides</span>
            </div>
            <div className="flex items-center gap-1.5 px-1.5 py-0.5 text-[9px] font-mono text-slate-400">
              <IconUsers className="w-3 h-3 shrink-0" />
              <span className="truncate">Drivers &amp; Queue</span>
            </div>
            <div className="flex items-center gap-1.5 px-1.5 py-0.5 text-[9px] font-mono text-slate-400">
              <IconMapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">Service Areas</span>
            </div>
            <div className="flex items-center gap-1.5 px-1.5 py-0.5 text-[9px] font-mono text-slate-400">
              <IconCreditCard className="w-3 h-3 shrink-0" />
              <span className="truncate">Payments</span>
            </div>
            <div className="flex items-center gap-1.5 px-1.5 py-0.5 text-[9px] font-mono text-slate-400">
              <IconShieldCheck className="w-3 h-3 shrink-0" />
              <span className="truncate">Safety &amp; Audit</span>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-2 min-w-0">
          <div className="flex-1 rounded-xl bg-[#111a2e] border border-white/10 p-2.5 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between text-[9px] font-mono">
              <span className="text-slate-300 font-semibold truncate">Northeast LA Geofence</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                OPS
              </span>
            </div>
            <svg viewBox="0 0 180 64" className="w-full h-14 overflow-visible" aria-hidden="true">
              <path
                d="M12 48 C 48 16, 108 56, 166 18"
                fill="none"
                stroke="#6366f1"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M12 48 C 48 16, 108 56, 166 18"
                fill="none"
                stroke="#a5b4fc"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <circle cx="12" cy="48" r="4" fill="#34d399" />
              <circle cx="96" cy="36" r="3.5" fill="#818cf8" />
              <circle cx="166" cy="18" r="4" fill="#f59e0b" />
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg bg-[#111a2e] border border-white/10 px-2 py-1.5">
              <div className="text-[8px] font-mono text-slate-400 uppercase">Modules</div>
              <div className="text-[11px] font-mono font-bold text-white">15 Active</div>
            </div>
            <div className="rounded-lg bg-[#111a2e] border border-white/10 px-2 py-1.5">
              <div className="text-[8px] font-mono text-slate-400 uppercase">Auth &amp; Maps</div>
              <div className="text-[11px] font-mono font-bold text-indigo-300 truncate">NextAuth v5</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'whenly') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#eef2ff] via-[#ffffff] to-[#fdf2f8] p-4 flex flex-col justify-between gap-3 select-none">
        <div className="flex items-center gap-3 pr-16">
          <div className="h-11 w-11 rounded-xl bg-white shadow-sm border border-indigo-100 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src="/projects/whenly-logo.png"
              alt="Whenly logo"
              className="h-full w-full object-contain scale-[1.85]"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-indigo-600">
              whenly.org · 100% On-Device
            </div>
            <div className="font-display text-base sm:text-lg font-bold text-slate-900 leading-tight truncate">
              8 Privacy-First Browser Tools
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 flex-1">
          {[
            { name: 'PDF & Packet Studio', meta: 'Sign · Merge · Local' },
            { name: 'FFmpeg Converter', meta: 'Audio · Images · ZIP' },
            { name: 'Stickly Labels', meta: '4×6 Crop · Thermal' },
            { name: 'Group Scheduling', meta: 'Heatmaps · Polls' },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-xl bg-white/90 border border-indigo-100/90 shadow-xs px-3 py-2 flex flex-col justify-center"
            >
              <div className="text-[11px] font-display font-bold text-slate-900 truncate">
                {item.name}
              </div>
              <div className="text-[9px] font-mono text-slate-500 truncate mt-0.5">{item.meta}</div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'localagent') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] p-4 flex flex-col justify-between gap-3 select-none">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-1.5 shadow-md flex items-center justify-center shrink-0">
            <img
              src="/projects/local-agent-icon.png"
              alt="Local AI Assistant icon"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-sky-300">
              Ollama · Apple Silicon 16 GB
            </div>
            <div className="font-display text-base sm:text-lg font-bold text-white leading-tight truncate">
              Two-Model Local Agent
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 flex-1">
          <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 flex flex-col justify-center">
            <div className="text-[9px] font-mono text-sky-300 uppercase">Route A · Instant</div>
            <div className="text-xs font-display font-bold text-white mt-0.5">Fast Model</div>
            <div className="text-[9px] font-mono text-slate-400 mt-0.5">Quick edits &amp; Q&amp;A</div>
          </div>
          <div className="rounded-xl bg-indigo-500/15 border border-indigo-400/25 p-2.5 flex flex-col justify-center">
            <div className="text-[9px] font-mono text-indigo-300 uppercase">Route B · Deep</div>
            <div className="text-xs font-display font-bold text-white mt-0.5">Reasoning Model</div>
            <div className="text-[9px] font-mono text-slate-400 mt-0.5">Architecture &amp; debug</div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.08] border border-white/10 px-3 py-1.5 text-[10px] font-mono text-slate-200">
          <span className="inline-flex items-center gap-1.5">
            <IconCpu className="w-3.5 h-3.5 text-sky-300" />
            <span>Zero-Cloud Inference</span>
          </span>
          <span className="text-sky-300">Python · Swift WebKit</span>
        </div>
      </div>
    )
  }

  if (type === 'browser') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#0f172a] p-4 flex flex-col justify-between gap-2.5 select-none">
        <div className="flex-1 rounded-xl bg-[#0b1120]/85 backdrop-blur-md border border-white/15 overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between px-3 py-2 bg-white/5 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[9px] font-mono text-indigo-200">
              <IconLock className="w-2.5 h-2.5 text-emerald-300" />
              <span>quiet://ephemeral-session</span>
            </div>
            <IconSearch className="w-3 h-3 text-slate-400" />
          </div>

          <div className="p-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-2">
              <div className="text-[9px] font-mono text-emerald-300">ZERO TELEMETRY</div>
              <div className="text-[10px] font-mono text-slate-300 mt-0.5">In-Memory Tabs</div>
            </div>
            <div className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-2">
              <div className="text-[9px] font-mono text-indigo-300">LOCAL INDEX</div>
              <div className="text-[10px] font-mono text-slate-300 mt-0.5">SQLite FTS5 Search</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-indigo-200/85 px-0.5">
          <span>Electron · Chromium</span>
          <span>macOS · Windows · Linux</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#ecfdf5] via-[#ffffff] to-[#fefce8] p-4 flex items-center justify-between gap-3 select-none">
      <div className="space-y-1">
        <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-700">
          Local Smart-Home Hub
        </div>
        <div className="font-display text-lg font-bold text-slate-900 leading-tight">
          Atrium Home Hub
        </div>
        <div className="text-[11px] font-mono text-slate-600">mDNS · CoreBluetooth · Solar</div>
      </div>
      <div className="h-14 w-14 rounded-2xl bg-emerald-900 text-emerald-100 shadow-md flex items-center justify-center shrink-0">
        <IconFileText className="w-6 h-6" />
      </div>
    </div>
  )
}

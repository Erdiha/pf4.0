'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  IconArrowUpRight,
  IconDeviceMobile,
  IconServer,
  IconShieldCheck,
  IconWorld,
  IconSteeringWheel,
  IconLayersLinked,
} from '@tabler/icons-react'

const MONOREPO_APPS = [
  {
    id: 'api',
    pkg: 'apps/api',
    name: 'Dispatch & Core API',
    layer: 'Backend & Real-Time Engine',
    icon: IconServer,
    protocol: 'REST · Socket.IO · Redis Pub/Sub · BullMQ',
    summary:
      'Stateful dispatch engine and REST/WebSocket backbone coordinating ride lifecycle state machines, driver matching, geospatial telemetry, Stripe payment intents, background queues, and 45+ automated backend tests.',
    stack: [
      'Node.js',
      'Express',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Redis (ioredis)',
      'Socket.IO',
      'BullMQ',
      'Stripe',
      'AWS S3',
      'Firebase Admin',
      'Sentry',
    ],
    responsibilities: [
      'Real-time driver/rider location updates and trip state transitions over Socket.IO with @socket.io/redis-adapter.',
      'Background job orchestration via BullMQ for notifications, document checks, and asynchronous operational tasks.',
      'Relational data modeling in PostgreSQL with Prisma, S3 media storage for driver documents, and Stripe payout/payment flows.',
    ],
  },
  {
    id: 'admin',
    pkg: 'apps/admin',
    name: 'admin.nelaride.com',
    layer: '15-Module Operations Control Plane',
    icon: IconShieldCheck,
    protocol: 'Next.js 15 · NextAuth v5 · Google Maps API',
    summary:
      'Uber/Lyft-style internal operations portal giving operators full visibility and control over live rides, driver document review queues, geofenced service areas, Stripe payments, safety incidents, and immutable audit logs.',
    stack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'NextAuth v5',
      'Google Maps API',
      'Recharts',
      'TanStack Virtual',
      'Zod',
      'Sentry',
    ],
    responsibilities: [
      '15 dedicated App Router operational modules covering fleet dispatch, trust & safety, finance, and compliance.',
      'High-volume virtualized operational tables (TanStack Virtual) and real-time analytics charts (Recharts).',
      'Role-gated authentication (NextAuth v5) and schema-validated administrative mutations.',
    ],
  },
  {
    id: 'rider',
    pkg: 'apps/rider',
    name: 'NELA Rider App',
    layer: 'iOS & Android Client',
    icon: IconDeviceMobile,
    protocol: 'React Native · Expo · Socket.IO',
    summary:
      'Cross-platform mobile client for Northeast LA riders supporting live trip requests, driver matching, real-time GPS tracking, arrival states, in-app support, and Stripe checkout.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Google Maps SDK', 'Socket.IO', 'Stripe'],
    responsibilities: [
      'End-to-end ride booking flow with pickup/dropoff routing, fare estimates, and live driver ETA tracking.',
      'Persistent WebSocket subscription to trip state changes and driver coordinates.',
      'Built standalone Android APK and cross-platform iOS/Android Expo build pipeline.',
    ],
  },
  {
    id: 'driver',
    pkg: 'apps/driver',
    name: 'NELA Driver App',
    layer: 'iOS & Android Driver Client',
    icon: IconSteeringWheel,
    protocol: 'React Native · Expo · Google Maps Nav SDK',
    summary:
      'Dedicated driver companion app with turn-by-turn navigation, online/offline availability, incoming ride offers, pickup arrival geofencing, and onboarding document uploads.',
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Google Maps Navigation SDK',
      'Socket.IO',
      'Background Location',
    ],
    responsibilities: [
      'Driver verification onboarding flow tied directly into the admin.nelaride.com document review queue.',
      'Turn-by-turn navigation integration and real-time coordinate streaming to the dispatch API.',
      'Standalone Android APK build pipeline alongside shared monorepo TypeScript types.',
    ],
  },
  {
    id: 'web',
    pkg: 'apps/web',
    name: 'nelaride.com',
    layer: 'Public Web & Pilot Waitlist',
    icon: IconWorld,
    protocol: 'Next.js · TypeScript · Tailwind CSS',
    summary:
      'Public web presence for the community-owned Northeast LA rideshare initiative, capturing pilot waitlist signups and community inquiries directly into the admin operations portal.',
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    responsibilities: [
      'Connects waitlist signups and website messages directly to admin.nelaride.com queues.',
      'Presents transparent pilot status, local mission, and driver/rider onboarding details.',
    ],
  },
]

const ADMIN_DOMAINS = [
  {
    id: 'dispatch',
    label: 'Fleet & Dispatch',
    modules: [
      { path: '/rides', desc: 'Live trip ledger, status intervention, and route inspection' },
      { path: '/drivers', desc: 'Driver profiles, active status, vehicle records, and standing' },
      { path: '/riders', desc: 'Rider directory, trip history, and account controls' },
      { path: '/service-areas', desc: 'Geofenced Northeast LA coverage zones via Google Maps API' },
      { path: '/search', desc: 'Global cross-entity lookup across trips, drivers, and riders' },
    ],
  },
  {
    id: 'trust',
    label: 'Trust, Safety & Compliance',
    modules: [
      { path: '/review-queues', desc: 'Driver license, insurance, and identity document verification' },
      { path: '/safety', desc: 'Incident intake, escalation tracking, and safety actions' },
      { path: '/audit-logs', desc: 'Immutable log of every administrative action and state change' },
      { path: '/deletion-requests', desc: 'Privacy & account deletion compliance workflows' },
      { path: '/users', desc: 'Internal operator roles, permissions, and access control' },
    ],
  },
  {
    id: 'finance',
    label: 'Finance & Operations',
    modules: [
      { path: '/payments', desc: 'Stripe fare reconciliation, payouts, and transaction records' },
      { path: '/support', desc: 'In-app rider and driver support ticket triage' },
      { path: '/waitlist', desc: 'Pilot launch waitlist pipeline from nelaride.com' },
      { path: '/website-messages', desc: 'Inbound community & partner inquiry queue' },
      { path: '/settings', desc: 'Platform configuration, operational parameters, and toggles' },
    ],
  },
]

export default function NelaArchitecture() {
  const [selectedAppId, setSelectedAppId] = useState('api')
  const [adminDomainId, setAdminDomainId] = useState('dispatch')

  const selectedApp = MONOREPO_APPS.find((a) => a.id === selectedAppId) || MONOREPO_APPS[0]
  const adminDomain = ADMIN_DOMAINS.find((d) => d.id === adminDomainId) || ADMIN_DOMAINS[0]

  return (
    <section id="architecture" className="py-12 sm:py-20 scroll-mt-16 border-t border-[var(--hairline)]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div className="space-y-2.5 max-w-3xl">
          <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)]">
            <span className="text-[var(--accent)] font-semibold">01 / Flagship Architecture</span>
            <span>·</span>
            <span>Turborepo 5-App Monorepo</span>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="h-10 w-10 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] p-1.5 flex items-center justify-center shrink-0">
              <img
                src="/projects/nelaride-logo.svg"
                alt="NELA Ride logo"
                className="h-full w-full object-contain"
              />
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)]">
              NELA Ride &amp; Operations Control Plane
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            Owned end-to-end product management and architecture across five interconnected
            applications while mentoring 17 engineering interns over 1.5 years (5–6 active at a
            time). Built and in pilot
            development (not yet accepting public bookings).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="https://nelaride.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-xs font-mono font-medium text-[var(--ink)] hover:border-[var(--hairline-strong)] transition-colors"
          >
            <span>nelaride.com</span>
            <IconArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          </a>
          <a
            href="https://admin.nelaride.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--ink)] text-[var(--paper)] text-xs font-mono font-medium hover:opacity-90 transition-opacity"
          >
            <span>admin.nelaride.com</span>
            <IconArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] overflow-hidden">
        <div className="px-4 sm:px-6 py-3 border-b border-[var(--hairline)] bg-[var(--surface-muted)]/50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--ink-muted)]">
          <div className="flex items-center gap-2">
            <IconLayersLinked className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>SYSTEM TOPOLOGY · SELECT ANY WORKSPACE APP TO INSPECT</span>
          </div>
          <span>packages/shared-types · Turborepo</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--hairline)]">
          <div className="lg:col-span-5 p-4 sm:p-6 space-y-2">
            {MONOREPO_APPS.map((app) => {
              const Icon = app.icon
              const active = app.id === selectedAppId
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedAppId(app.id)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-colors focus:outline-none ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--hairline)] bg-[var(--paper)]/40 hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-muted)]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                        }`}
                      />
                      <span className="font-mono text-xs font-semibold text-[var(--ink)] truncate">
                        {app.pkg}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[var(--ink-muted)] shrink-0">
                      {app.name}
                    </span>
                  </div>
                  <div className="mt-1.5 pl-6 text-xs text-[var(--ink-muted)] truncate">
                    {app.layer}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-7 p-5 sm:p-7 min-h-[340px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedApp.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-[var(--accent)]">
                      {selectedApp.pkg} · {selectedApp.layer}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--ink-muted)]">
                      {selectedApp.protocol}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)]">
                    {selectedApp.name}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {selectedApp.summary}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                    Engineering Scope
                  </div>
                  <ul className="space-y-2">
                    {selectedApp.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink)] leading-relaxed"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-[var(--accent)] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-[var(--hairline)]">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedApp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--hairline)] text-[11px] font-mono text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="border-t border-[var(--hairline)] bg-[var(--paper)]/40">
          <div className="px-4 sm:px-6 py-3.5 border-b border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-mono font-semibold text-[var(--ink)]">
                admin.nelaride.com · 15-Module Operations Console
              </div>
              <div className="text-xs text-[var(--ink-muted)]">
                Internal control plane governing dispatch, driver verification, geofences, payments,
                and compliance.
              </div>
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {ADMIN_DOMAINS.map((domain) => {
                const active = domain.id === adminDomainId
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setAdminDomainId(domain.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono whitespace-nowrap transition-colors focus:outline-none ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--paper)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                    }`}
                  >
                    {domain.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
            {adminDomain.modules.map((mod) => (
              <div key={mod.path} className="p-4 space-y-1.5">
                <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {mod.path}
                </div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{mod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

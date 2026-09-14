import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '../utils/motion.jsx';

const jobs = [
  {
    role: 'Software Engineer — Rust / Systems Infrastructure',
    org: 'Tinkerblox Technology India Pvt. Ltd.',
    location: 'Coimbatore, India',
    period: 'Aug 2026 – Present',
    bullets: [
      'Model Distribution: Built and optimized Rust runtime components for a Linux-based platform serving containerized AI workloads; implemented parallel HTTP range-based model downloads with retry, checkpointing, and resume for large artifacts.',
      'Benchmark Results: In a llama3.1:70b pull benchmark, reduced total CPU usage to 143.5 CPU-s vs 236.6 CPU-s for Docker (~39% lower) and system CPU to 69.5s vs 180.0s (~61% lower), with peak RSS of ~86 MiB vs ~316 MiB and pull time of 275.3s vs 285.9s.',
      'Inline Verification: Eliminated a redundant second full-file SHA-256 pass by integrating verification into the parallel download pipeline, using a bounded ~8 MB buffer and avoiding an additional sequential reread of ~40 GB model artifacts.',
      'Performance Profiling: Diagnosed daemon/runtime performance using /proc, strace, CPU/RSS, syscall, and context-switch/I/O metrics; evaluated inotify-driven event handling to replace periodic filesystem polling.',
      'Storage & Containers: Worked across Docker/containerd/runc runtime flows, Linux namespaces, cgroups, and EROFS migration; evaluated content-addressed storage and deduplication for model/image lifecycle management.',
    ],
    tech: ['Rust', 'Tokio', 'Linux', 'Docker', 'containerd', 'runc', 'HTTP Range Requests', 'SHA-256', '/proc', 'strace', 'inotify', 'EROFS'],
  },
  {
    role: 'Software Engineer — Rust / Distributed Systems',
    org: 'Antier Solutions',
    location: 'Mohali, India',
    period: 'Feb 2022 – Jun 2026',
    bullets: [
      'Order Matching Engine (Mar – Jun 2026): Built a high-throughput Rust matching engine with a price-time priority order book, sustaining 728K orders/sec and peaking above 1M orders/sec under burst load on commodity hardware.',
      'Hydra Chain / Hydragon Node (Feb – Dec 2025): Implemented fault-detection and validator-penalty logic for a Byzantine fault-tolerant consensus system, including double-sign detection. Diagnosed and fixed a quorum-calculation bug causing block stalls; redesigned peer persistence and bootnode discovery to eliminate reconnect storms.',
      'Earlier Protocol Engineering (Jun 2022 – Jan 2025): Delivered production smart contracts and EVM/Substrate runtime integrations across multiple L1 chains, including consensus-pallet and cross-chain compatibility work.',
    ],
    tech: ['Rust', 'Tokio', 'async/await', 'criterion', 'Go', 'distributed consensus', 'libp2p', 'Sui Move', 'Substrate', 'EVM'],
    links: [
      { label: 'Slashing PR', url: 'https://github.com/Hydra-Chain/hydragon-node/pull/122' },
      { label: 'EVM Upgrade PR', url: 'https://github.com/Hydra-Chain/hydragon-node/pull/123' },
    ],
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);
  const job = jobs[active];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp()}>
          <p className="font-mono text-accent text-sm mb-2">// 03</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Experience</h2>
          <p className="text-gray-400 mb-10 max-w-2xl">
            Currently building Rust runtime infrastructure for AI workloads at Tinkerblox. Four
            years before that at Antier Solutions on a high-throughput Rust matching engine and
            BFT consensus engineering. Click a role to expand.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="md:col-span-1 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
            {jobs.map((j, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`text-left whitespace-nowrap md:whitespace-normal px-4 py-3 rounded-lg border-l-2 text-sm transition-all ${
                  active === i
                    ? 'border-accent bg-white/5 text-white'
                    : 'border-white/10 text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                <div className="font-semibold">{j.org}</div>
                <div className="text-xs text-gray-500">{j.period}</div>
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-3 card p-6"
          >
            <h3 className="text-xl font-semibold text-white">{job.role}</h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
              <p className="text-sm text-accent font-mono">{job.period}</p>
              {job.location && (
                <p className="text-sm text-gray-500 font-mono">· {job.location}</p>
              )}
            </div>
            <ul className="mt-5 space-y-2.5 text-gray-300">
              {job.bullets.map((b, i) => (
                <li key={i} className="flex gap-3 leading-relaxed">
                  <span className="text-accent mt-1 shrink-0">▹</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {job.tech.map((t) => (
                <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-accent/10 text-accent border border-accent/20">
                  {t}
                </span>
              ))}
            </div>
            {job.links && job.links.length > 0 && (
              <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {job.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="text-accent2 hover:underline">
                    → {l.label}
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { fadeUp } from '../utils/motion.jsx';

const projects = [
  {
    title: 'AI Model-Pull Pipeline',
    blurb: 'Parallel HTTP range-based model downloads with inline SHA-256 verification. Benchmark on llama3.1:70b: ~39% lower total CPU and ~61% lower system CPU vs Docker, peak RSS ~86 MiB vs ~316 MiB.',
    tech: ['Rust', 'Tokio', 'Linux', 'SHA-256'],
    featured: true,
  },
  {
    title: 'Rust Matching Engine',
    blurb: 'Limit & market orders on a price-time priority book. 728K orders/sec sustained, 1M+/sec burst on commodity hardware.',
    tech: ['Rust', 'Tokio', 'criterion'],
    featured: true,
  },
  {
    title: 'Hydragon Consensus & Quorum Fix',
    blurb: 'Fault-detection and validator-penalty logic for a BFT consensus system, plus a fix for a quorum-calculation bug that stalled block production.',
    tech: ['Go', 'distributed consensus', 'libp2p'],
    links: { github: 'https://github.com/Hydra-Chain/hydragon-node/pull/122' },
  },
  {
    title: 'Earlier Protocol Engineering',
    blurb: 'Production smart contracts and EVM/Substrate runtime integrations across multiple L1 chains, including consensus-pallet and cross-chain compatibility work.',
    tech: ['Sui Move', 'Substrate', 'EVM'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-panel/30">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp()}>
          <p className="font-mono text-accent text-sm mb-2">// 04</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">Featured Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              {...fadeUp(i * 0.05)}
              className={`card p-6 flex flex-col ${p.featured ? 'lg:col-span-2 border-accent/30' : ''}`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">
                  {p.featured && <span className="text-accent mr-2">★</span>}
                  {p.title}
                </h3>
                <div className="flex gap-3 text-gray-400">
                  {p.links?.github && (
                    <a href={p.links.github} target="_blank" rel="noreferrer" className="hover:text-accent">
                      <FiGithub size={16} />
                    </a>
                  )}
                  {p.links?.external && (
                    <a href={p.links.external} target="_blank" rel="noreferrer" className="hover:text-accent">
                      <FiExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed flex-1">{p.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

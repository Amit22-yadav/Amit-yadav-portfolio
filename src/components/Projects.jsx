import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { fadeUp } from '../utils/motion.jsx';

const projects = [
  {
    title: 'Rust Matching Engine',
    blurb: 'Limit & market orders on a price-time priority book. 728K orders/sec sustained, 1M+/sec burst on commodity hardware.',
    tech: ['Rust', 'Tokio', 'criterion'],
    featured: true,
  },
  {
    title: 'Hydragon Slashing Module',
    blurb: 'PolyBFT validator slashing with double-sign detection and on-chain submission. 5 merged PRs to the consensus layer.',
    tech: ['Go', 'PolyBFT', 'Solidity'],
    links: { github: 'https://github.com/Hydra-Chain/hydragon-node/pull/122' },
  },
  {
    title: 'EVM Hard-Fork Upgrade',
    blurb: 'Upgraded Hydragon EVM across London → Paris → Shanghai. Implemented EIP-4399 (PREVRANDAO), 3855 (PUSH0), 3860 (initcode), 3651 (warm COINBASE).',
    tech: ['Go', 'EVM', 'Geth'],
    links: { github: 'https://github.com/Hydra-Chain/hydragon-node/pull/123' },
  },
  {
    title: 'HYDRO Sui Move Suite',
    blurb: 'Token, Migration, Vesting, Staking, Rewards — 5 production contracts deployed to Sui mainnet, powering the HYDRO token economy.',
    tech: ['Sui Move'],
    links: { external: 'https://suiscan.xyz/mainnet/object/0x4bb07b086c13bda7af26b9872fa8c4b460a9c0479cde6a63de4b9d29ea0ec99a/contracts' },
  },
  {
    title: '5ireChain ESG Pallet',
    blurb: 'Substrate/FRAME validator-scoring pallet adjusting block rewards by Sustainability Score. Validated end-to-end on a multi-validator testnet.',
    tech: ['Rust', 'Substrate', 'FRAME'],
    links: { github: 'https://github.com/5ire-tech/5ireChain/tree/master/frame/esg', external: 'https://explorer.5ire.network' },
  },
  {
    title: 'VINE Chain L1 Bootstrap',
    blurb: 'Bootstrapped a Substrate L1 from scratch — chain spec, genesis config, NPOS validator set, forkless runtime upgrades.',
    tech: ['Substrate', 'NPOS'],
    links: { external: 'https://vne.network' },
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

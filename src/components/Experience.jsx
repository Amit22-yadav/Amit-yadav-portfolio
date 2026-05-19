import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '../utils/motion.jsx';

const jobs = [
  {
    role: 'Rust Backend Engineer — Order Matching Engine',
    org: 'Antier Solutions',
    location: 'Mohali, India',
    period: 'Mar 2026 – Present',
    bullets: [
      'Building a high-throughput Rust matching engine for a centralized exchange — limit and market orders on a price-time priority order book.',
      'Sustains 728K orders/sec and peaks above 1M orders/sec under burst load on commodity hardware.',
      'Architected around Tokio async runtime with single-threaded engine core plus channel-based I/O — no hot-path locks, predictable tail latency.',
      'Wired criterion microbenchmarks into CI to gate regressions on every PR; pre-allocated FIFO queues per price level to keep the hot path allocation-free.',
    ],
    tech: ['Rust', 'Tokio', 'async/await', 'criterion'],
  },
  {
    role: 'Protocol Engineer — Hydragon (PolyBFT EVM L1)',
    org: 'Hydra Chain',
    location: 'Mohali, India',
    period: 'Feb 2025 – Dec 2025',
    bullets: [
      'Built a validator slashing module for PolyBFT with double-sign detection and on-chain submission to the slashing contract — landed across 5 merged PRs to the consensus layer.',
      'Diagnosed and fixed a HasQuorum bug that stalled block production whenever the active validator set dropped below 4 nodes (special-case required 100% voting power instead of the standard ⌈2N/3⌉).',
      'Upgraded the Hydragon EVM across two hard forks (London → Paris → Shanghai) by implementing EIP-4399 (PREVRANDAO), EIP-3855 (PUSH0), EIP-3860 (initcode size limit + metering), and EIP-3651 (warm COINBASE).',
      'Contributed to the on-chain Solidity slashing contracts wired to consensus-layer system transactions — ensuring evidence flowed correctly from the consensus engine to the contract.',
      'Reworked peer persistence and multi-source bootnode discovery across 3 PRs — eliminated stale-peer reconnect storms after node restart and cut post-restart reconnect latency.',
    ],
    tech: ['Go', 'PolyBFT', 'EVM internals', 'Geth', 'libp2p', 'Solidity'],
    links: [
      { label: 'Slashing PR', url: 'https://github.com/Hydra-Chain/hydragon-node/pull/122' },
      { label: 'EVM Upgrade PR', url: 'https://github.com/Hydra-Chain/hydragon-node/pull/123' },
      { label: 'All merged PRs', url: 'https://github.com/Hydra-Chain/hydragon-node/pulls?q=is%3Apr+author%3As-h-ubham+is%3Aclosed' },
    ],
  },
  {
    role: 'Smart Contract Developer (Sui Move)',
    org: 'HYDRO',
    location: 'Mohali, India',
    period: 'Feb 2024 – Jan 2025',
    bullets: [
      'Designed and shipped 5 production Sui Move contracts to mainnet over 12 months — Token, Migration, Vesting, Staking, and Rewards Distribution — forming the complete on-chain backbone of the HYDRO token economy.',
      'Owned the suite end-to-end: design with product, implementation in Sui Move, internal review, deployment, and post-deployment support.',
      'Migration contract was particularly sensitive — replay-safe accounting for legacy token holders minting the new token; coordinated a phased rollout window with stakeholders.',
      'Vesting + Staking + Rewards designed to compose cleanly so a single staker position could earn through both staking emissions and distributed rewards without double-counting.',
    ],
    tech: ['Sui Move', 'Sui CLI', 'Bitbucket'],
    links: [
      { label: 'Token', url: 'https://suiscan.xyz/mainnet/object/0x4bb07b086c13bda7af26b9872fa8c4b460a9c0479cde6a63de4b9d29ea0ec99a/contracts' },
      { label: 'Migration', url: 'https://suiscan.xyz/mainnet/object/0xbfa32851690179e9576df04d932108040ca585f5c9ee487908b5ae92466367a8/contracts' },
      { label: 'Vesting', url: 'https://suiscan.xyz/mainnet/object/0xcee7a9493802ad54cd28411c69158cb21d7fb945b39d608a1cf989670d8ed4b0/contracts' },
      { label: 'Staking', url: 'https://suiscan.xyz/mainnet/object/0x123fc385b4d17d0cfe9d9f561dd475b163db6f91fbb7481af5019fe3032baa6c/contracts' },
      { label: 'Rewards', url: 'https://suiscan.xyz/mainnet/object/0x9ab7bdf99a40beb91835b6d948d13ffef96b1c10cc2b026b03512fdad3b46ebc/contracts' },
    ],
  },
  {
    role: 'Core Blockchain Developer',
    org: '5ireChain',
    location: 'Mohali, India',
    period: 'Dec 2022 – Jul 2023',
    bullets: [
      'Integrated Frontier (EVM) into 5ireChain over 8 months, delivering an EVM + WASM dual-VM L1 with 100% Ethereum-tooling compatibility — MetaMask, Hardhat, and Remix worked out of the box against the network.',
      'Authored the ESG pallet in Substrate/FRAME — a validator-scoring module that adjusts block rewards based on a Sustainability Score, validated end-to-end on a local multi-validator testnet.',
      'Tuned NPOS parameters and the dual-VM gas/weight mapping so EVM transactions and Substrate extrinsics could coexist without one starving the other.',
    ],
    tech: ['Rust', 'Substrate', 'FRAME', 'Frontier (EVM)', 'NPOS'],
    links: [
      { label: 'Frontier', url: 'https://github.com/paritytech/frontier' },
      { label: '5ireChain repo', url: 'https://github.com/5ire-tech/5ireChain' },
      { label: 'ESG Pallet', url: 'https://github.com/5ire-tech/5ireChain/tree/master/frame/esg' },
      { label: 'Explorer', url: 'https://explorer.5ire.network' },
    ],
  },
  {
    role: 'Blockchain Developer — Earlier Roles',
    org: 'Antier Solutions',
    location: 'Mohali, India',
    period: 'Jun 2022 – Jan 2024',
    bullets: [
      'CTRL ALT (Nov 2023 – Jan 2024): designed and shipped an Algorand on-chain voting contract in PyTeal + Beaker over a 3-month engagement, containerized via Docker for reproducible deployments across environments.',
      'SaitaChain (Aug 2023 – Oct 2023): implemented NPOS consensus pallets and Frontier (EVM) compatibility on a Substrate-based EVM + WASM L1 within a 3-month delivery window.',
      'Peer / VINE Chain (Jun 2022 – Dec 2022): bootstrapped a Substrate L1 from scratch over 6 months — chain spec, genesis config, NPOS validator set, forkless runtime upgrades, and validator/nominator dashboards.',
    ],
    tech: ['Substrate', 'FRAME', 'PyTeal', 'Beaker', 'Algorand', 'Docker'],
    links: [
      { label: 'VINE Network', url: 'https://vne.network' },
      { label: 'Validator portal', url: 'https://validator.vne.network' },
      { label: 'Nominator portal', url: 'https://nominator.vne.network' },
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
            Four years at Antier Solutions across consensus engines, Substrate L1s, Sui Move,
            and high-throughput Rust. Click a role to expand.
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

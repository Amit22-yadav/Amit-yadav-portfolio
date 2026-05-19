import { motion } from 'framer-motion';
import { fadeUp } from '../utils/motion.jsx';

const stats = [
  { value: '4+', label: 'Years backend' },
  { value: '728K', label: 'Orders/sec (Rust)' },
  { value: '5', label: 'Sui Move contracts shipped' },
  { value: '4', label: 'EIPs implemented' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp()}>
          <p className="font-mono text-accent text-sm mb-2">// 01</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          <motion.div {...fadeUp(0.1)} className="md:col-span-2 text-gray-300 leading-relaxed space-y-4">
            <p>
              Backend engineer with 4+ years of production experience in Go, Rust, blockchain
              protocol engineering, and distributed systems.
            </p>
            <p>
              I build the deep, unglamorous parts of distributed systems — consensus engines,
              EVM internals, peer networking, and lock-free data structures. The bugs that
              stop block production at 3 AM, the gas-metering edges, the slashing logic that
              has to be correct the first time.
            </p>
            <p>
              At <span className="text-accent">Antier Solutions</span>, I've shipped on PolyBFT
              (Hydragon), Substrate L1s (5ireChain, SaitaChain, VINE), Sui Move contracts at
              mainnet scale, and most recently a Rust matching engine doing seven figures of
              orders per second on commodity hardware.
            </p>
            <p>
              I'm looking for an environment where I can go deeper on Rust at scale, distributed
              systems, and a single product I can grow with over time.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="card p-5">
                <div className="text-2xl md:text-3xl font-bold text-accent">{s.value}</div>
                <div className="text-xs text-gray-400 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

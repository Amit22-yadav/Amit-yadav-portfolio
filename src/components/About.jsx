import { motion } from 'framer-motion';
import { fadeUp } from '../utils/motion.jsx';

const stats = [
  { value: '4+', label: 'Years backend' },
  { value: '728K', label: 'Orders/sec (Rust)' },
  { value: '~39%', label: 'Lower CPU vs Docker (benchmark)' },
  { value: '~61%', label: 'Lower system CPU (benchmark)' },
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
              Systems Software Engineer with 4+ years of experience building performance-critical
              software in Rust and Go.
            </p>
            <p>
              At <span className="text-accent">Tinkerblox</span>, I'm developing Linux-based
              runtime infrastructure for containerized AI workloads — large-model distribution,
              parallel HTTP downloads, streaming SHA-256 verification, and runtime profiling with{' '}
              <span className="text-white font-semibold">/proc</span> and{' '}
              <span className="text-white font-semibold">strace</span>. The kind of work where a
              benchmark either holds up under scrutiny or it doesn't.
            </p>
            <p>
              Before that, at <span className="text-accent">Antier Solutions</span>, I built a
              Rust order-matching engine sustaining 728K+ orders/sec, and shipped distributed-systems
              and networking work on a Byzantine fault-tolerant consensus protocol — quorum bugs,
              peer persistence, fault detection.
            </p>
            <p>
              I'm looking for an environment where I can go deeper on Rust at scale, Linux systems,
              and a single infrastructure product I can grow with over time.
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

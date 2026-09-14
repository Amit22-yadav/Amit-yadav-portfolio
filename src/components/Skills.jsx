import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../utils/motion.jsx';

const groups = [
  {
    title: 'Languages',
    items: ['Rust', 'Go', 'Python', 'SQL'],
  },
  {
    title: 'Systems',
    items: ['Tokio', 'async/await', 'multithreading', 'synchronization', 'Linux system programming'],
  },
  {
    title: 'Linux & Containers',
    items: ['Docker', 'containerd', 'runc', 'cgroups', 'namespaces', 'inotify', 'strace', '/proc', 'EROFS'],
  },
  {
    title: 'Networking',
    items: ['HTTP/HTTPS', 'HTTP Range Requests', 'TCP/IP', 'REST APIs', 'P2P networking'],
  },
  {
    title: 'Storage & Performance',
    items: ['SHA-256', 'content-addressed storage', 'deduplication', 'chunking', 'criterion', 'CPU/RSS/I/O profiling'],
  },
  {
    title: 'Distributed Systems & Cloud',
    items: ['Consensus', 'fault tolerance', 'quorum', 'AWS (Lambda, S3, SNS)', 'PostgreSQL', 'DynamoDB'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-panel/30">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp()}>
          <p className="font-mono text-accent text-sm mb-2">// 02</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">Skills</h2>
        </motion.div>

        <motion.div {...stagger} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g, i) => (
            <motion.div key={g.title} {...fadeUp(i * 0.05)} className="card p-5">
              <h3 className="font-semibold text-gray-100 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-gray-300 font-mono">
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

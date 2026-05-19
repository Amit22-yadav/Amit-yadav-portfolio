import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../utils/motion.jsx';

const groups = [
  {
    title: 'Languages',
    items: ['Rust', 'Go', 'Solidity', 'Sui Move', 'Python', 'PyTeal', 'C++', 'SQL'],
  },
  {
    title: 'Blockchain',
    items: ['Substrate', 'FRAME', 'Frontier (EVM)', 'PolyBFT', 'EVM internals', 'Sui', 'Algorand', 'Cosmos SDK', 'libp2p'],
  },
  {
    title: 'Smart Contracts',
    items: ['ERC-20', 'Staking', 'Vesting', 'Governance', 'Token Migration', 'Rewards', 'Slashing'],
  },
  {
    title: 'Backend & Systems',
    items: ['Tokio', 'async Rust', 'criterion', 'REST APIs', 'Docker', 'gRPC'],
  },
  {
    title: 'Cloud & Data',
    items: ['AWS Lambda', 'AppSync', 'S3', 'SNS', 'PostgreSQL', 'DynamoDB'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'Jira', 'Linux'],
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

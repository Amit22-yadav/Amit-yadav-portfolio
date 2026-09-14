import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi';
import { fadeUp } from '../utils/motion.jsx';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center px-6 pt-24">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-3">
          <motion.p {...fadeUp(0)} className="font-mono text-accent text-sm mb-4">
            $ whoami
          </motion.p>

          <motion.h1
            {...fadeUp(0.05)}
            className="text-4xl md:text-6xl font-extrabold leading-tight"
          >
            Amit Kumar Yadav
          </motion.h1>

          <motion.h2
            {...fadeUp(0.15)}
            className="mt-3 text-xl md:text-2xl text-gray-300"
          >
            Systems Software Engineer · <span className="text-accent2">Rust</span> ·{' '}
            <span className="text-accent">Linux</span> · Distributed Systems
          </motion.h2>

          <motion.p {...fadeUp(0.25)} className="mt-6 text-gray-400 max-w-xl leading-relaxed">
            4+ years building performance-critical software in Rust and Go. Currently developing
            Linux-based runtime infrastructure for containerized AI workloads — large-model
            distribution, parallel HTTP downloads, streaming SHA-256 verification, and runtime
            profiling — where{' '}
            <span className="text-white font-semibold">correctness is the feature</span>.
          </motion.p>

          <motion.div {...fadeUp(0.35)} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-accent hover:bg-orange-600 text-black font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              View work <FiArrowRight />
            </a>
            <a
              href="mailto:amitkumaryadav191@gmail.com"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-accent text-gray-200 px-5 py-2.5 rounded-lg transition-colors"
            >
              <FiMail /> Get in touch
            </a>
            <a
              href="https://drive.google.com/file/d/1Uq6rBZV5gcnRZxaYdHvB3IFNaysdIMAs/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-accent text-gray-200 px-5 py-2.5 rounded-lg transition-colors"
            >
              <FiDownload /> Resume
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.45)} className="mt-8 flex items-center gap-5 text-gray-400">
            <a href="https://github.com/Amit22-yadav" target="_blank" rel="noreferrer" className="hover:text-accent"><FiGithub size={20} /></a>
            <a href="https://www.linkedin.com/in/amit-kumar-yadav-44260419b/" target="_blank" rel="noreferrer" className="hover:text-accent"><FiLinkedin size={20} /></a>
            <a href="https://substrate.stackexchange.com/users/2281/amit-kumar-yadav" target="_blank" rel="noreferrer" className="hover:text-accent font-mono text-sm">SE</a>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.3)} className="md:col-span-2">
          <div className="card p-5 font-mono text-sm">
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-white/5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-gray-500 text-xs">~/amit/profile.rs</span>
            </div>
            <pre className="text-gray-300 leading-relaxed whitespace-pre-wrap">
<span className="text-pink-400">struct</span> <span className="text-accent2">Engineer</span> {`{`}
  <span className="text-gray-400">name</span>: <span className="text-emerald-400">&str</span>,
  <span className="text-gray-400">stack</span>: <span className="text-emerald-400">Vec&lt;Lang&gt;</span>,
  <span className="text-gray-400">years</span>: <span className="text-emerald-400">u8</span>,
{`}`}

<span className="text-pink-400">let</span> me = Engineer {`{`}
  name: <span className="text-yellow-300">"Amit"</span>,
  stack: <span className="text-yellow-300">vec!</span>[Rust, Go, Linux],
  years: <span className="text-yellow-300">4</span>,
{`}`};<span className="cursor-blink">▌</span>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

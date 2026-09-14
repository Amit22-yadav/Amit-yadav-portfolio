import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiPhone } from 'react-icons/fi';
import { fadeUp } from '../utils/motion.jsx';

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.p {...fadeUp()} className="font-mono text-accent text-sm mb-2">// 05</motion.p>
        <motion.h2 {...fadeUp(0.05)} className="text-4xl md:text-5xl font-bold mb-4">
          Let's build something.
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="text-gray-400 mb-10 leading-relaxed">
          I'm open to Systems / Rust / Infrastructure Engineer roles. If you're working on
          Linux runtimes, distributed systems, or performance-critical Rust — get in touch.
        </motion.p>

        <motion.a
          {...fadeUp(0.15)}
          href="mailto:amitkumaryadav191@gmail.com"
          className="inline-flex items-center gap-2 bg-accent hover:bg-orange-600 text-black font-semibold px-7 py-3 rounded-lg transition-colors"
        >
          <FiMail /> amitkumaryadav191@gmail.com
        </motion.a>

        <motion.div {...fadeUp(0.25)} className="mt-10 flex justify-center gap-6 text-gray-400">
          <a href="https://github.com/Amit22-yadav" target="_blank" rel="noreferrer" className="hover:text-accent flex items-center gap-2">
            <FiGithub /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/amit-kumar-yadav-44260419b/" target="_blank" rel="noreferrer" className="hover:text-accent flex items-center gap-2">
            <FiLinkedin /> LinkedIn
          </a>
          <span className="hover:text-accent flex items-center gap-2">
            <FiPhone /> +91 7017885121
          </span>
        </motion.div>

        <motion.p {...fadeUp(0.35)} className="mt-16 text-xs text-gray-600 font-mono">
          built with React + Vite + Tailwind · © {new Date().getFullYear()} Amit Kumar Yadav
        </motion.p>
      </div>
    </section>
  );
}

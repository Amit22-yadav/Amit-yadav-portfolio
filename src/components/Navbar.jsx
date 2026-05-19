import { useState, useEffect } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from 'react-icons/fi';

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled ? 'backdrop-blur-md bg-bg/70 border-b border-white/5' : ''
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="font-mono font-bold text-lg">
          <span className="text-accent">~/</span>amit.yadav
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-gray-400 hover:text-accent transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a href="https://github.com/Amit22-yadav" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-accent">
            <FiGithub size={18} />
          </a>
          <a href="https://www.linkedin.com/in/amit-kumar-yadav-44260419b/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-accent">
            <FiLinkedin size={18} />
          </a>
          <a href="mailto:amitkumaryadav191@gmail.com" className="text-gray-400 hover:text-accent">
            <FiMail size={18} />
          </a>
        </div>

        <button className="md:hidden text-gray-300" onClick={() => setOpen(!open)}>
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-panel border-t border-white/5 px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

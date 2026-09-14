const tags = [
  'Rust', 'Go', 'Linux', 'Tokio', 'Docker', 'containerd', 'runc',
  'SHA-256', 'HTTP Range Requests', '/proc', 'strace', 'inotify', 'EROFS',
  'Consensus', 'BFT', 'libp2p', 'Substrate', 'AWS', 'PostgreSQL',
];

export default function Marquee() {
  return (
    <section className="py-10 border-y border-white/5 bg-panel/40 overflow-hidden">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {[...tags, ...tags].map((t, i) => (
          <span key={i} className="font-mono text-lg text-gray-500 hover:text-accent transition-colors">
            {t} <span className="text-accent/40">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}

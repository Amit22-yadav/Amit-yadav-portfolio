const tags = [
  'Rust', 'Go', 'Solidity', 'Sui Move', 'PolyBFT', 'Substrate', 'FRAME',
  'Frontier EVM', 'Tokio', 'libp2p', 'Geth', 'PyTeal', 'Algorand',
  'Consensus', 'BFT', 'Slashing', 'EIP-4399', 'EIP-3855', 'AWS', 'PostgreSQL',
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

export default function StatusBar() {
  return (
    <div className="hidden md:flex fixed bottom-0 left-0 right-0 z-40 bg-panel/80 backdrop-blur border-t border-white/5 px-4 py-1.5 text-[11px] font-mono text-gray-500 justify-between">
      <div className="flex gap-4">
        <span><span className="text-accent">●</span> open to work</span>
        <span>Mohali, India · IST</span>
      </div>
      <div className="flex gap-4">
        <span>main</span>
        <span>UTF-8</span>
        <span>Rust + Go</span>
      </div>
    </div>
  );
}

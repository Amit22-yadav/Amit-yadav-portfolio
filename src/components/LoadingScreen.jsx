export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-bg flex items-center justify-center z-[100]">
      <div className="font-mono text-accent text-lg">
        <span className="text-gray-500">$ </span>
        loading portfolio<span className="cursor-blink">▌</span>
      </div>
    </div>
  );
}

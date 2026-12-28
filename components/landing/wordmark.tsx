export function Wordmark({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={`font-[640] tracking-[-0.03em] [font-stretch:108%] ${className}`}>
      <span className={onDark ? "text-[#aab4d4]" : "text-grafito"}>Code</span>
      <span className={onDark ? "text-white" : "text-azul"}>Balance</span>
    </span>
  );
}

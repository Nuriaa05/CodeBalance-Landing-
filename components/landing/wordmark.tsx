const tones = {
  /** Colores del logo, para fondos claros. */
  color: ["text-grafito", "text-azul"],
  tinta: ["text-tinta/75", "text-tinta"],
  clara: ["text-white/75", "text-white"],
} as const;

export type WordmarkTone = keyof typeof tones;

export function Wordmark({ className = "", tone = "color" }: { className?: string; tone?: WordmarkTone }) {
  const [code, balance] = tones[tone];

  return (
    <span className={`font-[640] tracking-[-0.03em] [font-stretch:108%] ${className}`}>
      <span className={`transition-colors duration-300 ${code}`}>Code</span>
      <span className={`transition-colors duration-300 ${balance}`}>Balance</span>
    </span>
  );
}

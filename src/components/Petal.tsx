export default function Petal({ className = "", fill = "#e7b0bb" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M50 5 C70 20 92 35 92 55 C92 78 72 95 50 95 C28 95 8 78 8 55 C8 35 30 20 50 5 Z"
        fill={fill}
      />
    </svg>
  );
}

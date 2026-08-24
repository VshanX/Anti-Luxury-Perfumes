export default function Stars({ rating, showValue = true }: { rating: number; showValue?: boolean }) {
  const full = Math.round(rating);
  return (
    <div className="flex items-center gap-1 text-xs text-ink-soft">
      <span className="flex gap-0.5 text-gold" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i < full ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </span>
      {showValue && <span>({rating})</span>}
    </div>
  );
}

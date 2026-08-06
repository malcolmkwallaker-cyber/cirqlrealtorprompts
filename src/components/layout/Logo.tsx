export function Logo({ size = 34 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="flex items-center justify-center rounded-[10px] border border-[var(--color-border)] bg-[var(--color-bg-raised)]"
        style={{ width: size, height: size }}
      >
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="2.2" r="1.3" fill="#18BDE5" />
          <circle cx="15.3" cy="4.7" r="1.1" fill="#1ACEFA" />
          <circle cx="17.8" cy="10" r="1.3" fill="#18BDE5" />
          <circle cx="15.3" cy="15.3" r="1.1" fill="#1ACEFA" />
          <circle cx="10" cy="17.8" r="1.3" fill="#18BDE5" />
          <circle cx="4.7" cy="15.3" r="1.1" fill="#1ACEFA" />
          <circle cx="2.2" cy="10" r="1.3" fill="#18BDE5" />
          <circle cx="4.7" cy="4.7" r="1.1" fill="#1ACEFA" />
          <text x="10" y="13.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#18BDE5" fontFamily="Inter, sans-serif">
            C
          </text>
        </svg>
      </div>
      <span className="text-lg font-extrabold tracking-tight text-gradient-brand">cirql</span>
    </div>
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
}) {
  const styles = {
    neutral: 'bg-slate-100 text-slate-700 ring-slate-200',
    success: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
    warning: 'bg-amber-100 text-amber-800 ring-amber-200',
    danger: 'bg-rose-100 text-rose-800 ring-rose-200',
  }[tone];

  return (
    <span className={`inline-block rounded px-1.5 py-0.5 text-[9px] font-bold ring-1 ${styles}`}>
      {children}
    </span>
  );
}

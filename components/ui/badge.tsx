export function Badge({ className = "", variant, children }) {
  const base = "inline-flex items-center rounded-full px-3 py-1 text-xs";
  const style = variant === "outline"
    ? "border border-slate-300 text-slate-700 bg-white"
    : "bg-slate-900 text-white";
  return <span className={`${base} ${style} ${className}`}>{children}</span>;
}
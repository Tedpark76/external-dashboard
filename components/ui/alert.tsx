export function Alert({ className = "", children }) {
  return <div className={`border border-slate-200 bg-white p-4 ${className}`}>{children}</div>;
}

export function AlertTitle({ className = "", children }) {
  return <div className={`font-medium text-slate-900 ${className}`}>{children}</div>;
}

export function AlertDescription({ className = "", children }) {
  return <div className={`text-slate-500 ${className}`}>{children}</div>;
}
export function Card({ className = "", children }) {
  return <div className={`bg-white border border-slate-200 ${className}`}>{children}</div>;
}

export function CardHeader({ className = "", children }) {
  return <div className={className ? className : "p-6 pb-0"}>{children}</div>;
}

export function CardTitle({ className = "", children }) {
  return <h3 className={className}>{children}</h3>;
}

export function CardContent({ className = "", children }) {
  return <div className={className ? className : "p-6"}>{children}</div>;
}
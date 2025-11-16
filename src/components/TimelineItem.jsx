// src/components/TimelineItem.jsx
export default function TimelineItem({ header, sub, right, bullets, className = '', ...props }) {
  return (
    <li className={`relative pl-6 ${className}`} {...props}>
      <div className="absolute left-0 top-1 h-3 w-3 rounded-full border bg-white dark:bg-slate-950" aria-hidden />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="text-sm font-semibold">{header}</div>
          <div className="text-xs opacity-70">{sub}</div>
        </div>
        <span className="text-xs opacity-70">{right}</span>
      </div>
      {bullets?.length ? (
        <ul className="mt-2 list-disc space-y-1 pl-6 text-sm opacity-90">
          {bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      ) : null}
    </li>
  )
}

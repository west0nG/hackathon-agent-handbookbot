import clsx from 'clsx'

const statusClasses = {
  active: 'bg-green-500',
  inactive: 'bg-slate-400',
  processing: 'bg-amber-500 animate-pulse',
}

export default function StatusDot({ status, label }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={clsx('w-2 h-2 rounded-full', statusClasses[status])} />
      {label && <span className="text-xs text-slate-500">{label}</span>}
    </span>
  )
}

import clsx from 'clsx'

const colorClasses = {
  indigo: 'bg-indigo-600',
  green: 'bg-green-600',
  amber: 'bg-amber-500',
}

export default function ProgressBar({ value, label, color = 'indigo', animated }) {
  return (
    <div className="w-full">
      {label && <div className="text-sm text-slate-600 mb-1">{label}</div>}
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-300', colorClasses[color], animated && 'animate-pulse')}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  )
}

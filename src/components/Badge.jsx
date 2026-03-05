import clsx from 'clsx'

const variantClasses = {
  success: 'bg-green-100 text-green-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
  neutral: 'bg-slate-100 text-slate-600',
  info: 'bg-indigo-100 text-indigo-700',
}

const sizeClasses = {
  sm: 'text-xs px-1.5 py-0.5',
  md: 'text-xs px-2 py-1',
}

export default function Badge({ variant = 'neutral', size = 'md', children }) {
  return (
    <span className={clsx('inline-flex items-center rounded-full font-medium', variantClasses[variant], sizeClasses[size])}>
      {children}
    </span>
  )
}

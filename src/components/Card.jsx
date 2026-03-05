import clsx from 'clsx'

const paddingClasses = {
  none: '',
  sm: 'p-3',
  md: 'p-5',
}

export default function Card({ title, subtitle, action, padding = 'md', className, children }) {
  return (
    <div className={clsx('bg-white rounded-xl border border-slate-200 shadow-sm transition-shadow duration-150', className)}>
      {(title || action) && (
        <div className="flex items-start justify-between px-5 pt-5 pb-4 border-b border-slate-100">
          <div>
            {title && <h2 className="text-base font-semibold text-slate-900">{title}</h2>}
            {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={paddingClasses[padding]}>
        {children}
      </div>
    </div>
  )
}

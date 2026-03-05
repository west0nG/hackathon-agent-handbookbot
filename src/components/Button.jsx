import clsx from 'clsx'
import LoadingSpinner from './LoadingSpinner'

const variantClasses = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50',
  secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 disabled:opacity-50',
  ghost: 'text-slate-600 hover:bg-slate-100 disabled:opacity-50',
  danger: 'bg-red-600 text-white hover:bg-red-700 disabled:opacity-50',
}

const sizeClasses = {
  sm: 'text-xs px-2.5 py-1.5 rounded',
  md: 'text-sm px-4 py-2 rounded-lg',
  lg: 'text-base px-6 py-3 rounded-lg',
}

export default function Button({ variant = 'primary', size = 'md', onClick, disabled, loading, icon, children, className }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx('inline-flex items-center gap-2 font-medium transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1', variantClasses[variant], sizeClasses[size], className)}
    >
      {loading ? <LoadingSpinner size="sm" color={variant === 'primary' || variant === 'danger' ? 'text-white' : 'text-indigo-600'} /> : icon}
      {children}
    </button>
  )
}

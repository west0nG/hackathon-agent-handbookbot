import clsx from 'clsx'

function Avatar({ initials, role }) {
  return (
    <div className={clsx(
      'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0',
      role === 'bot' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
    )}>
      {initials}
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex gap-1 items-center py-1">
      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
  )
}

export default function MessageBubble({ role, author, avatarInitials, timestamp, children, isLoading }) {
  return (
    <div className="flex gap-3 mb-4 page-enter">
      <Avatar initials={avatarInitials} role={role} />
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm font-semibold text-slate-900">{author}</span>
          <span className="text-xs text-slate-400">{timestamp}</span>
        </div>
        <div className={clsx(
          'text-sm text-slate-700 rounded-lg px-3 py-2 inline-block max-w-full',
          role === 'bot' ? 'bg-indigo-50 text-slate-800' : 'bg-slate-100'
        )}>
          {isLoading ? <TypingIndicator /> : children}
        </div>
      </div>
    </div>
  )
}

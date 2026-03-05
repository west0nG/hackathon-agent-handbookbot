import { useState } from 'react'
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatRelativeTime, statusToVariant, truncate } from '../utils/formatters'
import Card from '../components/Card'
import Button from '../components/Button'
import Badge from '../components/Badge'
import EmptyState from '../components/EmptyState'

export default function EscalationPage() {
  const { escalations, resolveEscalation } = useApp()
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')
  const [resolving, setResolving] = useState(null)
  const [showResolved, setShowResolved] = useState(false)

  const pending = escalations.filter(e => e.status === 'pending')
  const resolved = escalations.filter(e => e.status !== 'pending')
  const resolvedToday = resolved.length

  async function handleApprove(escalation) {
    setResolving(escalation.id)
    setTimeout(() => {
      resolveEscalation(escalation.id, escalation.draftAnswer, false)
      setResolving(null)
    }, 800)
  }

  function handleSendEdited(escalation) {
    resolveEscalation(escalation.id, editValue, true)
    setEditingId(null)
    setEditValue('')
  }

  function getInitials(name) {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
  }

  return (
    <div className="px-6 py-8">
      <div className="max-w-[800px] mx-auto">
        {/* Page Header */}
        <h1 className="text-2xl font-bold text-slate-900">Escalation Queue</h1>
        <p className="text-slate-500 mt-1">Review and respond to questions HandbookBot couldn&apos;t answer.</p>

        {/* Stats Bar */}
        <div className="flex gap-4 mt-4 mb-6">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-4 py-2 flex items-center gap-2 text-sm">
            <span className="text-slate-500">Pending</span>
            <Badge variant="warning">{pending.length}</Badge>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-4 py-2 flex items-center gap-2 text-sm">
            <span className="text-slate-500">Resolved Today</span>
            <Badge variant="success">{resolvedToday}</Badge>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm px-4 py-2 flex items-center gap-2 text-sm">
            <span className="text-slate-500">Avg Response Time</span>
            <span className="font-semibold text-slate-900">2 min</span>
          </div>
        </div>

        {/* Pending Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-base font-semibold text-slate-900">Pending</h2>
            <Badge variant="warning">{pending.length}</Badge>
          </div>

          {pending.length === 0 ? (
            <EmptyState
              icon={<CheckCircle2 size={40} className="text-green-500" />}
              title="All caught up!"
              description="No pending escalations. New hire questions that HandbookBot can't answer will appear here."
            />
          ) : (
            <div className="space-y-4">
              {pending.map(escalation => {
                const isEditing = editingId === escalation.id
                const isResolving = resolving === escalation.id

                return (
                  <Card key={escalation.id} padding="md" className="hover:shadow-md transition-shadow duration-150">
                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold text-sm flex-shrink-0">
                          {escalation.askedByInitials || getInitials(escalation.askedBy)}
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-slate-900 text-sm">{escalation.askedBy}</span>
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{escalation.channel}</span>
                          <span className="text-xs text-slate-400">{formatRelativeTime(escalation.askedAt)}</span>
                        </div>
                      </div>
                      <Badge variant={statusToVariant(escalation.status)}>
                        {escalation.status.charAt(0).toUpperCase() + escalation.status.slice(1)}
                      </Badge>
                    </div>

                    {/* Question */}
                    <div className="mb-4">
                      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Question</p>
                      <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-800">
                        {escalation.question}
                      </div>
                    </div>

                    {/* Draft Answer / Edit Mode */}
                    {isEditing ? (
                      <div className="mb-4">
                        <textarea
                          className="w-full h-24 border border-slate-200 rounded-lg p-3 text-sm text-slate-800 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          value={editValue}
                          onChange={e => setEditValue(e.target.value)}
                        />
                        <div className="flex gap-2 mt-2">
                          <Button
                            variant="primary"
                            size="md"
                            onClick={() => handleSendEdited(escalation)}
                          >
                            Send Edited Answer
                          </Button>
                          <Button
                            variant="ghost"
                            size="md"
                            onClick={() => {
                              setEditingId(null)
                              setEditValue('')
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="mb-4">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Draft Answer</p>
                            <Badge variant="neutral" size="sm">AI generated</Badge>
                          </div>
                          <div className="bg-indigo-50 rounded-lg p-3 text-sm text-slate-700 border border-indigo-100">
                            {escalation.draftAnswer}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <Button
                            variant="primary"
                            size="md"
                            loading={isResolving}
                            onClick={() => handleApprove(escalation)}
                          >
                            Send This Answer
                          </Button>
                          <Button
                            variant="secondary"
                            size="md"
                            onClick={() => {
                              setEditingId(escalation.id)
                              setEditValue(escalation.draftAnswer)
                            }}
                          >
                            Edit Before Sending
                          </Button>
                        </div>
                      </>
                    )}
                  </Card>
                )
              })}
            </div>
          )}
        </div>

        {/* Resolved Section */}
        {resolved.length > 0 && (
          <div>
            <button
              onClick={() => setShowResolved(!showResolved)}
              className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-150 mb-3 cursor-pointer"
            >
              {showResolved ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              Resolved ({resolved.length})
            </button>

            {showResolved && (
              <div className="space-y-3">
                {resolved.map(escalation => (
                  <Card key={escalation.id} padding="sm" className="opacity-80">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0 mr-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-slate-700 text-sm">{escalation.askedBy}</span>
                          <span className="text-xs text-slate-400">{escalation.resolvedAt ? formatRelativeTime(escalation.resolvedAt) : ''}</span>
                        </div>
                        <p className="text-sm text-slate-500 truncate">{truncate(escalation.question, 80)}</p>
                      </div>
                      <Badge variant={statusToVariant(escalation.status)}>
                        {escalation.status === 'approved' ? 'Approved' : 'Edited'}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

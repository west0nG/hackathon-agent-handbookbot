import { useState } from 'react'
import { RefreshCw, TrendingUp } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { useApp } from '../context/AppContext'
import { truncate, pluralize } from '../utils/formatters'
import Card from '../components/Card'
import Button from '../components/Button'
import Badge from '../components/Badge'
import EmptyState from '../components/EmptyState'

export default function DashboardPage() {
  const { gapClusters, escalations, resolveGapCluster } = useApp()
  const [refreshing, setRefreshing] = useState(false)
  const [refreshSuccess, setRefreshSuccess] = useState(false)
  const [expandedGaps, setExpandedGaps] = useState({})

  function handleRefresh() {
    setRefreshing(true)
    setRefreshSuccess(false)
    setTimeout(() => {
      setRefreshing(false)
      setRefreshSuccess(true)
      setTimeout(() => setRefreshSuccess(false), 3000)
    }, 2500)
  }

  function toggleExpand(id) {
    setExpandedGaps(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const totalEscalations = escalations.length
  const resolvedThisWeek = escalations.filter(e => e.status !== 'pending').length
  const openGaps = gapClusters.filter(g => !g.resolved).length

  const sortedClusters = [...gapClusters].sort((a, b) => b.count - a.count)
  const top5 = sortedClusters.slice(0, 5).map(g => ({
    name: truncate(g.label, 25),
    count: g.count,
  }))

  return (
    <div className="px-6 py-8 max-w-[900px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gap Intelligence</h1>
          <p className="text-slate-500 text-sm mt-1">Discover recurring questions that reveal handbook gaps.</p>
        </div>
        <div className="flex items-center gap-3">
          {refreshSuccess && (
            <span className="text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-lg">
              Handbook updated — 54 sections indexed.
            </span>
          )}
          <Button
            variant="secondary"
            icon={<RefreshCw size={16} />}
            loading={refreshing}
            onClick={handleRefresh}
          >
            Refresh Handbook
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm text-slate-500">Total Escalations</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalEscalations}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm text-slate-500">Resolved This Week</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{resolvedThisWeek}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm text-slate-500">Open Gaps</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{openGaps}</p>
        </div>
      </div>

      {/* Bar Chart */}
      <Card title="Top Knowledge Gaps by Question Volume" className="mb-6">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={top5} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} />
            <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
            <Tooltip />
            <Bar dataKey="count" fill="#4F46E5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Gap Cluster List */}
      {gapClusters.length === 0 ? (
        <EmptyState
          icon={<TrendingUp size={40} />}
          title="No gaps detected yet"
          description="As HandbookBot handles more escalations, recurring question patterns will appear here."
        />
      ) : (
        <>
          <h2 className="text-lg font-semibold text-slate-900 mb-3">Knowledge Gaps</h2>
          {sortedClusters.map(gap => {
            const isExpanded = expandedGaps[gap.id]
            const visibleQuestions = isExpanded ? gap.exampleQuestions : gap.exampleQuestions.slice(0, 2)
            const hiddenCount = gap.exampleQuestions.length - 2

            return (
              <Card key={gap.id} className="mb-3 hover:shadow-md transition-shadow duration-150">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`font-semibold text-sm ${gap.resolved ? 'line-through text-slate-400' : 'text-slate-900'}`}
                      >
                        {gap.label}
                      </span>
                      <Badge variant={gap.resolved ? 'neutral' : 'danger'}>
                        {pluralize(gap.count, 'question')}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Suggested: {gap.suggestedSection}</p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    {gap.resolved ? (
                      <Badge variant="success">Resolved</Badge>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => resolveGapCluster(gap.id)}
                      >
                        Mark Resolved
                      </Button>
                    )}
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-xs font-medium text-slate-500">Example questions:</p>
                  <ul className="mt-1 space-y-0.5">
                    {visibleQuestions.map((q, i) => (
                      <li key={i} className="text-xs text-slate-600 flex gap-1">
                        <span className="text-slate-400">•</span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                  {hiddenCount > 0 && (
                    <button
                      className="text-xs text-indigo-500 mt-1 cursor-pointer hover:underline"
                      onClick={() => toggleExpand(gap.id)}
                    >
                      {isExpanded ? 'Show less' : `+ ${hiddenCount} more`}
                    </button>
                  )}
                </div>
              </Card>
            )
          })}
        </>
      )}
    </div>
  )
}

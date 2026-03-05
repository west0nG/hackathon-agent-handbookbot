import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MessageSquare, Send } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PRESET_SCENARIOS, INITIAL_MESSAGES } from '../data/mockData'
import { confidenceToVariant } from '../utils/formatters'
import Badge from '../components/Badge'
import MessageBubble from '../components/MessageBubble'
import EmptyState from '../components/EmptyState'

export default function ChatSimPage() {
  const { handbookMeta, addEscalation } = useApp()
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [inputValue, setInputValue] = useState('')
  const [isResponding, setIsResponding] = useState(false)
  const [selectedScenario, setSelectedScenario] = useState(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isResponding])

  function handleScenarioClick(scenario) {
    setSelectedScenario(scenario.id)
    setInputValue(scenario.question)
  }

  function handleSend() {
    const question = inputValue.trim()
    if (!question || isResponding) return

    const userMsg = {
      id: `msg-${Date.now()}`,
      role: 'user',
      author: 'You',
      avatarInitials: 'YO',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages(prev => [...prev, userMsg])
    setInputValue('')
    setIsResponding(true)

    const scenario = PRESET_SCENARIOS.find(
      s =>
        s.question === question ||
        (s.triggersEscalation &&
          (question.toLowerCase().includes('travel') ||
            question.toLowerCase().includes('out of state')))
    )

    setTimeout(() => {
      setIsResponding(false)

      if (scenario?.triggersEscalation) {
        const escalationMsg = {
          id: `msg-${Date.now()}`,
          role: 'bot',
          author: 'HandbookBot',
          avatarInitials: 'HB',
          text: "Great question — I want to make sure you get the right answer on this one. I've flagged it for Marcus and he'll reply shortly.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isEscalation: true,
        }
        setMessages(prev => [...prev, escalationMsg])

        addEscalation({
          id: `esc-live-${Date.now()}`,
          question: question,
          askedBy: 'You (Demo)',
          askedByInitials: 'YO',
          channel: '#onboarding',
          askedAt: new Date().toISOString(),
          draftAnswer:
            'Yes, your Aetna PPO plan covers urgent care visits nationwide at in-network rates. Keep your insurance card with you when traveling. To find in-network urgent care facilities, use the Aetna provider search at aetna.com or call the member services number on your card.',
          status: 'pending',
          resolvedAt: null,
          handlerName: null,
          finalAnswer: null,
        })
      } else if (scenario) {
        const botMsg = {
          id: `msg-${Date.now()}`,
          role: 'bot',
          author: 'HandbookBot',
          avatarInitials: 'HB',
          text: scenario.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          citation: scenario.citation,
          confidence: scenario.confidence,
        }
        setMessages(prev => [...prev, botMsg])
      } else {
        const botMsg = {
          id: `msg-${Date.now()}`,
          role: 'bot',
          author: 'HandbookBot',
          avatarInitials: 'HB',
          text: "I found some relevant information in the handbook, but I'd recommend checking with your HR coordinator for the most up-to-date details on this specific question.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          confidence: 'medium',
        }
        setMessages(prev => [...prev, botMsg])
      }
    }, 1200)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex" style={{ height: 'calc(100vh - 56px)' }}>
      {/* Left Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide px-4 pt-4 pb-2">
          Try a scenario
        </p>
        <div className="flex flex-col gap-1 px-2">
          {PRESET_SCENARIOS.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => handleScenarioClick(scenario)}
              className={[
                'w-full text-left rounded-lg px-3 py-2.5 flex items-center justify-between gap-2 transition-colors duration-150 cursor-pointer',
                selectedScenario === scenario.id
                  ? 'bg-indigo-50 text-indigo-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-50',
              ].join(' ')}
            >
              <span className="text-sm leading-snug">{scenario.label}</span>
              <Badge variant={confidenceToVariant(scenario.confidence)} size="sm">
                {scenario.confidence}
              </Badge>
            </button>
          ))}
        </div>
        <div className="border-t border-slate-200 mt-3 mx-4" />
        <p className="text-xs text-slate-400 px-4 pb-4 mt-2">
          Scenario 4 triggers an escalation
        </p>
      </aside>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col bg-slate-50 min-w-0">
        {!handbookMeta ? (
          <div className="flex-1 flex items-center justify-center">
            <EmptyState
              icon={<MessageSquare size={40} />}
              title="Handbook not connected"
              description="Connect your handbook first to start answering questions."
              action={
                <Link
                  to="/setup"
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
                >
                  Go to Setup
                </Link>
              }
            />
          </div>
        ) : (
          <>
            {/* Message List */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="flex flex-col">
                {messages.map(msg => (
                  <MessageBubble
                    key={msg.id}
                    role={msg.role}
                    author={msg.author}
                    avatarInitials={msg.avatarInitials}
                    timestamp={msg.timestamp}
                  >
                    {msg.isEscalation ? (
                      <div>
                        <span>{msg.text}</span>
                        <p className="mt-1.5 text-xs text-amber-700 font-medium">
                          I've flagged this for Marcus and he'll reply shortly.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <span>{msg.text}</span>
                        {msg.citation && (
                          <div className="mt-2 border-l-2 border-indigo-300 pl-3 text-xs text-slate-500">
                            <span className="font-medium text-indigo-600">Source: </span>
                            {msg.citation.sectionTitle}
                            <div className="mt-0.5 italic">{msg.citation.excerpt}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </MessageBubble>
                ))}

                {isResponding && (
                  <MessageBubble
                    role="bot"
                    author="HandbookBot"
                    avatarInitials="HB"
                    timestamp={new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    isLoading={true}
                  >
                    {null}
                  </MessageBubble>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Sticky Input Bar */}
            <div className="bg-white border-t border-slate-200 px-4 py-3 flex items-center gap-3">
              <input
                type="text"
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Ask a question..."
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isResponding}
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim() || isResponding}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex-shrink-0"
              >
                <Send size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

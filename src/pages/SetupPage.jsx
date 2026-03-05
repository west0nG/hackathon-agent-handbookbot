import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, CheckCircle2, Circle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useIngestion } from '../hooks/useIngestion'
import Card from '../components/Card'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'
import StatusDot from '../components/StatusDot'
import LoadingSpinner from '../components/LoadingSpinner'

const VALID_URL_PREFIXES = [
  'https://docs.google.com',
  'https://notion.so',
]

function isValidUrl(url) {
  if (!url) return false
  if (url.endsWith('.pdf')) return true
  return VALID_URL_PREFIXES.some(prefix => url.startsWith(prefix))
}

const STAGES = [
  { label: 'Fetching document', completeAt: 20 },
  { label: 'Parsing sections', completeAt: 50 },
  { label: 'Building chunks', completeAt: 80 },
  { label: 'Indexing knowledge base', completeAt: 100 },
]

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function SetupPage() {
  const navigate = useNavigate()
  const { ingestionStatus, ingestionProgress, handbookMeta } = useApp()
  const { start } = useIngestion()

  const [inputType, setInputType] = useState('url')
  const [urlValue, setUrlValue] = useState('')
  const [file, setFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const urlValid = isValidUrl(urlValue)

  function handleUrlSubmit() {
    if (!urlValid) return
    start(urlValue)
  }

  function handlePdfSubmit() {
    if (!file) return
    start(file.name)
  }

  function handleFileChange(e) {
    const selected = e.target.files[0]
    if (selected) setFile(selected)
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) setFile(dropped)
  }

  function handleDragOver(e) {
    e.preventDefault()
    setDragOver(true)
  }

  function handleDragLeave() {
    setDragOver(false)
  }

  if (ingestionStatus === 'processing') {
    return (
      <div className="px-6 py-8 max-w-xl mx-auto">
        <Card title="Indexing your handbook...">
          <div className="space-y-4 pb-2">
            {STAGES.map((stage, i) => {
              const done = ingestionProgress >= stage.completeAt
              const prevComplete = i === 0 ? true : ingestionProgress >= STAGES[i - 1].completeAt
              const active = prevComplete && !done

              return (
                <div key={stage.label} className="flex items-center gap-3">
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                  ) : active ? (
                    <LoadingSpinner size="sm" color="text-indigo-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-200 shrink-0" />
                  )}
                  <span className={`text-sm ${done ? 'text-slate-900' : active ? 'text-slate-700' : 'text-slate-400'}`}>
                    {stage.label}
                  </span>
                </div>
              )
            })}
          </div>
          <div className="pt-2">
            <ProgressBar value={ingestionProgress} animated />
          </div>
        </Card>
      </div>
    )
  }

  if (ingestionStatus === 'done' && handbookMeta) {
    return (
      <div className="px-6 py-8 max-w-xl mx-auto">
        <Card>
          <div className="flex flex-col items-center text-center py-4 gap-4">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <div>
              <h2 className="font-semibold text-slate-900 text-lg">Handbook indexed successfully!</h2>
              <p className="text-sm text-slate-500 mt-1">
                {handbookMeta.chunkCount} sections from {handbookMeta.documentTitle}
              </p>
            </div>
            <StatusDot status="active" label="HandbookBot is active" />
            <div className="flex gap-3 mt-2">
              <Button variant="primary" onClick={() => navigate('/chat')}>
                Start Chat Simulation
              </Button>
              <Button variant="secondary" onClick={() => navigate('/escalations')}>
                View Escalations
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="px-6 py-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-1">Connect Your Handbook</h1>
      <p className="text-slate-500 mb-6">
        Index your employee handbook to start answering new hire questions automatically.
      </p>

      {/* Tab Toggle */}
      <div className="flex gap-6 border-b border-slate-200 mb-6">
        {['url', 'pdf'].map(tab => (
          <button
            key={tab}
            onClick={() => setInputType(tab)}
            className={`pb-2 text-sm font-medium border-b-2 transition-colors duration-150 cursor-pointer ${
              inputType === tab
                ? 'text-indigo-600 border-indigo-600'
                : 'text-slate-500 border-transparent hover:text-slate-700'
            }`}
          >
            {tab === 'url' ? 'Paste URL' : 'Upload PDF'}
          </button>
        ))}
      </div>

      {inputType === 'url' ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Google Doc or Notion URL
            </label>
            <input
              type="text"
              value={urlValue}
              onChange={e => setUrlValue(e.target.value)}
              placeholder="https://docs.google.com/document/d/..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <p className="text-xs text-slate-400 mt-1.5">
              Supports Google Docs, Notion pages, and PDF links
            </p>
          </div>
          <Button
            variant="primary"
            disabled={!urlValue || !urlValid}
            onClick={handleUrlSubmit}
          >
            Connect Handbook
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center gap-3 transition-colors ${
              dragOver ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-slate-100'
            }`}
          >
            <UploadCloud className="w-8 h-8 text-slate-400" />
            {file ? (
              <p className="text-sm text-slate-700 font-medium">
                {file.name} &mdash; {formatFileSize(file.size)}
              </p>
            ) : (
              <>
                <p className="text-sm text-slate-500">Drag &amp; drop your PDF here</p>
                <p className="text-xs text-slate-400">or</p>
              </>
            )}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-sm text-indigo-600 font-medium hover:underline cursor-pointer"
            >
              {file ? 'Choose a different file' : 'Browse file'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          <Button
            variant="primary"
            disabled={!file}
            onClick={handlePdfSubmit}
          >
            Upload Handbook
          </Button>
        </div>
      )}
    </div>
  )
}

import { createContext, useContext, useReducer } from 'react'
import { MOCK_ESCALATIONS, MOCK_GAP_CLUSTERS } from '../data/mockData'

const initialState = {
  handbookMeta: null,
  ingestionStatus: 'idle', // "idle" | "processing" | "done" | "error"
  ingestionProgress: 0,
  escalations: MOCK_ESCALATIONS,
  gapClusters: MOCK_GAP_CLUSTERS,
}

function getPending(escalations) {
  return escalations.filter(e => e.status === 'pending').length
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_INGESTION_STATUS':
      return { ...state, ingestionStatus: action.payload }
    case 'SET_INGESTION_PROGRESS':
      return { ...state, ingestionProgress: action.payload }
    case 'COMPLETE_INGESTION':
      return { ...state, ingestionStatus: 'done', ingestionProgress: 100, handbookMeta: action.payload }
    case 'ADD_ESCALATION':
      return { ...state, escalations: [action.payload, ...state.escalations] }
    case 'RESOLVE_ESCALATION':
      return {
        ...state,
        escalations: state.escalations.map(e =>
          e.id === action.payload.id
            ? { ...e, status: action.payload.edited ? 'edited' : 'approved', resolvedAt: new Date().toISOString(), handlerName: 'Marcus Webb', finalAnswer: action.payload.finalAnswer }
            : e
        )
      }
    case 'RESOLVE_GAP_CLUSTER':
      return {
        ...state,
        gapClusters: state.gapClusters.map(g =>
          g.id === action.payload ? { ...g, resolved: true } : g
        )
      }
    default:
      return state
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const actions = {
    setIngestionStatus: (status) => dispatch({ type: 'SET_INGESTION_STATUS', payload: status }),
    setIngestionProgress: (n) => dispatch({ type: 'SET_INGESTION_PROGRESS', payload: n }),
    completeIngestion: (meta) => dispatch({ type: 'COMPLETE_INGESTION', payload: meta }),
    addEscalation: (record) => dispatch({ type: 'ADD_ESCALATION', payload: record }),
    resolveEscalation: (id, finalAnswer, edited) => dispatch({ type: 'RESOLVE_ESCALATION', payload: { id, finalAnswer, edited } }),
    resolveGapCluster: (id) => dispatch({ type: 'RESOLVE_GAP_CLUSTER', payload: id }),
  }

  const derived = {
    pendingEscalations: getPending(state.escalations),
  }

  return (
    <AppContext.Provider value={{ ...state, ...derived, ...actions }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

import { useApp } from '../context/AppContext'
import { MOCK_KNOWLEDGE_BASE } from '../data/mockData'

export function useIngestion() {
  const { setIngestionStatus, setIngestionProgress, completeIngestion } = useApp()

  function start(source) {
    setIngestionStatus('processing')
    setIngestionProgress(0)

    // Stage 1: Fetching (500ms -> 20%)
    setTimeout(() => {
      setIngestionProgress(20)
      // Stage 2: Parsing (800ms -> 50%)
      setTimeout(() => {
        setIngestionProgress(50)
        // Stage 3: Chunking (700ms -> 80%)
        setTimeout(() => {
          setIngestionProgress(80)
          // Stage 4: Indexing (500ms -> 100%)
          setTimeout(() => {
            completeIngestion({ ...MOCK_KNOWLEDGE_BASE, sourceUrl: source || MOCK_KNOWLEDGE_BASE.sourceUrl })
          }, 500)
        }, 700)
      }, 800)
    }, 500)
  }

  return { start }
}

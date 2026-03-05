import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import NavBar from './components/NavBar'
import SetupPage from './pages/SetupPage'
import ChatSimPage from './pages/ChatSimPage'
import EscalationPage from './pages/EscalationPage'
import DashboardPage from './pages/DashboardPage'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 font-[Inter,system-ui,sans-serif]">
      <NavBar />
      <main className="pt-14 page-enter">
        {children}
      </main>
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/setup" replace />} />
          <Route path="/setup" element={<Layout><SetupPage /></Layout>} />
          <Route path="/chat" element={<Layout><ChatSimPage /></Layout>} />
          <Route path="/escalations" element={<Layout><EscalationPage /></Layout>} />
          <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App

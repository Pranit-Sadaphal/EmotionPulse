import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Survey from './pages/Survey'
import Chat from './pages/Chat'
import MoodTimeline from './pages/MoodTimeline'
import QuickMood from './pages/QuickMood'
import Journal from './pages/Journal'
import Breathing from './pages/Breathing'
import Insights from './pages/Insights'
import Settings from './pages/Settings'
import Layout from './components/Layout'

function App() {
  const isAuthenticated = localStorage.getItem('token')
  
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/survey" element={<Survey />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/mood" element={<MoodTimeline />} />
          <Route path="/mood/quick" element={<QuickMood />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/breathing" element={<Breathing />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App


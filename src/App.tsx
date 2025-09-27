import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Summarization from './pages/Summarization'
import Chatbot from './pages/Chatbot'
import Quiz from './pages/Quiz'
import MindMap from './pages/MindMap'
import { NotesProvider } from './context/NotesContext'

function App() {
  return (
    <NotesProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
          <Navbar />
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="container mx-auto px-4 py-8"
          >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/summarization" element={<Summarization />} />
              <Route path="/chatbot" element={<Chatbot />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/mindmap" element={<MindMap />} />
            </Routes>
          </motion.main>
        </div>
      </Router>
    </NotesProvider>
  )
}

export default App 
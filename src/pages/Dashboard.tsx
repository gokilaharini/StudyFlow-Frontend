import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  MessageSquare, 
  HelpCircle, 
  Network, 
  Upload,
  TrendingUp,
  Clock,
  Sparkles
} from 'lucide-react'
import { useNotes } from '../context/NotesContext'

const Dashboard = () => {
  const { state, setTranscript } = useNotes()
  const { notes, currentTranscript } = state
  const fileInputRef = useRef<HTMLInputElement>(null)

  const features = [
    {
      title: 'AI Summarization',
      description: 'Generate concise summaries from your transcripts',
      icon: FileText,
      path: '/summarization',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Interactive Chatbot',
      description: 'Ask questions and get instant answers about your content',
      icon: MessageSquare,
      path: '/chatbot',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Quiz Generator',
      description: 'Create engaging quizzes to test your knowledge',
      icon: HelpCircle,
      path: '/quiz',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Mind Mapping',
      description: 'Visualize concepts and relationships in your content',
      icon: Network,
      path: '/mindmap',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
    },
  ]

  const stats = [
    {
      label: 'Total Notes',
      value: notes.length,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Recent Activity',
      value: notes.filter(note => {
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
        return note.createdAt > oneDayAgo
      }).length,
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Transcript Length',
      value: currentTranscript.length > 0 ? `${Math.round(currentTranscript.length / 100)}%` : '0%',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
  ]

  // Handler for file upload
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
      fileInputRef.current.click()
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const text = event.target?.result as string
        setTranscript(text || '')
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-6xl font-bold gradient-text">
          Transform Your Transcripts
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Generate comprehensive notes, summaries, quizzes, and mind maps from your transcripts using AI
        </p>
        <div className="flex items-center justify-center space-x-2 text-primary-600">
          <Sparkles className="w-5 h-5" />
          <span className="font-medium">Powered by AI</span>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="glass-effect p-6 rounded-2xl card-hover"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to={feature.path}>
                <div className={`${feature.bgColor} p-6 rounded-2xl card-hover h-full`}>
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Quick Upload */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-effect p-8 rounded-2xl text-center"
      >
        <Upload className="w-12 h-12 text-primary-500 mx-auto mb-4" />
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
          Ready to Get Started?
        </h3>
        <p className="text-gray-600 mb-6">
          Upload your transcript and start generating amazing content
        </p>
        <input
          type="file"
          accept=".txt"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        <button className="btn-primary" onClick={handleUploadClick}>
          Upload Transcript
        </button>
      </motion.div>

      {/* Recent Notes */}
      {notes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-gray-900">Recent Notes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notes.slice(0, 6).map((note) => (
              <div key={note.id} className="glass-effect p-4 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">{note.title}</h4>
                <p className="text-sm text-gray-600 mb-2">
                  {note.content.substring(0, 100)}...
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="capitalize">{note.type}</span>
                  <span>{note.createdAt.toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default Dashboard 
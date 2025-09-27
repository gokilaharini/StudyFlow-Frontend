import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Network, Download, ZoomIn, ZoomOut, RotateCcw, Sparkles } from 'lucide-react'
import { useNotes } from '../context/NotesContext'

interface Node {
  id: string
  label: string
  group: number
  x?: number
  y?: number
}

interface Link {
  source: string
  target: string
  value: number
}

interface MindMapData {
  nodes: Node[]
  links: Link[]
}

const MindMap = () => {
  const { state, addNote, setLoading } = useNotes()
  const [mindMapData, setMindMapData] = useState<MindMapData | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [zoom, setZoom] = useState(1)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateMindMap = async () => {
    if (!state.currentTranscript.trim()) return

    setIsGenerating(true)
    setLoading(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2500))
    
    const mockData: MindMapData = {
      nodes: [
        { id: 'ai', label: 'Artificial Intelligence', group: 0 },
        { id: 'ml', label: 'Machine Learning', group: 1 },
        { id: 'dl', label: 'Deep Learning', group: 2 },
        { id: 'nn', label: 'Neural Networks', group: 2 },
        { id: 'cv', label: 'Computer Vision', group: 3 },
        { id: 'nlp', label: 'Natural Language Processing', group: 3 },
        { id: 'autonomous', label: 'Autonomous Systems', group: 4 },
        { id: 'healthcare', label: 'Healthcare', group: 5 },
        { id: 'transportation', label: 'Transportation', group: 5 },
        { id: 'education', label: 'Education', group: 5 },
        { id: 'ethics', label: 'Ethics & Privacy', group: 6 },
        { id: 'challenges', label: 'Technical Challenges', group: 6 }
      ],
      links: [
        { source: 'ai', target: 'ml', value: 1 },
        { source: 'ml', target: 'dl', value: 1 },
        { source: 'dl', target: 'nn', value: 1 },
        { source: 'ai', target: 'cv', value: 1 },
        { source: 'ai', target: 'nlp', value: 1 },
        { source: 'ai', target: 'autonomous', value: 1 },
        { source: 'autonomous', target: 'transportation', value: 1 },
        { source: 'ai', target: 'healthcare', value: 1 },
        { source: 'ai', target: 'education', value: 1 },
        { source: 'ai', target: 'ethics', value: 1 },
        { source: 'ai', target: 'challenges', value: 1 }
      ]
    }

    setMindMapData(mockData)
    setIsGenerating(false)
    setLoading(false)

    // Save to notes
    addNote({
      title: 'Mind Map - AI Concepts',
      content: `Mind map generated with ${mockData.nodes.length} nodes and ${mockData.links.length} connections`,
      type: 'mindmap',
      transcript: state.currentTranscript
    })
  }

  const drawMindMap = () => {
    const canvas = canvasRef.current
    if (!canvas || !mindMapData) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Set up coordinate system
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = 200

    // Calculate node positions
    const nodePositions = new Map<string, { x: number; y: number }>()
    
    // Center node (AI)
    nodePositions.set('ai', { x: centerX, y: centerY })

    // Position other nodes in circles around center
    const nodesByGroup = mindMapData.nodes.filter(node => node.id !== 'ai').reduce((acc, node) => {
      if (!acc[node.group]) acc[node.group] = []
      acc[node.group].push(node)
      return acc
    }, {} as Record<number, Node[]>)

    Object.entries(nodesByGroup).forEach(([group, nodes]) => {
      const groupNum = parseInt(group)
      const angleStep = (2 * Math.PI) / nodes.length
      const groupRadius = radius + (groupNum * 80)

      nodes.forEach((node, index) => {
        const angle = index * angleStep
        const x = centerX + Math.cos(angle) * groupRadius
        const y = centerY + Math.sin(angle) * groupRadius
        nodePositions.set(node.id, { x, y })
      })
    })

    // Draw links
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 2
    mindMapData.links.forEach(link => {
      const source = nodePositions.get(link.source)
      const target = nodePositions.get(link.target)
      if (source && target) {
        ctx.beginPath()
        ctx.moveTo(source.x, source.y)
        ctx.lineTo(target.x, target.y)
        ctx.stroke()
      }
    })

    // Draw nodes
    mindMapData.nodes.forEach(node => {
      const pos = nodePositions.get(node.id)
      if (!pos) return

      // Node background
      const colors = [
        '#3b82f6', // blue
        '#8b5cf6', // purple
        '#06b6d4', // cyan
        '#10b981', // green
        '#f59e0b', // amber
        '#ef4444', // red
        '#6b7280'  // gray
      ]
      
      ctx.fillStyle = colors[node.group % colors.length]
      ctx.beginPath()
      ctx.arc(pos.x, pos.y, node.id === 'ai' ? 25 : 20, 0, 2 * Math.PI)
      ctx.fill()

      // Node border
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 3
      ctx.stroke()

      // Node label
      ctx.fillStyle = '#ffffff'
      ctx.font = node.id === 'ai' ? 'bold 14px Inter' : '12px Inter'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      
      // Split long labels
      const words = node.label.split(' ')
      const lineHeight = 16
      words.forEach((word, index) => {
        ctx.fillText(word, pos.x, pos.y + (index - (words.length - 1) / 2) * lineHeight)
      })
    })
  }

  useEffect(() => {
    drawMindMap()
  }, [mindMapData, zoom])

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 2))
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5))
  const handleReset = () => setZoom(1)

  const downloadMindMap = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = 'mindmap.png'
    link.href = canvas.toDataURL()
    link.click()
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
            <Network className="w-6 h-6 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold gradient-text">Mind Map Generator</h1>
        <p className="text-xl text-gray-600">
          Visualize concepts and relationships from your transcript
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Mind Map</h3>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Transcript Length:</span>
                  <span className="font-medium">{state.currentTranscript.length} chars</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    state.currentTranscript.length > 0 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {state.currentTranscript.length > 0 ? 'Ready' : 'No transcript'}
                  </span>
                </div>
              </div>

              <button
                onClick={generateMindMap}
                disabled={!state.currentTranscript.trim() || isGenerating}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isGenerating ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Generating...
                  </div>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Mind Map
                  </>
                )}
              </button>
            </div>
          </div>

          {mindMapData && (
            <>
              <div className="glass-effect p-6 rounded-2xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Controls</h3>
                <div className="space-y-3">
                  <button
                    onClick={handleZoomIn}
                    className="w-full flex items-center justify-center space-x-2 p-3 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <ZoomIn className="w-4 h-4" />
                    <span>Zoom In</span>
                  </button>
                  <button
                    onClick={handleZoomOut}
                    className="w-full flex items-center justify-center space-x-2 p-3 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <ZoomOut className="w-4 h-4" />
                    <span>Zoom Out</span>
                  </button>
                  <button
                    onClick={handleReset}
                    className="w-full flex items-center justify-center space-x-2 p-3 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset View</span>
                  </button>
                </div>
              </div>

              <div className="glass-effect p-6 rounded-2xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Nodes:</span>
                    <span className="font-medium">{mindMapData.nodes.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Connections:</span>
                    <span className="font-medium">{mindMapData.links.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Groups:</span>
                    <span className="font-medium">{new Set(mindMapData.nodes.map(n => n.group)).size}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={downloadMindMap}
                className="w-full btn-secondary"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Mind Map
              </button>
            </>
          )}
        </motion.div>

        {/* Canvas */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3"
        >
          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Mind Map Visualization</h3>
              {mindMapData && (
                <span className="text-sm text-gray-500">
                  Zoom: {Math.round(zoom * 100)}%
                </span>
              )}
            </div>
            
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {mindMapData ? (
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={600}
                  className="w-full h-96 cursor-grab active:cursor-grabbing"
                  style={{ transform: `scale(${zoom})` }}
                />
              ) : (
                <div className="flex items-center justify-center h-96 text-gray-400">
                  <div className="text-center">
                    <Network className="w-16 h-16 mx-auto mb-4" />
                    <p className="text-lg font-medium">No mind map generated yet</p>
                    <p className="text-sm">Upload a transcript and generate your mind map</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default MindMap 
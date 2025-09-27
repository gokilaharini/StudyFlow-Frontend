import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FileText, Upload, Download, Copy, Check, Sparkles } from 'lucide-react'
import { useNotes } from '../context/NotesContext'

const Summarization = () => {
  const { state, setTranscript, addNote, setLoading } = useNotes()
  const [summary, setSummary] = useState('')
  const [copied, setCopied] = useState(false)
  const [summaryType, setSummaryType] = useState<'brief' | 'detailed' | 'bullet'>('brief')
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Handle file upload for transcript
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setTranscript(text);
    };
    reader.readAsText(file);
    // Reset the input so the same file can be uploaded again if needed
    e.target.value = '';
  };

  const handleTranscriptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTranscript(e.target.value)
  }

  // Actually call the backend API to generate the summary
  const generateSummary = async () => {
    const transcript = state.currentTranscript.trim();
    if (!transcript) return;

    setLoading(true);

    try {
      // Build the prompt according to summaryType
      const promptMap = {
        brief: `Summarize this in 3-4 lines: ${transcript}`,
        detailed: `Provide a very detailed summary of the following transcript: ${transcript}`,
        bullet: `Summarize this in bullet points:\n\n${transcript}`
      };

      const prompt = promptMap[summaryType] || transcript;
      // const prompt = transcript;
      // Send only the prompt as { text } to the backend
      const response = await fetch('https://backend-virid-six-32.vercel.app/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text: prompt
        })
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMsg = data?.error || "Unknown error";
        throw new Error(errorMsg);
      }

      if (data && data.summary) {
        setSummary(data.summary);

        // Save to notes
        addNote({
          title: `Summary - ${summaryType.charAt(0).toUpperCase() + summaryType.slice(1)}`,
          content: data.summary,
          type: 'summary',
          transcript: transcript
        });
      } else {
        throw new Error((data && data.error) || "No summary returned from API.");
      }

    } catch (err: any) {
      console.error("API Error:", err);
      alert("Something went wrong while contacting the summarizer API.\n" + (err?.message || ''));
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(summary)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadSummary = () => {
    const blob = new Blob([summary], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `summary-${summaryType}-${new Date().toISOString().split('T')[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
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
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold gradient-text">AI Summarization</h1>
        <p className="text-xl text-gray-600">
          Transform your transcripts into concise, comprehensive summaries
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="glass-effect p-6 rounded-2xl">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Input Transcript</h2>
            
            <div className="space-y-4">
              <textarea
                value={state.currentTranscript}
                onChange={handleTranscriptChange}
                placeholder="Paste your transcript here..."
                className="w-full h-64 p-4 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {state.currentTranscript.length} characters
                </span>
                <div>
                  {/* Hidden file input */}
                  <input
                    type="file"
                    accept=".txt"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileUpload}
                  />
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload File
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary Type</h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'brief', label: 'Brief', desc: 'Quick overview' },
                { value: 'detailed', label: 'Detailed', desc: 'Comprehensive' },
                { value: 'bullet', label: 'Bullet Points', desc: 'Structured notes' }
              ].map((type) => (
                <button
                  key={type.value}
                  onClick={() => setSummaryType(type.value as any)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    summaryType === type.value
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <div className="font-medium">{type.label}</div>
                  <div className="text-xs text-gray-500">{type.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generateSummary}
            disabled={!state.currentTranscript.trim() || state.isLoading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {state.isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Generating...
              </div>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Summary
              </>
            )}
          </button>
        </motion.div>

        {/* Output Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-900">Generated Summary</h2>
              {summary && (
                <div className="flex space-x-2">
                  <button
                    onClick={copyToClipboard}
                    className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                    title="Copy to clipboard"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={downloadSummary}
                    className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                    title="Download summary"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            
            <div className="bg-white rounded-xl p-4 min-h-64 border border-gray-200">
              {summary ? (
                <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                  {summary}
                </div>
              ) : (
                <div className="flex items-center justify-center h-64 text-gray-400">
                  <div className="text-center">
                    <FileText className="w-12 h-12 mx-auto mb-2" />
                    <p>Your summary will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
            <div className="space-y-3">
              {[
                'AI-powered intelligent summarization',
                'Multiple summary formats',
                'Key points extraction',
                'Context-aware processing',
                'Export and share capabilities'
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Summarization 
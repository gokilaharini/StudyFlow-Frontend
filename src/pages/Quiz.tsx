import { useState } from 'react'
import { motion } from 'framer-motion'
import { HelpCircle, Play, CheckCircle, XCircle, Download } from 'lucide-react'
import { useNotes } from '../context/NotesContext'

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface Quiz {
  id: string
  title: string
  questions: Question[]
  createdAt: Date
}

const Quiz = () => {
  const { state, addNote, setLoading } = useNotes()
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null)
  const [isTakingQuiz, setIsTakingQuiz] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  // Only allow 'multiple-choice' or 'true-false'
  const [quizType, setQuizType] = useState<'multiple-choice' | 'true-false'>('multiple-choice')

  // API call for MCQ
  const generateMCQQuiz = async () => {
    setLoading(true)
    try {
      const response = await fetch('/https://backend-virid-six-32.vercel.app/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: state.currentTranscript,
          quiz_type: 'mcq'
        })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to generate quiz')
      const questions: Question[] = data.quizzes
      const newQuiz: Quiz = {
        id: Date.now().toString(),
        title: 'Quiz - Multiple Choice',
        questions,
        createdAt: new Date()
      }
      setCurrentQuiz(newQuiz)
      addNote({
        title: newQuiz.title,
        content: `Quiz with ${questions.length} questions generated from transcript`,
        type: 'quiz',
        transcript: state.currentTranscript
      })
    } catch (err) {
      // Optionally show error to user
      alert('Failed to generate quiz. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // API call for True/False
  const generateTrueFalseQuiz = async () => {
    setLoading(true)
    try {
      const response = await fetch('/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: state.currentTranscript,
          quiz_type: 'true/false'
        })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to generate quiz')
      const questions: Question[] = data.quizzes
      const newQuiz: Quiz = {
        id: Date.now().toString(),
        title: 'Quiz - True/False',
        questions,
        createdAt: new Date()
      }
      setCurrentQuiz(newQuiz)
      addNote({
        title: newQuiz.title,
        content: `Quiz with ${questions.length} questions generated from transcript`,
        type: 'quiz',
        transcript: state.currentTranscript
      })
    } catch (err) {
      alert('Failed to generate quiz. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Unified handler
  const generateQuiz = async () => {
    if (!state.currentTranscript.trim()) return
    if (quizType === 'multiple-choice') {
      await generateMCQQuiz()
    } else if (quizType === 'true-false') {
      await generateTrueFalseQuiz()
    }
  }

  const startQuiz = () => {
    setIsTakingQuiz(true)
    setCurrentQuestionIndex(0)
    setSelectedAnswers([])
    setShowResults(false)
  }

  const selectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestionIndex] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQuestionIndex < (currentQuiz?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setShowResults(true)
    }
  }

  const calculateScore = () => {
    if (!currentQuiz) return 0
    let correct = 0
    selectedAnswers.forEach((answer, index) => {
      if (answer === currentQuiz.questions[index].correctAnswer) {
        correct++
      }
    })
    return Math.round((correct / currentQuiz.questions.length) * 100)
  }

  const downloadQuiz = () => {
    if (!currentQuiz) return
    
    const quizText = `${currentQuiz.title}\n\n${currentQuiz.questions.map((q, index) => 
      `${index + 1}. ${q.question}\n${q.options.map((opt, i) => `${String.fromCharCode(65 + i)}. ${opt}`).join('\n')}\n`
    ).join('\n')}`
    
    const blob = new Blob([quizText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentQuiz.title.toLowerCase().replace(/\s+/g, '-')}.txt`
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
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold gradient-text">Quiz Generator</h1>
        <p className="text-xl text-gray-600">
          Create engaging quizzes from your transcript content
        </p>
      </motion.div>

      {!currentQuiz ? (
        /* Quiz Generation */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto space-y-6"
        >
          <div className="glass-effect p-8 rounded-2xl text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Generate Quiz</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Quiz Type</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'multiple-choice', label: 'Multiple Choice', desc: '4 options' },
                    { value: 'true-false', label: 'True/False', desc: '2 options' }
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setQuizType(type.value as any)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        quizType === type.value
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <div className="font-medium">{type.label}</div>
                      <div className="text-xs text-gray-500">{type.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-left">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Transcript Status</h3>
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Length:</span>
                    <span className="font-medium">{state.currentTranscript.length} characters</span>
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
              </div>

              <button
                onClick={generateQuiz}
                disabled={!state.currentTranscript.trim() || state.isLoading}
                className="w-full btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Generating Quiz...
                  </div>
                ) : (
                  <>
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Generate Quiz
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        /* Quiz Interface */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {!isTakingQuiz ? (
            /* Quiz Preview */
            <div className="glass-effect p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">{currentQuiz.title}</h2>
                  <p className="text-gray-600">{currentQuiz.questions.length} questions</p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={downloadQuiz} className="btn-secondary">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </button>
                  <button onClick={startQuiz} className="btn-accent">
                    <Play className="w-4 h-4 mr-2" />
                    Start Quiz
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {currentQuiz.questions.map((question, index) => (
                  <div key={question.id} className="bg-white p-4 rounded-xl border border-gray-200">
                    <h3 className="font-medium text-gray-900 mb-3">
                      {index + 1}. {question.question}
                    </h3>
                    <div className="space-y-2">
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center space-x-3">
                          <div className="w-4 h-4 border-2 border-gray-300 rounded"></div>
                          <span className="text-gray-700">{option}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Taking Quiz */
            <div className="glass-effect p-6 rounded-2xl">
              {!showResults ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-gray-900">Question {currentQuestionIndex + 1} of {currentQuiz.questions.length}</h2>
                    <div className="text-sm text-gray-600">
                      {Math.round(((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100)}% Complete
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900 mb-6">
                      {currentQuiz.questions[currentQuestionIndex].question}
                    </h3>
                    
                    <div className="space-y-3">
                      {currentQuiz.questions[currentQuestionIndex].options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => selectAnswer(index)}
                          className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                            selectedAnswers[currentQuestionIndex] === index
                              ? 'border-orange-500 bg-orange-50 text-orange-700'
                              : 'border-gray-200 hover:border-orange-300'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selectedAnswers[currentQuestionIndex] === index
                                ? 'border-orange-500 bg-orange-500'
                                : 'border-gray-300'
                            }`}>
                              {selectedAnswers[currentQuestionIndex] === index && (
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                              )}
                            </div>
                            <span>{option}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      onClick={() => setIsTakingQuiz(false)}
                      className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                    >
                      Exit Quiz
                    </button>
                    <button
                      onClick={nextQuestion}
                      disabled={selectedAnswers[currentQuestionIndex] === undefined}
                      className="btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {currentQuestionIndex === currentQuiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                    </button>
                  </div>
                </div>
              ) : (
                /* Results */
                <div className="text-center space-y-6">
                  <div className="bg-white p-8 rounded-xl border border-gray-200">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Complete!</h2>
                    <div className="text-6xl font-bold text-orange-500 mb-4">{calculateScore()}%</div>
                    <p className="text-gray-600">
                      You got {selectedAnswers.filter((answer, index) => 
                        answer === currentQuiz.questions[index].correctAnswer
                      ).length} out of {currentQuiz.questions.length} questions correct
                    </p>
                  </div>

                  <div className="space-y-4">
                    {currentQuiz.questions.map((question, index) => (
                      <div key={question.id} className="bg-white p-4 rounded-xl border border-gray-200 text-left">
                        <div className="flex items-center space-x-2 mb-2">
                          {selectedAnswers[index] === question.correctAnswer ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-500" />
                          )}
                          <h3 className="font-medium text-gray-900">
                            Question {index + 1}: {question.question}
                          </h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Your answer: {question.options[selectedAnswers[index]]}
                        </p>
                        {selectedAnswers[index] !== question.correctAnswer && (
                          <p className="text-sm text-green-600">
                            Correct answer: {question.options[question.correctAnswer]}
                          </p>
                        )}
                        <p className="text-sm text-gray-500 mt-2">
                          {question.explanation}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-center space-x-4">
                    <button onClick={() => setIsTakingQuiz(false)} className="btn-secondary">
                      Back to Quiz
                    </button>
                    <button onClick={() => {
                      setCurrentQuiz(null)
                      setIsTakingQuiz(false)
                    }} className="btn-accent">
                      Generate New Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}

export default Quiz 
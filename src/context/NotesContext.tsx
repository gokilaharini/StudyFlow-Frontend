import React, { createContext, useContext, useReducer, ReactNode } from 'react'

export interface Note {
  id: string
  title: string
  content: string
  type: 'summary' | 'quiz' | 'mindmap' | 'chat'
  createdAt: Date
  transcript?: string
}

interface NotesState {
  notes: Note[]
  currentTranscript: string
  isLoading: boolean
}

type NotesAction =
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'SET_TRANSCRIPT'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'CLEAR_NOTES' }

const initialState: NotesState = {
  notes: [],
  currentTranscript: '',
  isLoading: false,
}

const notesReducer = (state: NotesState, action: NotesAction): NotesState => {
  switch (action.type) {
    case 'ADD_NOTE':
      return {
        ...state,
        notes: [action.payload, ...state.notes],
      }
    case 'SET_TRANSCRIPT':
      return {
        ...state,
        currentTranscript: action.payload,
      }
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      }
    case 'CLEAR_NOTES':
      return {
        ...state,
        notes: [],
      }
    default:
      return state
  }
}

interface NotesContextType {
  state: NotesState
  dispatch: React.Dispatch<NotesAction>
  addNote: (note: Omit<Note, 'id' | 'createdAt'>) => void
  setTranscript: (transcript: string) => void
  setLoading: (loading: boolean) => void
  clearNotes: () => void
}

const NotesContext = createContext<NotesContextType | undefined>(undefined)

export const useNotes = () => {
  const context = useContext(NotesContext)
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider')
  }
  return context
}

interface NotesProviderProps {
  children: ReactNode
}

export const NotesProvider: React.FC<NotesProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(notesReducer, initialState)

  const addNote = (note: Omit<Note, 'id' | 'createdAt'>) => {
    const newNote: Note = {
      ...note,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    dispatch({ type: 'ADD_NOTE', payload: newNote })
  }

  const setTranscript = (transcript: string) => {
    dispatch({ type: 'SET_TRANSCRIPT', payload: transcript })
  }

  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }

  const clearNotes = () => {
    dispatch({ type: 'CLEAR_NOTES' })
  }

  const value: NotesContextType = {
    state,
    dispatch,
    addNote,
    setTranscript,
    setLoading,
    clearNotes,
  }

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
} 
# NotesGen - AI-Powered Transcript Notes Generator

A beautiful, responsive web application that transforms transcripts into comprehensive notes using AI-powered features including summarization, interactive chatbot, quiz generation, and mind mapping.

## 🚀 Features

### 📝 AI Summarization
- Generate concise summaries from transcripts
- Multiple summary formats (brief, detailed, bullet points)
- Key points extraction
- Export and share capabilities

### 🤖 Interactive Chatbot
- Ask questions about your transcript content
- Get instant, context-aware answers
- Smart question suggestions
- Real-time conversation interface

### 🧠 Quiz Generator
- Create engaging quizzes from transcript content
- Multiple question types (multiple choice, true/false, fill-in-blank)
- Interactive quiz taking experience
- Score tracking and detailed feedback

### 🗺️ Mind Map Visualization
- Visualize concepts and relationships
- Interactive canvas with zoom controls
- Color-coded node groups
- Download mind maps as images

## 🎨 Design Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Beautiful gradient backgrounds and glass morphism effects
- **Smooth Animations**: Framer Motion powered transitions
- **Colorful Interface**: Vibrant color scheme with consistent theming
- **Interactive Elements**: Hover effects and micro-interactions

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom components
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Routing**: React Router DOM

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd notes_project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Navbar.tsx      # Navigation component
├── context/            # React context for state management
│   └── NotesContext.tsx # Notes and app state
├── pages/              # Main application pages
│   ├── Dashboard.tsx   # Home dashboard
│   ├── Summarization.tsx # AI summarization
│   ├── Chatbot.tsx     # Interactive chatbot
│   ├── Quiz.tsx        # Quiz generator
│   └── MindMap.tsx     # Mind map visualization
├── App.tsx             # Main app component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## 🎯 Usage

### Getting Started
1. Navigate to any feature page (Summarization, Chatbot, Quiz, or Mind Map)
2. Paste or upload your transcript text
3. Use the AI-powered features to generate content
4. Download, copy, or save your generated content

### Features Overview

#### Dashboard
- Overview of all features
- Quick access to recent notes
- Statistics and activity tracking

#### Summarization
- Input transcript text
- Choose summary type (brief, detailed, bullet points)
- Generate AI-powered summaries
- Copy or download results

#### Chatbot
- Interactive conversation interface
- Ask questions about your transcript
- Get contextual answers
- Suggested questions for guidance

#### Quiz Generator
- Generate quizzes from transcript content
- Multiple question formats
- Interactive quiz-taking experience
- Score tracking and explanations

#### Mind Map
- Visualize concept relationships
- Interactive canvas with zoom controls
- Color-coded node groups
- Download as image

## 🎨 Customization

### Colors
The app uses a custom color palette defined in `tailwind.config.js`:
- Primary: Blue gradient (`#0ea5e9` to `#0284c7`)
- Secondary: Purple gradient (`#d946ef` to `#c026d3`)
- Accent: Orange gradient (`#f97316` to `#ea580c`)

### Styling
- Glass morphism effects with `.glass-effect` class
- Gradient text with `.gradient-text` class
- Custom button styles with `.btn-primary`, `.btn-secondary`, `.btn-accent`

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Component-based architecture

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with React and TypeScript
- Styled with Tailwind CSS
- Icons from Lucide React
- Animations powered by Framer Motion

---

**NotesGen** - Transform your transcripts into insights with AI-powered tools! 🚀 
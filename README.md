# Luminax.ai - AI-Powered Learning Platform

A modern, AI-enhanced learning platform built with React, TypeScript, and Node.js. Features intelligent note summarization, study planning, and community-driven learning.

## 🚀 Features

### 🧠 AI Note Summarizer
- **Smart Summarization**: Transform your study notes into concise summaries
- **Multiple Formats**: Brief, detailed, or key-points summaries
- **Subject-Aware**: Context-aware analysis based on subject matter
- **Study Suggestions**: AI-generated recommendations for better learning

### 📚 Study Hub
- **AI Quiz Generator**: Create custom quizzes based on your subjects
- **Daily Quests**: Gamified learning with streak tracking
- **Progress Tracking**: Monitor your learning journey
- **Memory Palace**: Advanced memorization techniques

### 👥 Community Features
- **Study Groups**: Connect with fellow learners
- **Resource Sharing**: Share and discover study materials
- **Leaderboard**: Friendly competition and motivation

### 🎯 Personalization
- **Adaptive Learning**: AI-powered study recommendations
- **Progress Analytics**: Detailed insights into your learning patterns
- **Custom Study Plans**: Personalized learning paths

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for beautiful components
- **React Router** for navigation
- **TanStack Query** for data fetching
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **Zod** for validation
- **CORS** enabled for cross-origin requests
- **Morgan** for logging

### Database & Services
- **Supabase** for authentication and data storage
- **Prisma** for database ORM
- **JWT** for authentication

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/luminax-ai.git
   cd luminax-ai
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL="your_database_url"
   
   # Supabase
   SUPABASE_URL="your_supabase_url"
   SUPABASE_ANON_KEY="your_supabase_anon_key"
   
   # JWT
   JWT_SECRET="your_jwt_secret"
   
   # Server
   PORT=3001
   NODE_ENV=development
   ```

5. **Start the development servers**
   
   **Terminal 1 - Backend:**
   ```bash
   cd server
   npm run dev
   ```
   
   **Terminal 2 - Frontend:**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:3001

## 📁 Project Structure

```
luminax-ai/
├── src/                          # Frontend source code
│   ├── components/               # React components
│   │   ├── ui/                  # Reusable UI components
│   │   ├── NoteSummarizer.tsx   # AI Note Summarizer
│   │   └── AppSidebar.tsx       # Navigation sidebar
│   ├── pages/                   # Page components
│   ├── services/                # API services
│   ├── hooks/                   # Custom React hooks
│   └── types/                   # TypeScript type definitions
├── server/                      # Backend source code
│   ├── src/
│   │   ├── routes/              # API routes
│   │   │   └── ai.ts           # AI endpoints
│   │   ├── middleware/          # Express middleware
│   │   └── lib/                 # Utility libraries
│   └── prisma/                  # Database schema
├── public/                      # Static assets
└── docs/                        # Documentation
```

## 🔧 API Endpoints

### AI Endpoints
- `POST /api/ai/summarize-notes` - Summarize study notes
- `POST /api/ai/study-plan` - Generate study plans
- `POST /api/ai/quiz` - Create AI quizzes
- `GET /api/ai/recommendations/:userId` - Get AI recommendations

### Other Endpoints
- `GET /health` - Health check
- Authentication, user management, and more...

## 🎨 UI Components

Built with shadcn/ui components:
- Cards, Buttons, Inputs, Selects
- Modals, Dialogs, Toasts
- Navigation, Sidebar, Layout
- Charts, Progress indicators

## 🤖 AI Features

### Note Summarizer
The AI Note Summarizer analyzes your study notes and provides:
- **Intelligent Summaries**: Context-aware summarization
- **Key Points Extraction**: Important concepts highlighted
- **Study Suggestions**: Personalized learning recommendations
- **Confidence Scoring**: AI confidence in the analysis

### Study Planning
- **Adaptive Scheduling**: AI-generated study schedules
- **Progress Tracking**: Monitor learning milestones
- **Resource Recommendations**: Suggested materials and techniques

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy!

### Backend (Railway/Heroku)
1. Connect your GitHub repository
2. Set start command: `cd server && npm start`
3. Add environment variables
4. Deploy!

### Database
- Use Supabase for production database
- Run Prisma migrations: `npx prisma migrate deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Lucide](https://lucide.dev/) for icons
- [Vite](https://vitejs.dev/) for fast development
- [Supabase](https://supabase.com/) for backend services

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

---

**Built with ❤️ for learners everywhere**
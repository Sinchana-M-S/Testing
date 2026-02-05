# 🎭 TalkMateAI - Multilingual Voice-Controlled 3D Avatar

> Your AI companion that speaks, listens, and responds in multiple Indian languages with natural gestures and emotions!

## ✨ New Features

### 🌐 **Full Multilingual Support**
- **10 Indian Languages**: English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Gujarati, Punjabi
- **Real-time Translation**: Automatic translation between languages
- **Native Scripts**: Display text in native scripts (देवनागरी, தமிழ், తెలుగు, etc.)

### 🎭 **Enhanced Avatar Interactions**
- **Context-Aware Gestures**: Avatar changes expressions based on conversation
  - Happy gestures for positive responses
  - Thinking animations for processing
  - Apologetic expressions when appropriate
  - Emphasis gestures for important points
- **Natural Lip-Sync**: Perfect synchronization with multilingual speech
- **Mood Transitions**: Smooth emotional transitions during conversation

### 💬 **Improved Chat Interface**
- **Text + Voice Input**: Type or speak in any supported language
- **Transcript Display**: See what you said and what the avatar responded
- **Language Selector**: Easy switching between languages on the fly

## 🚀 Quick Start

### Prerequisites
- **Node.js** 20+ (for frontend)
- **Python** 3.10 (for backend)
- **PNPM** (package manager)
- **UV** (Python package manager)

### Installation

1. **Clone and Install Dependencies**
   ```bash
   cd /path/to/project
   pnpm run monorepo-setup
   ```

2. **API Keys** (Already configured in .env files)
   - ✅ SARVAM_API_KEY - For multilingual STT/TTS/Translation
   - ✅ GROQ_API_KEY - For conversational AI

3. **Start All Services**

   **Windows:**
   ```bash
   start-all-servers.bat
   ```

   **Linux/Mac:**
   ```bash
   chmod +x start-all-servers.sh
   ./start-all-servers.sh
   ```

   **Or manually:**
   ```bash
   pnpm run dev
   ```

   This starts:
   - 🎨 Frontend: http://localhost:3000
   - 🤖 Avatar Server: http://localhost:8000
   - 💬 AI Chat Bot: http://localhost:5000

### Usage

1. **Open Browser**: Navigate to http://localhost:3000

2. **Select Language**: Choose your preferred language from the dropdown

3. **Connect Avatar**: Click "Connect" button

4. **Start Talking**:
   - 🎤 **Voice**: Click the microphone icon and speak
   - ⌨️ **Text**: Type your message and press Enter

5. **Watch the Magic**:
   - Avatar listens and transcribes your speech
   - Generates contextual response
   - Speaks back with perfect lip-sync and gestures
   - Shows conversation in chat window

## 🎯 Features in Detail

### Voice Interaction
- **Voice Activity Detection**: Automatic speech detection
- **Multi-language STT**: Speaks in your language, transcribes accurately
- **Smart Interruption**: Stop the avatar anytime with new input

### Avatar Behavior
The avatar automatically:
- 😊 **Smiles** when greeting or sharing good news
- 🤔 **Thinks** when processing complex queries
- 😔 **Shows empathy** when discussing problems
- 👋 **Waves** during greetings
- 💡 **Emphasizes** important information

### Chat Features
- **Bilingual Display**: Shows text in selected language
- **Voice Tags**: 🎤 icon for voice messages
- **Real-time Updates**: Instant message display
- **Scroll Management**: Auto-scroll to latest messages

## 🏗️ Architecture

```
TalkMateAI/
├── apps/
│   ├── client/          # Next.js frontend (Port 3000)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── TalkingHead.tsx      # 3D Avatar with gestures
│   │   │   │   ├── ChatPanel.tsx        # Chat interface
│   │   │   │   └── LanguageSelector.tsx # Language switcher
│   │   │   ├── contexts/
│   │   │   │   └── WebSocketContext.tsx # Real-time communication
│   │   │   └── lib/
│   │   │       └── avatarGestures.ts    # Gesture mapping logic
│   │   └── package.json
│   │
│   └── server/          # FastAPI backend (Port 8000)
│       ├── main.py      # WebSocket server + AI models
│       └── .env         # Configuration
│
└── AI Chat Bot/         # Flask multilingual service (Port 5000)
    ├── main.py          # Translation, STT, TTS endpoints
    ├── requirements.txt
    └── .env             # API keys
```

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15 with React 19
- **3D Avatar**: TalkingHead library (Three.js)
- **UI**: Tailwind CSS + shadcn/ui
- **Real-time**: WebSocket API

### Backend (Avatar Server)
- **Framework**: FastAPI
- **Speech-to-Text**: OpenAI Whisper
- **Vision AI**: SmolVLM2
- **Text-to-Speech**: Kokoro TTS
- **GPU**: CUDA acceleration

### Multilingual Service (AI Chat Bot)
- **Framework**: Flask
- **Translation**: Sarvam AI API
- **STT/TTS**: Sarvam AI API
- **LLM**: Groq (LLaMA 3.3)

## 📝 API Endpoints

### Avatar Server (Port 8000)
- `WS /ws/{client_id}` - WebSocket for real-time avatar interaction

### AI Chat Bot (Port 5000)
- `POST /set-language` - Set conversation language
- `POST /speech-to-text` - Convert speech to text
- `POST /text-to-speech` - Convert text to speech
- `POST /chat` - Get conversational response
- `POST /translate` - Translate text between languages

## 🎨 Customization

### Add New Languages
Edit `/apps/client/src/components/LanguageSelector.tsx`:
```typescript
const INDIAN_LANGUAGES: Language[] = [
  { code: 'your-code', name: 'Language', nativeName: 'native' },
  // ... add more
];
```

### Customize Gestures
Edit `/apps/client/src/lib/avatarGestures.ts`:
```typescript
const MOOD_PATTERNS = {
  custom_mood: ['keyword1', 'keyword2', ...],
  // ... add more
};
```

### Change Avatar Models
Edit `/apps/client/src/components/TalkingHead.tsx`:
```typescript
const avatarUrls = {
  F: 'your-female-avatar-url.glb',
  M: 'your-male-avatar-url.glb'
};
```

## 🐛 Troubleshooting

### "Cannot connect to server"
```bash
# Check if all services are running
curl http://localhost:3000  # Frontend
curl http://localhost:8000/stats  # Avatar server
curl http://localhost:5000  # Chat bot
```

### "No speech detected"
- Check microphone permissions in browser
- Adjust voice sensitivity in avatar settings
- Ensure background noise is minimal

### "Language not working"
- Verify SARVAM_API_KEY is set correctly
- Check Flask server logs for errors
- Ensure selected language is supported

### "Avatar not loading"
- Clear browser cache
- Check browser console for errors
- Ensure TalkingHead library loaded (check Network tab)

## 📊 Performance Tips

1. **First Load**: Initial model loading takes 1-2 minutes
2. **GPU Recommended**: For best performance (RTX 3060+ or equivalent)
3. **Internet Required**: For CDN resources (TalkingHead library)
4. **RAM**: Minimum 8GB, 16GB recommended

## 🔐 Security Notes

- API keys are stored in `.env` files (not committed to git)
- WebSocket runs on localhost by default
- For production: Use HTTPS/WSS and proper authentication

## 🤝 Contributing

This is a custom multilingual avatar system. Feel free to:
- Add more languages
- Create custom gestures
- Improve avatar animations
- Enhance chat UI

## 📄 License

This project combines multiple technologies:
- TalkingHead: MIT License
- Sarvam AI: Commercial API
- Groq: Commercial API
- Other components: Check individual licenses

## 🙏 Acknowledgments

- **TalkingHead** by met4citizen for 3D avatar rendering
- **Sarvam AI** for multilingual capabilities
- **Groq** for fast LLM inference
- **HuggingFace** for AI models

---

**Made with ❤️ for multilingual conversations**

For issues or questions, check the troubleshooting section or review server logs.

# 🚀 Quick Start Guide - TalkMateAI Multilingual Avatar

## ⚡ Super Quick Start (3 Steps)

### Step 1: Install Dependencies (One Time Only)
```bash
# If you haven't installed yet, run:
yarn install
cd "AI Chat Bot" && pip install -r requirements.txt
cd ../apps/client && yarn install
```

### Step 2: Start All Servers
**Windows:**
```bash
start-all-servers.bat
```

**Linux/Mac:**
```bash
./start-all-servers.sh
```

### Step 3: Open Browser
Navigate to: **http://localhost:3000**

---

## 🎯 Using the System

### 1. Select Your Language
- Click the language dropdown at the top
- Choose from 10 Indian languages
- All responses will be in your selected language

### 2. Connect the Avatar
- Click the **"Connect"** button below the avatar
- Wait for "Connected" status (green badge)

### 3. Start Conversing

**Option A: Voice Input** 🎤
1. Click the microphone button in chat
2. Speak your message clearly
3. Avatar will transcribe, respond, and speak back
4. See the conversation in the chat window

**Option B: Text Input** ⌨️
1. Type your message in the text box
2. Press Enter or click Send
3. Avatar will respond with voice and text

### 4. Watch the Avatar
The avatar will:
- 👄 **Lip-sync** perfectly with speech
- 😊 **Change expressions** based on context (happy, sad, thinking)
- 🤚 **Gesture** during explanations
- 👀 **Look natural** with eye movements

---

## 🎨 Avatar Mood Examples

The avatar automatically detects emotion and responds with:

| Context | Avatar Reaction |
|---------|----------------|
| "Hello!" / "Hi there!" | 😊 Smiles and waves |
| "I'm confused..." | 🤔 Thinking expression |
| "Sorry about that" | 😔 Apologetic look |
| "That's amazing!" | 😮 Surprised/excited |
| "Let me explain..." | 💡 Focuses with emphasis |

---

## 🌐 Language Examples

Try these phrases in different languages:

### English
- "Hello, how are you?"
- "Tell me about loan options"
- "What is the interest rate?"

### Hindi (हिंदी)
- "नमस्ते, आप कैसे हैं?"
- "मुझे लोन के बारे में बताएं"
- "ब्याज दर क्या है?"

### Tamil (தமிழ்)
- "வணக்கம், எப்படி இருக்கிறீர்கள்?"
- "கடன் விருப்பங்கள் பற்றி சொல்லுங்கள்"
- "வட்டி விகிதம் என்ன?"

The avatar will respond in the same language!

---

## ⚙️ Settings & Customization

### Avatar Settings
- Click "Avatar settings" to expand
- **Avatar**: Switch between Female/Male
- **Mood**: Manually set mood if needed

### Voice Settings (Advanced)
Access in the chat panel for:
- Microphone sensitivity
- Speech detection threshold
- Voice pause duration

---

## 🔧 Troubleshooting

### "Cannot connect to server"
```bash
# Check if all services are running:
# Terminal 1: Should show FastAPI on port 8000
# Terminal 2: Should show Next.js on port 3000
# Terminal 3: Should show Flask on port 5000

# Restart all:
# Press Ctrl+C to stop
# Run start-all-servers again
```

### "No speech detected"
- Check browser microphone permissions
- Speak clearly and loudly
- Reduce background noise
- Try adjusting sensitivity in settings

### "Avatar not speaking"
- Check browser volume
- Look for "Speaking..." badge on avatar
- Check browser console for errors (F12)

### "Language not changing"
- Ensure Flask server (port 5000) is running
- Check Flask terminal for errors
- Verify SARVAM_API_KEY in .env file

### "Avatar not loading"
- Wait 10-15 seconds for TalkingHead library
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh page (F5)

---

## 📊 System Status Check

Run the test script to verify everything:

**Windows:**
```bash
test-system.bat
```

**Linux/Mac:**
```bash
./test-system.sh
```

This checks:
- ✓ Python & Node.js installed
- ✓ Dependencies installed
- ✓ .env files configured
- ✓ Servers can start

---

## 🎓 Tips for Best Experience

1. **First Load**: Initial model download takes 2-5 minutes
2. **Speak Clearly**: Avatar works best with clear audio
3. **Good Lighting**: Camera feature works better with good light
4. **Fast Internet**: TalkingHead library loads from CDN
5. **Modern Browser**: Chrome/Edge recommended

---

## 📱 Browser Requirements

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| Firefox | 88+ | ✅ Full |
| Safari | 14+ | ⚠️ Partial |

---

## 🎯 What to Try

### Basic Conversation
1. Greet the avatar in your language
2. Ask about services (loans, banking, etc.)
3. Request explanations
4. Notice mood changes

### Multilingual Testing
1. Start in English
2. Switch to Hindi mid-conversation
3. Try Tamil for specific questions
4. See how avatar adapts

### Emotion Testing
1. Ask "Can you help me?" (caring response)
2. Say "I'm confused" (thinking mode)
3. Express excitement (happy reaction)
4. Apologize for something (empathetic look)

---

## 📞 Support

If you encounter issues:

1. **Check Logs**: Look at terminal outputs
2. **Run Tests**: Execute test-system script
3. **Review Docs**: See MULTILINGUAL_README.md
4. **Check Console**: Browser console (F12) for errors

---

## 🎉 You're Ready!

The system is now set up for multilingual conversations with gesture-enabled avatars!

**Start exploring**: http://localhost:3000

**Have fun talking to your AI avatar! 🤖💬**

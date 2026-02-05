# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. Avatar Not Loading

**Symptom**: Stuck on "Loading TalkingHead..." or blank avatar area

**Solutions**:
```bash
# Solution A: Clear browser cache
- Press Ctrl+Shift+Delete
- Clear cache and reload (F5)

# Solution B: Check browser console
- Press F12
- Look for errors in Console tab
- Common fix: Refresh page

# Solution C: Check internet connection
- TalkingHead loads from CDN
- Requires internet for first load
```

**If persists**:
- Try different browser (Chrome recommended)
- Disable browser extensions
- Check firewall/antivirus blocking CDN

---

### 2. Cannot Connect to Server

**Symptom**: "Disconnected" badge, red status

**Check servers are running**:
```bash
# Windows - Open 3 command prompts and check each:
# Prompt 1: Check if ports are in use
netstat -an | findstr "3000 5000 8000"

# Should see:
# TCP  0.0.0.0:3000  LISTENING  (Frontend)
# TCP  0.0.0.0:5000  LISTENING  (Chatbot)
# TCP  0.0.0.0:8000  LISTENING  (Avatar Server)
```

```bash
# Linux/Mac - Check ports
lsof -i :3000  # Frontend
lsof -i :5000  # Chatbot
lsof -i :8000  # Avatar Server
```

**If servers not running**:
```bash
# Restart all servers
# Press Ctrl+C in the terminal running servers
# Then restart:
./start-all-servers.sh  # Linux/Mac
start-all-servers.bat   # Windows
```

**If port conflicts**:
```bash
# Kill processes on ports
# Windows:
netstat -ano | findstr ":<port>"
taskkill /PID <pid> /F

# Linux/Mac:
kill -9 $(lsof -t -i:<port>)
```

---

### 3. No Speech Detected

**Symptom**: Microphone active but avatar doesn't respond

**Check microphone**:
1. Browser permissions:
   - Look for microphone icon in address bar
   - Click → Allow access
   
2. System microphone:
   - Windows: Settings → Privacy → Microphone
   - Mac: System Preferences → Security → Microphone
   - Ensure browser has permission

3. Test microphone:
   ```
   Open: chrome://settings/content/microphone
   Test your microphone works
   ```

**Audio quality**:
- Speak clearly and loudly
- Reduce background noise
- Don't speak too fast
- Try shorter sentences

**VAD Settings** (if issue persists):
- Look for voice settings in UI
- Increase sensitivity
- Reduce pause duration
- Lower min speech duration

---

### 4. Language Not Changing

**Symptom**: Selected language but responses still in English

**Check AI Chat Bot server**:
```bash
# In terminal where Flask is running, look for:
"Language set to: hi-IN"  # Should show selected language

# If not appearing, Flask server may not be running
# Check: http://localhost:5000
# Should show the chatbot interface
```

**Restart Flask server**:
```bash
cd "AI Chat Bot"
python main.py

# Should see:
"Running on http://127.0.0.1:5000"
```

**Check API key**:
```bash
# Verify SARVAM_API_KEY in .env file
cat "AI Chat Bot/.env" | grep SARVAM
# Should show: SARVAM_API_KEY=sk_...
```

**Test translation API**:
```bash
curl -X POST http://localhost:5000/set-language \
  -H "Content-Type: application/json" \
  -d '{"language_code": "hi-IN"}'

# Should return: {"message": "Language changed to hi-IN"}
```

---

### 5. Avatar Not Speaking (No Sound)

**Symptom**: Avatar mouth moves but no audio

**Check browser audio**:
- Unmute browser tab (right-click tab)
- Check system volume
- Test audio: https://www.youtube.com/watch?v=dQw4w9WgXcQ

**Check Web Audio API**:
```javascript
// Open browser console (F12) and paste:
const ctx = new AudioContext();
console.log(ctx.state);  // Should be "running" or "suspended"

// If suspended, user interaction needed:
ctx.resume();
```

**Check avatar status**:
- Look for "Speaking..." badge
- Should appear when avatar talks
- If missing, audio may not be queued

**Backend issues**:
```bash
# Check FastAPI server logs
# Look for:
"✨ Initial speech synthesis complete"
"Audio queued successfully"

# If missing, TTS failed
# Check API keys in .env
```

---

### 6. Poor Lip-Sync Quality

**Symptom**: Mouth movements don't match audio

**This is usually due to**:
1. **Missing timing data**: Check console for:
   ```
   "Audio queued with 0 word timings"  # Bad
   "Audio queued with 45 word timings" # Good
   ```

2. **Audio quality**: 
   - Sarvam TTS should provide clear audio
   - Check internet connection stability
   
3. **Browser performance**:
   - Close other tabs
   - Disable heavy extensions
   - Try Chrome (best WebGL support)

**Force better timing**:
- Use Kokoro TTS (default for non-chatbot mode)
- Has native word-level timing
- Better lip-sync than Sarvam TTS

---

### 7. Gestures Not Working

**Symptom**: Avatar doesn't change mood/expression

**Enable gesture system**:
```javascript
// Check browser console (F12) for:
"Gesture analysis: {mood: 'happy', ...}"

// If missing, gesture system not triggering
```

**Check mood changes**:
- Try obvious phrases:
  - "Hello!" → Should smile
  - "I'm sad" → Should look sad
  - "Let me think" → Thinking expression

**Manual mood change**:
- Click "Avatar settings"
- Change mood manually
- Verify avatar responds

**Debug gesture detection**:
```typescript
// Edit: apps/client/src/lib/avatarGestures.ts
// Add console.log in analyzeTextForGesture()
console.log('Analyzing:', text);
console.log('Detected mood:', mood);
```

---

### 8. Chat Messages Not Showing

**Symptom**: Conversation happens but chat stays empty

**Check WebSocket messages**:
```javascript
// Browser console (F12):
// Look for WebSocket messages

// Should see:
{assistant_text: "Hello! How can I help?"}
{user_transcript: "Hi there"}
```

**Check ChatPanel**:
- Component should be visible
- Try typing a message
- Press Enter to send

**Check callbacks**:
```javascript
// In console, verify:
console.log(window.__WEBSOCKET_DEBUG__);
// Should show registered callbacks
```

---

### 9. Flask Server Won't Start

**Symptom**: Error when starting AI Chat Bot

**Common errors**:

#### "Address already in use"
```bash
# Port 5000 is occupied
# Windows:
netstat -ano | findstr ":5000"
taskkill /PID <pid> /F

# Linux/Mac:
lsof -ti:5000 | xargs kill -9
```

#### "Module not found"
```bash
# Missing Python packages
cd "AI Chat Bot"
pip install -r requirements.txt

# Or install individually:
pip install Flask flask-cors groq requests python-dotenv
```

#### "API key not found"
```bash
# Check .env file exists
ls "AI Chat Bot/.env"

# Verify contents:
cat "AI Chat Bot/.env"
# Should have SARVAM_API_KEY and GROQ_API_KEY
```

---

### 10. FastAPI Server Errors

**Symptom**: Avatar server crashes or errors

**Check Python version**:
```bash
python3 --version
# Should be 3.10+
```

**Check dependencies**:
```bash
cd apps/server
# UV should handle dependencies
# If issues, check pyproject.toml
```

**GPU issues**:
```bash
# If CUDA errors:
# System will fallback to CPU
# Slower but works

# Check CUDA available:
python3 -c "import torch; print(torch.cuda.is_available())"
```

**Model download issues**:
```bash
# Models download on first run
# Can take 5-10 minutes
# Check:
ls apps/server/.cache/huggingface/

# If download fails:
# Check internet connection
# Try again (will resume download)
```

---

### 11. Performance Issues

**Symptom**: Slow responses, laggy avatar

**Optimize**:
1. **Close other apps**: Free up RAM
2. **Use GPU**: Much faster inference
3. **Reduce quality**:
   - Smaller avatar size
   - Lower TTS quality
   - Faster model variants

**Check resource usage**:
```bash
# Windows: Task Manager (Ctrl+Shift+Esc)
# Look for:
# - python.exe (backend processes)
# - node.exe (frontend)
# - High CPU/RAM usage

# Linux/Mac:
top  # or htop
# Check python, node processes
```

**Database of models**:
- First run: 2-5 minutes (one-time download)
- Subsequent: 30-60 seconds (loading from cache)

---

### 12. Browser Console Errors

**Common errors and fixes**:

#### "WebSocket connection failed"
```
Fix: Check FastAPI server running on port 8000
```

#### "TalkingHead is not defined"
```
Fix: Library still loading, wait 10-15 seconds
```

#### "Failed to fetch"
```
Fix: CORS issue, check Flask server has CORS enabled
```

#### "AudioContext suspended"
```
Fix: Click anywhere on page to activate audio
```

#### "getUserMedia not available"
```
Fix: Use HTTPS or localhost (required for mic access)
```

---

## 🆘 Still Having Issues?

### Quick Diagnosis Steps:

1. **Run system test**:
   ```bash
   ./test-system.sh  # Linux/Mac
   test-system.bat   # Windows
   ```

2. **Check all logs**:
   - Terminal 1: Frontend logs
   - Terminal 2: FastAPI logs  
   - Terminal 3: Flask logs
   - Browser console (F12)

3. **Restart everything**:
   ```bash
   # Stop all (Ctrl+C)
   # Close all terminals
   # Restart fresh
   ```

4. **Nuclear option** (if nothing works):
   ```bash
   # Clean restart
   # 1. Kill all processes
   pkill -f python
   pkill -f node
   
   # 2. Clear caches
   rm -rf apps/client/.next
   rm -rf apps/client/node_modules
   
   # 3. Reinstall
   cd apps/client && yarn install
   
   # 4. Restart
   ./start-all-servers.sh
   ```

---

## 📊 Debug Checklist

Before asking for help, check:

- [ ] All three servers running (3000, 5000, 8000)
- [ ] Browser console shows no errors
- [ ] Microphone permissions granted
- [ ] API keys configured in .env files
- [ ] Internet connection stable
- [ ] Latest browser version
- [ ] No firewall blocking localhost
- [ ] Adequate RAM/CPU available
- [ ] Tried different browser
- [ ] Cleared cache and cookies

---

## 🔍 Useful Commands

```bash
# Check what's using a port
lsof -i :PORT_NUMBER  # Mac/Linux
netstat -ano | findstr "PORT"  # Windows

# View real-time logs
tail -f /path/to/logfile

# Test API endpoints
curl http://localhost:5000/  # Chat bot
curl http://localhost:8000/stats  # Avatar server

# Check Python modules
python3 -c "import MODULE_NAME; print('OK')"

# Check Node modules
npm list MODULE_NAME
```

---

## 💡 Pro Tips

1. **Keep terminals visible**: Watch logs in real-time
2. **Use Chrome DevTools**: Network tab shows all requests
3. **Enable verbose logging**: Add DEBUG=true in .env
4. **Test incrementally**: Start with text chat, then voice
5. **One change at a time**: Easier to identify issues

---

**Most issues are solved by**: Restarting servers and clearing browser cache! 🔄

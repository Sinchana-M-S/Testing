'use client';

import { useState, useRef, useEffect } from 'react';
import { TalkingHeadAvatar } from '@/components/TalkingHeadAvatar';
import { AvatarOnboardingModal } from '@/components/AvatarOnboardingModal';

const CHATBOT_URL =
  process.env.NEXT_PUBLIC_CHATBOT_URL || 'http://localhost:5000';

const LANGUAGES = [
  { code: 'en-IN', name: 'English' },
  { code: 'hi-IN', name: 'हिंदी' },
  { code: 'ta-IN', name: 'தமிழ்' },
  { code: 'te-IN', name: 'తెలుగు' },
  { code: 'kn-IN', name: 'ಕನ್ನಡ' },
  { code: 'ml-IN', name: 'മലയാളം' },
  { code: 'mr-IN', name: 'मराठी' },
  { code: 'bn-IN', name: 'বাংলা' },
  { code: 'gu-IN', name: 'ગુજરાતી' },
  { code: 'pa-IN', name: 'ਪੰਜਾਬੀ' }
];

type Message = { role: 'user' | 'assistant'; text: string };

export default function Home() {
  const [avatarRole, setAvatarRole] = useState<'customer' | 'employee' | null>(
    null
  );
  const [language, setLanguage] = useState('en-IN');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [textToSpeak, setTextToSpeak] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleAvatarContinue = (role: 'customer' | 'employee' | null) => {
    setAvatarRole(role ?? null);
  };
  const handleAvatarSkip = () => setAvatarRole(null);

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSetLanguage = async (code: string) => {
    setLanguage(code);
    setError(null);
    try {
      const res = await fetch(`${CHATBOT_URL}/set-language`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language_code: code })
      });
      if (!res.ok) throw new Error('Failed to set language');
    } catch (e) {
      setError('Chatbot not reachable. Is it running on port 5000?');
    }
  };

  const sendMessage = async (text: string) => {
    const t = text.trim();
    if (!t || loading) return;
    setInput('');
    setMessages((m) => [...m, { role: 'user', text: t }]);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${CHATBOT_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: t,
          role: 'user',
          session_id: 'default'
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Chat failed');
      const assistantText = data.response || '';
      setMessages((m) => [...m, { role: 'assistant', text: assistantText }]);
      setTextToSpeak(assistantText);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Something went wrong';
      setError(msg);
      setMessages((m) => [...m, { role: 'assistant', text: `Error: ${msg}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <AvatarOnboardingModal
        onContinue={handleAvatarContinue}
        onSkip={handleAvatarSkip}
        showEveryTime={false}
      />
      <main className="flex min-h-screen flex-col bg-slate-50">
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <h1 className="text-xl font-bold text-slate-800">TalkMateAI</h1>
          <div className="flex items-center gap-3">
            <label className="text-sm text-slate-600">Language</label>
            <select
              value={language}
              onChange={(e) => handleSetLanguage(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Main content */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-4 sm:flex-row">
          {/* Real-time talking avatar */}
          <section className="flex min-h-[320px] flex-col sm:min-w-[340px]">
            <TalkingHeadAvatar
              textToSpeak={textToSpeak}
              onSpeakingChange={setSpeaking}
            />
            {speaking && (
              <p className="mt-2 text-center text-sm font-medium text-sky-600">
                Speaking…
              </p>
            )}
            {!speaking &&
              (() => {
                const lastReply = [...messages]
                  .reverse()
                  .find((m) => m.role === 'assistant')?.text;
                return lastReply ? (
                  <button
                    type="button"
                    onClick={() => {
                      setTextToSpeak(null);
                      setTimeout(() => setTextToSpeak(lastReply), 50);
                    }}
                    className="mt-2 w-full rounded-lg border border-sky-300 bg-sky-50 py-2 text-sm font-medium text-sky-700 hover:bg-sky-100"
                  >
                    🔊 Hear reply
                  </button>
                ) : null;
              })()}
          </section>

          {/* Chat panel */}
          <section className="flex min-h-0 flex-1 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-4 py-2">
              <h2 className="font-semibold text-slate-800">Chat</h2>
              {error && <p className="mt-1 text-xs text-amber-600">{error}</p>}
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 && (
                <p className="py-8 text-center text-sm text-slate-500">
                  Say hello or ask about loans. The AI assistant will respond
                  here.
                </p>
              )}
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <span
                    className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                      msg.role === 'user'
                        ? 'bg-sky-500 text-white'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {msg.text}
                  </span>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <span className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-600">
                    ...
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <form
              onSubmit={handleSubmit}
              className="flex gap-2 border-t border-slate-200 p-4"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="rounded-lg bg-sky-500 px-4 py-2 font-medium text-white hover:bg-sky-600 disabled:pointer-events-none disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </section>
        </div>
      </main>
    </>
  );
}

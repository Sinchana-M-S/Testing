'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'talkmateai-avatar-seen';

export type AvatarRole = 'customer' | 'employee' | null;

type Props = {
  onContinue: (role: AvatarRole) => void;
  onSkip: () => void;
  showEveryTime?: boolean;
};

const GREETING =
  'Namaste! How would you like to interact today? You can speak in any Indian language, type your message, or try the sign language demo.';

const DEMO_PHASES = [
  { label: 'Voice → Text', duration: 8000 },
  { label: 'Text → Voice', duration: 8000 },
  { label: 'Sign Language (Demo)', duration: 12000 }
];

export function AvatarOnboardingModal({
  onContinue,
  onSkip,
  showEveryTime = false
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [demoPhase, setDemoPhase] = useState(0);
  const [spokenGreeting, setSpokenGreeting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const seen = showEveryTime ? false : sessionStorage.getItem(STORAGE_KEY);
    setShowModal(!seen);
  }, [mounted, showEveryTime]);

  // Speak greeting (must run after user gesture in most browsers)
  const playGreeting = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(GREETING);
    u.rate = 0.9;
    const voices = window.speechSynthesis.getVoices();
    const en = voices.find((v) => v.lang.startsWith('en'));
    if (en) u.voice = en;
    window.speechSynthesis.speak(u);
    setSpokenGreeting(true);
  };

  // Optional: try auto-play after modal is visible (browsers often block until user clicks)
  useEffect(() => {
    if (!showModal || spokenGreeting) return;
    const t = setTimeout(playGreeting, 500);
    return () => clearTimeout(t);
  }, [showModal, spokenGreeting]);

  useEffect(() => {
    if (!showModal || demoPhase >= DEMO_PHASES.length) return;
    const phase = DEMO_PHASES[demoPhase];
    const t = setTimeout(() => {
      setDemoPhase((p) => Math.min(p + 1, DEMO_PHASES.length));
    }, phase.duration);
    return () => clearTimeout(t);
  }, [showModal, demoPhase]);

  const handleContinue = (role: 'customer' | 'employee') => {
    if (typeof window !== 'undefined') window.speechSynthesis.cancel();
    if (!showEveryTime) sessionStorage.setItem(STORAGE_KEY, '1');
    setShowModal(false);
    onContinue(role);
  };

  const handleSkip = () => {
    if (typeof window !== 'undefined') window.speechSynthesis.cancel();
    if (!showEveryTime) sessionStorage.setItem(STORAGE_KEY, '1');
    setShowModal(false);
    onSkip();
  };

  if (!mounted || !showModal) return null;

  const currentPhase = DEMO_PHASES[demoPhase];
  const isSignDemo = currentPhase?.label === 'Sign Language (Demo)';

  return (
    <div className="bg-slate-900/98 fixed inset-0 z-50 flex flex-col items-center justify-center p-4 text-white">
      <div className="flex w-full max-w-2xl flex-col items-center gap-6">
        {/* Title */}
        <h1 className="text-center text-lg font-bold tracking-wide sm:text-xl">
          AI HUMAN-LIKE COGNITIVE AVATAR
        </h1>

        {/* Avatar + greeting card */}
        <div className="w-full rounded-2xl border border-slate-600 bg-slate-800/80 p-6 shadow-xl backdrop-blur">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            {/* Avatar placeholder / area */}
            <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl bg-slate-700/80 text-6xl">
              🤖
            </div>
            <div className="flex-1">
              <p className="flex items-start gap-2 text-slate-100">
                <span className="text-2xl">👋</span>
                <span className="text-base leading-relaxed sm:text-lg">
                  &ldquo;Namaste! How would you like to interact today?&rdquo;
                </span>
                <button
                  type="button"
                  onClick={playGreeting}
                  className="shrink-0 rounded-full p-1 text-xl transition hover:bg-slate-600"
                  title="Play greeting"
                >
                  🎙️
                </button>
              </p>
              <button
                type="button"
                onClick={playGreeting}
                className="mt-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500"
              >
                Play greeting
              </button>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li>• Speak in any Indian language</li>
                <li>• Type your message</li>
                <li>• Sign Language (Demo)</li>
              </ul>
            </div>
          </div>

          {/* Scripted demo phase label */}
          {currentPhase && (
            <div className="mt-4 rounded-lg bg-sky-900/50 px-4 py-2 text-center text-sm font-medium text-sky-200">
              Demo: {currentPhase.label}
              {isSignDemo && (
                <p className="mt-2 text-xs text-slate-400">
                  SignScribe-style: LSTM + Mediapipe for hand landmarks,
                  transformer for context. Pre-recorded demo.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Continue buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => handleContinue('customer')}
            className="rounded-xl bg-emerald-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            Continue as Customer
          </button>
          <button
            type="button"
            onClick={() => handleContinue('employee')}
            className="rounded-xl bg-sky-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            Continue as Employee
          </button>
        </div>

        {/* Skip / Exit Avatar */}
        <p className="text-xs text-slate-500">(Skip / Exit Avatar)</p>
        <button
          type="button"
          onClick={handleSkip}
          className="text-sm text-slate-400 underline underline-offset-2 hover:text-slate-300"
        >
          Continue to Dashboard
        </button>
      </div>
    </div>
  );
}

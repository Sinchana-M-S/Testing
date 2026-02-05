'use client';

import { useEffect, useRef, useState } from 'react';

const READY_PLAYER_ME_URL =
  'https://models.readyplayer.me/64bfa15f0e72c63d7c3934a6.glb?morphTargets=ARKit,Oculus+Visemes,mouthOpen,mouthSmile,eyesClosed,eyesLookUp,eyesLookDown&textureSizeLimit=1024&textureFormat=png';

declare global {
  interface Window {
    __talkingHead?: { speakText: (text: string) => void };
  }
}

type Props = {
  textToSpeak: string | null;
  onSpeakingChange?: (speaking: boolean) => void;
};

export function TalkingHeadAvatar({ textToSpeak, onSpeakingChange }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<
    'loading' | 'ready' | 'fallback' | 'error'
  >('loading');
  const [use3D, setUse3D] = useState(false);
  const headRef = useRef<{ speakText: (t: string) => void } | null>(null);
  const speakingRef = useRef(false);
  const ttsKey =
    typeof process !== 'undefined'
      ? (process.env.NEXT_PUBLIC_GOOGLE_TTS_API_KEY ?? '')
      : '';

  // Speak using browser TTS (requires user gesture first on most browsers)
  const speakWithBrowserTTS = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.pitch = 1;
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const en = voices.find((v) => v.lang.startsWith('en'));
      if (en) u.voice = en;
    };
    pickVoice();
    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = pickVoice;
    }
    u.onstart = () => {
      speakingRef.current = true;
      onSpeakingChange?.(true);
    };
    u.onend = u.onerror = () => {
      speakingRef.current = false;
      onSpeakingChange?.(false);
    };
    window.speechSynthesis.speak(u);
  };

  // When textToSpeak changes, speak it (3D lip-sync if ready, else browser TTS)
  useEffect(() => {
    if (!textToSpeak?.trim()) return;
    const head = headRef.current ?? window.__talkingHead;
    if (use3D && head && ttsKey) {
      try {
        head.speakText(textToSpeak);
        onSpeakingChange?.(true);
        // TalkingHead doesn't always expose onend; assume done after a delay for UI
        const t = setTimeout(
          () => onSpeakingChange?.(false),
          Math.max(5000, textToSpeak.length * 50)
        );
        return () => clearTimeout(t);
      } catch {
        speakWithBrowserTTS(textToSpeak);
      }
    } else {
      speakWithBrowserTTS(textToSpeak);
    }
  }, [textToSpeak, use3D, ttsKey, onSpeakingChange]);

  // Load TalkingHead 3D avatar from CDN (optional)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const id = 'talkinghead-container';
    container.id = id;
    container.setAttribute('data-tts-key', ttsKey);

    if (!document.getElementById('importmap-talkinghead')) {
      const importMap = document.createElement('script');
      importMap.id = 'importmap-talkinghead';
      importMap.type = 'importmap';
      importMap.textContent = JSON.stringify({
        imports: {
          three:
            'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js/+esm',
          'three/addons/':
            'https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/',
          talkinghead:
            'https://cdn.jsdelivr.net/gh/met4citizen/TalkingHead@1.7/modules/talkinghead.mjs'
        }
      });
      document.head.appendChild(importMap);
    }

    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = `
(async function() {
  try {
    const { TalkingHead } = await import('talkinghead');
    const el = document.getElementById('${id}');
    if (!el) return;
    const apiKey = (el.dataset && el.dataset.ttsKey) || '';
    const head = new TalkingHead(el, {
      ttsEndpoint: 'https://eu-texttospeech.googleapis.com/v1beta1/text:synthesize',
      ttsApikey: apiKey,
      lipsyncModules: ['en'],
      cameraView: 'upper'
    });
    await head.showAvatar({
      url: '${READY_PLAYER_ME_URL}',
      body: 'F',
      avatarMood: 'neutral',
      ttsLang: 'en-GB',
      ttsVoice: 'en-GB-Standard-A',
      lipsyncLang: 'en'
    }, function(ev) { if (ev && ev.lengthComputable) { /* progress */ } });
    window.__talkingHead = head;
    window.dispatchEvent(new CustomEvent('talkinghead-ready'));
  } catch (err) {
    console.warn('TalkingHead load failed:', err);
    window.dispatchEvent(new CustomEvent('talkinghead-error', { detail: err }));
  }
})();
`;
    const onReady = () => {
      if (cancelled) return;
      headRef.current = window.__talkingHead ?? null;
      setUse3D(true);
      setStatus('ready');
    };
    const onError = () => {
      if (cancelled) return;
      setStatus('fallback');
    };

    window.addEventListener('talkinghead-ready', onReady);
    window.addEventListener('talkinghead-error', onError);
    document.head.appendChild(script);

    // Fallback if 3D doesn't load within 12s
    const fallbackTimer = setTimeout(() => {
      setStatus((s) => (s === 'loading' ? 'fallback' : s));
    }, 12000);

    return () => {
      cancelled = true;
      clearTimeout(fallbackTimer);
      window.removeEventListener('talkinghead-ready', onReady);
      window.removeEventListener('talkinghead-error', onError);
    };
  }, []);

  // Update status to fallback after mount if we're still loading (for the 12s timeout)
  useEffect(() => {
    if (status === 'loading') {
      const t = setTimeout(
        () => setStatus((s) => (s === 'loading' ? 'fallback' : s)),
        12500
      );
      return () => clearTimeout(t);
    }
  }, [status]);

  return (
    <div className="relative flex h-full min-h-[280px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
      <div
        ref={containerRef}
        className="h-full min-h-[260px] w-full [&>canvas]:!max-h-[320px] [&>canvas]:!w-full [&>canvas]:!object-contain"
      />
      {status === 'loading' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 text-white">
          <p className="text-sm">Loading 3D avatar…</p>
          <p className="mt-2 text-xs text-slate-400">
            Using talking avatar in a moment
          </p>
        </div>
      )}
      {status === 'fallback' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 text-white">
          <div
            className="flex h-32 w-32 items-center justify-center rounded-full bg-slate-700 text-5xl shadow-lg"
            title="Avatar (browser voice)"
          >
            🗣️
          </div>
          <p className="mt-4 text-sm font-medium">Real-time talking avatar</p>
          <p className="mt-1 text-xs text-slate-400">
            Uses your browser&apos;s voice for replies
          </p>
        </div>
      )}
      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 text-white">
          <p className="text-sm text-amber-400">Avatar could not load</p>
          <p className="mt-2 text-xs text-slate-400">
            Voice replies still work below
          </p>
        </div>
      )}
    </div>
  );
}

import { useState, useCallback } from 'react';
import { Copy, Check, Sparkles, Music, Mic, Heart, Zap, RefreshCw } from 'lucide-react';

const GENRES = [
  'Thai Pop', 'Thai Rock', 'Luk Thung', 'Mor Lam', 'Thai R&B',
  'Thai Indie', 'Thai Folk', 'Thai Hip-Hop', 'Isan Pop', 'Thai Jazz',
] as const;

const MOODS = [
  'Romantic', 'Melancholic', 'Energetic', 'Chill', 'Nostalgic',
  'Dreamy', 'Uplifting', 'Dark', 'Playful', 'Bittersweet',
] as const;

const BPM_RANGES = [
  '60-80', '80-100', '100-120', '120-140', '140-160', '160-180',
] as const;

const VOCAL_STYLES = [
  'Soft Female', 'Powerful Female', 'Smooth Male', 'Raspy Male',
  'Duet', 'Rap', 'Whisper', 'Falsetto', 'Thai Traditional', 'Choir',
] as const;

const THEMES = [
  'First Love', 'Heartbreak', 'Night in Bangkok', 'Rainy Season',
  'Isan Countryside', 'Beach Sunset', 'City Lights', 'Longing',
  'Festival', 'Growing Up', 'Lost Love', 'New Beginning',
] as const;

const HOOKS = [
  'Catchy Chorus', 'Emotional Bridge', 'Vocal Run', 'Guitar Riff',
  'Synth Drop', 'Drum Fill', 'Acoustic Intro', 'Harmony Stack',
  'Spoken Word', 'Key Change', 'Call & Response', 'Ad-lib Outro',
] as const;

type Option = string;

function SelectGrid({
  label,
  icon: Icon,
  options,
  selected,
  onSelect,
}: {
  label: string;
  icon: React.ElementType;
  options: readonly Option[];
  selected: Option | null;
  onSelect: (v: Option) => void;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Icon className="h-4 w-4 text-cyan-400" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">{label}</h3>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={`select-card ${selected === opt ? 'active' : ''}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
const emotionScenes: Record<string, string> = {
  Romantic:
    'Feels like watching Bangkok city lights during a warm rainy night while falling in love.',

  Melancholic:
    'Feels like driving alone at midnight thinking about someone you still cannot forget.',

  Energetic:
    'Feels explosive, youthful, and alive like a summer festival crowd singing together.',

  Chill:
    'Feels relaxed like sitting in a late-night cafe while rain falls outside.',

  Nostalgic:
    'Feels like looking through old photos from years ago and remembering simpler days.',

  Dreamy:
    'Feels floating and emotional like being lost in a dream between reality and memory.',

  Uplifting:
    'Feels hopeful and inspiring like finally overcoming a difficult chapter in life.',

  Dark:
    'Feels lonely and cinematic with emotional tension and deep atmosphere.',

  Playful:
    'Feels bright, flirtatious, and addictive with catchy youthful energy.',

  Bittersweet:
    'Feels emotional and beautiful, mixing happiness with quiet sadness.',
};
function generatePrompt(
  genre: Option | null,
  mood: Option | null,
  bpm: Option | null,
  vocal: Option | null,
  theme: Option | null,
  hook: Option | null,
): string {
  const parts: string[] = [];

  parts.push('Create a Thai music production with the following specifications:');

  if (genre) {
    const genreMap: Record<string, string> = {
      'Thai Pop': 'modern Thai pop with catchy melodies and polished production',
      'Thai Rock': 'Thai rock with electric guitars and powerful drums',
      'Luk Thung': 'traditional Luk Thung with authentic Thai country instrumentation',
      'Mor Lam': 'Mor Lam style with khaen and traditional Isan rhythms',
      'Thai R&B': 'Thai R&B with smooth grooves and contemporary production',
      'Thai Indie': 'Thai indie with lo-fi textures and intimate arrangements',
      'Thai Folk': 'Thai folk with acoustic instruments and traditional scales',
      'Thai Hip-Hop': 'Thai hip-hop with hard-hitting beats and urban flavor',
      'Isan Pop': 'Isan pop blending traditional Northeastern Thai elements with modern pop',
      'Thai Jazz': 'Thai jazz with sophisticated harmonies and improvisation',
    };
    parts.push(`Genre: ${genreMap[genre] || genre}`);
  }

  if (mood) {
    const moodMap: Record<string, string> = {
      'Romantic': 'warm, romantic atmosphere with tender emotional expression',
      'Melancholic': 'deeply melancholic and sorrowful tone with emotional weight',
      'Energetic': 'high-energy, driving rhythm with explosive dynamics',
      'Chill': 'laid-back, chill vibe with relaxed groove and smooth textures',
      'Nostalgic': 'nostalgic, wistful feeling evoking memories and longing',
      'Dreamy': 'dreamy, ethereal soundscape with reverb-soaked textures',
      'Uplifting': 'uplifting and inspiring progression with hopeful resolution',
      'Dark': 'dark, brooding atmosphere with minor key tension',
      'Playful': 'playful, bouncy rhythm with lighthearted melodic twists',
      'Bittersweet': 'bittersweet emotional quality mixing joy and sadness',
    };
    parts.push(`Mood: ${moodMap[mood] || mood}`);
parts.push(
  `Emotional Scene: ${emotionScenes[mood] || mood}`
);



  }

  if (bpm) {
    parts.push(`Tempo: ${bpm} BPM`);
  }

  if (vocal) {
    const vocalMap: Record<string, string> = {
      'Soft Female': 'soft, breathy female vocals with gentle Thai phrasing',
      'Powerful Female': 'powerful female vocals with strong belting and emotional delivery',
      'Smooth Male': 'smooth, warm male vocals with rich tone',
      'Raspy Male': 'raspy male vocals with raw, gritty character',
      'Duet': 'male-female duet with intertwining harmonies',
      'Rap': 'Thai rap flow with rhythmic wordplay and punchy delivery',
      'Whisper': 'intimate whisper vocals with close-mic texture',
      'Falsetto': 'soaring falsetto vocals with delicate head voice',
      'Thai Traditional': 'traditional Thai vocal technique with ornamental embellishments',
      'Choir': 'layered choir vocals with harmonic stacking',
    };
    parts.push(`Vocal Style: ${vocalMap[vocal] || vocal}`);
  }

  if (theme) {
    const themeMap: Record<string, string> = {
      'First Love': 'lyrics about the innocence and excitement of first love',
      'Heartbreak': 'lyrics exploring the pain and aftermath of heartbreak',
      'Night in Bangkok': 'lyrics painting the vibrant nightlife of Bangkok',
      'Rainy Season': 'lyrics evoking the Thai rainy season and its emotional weight',
      'Isan Countryside': 'lyrics celebrating rural Isan life and countryside beauty',
      'Beach Sunset': 'lyrics about golden beach sunsets and tropical serenity',
      'City Lights': 'lyrics about urban life and the glow of city lights',
      'Longing': 'lyrics about deep longing and missing someone far away',
      'Festival': 'lyrics celebrating Thai festivals like Songkran and Loy Krathong',
      'Growing Up': 'lyrics reflecting on growing up and the passage of time',
      'Lost Love': 'lyrics about losing love and the search for closure',
      'New Beginning': 'lyrics about starting fresh and embracing new chapters',
    };
    parts.push(`Theme: ${themeMap[theme] || theme}`);
  }

  if (hook) {
    const hookMap: Record<string, string> = {
      'Catchy Chorus': 'a memorable, sing-along chorus hook that stays in the listener\'s head',
      'Emotional Bridge': 'an emotional bridge section that builds to a powerful climax',
      'Vocal Run': 'an impressive vocal run showcasing technical ability',
      'Guitar Riff': 'a signature guitar riff that defines the track\'s identity',
      'Synth Drop': 'a dramatic synth drop that creates a peak moment',
      'Drum Fill': 'a dynamic drum fill leading into the final chorus',
      'Acoustic Intro': 'a stripped-back acoustic intro that builds into the full arrangement',
      'Harmony Stack': 'layered vocal harmonies creating a rich, full sound',
      'Spoken Word': 'a spoken word section adding dramatic narrative depth',
      'Key Change': 'a key change that elevates the energy in the final section',
      'Call & Response': 'a call-and-response pattern between lead and backing vocals',
      'Ad-lib Outro': 'an ad-lib filled outro with improvised vocal expressions',
    };
    parts.push(`Hook: ${hookMap[hook] || hook}`);
  }

  parts.push('Production: Use high-quality Thai instruments where appropriate (ranat, khim, saw duang, khaen). Mix modern production techniques with traditional Thai musical elements. Ensure the arrangement has clear dynamics and professional sound design. The final output should feel authentic to Thai music culture while maintaining international production standards.');

  return parts.join('\n\n');
}

function App() {
  const [genre, setGenre] = useState<Option | null>(null);
  const [mood, setMood] = useState<Option | null>(null);
  const [bpm, setBpm] = useState<Option | null>(null);
  const [vocal, setVocal] = useState<Option | null>(null);
  const [theme, setTheme] = useState<Option | null>(null);
  const [hook, setHook] = useState<Option | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const allSelected = genre && mood && bpm && vocal && theme && hook;

  const handleGenerate = useCallback(() => {
    if (!allSelected) return;
    setPrompt(generatePrompt(genre, mood, bpm, vocal, theme, hook));
    setCopied(false);
  }, [genre, mood, bpm, vocal, theme, hook, allSelected]);

  const handleCopy = useCallback(async () => {
    if (!prompt) return;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = prompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [prompt]);

  const handleRandomize = useCallback(() => {
    const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];
    setGenre(pick(GENRES));
    setMood(pick(MOODS));
    setBpm(pick(BPM_RANGES));
    setVocal(pick(VOCAL_STYLES));
    setTheme(pick(THEMES));
    setHook(pick(HOOKS));
    setPrompt(null);
    setCopied(false);
  }, []);

  const handleReset = useCallback(() => {
    setGenre(null);
    setMood(null);
    setBpm(null);
    setVocal(null);
    setTheme(null);
    setHook(null);
    setPrompt(null);
    setCopied(false);
  }, []);

  const selectionCount = [genre, mood, bpm, vocal, theme, hook].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl" />
        <div className="absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-teal-500/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/3 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Prompt Engine
          </div>
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Thai Music Prompt
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"> Generator</span>
          </h1>
          <p className="mx-auto max-w-xl text-base text-gray-400">
            Craft detailed AI music prompts for Thai music production. Select your preferences and generate a professional prompt instantly.
          </p>
        </header>

        {/* Selection panels */}
        <div className="space-y-6">
          <SelectGrid label="Genre" icon={Music} options={GENRES} selected={genre} onSelect={setGenre} />
          <SelectGrid label="Mood" icon={Heart} options={MOODS} selected={mood} onSelect={setMood} />
          <SelectGrid label="BPM Range" icon={Zap} options={BPM_RANGES} selected={bpm} onSelect={setBpm} />
          <SelectGrid label="Vocal Style" icon={Mic} options={VOCAL_STYLES} selected={vocal} onSelect={setVocal} />
          <SelectGrid label="Theme" icon={Heart} options={THEMES} selected={theme} onSelect={setTheme} />
          <SelectGrid label="Hook" icon={Sparkles} options={HOOKS} selected={hook} onSelect={setHook} />
        </div>

        {/* Action bar */}
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={handleGenerate}
            disabled={!allSelected}
            className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:shadow-cyan-500/40 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
            Generate Prompt
          </button>
          <button
            onClick={handleRandomize}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-700 bg-gray-800/50 px-6 py-3.5 text-sm font-medium text-gray-300 transition-all duration-200 hover:border-gray-600 hover:bg-gray-800 hover:text-white"
          >
            <RefreshCw className="h-4 w-4" />
            Randomize
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-700/50 bg-transparent px-6 py-3.5 text-sm font-medium text-gray-500 transition-all duration-200 hover:border-red-500/30 hover:bg-red-500/5 hover:text-red-400"
          >
            Reset
          </button>
        </div>

        {/* Progress indicator */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            {selectionCount}/6 selections made
            {!allSelected && ' — complete all selections to generate'}
          </p>
        </div>

        {/* Generated prompt */}
        {prompt && (
          <div className="glass-panel mt-8 overflow-hidden">
            <div className="flex items-center justify-between border-b border-gray-700/40 px-5 py-3">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Generated Prompt</span>
              </div>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-700 bg-gray-800/60 px-3 py-1.5 text-xs font-medium text-gray-300 transition-all duration-200 hover:border-cyan-500/40 hover:bg-gray-800 hover:text-cyan-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="p-5">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-300">
                {prompt}
              </pre>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 border-t border-gray-800/60 pt-6 text-center">
          <p className="text-xs text-gray-600">
            Thai Music Prompt Generator — Craft professional AI music prompts with authentic Thai musical elements
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;

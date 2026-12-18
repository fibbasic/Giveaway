import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Download,
  Copy,
  Check,
  X,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Maximize2,
} from 'lucide-react';

interface Beat {
  id: string;
  index: string;
  title: string;
  startSec: number;
  endSec: number;
  frame: number;
  still: string;
  camera: string;
  lighting: string;
  narration: string;
}

const TOTAL_SECONDS = 53.16;
const TOTAL_FRAMES = 1595;

const BEATS: Beat[] = [
  {
    id: 'hook',
    index: '01',
    title: 'Locked Behind The Turnstile',
    startSec: 0.15,
    endSec: 5.79,
    frame: 95,
    still: '/stills_self_serve/f0095.jpg',
    camera: 'MS -> MCU push',
    lighting: 'Warm Interior Daylight',
    narration:
      'He removed every clerk from the aisles and forced rich shoppers to grab their own groceries with a wicker basket.',
  },
  {
    id: 'oldway',
    index: '02',
    title: 'One Counter, Endless Waiting',
    startSec: 5.79,
    endSec: 13.13,
    frame: 285,
    still: '/stills_self_serve/f0285.jpg',
    camera: 'FS -> MS counter lane',
    lighting: 'Warm Store Key',
    narration:
      'At any corner grocery, you stood at the front counter reading off a shopping list while one overworked clerk ran around fetching every can.',
  },
  {
    id: 'mocked',
    index: '03',
    title: 'Rivals Laugh Outside',
    startSec: 13.13,
    endSec: 19.86,
    frame: 520,
    still: '/stills_self_serve/f0520.jpg',
    camera: 'FS -> MS sidewalk arc',
    lighting: 'Crisp Street Daylight',
    narration:
      'Customers tapped their shoes. Milk spoiled waiting. And every rival grocer sneered, "Nobody is hauling their own heavy cans!"',
  },
  {
    id: 'build',
    index: '04',
    title: 'Late-Night Shelf Maze',
    startSec: 19.86,
    endSec: 26.65,
    frame: 755,
    still: '/stills_self_serve/f0755.jpg',
    camera: 'MS -> MCU pull-push',
    lighting: 'Workshop Lamp Pool',
    narration:
      'But owner Clarence Saunders stayed late inside his workshop, cleared one open maze of wooden shelves, and stacked bright labels at eye level.',
  },
  {
    id: 'turn',
    index: '05',
    title: 'The Candy-Shop Insight',
    startSec: 26.65,
    endSec: 33.4,
    frame: 915,
    still: '/stills_self_serve/f0915.jpg',
    camera: 'MS -> MCU aisle dolly',
    lighting: 'Bright Grocery Interior',
    narration:
      'You see, a clerk only grabs what sits on your list, yet an open shelf works like a candy shop, tempting hungry hands to toss in three extra jars.',
  },
  {
    id: 'test',
    index: '06',
    title: 'Opening Morning Crowd',
    startSec: 33.4,
    endSec: 40.48,
    frame: 1135,
    still: '/stills_self_serve/f1135.jpg',
    camera: 'FS doorway to sidewalk',
    lighting: 'Morning Street Fill',
    narration:
      'On opening morning, one curious woman grabbed a basket. Then a second followed. Soon the line wrapped past three neighboring shops.',
  },
  {
    id: 'boom',
    index: '07',
    title: 'Twice As Fast',
    startSec: 40.48,
    endSec: 46.54,
    frame: 1320,
    still: '/stills_self_serve/f1320.jpg',
    camera: 'FS -> MS aisle glide',
    lighting: 'Glowing Storefront Bloom',
    narration:
      'While rival counters stayed empty, strangers wandered his glowing aisles piling fruits, fresh bread, and shiny cans twice as fast.',
  },
  {
    id: 'karma',
    index: '08',
    title: 'Everyone Holds A Basket',
    startSec: 46.54,
    endSec: 53.16,
    frame: 1560,
    still: '/stills_self_serve/f1560.jpg',
    camera: 'MS -> MCU callback',
    lighting: 'Golden Hour Resolution',
    narration:
      'Within five years, over two thousand stores copied his maze, and every smug rival finally had to let customers shop themselves.',
  },
];

const RENDER_CMD = 'cd animated-shorts-kit/code && ./render_self_serve.sh';
const VOICEOVER_SCRIPT = BEATS.map((b) => b.narration).join('\n\n');

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [lightboxBeat, setLightboxBeat] = useState<Beat | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeBeat = BEATS[activeIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
  }, [muted]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxBeat(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const syncBeatFromTime = (t: number) => {
    setCurrentTime(t);
    const idx = BEATS.findIndex((b) => t >= b.startSec && t < b.endSec);
    if (idx !== -1) {
      setActiveIndex(idx);
    } else if (t >= BEATS[BEATS.length - 1].endSec) {
      setActiveIndex(BEATS.length - 1);
    } else if (t < BEATS[0].startSec) {
      setActiveIndex(0);
    }
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const jumpToBeat = async (index: number, startPlayback = false) => {
    const bounded = Math.max(0, Math.min(BEATS.length - 1, index));
    const beat = BEATS[bounded];
    setActiveIndex(bounded);
    setCurrentTime(beat.startSec);
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = beat.startSec;
      if (startPlayback || playing) {
        try {
          await audio.play();
          setPlaying(true);
        } catch {
          setPlaying(false);
        }
      }
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const progressPct = Math.min(100, Math.max(0, (currentTime / TOTAL_SECONDS) * 100));

  return (
    <div
      className="min-h-screen bg-[#FAFAF7] text-[#141413] selection:bg-[#D97706]/20"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <audio
        ref={audioRef}
        src="/audio/self_serve_grocery_sfx_bed.mp3"
        preload="metadata"
        onTimeUpdate={(e) => syncBeatFromTime(e.currentTarget.currentTime)}
        onEnded={() => setPlaying(false)}
      />

      {/* 3-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E5E4DE] bg-[#FAFAF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#141413]"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            Saunders 1916 Reel
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57554E]">
            <a href="#preview" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Preview
            </a>
            <a href="#storyboard" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Storyboard
            </a>
            <a href="#script" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Voiceover
            </a>
            <a href="#render" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Render
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href="/audio/self_serve_grocery_sfx_bed.mp3"
              download="02_self_serve_grocery_bed.mp3"
              className="inline-flex items-center gap-2 rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-[#FAFAF7] hover:bg-[#2C2B28] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Mix</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1200px] px-6 py-12 space-y-20">
        {/* Split-Screen Editorial Hero & Interactive 9:16 Animatic Player */}
        <section id="preview" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#6B6860]">
                <span>Reel 02</span>
                <span aria-hidden="true">·</span>
                <span>9:16 Portrait</span>
                <span aria-hidden="true">·</span>
                <span>Full Premium Light</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">1,595 Frames / 53.16s</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] leading-[1.08]"
                style={{ fontFamily: "'Fraunces', Georgia, serif", textWrap: 'balance' }}
              >
                The Day Groceries Went Self-Serve
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#4A4842]">
                In 1916 Memphis, grocer Clarence Saunders locked clerks behind a counter-free turnstile and handed
                skeptical shoppers a wicker basket. Every rival laughed—until open eye-level shelves turned errand runs
                into twice-as-fast impulse buying.
              </p>
            </div>

            {/* Active Beat Transcript + Synchronized Bed Controls */}
            <div className="rounded-xl border border-[#E5E4DE] bg-white p-6 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#6B6860]">
                  <span className="font-semibold text-[#B45309] tabular-nums">Beat {activeBeat.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeBeat.title}</span>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#6B6860]">
                  {formatTime(currentTime)} / {formatTime(TOTAL_SECONDS)}
                </span>
              </div>

              <p className="text-lg font-medium leading-snug text-[#141413]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                “{activeBeat.narration}”
              </p>

              <div className="space-y-3 pt-1">
                <div className="h-1.5 w-full rounded-full bg-[#EFECE4] overflow-hidden">
                  <div
                    className="h-full bg-[#B45309] transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => jumpToBeat(activeIndex - 1)}
                      disabled={activeIndex === 0}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E4DE] text-[#141413] hover:bg-[#F3F2EC] disabled:opacity-40 transition-colors"
                      aria-label="Previous beat"
                    >
                      <SkipBack className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={togglePlayback}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#B45309] px-5 text-sm font-semibold text-white hover:bg-[#92400E] transition-colors whitespace-nowrap shrink-0"
                    >
                      {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      <span>{playing ? 'Pause Audio' : 'Play Synced Reel'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToBeat(activeIndex + 1)}
                      disabled={activeIndex === BEATS.length - 1}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E4DE] text-[#141413] hover:bg-[#F3F2EC] disabled:opacity-40 transition-colors"
                      aria-label="Next beat"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E4DE] px-3.5 text-xs font-medium text-[#4A4842] hover:bg-[#F3F2EC] transition-colors whitespace-nowrap shrink-0"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    <span>{muted ? 'Unmute' : 'Audio On'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live 9:16 Rendered Still Stage */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[330px] aspect-[9/16] rounded-2xl overflow-hidden border border-[#DCDAD2] bg-[#1C1B18]">
              {failedImages[activeBeat.id] ? (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#E5E4DE]">
                  <p className="text-xs uppercase tracking-widest text-[#A8A49B]">Frame {activeBeat.frame}</p>
                  <p className="mt-2 text-lg font-semibold">{activeBeat.title}</p>
                </div>
              ) : (
                <img
                  src={activeBeat.still}
                  alt={`${activeBeat.title} rendered frame ${activeBeat.frame}`}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((p) => ({ ...p, [activeBeat.id]: true }))}
                  className="h-full w-full object-cover"
                />
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                <div className="text-xs leading-snug">
                  <div className="font-mono tabular-nums text-white/80">
                    f{activeBeat.frame.toString().padStart(4, '0')} · {activeBeat.camera}
                  </div>
                  <div className="font-medium text-white">{activeBeat.lighting}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxBeat(activeBeat)}
                  className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/55 text-white hover:bg-black/80 transition-colors"
                  aria-label="Inspect frame full size"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Quantitative Summary Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-[#E5E4DE] py-6">
          <div>
            <div className="text-xs text-[#6B6860]">Deterministic Gates</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-[#141413]">0 Hard · 0 Warn</div>
          </div>
          <div>
            <div className="text-xs text-[#6B6860]">Duration &amp; Frame Count</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-[#141413]">
              53.16s <span className="text-sm font-normal text-[#6B6860]">({TOTAL_FRAMES}f)</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-[#6B6860]">Visual Pipeline</div>
            <div className="mt-1 text-2xl font-bold text-[#141413]">Full Premium Light</div>
          </div>
          <div>
            <div className="text-xs text-[#6B6860]">Narration Word Count</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-[#141413]">177 Words</div>
          </div>
        </section>

        {/* 8-Beat Storyboard Grid */}
        <section id="storyboard" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                Eight-Beat Storyboard
              </h2>
              <p className="text-sm text-[#57554E]">
                Every hero frame rendered via <span className="font-mono">REMOTION_LOOK=full</span> and verified against
                camera occlusion, headroom, and framing rules.
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#6B6860]">
              8 Hero Stills · 1080x1920 Target
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEATS.map((beat, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <article
                  key={beat.id}
                  className={`group rounded-xl border transition-colors bg-white overflow-hidden flex flex-col ${
                    isSelected ? 'border-[#B45309]' : 'border-[#E5E4DE] hover:border-[#C5C3BA]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => jumpToBeat(idx, true)}
                    className="relative aspect-[9/16] w-full overflow-hidden bg-[#1C1B18] text-left focus-visible:outline-none"
                  >
                    {failedImages[beat.id] ? (
                      <div className="flex h-full items-center justify-center p-4 text-xs text-[#E5E4DE]">
                        {beat.title}
                      </div>
                    ) : (
                      <img
                        src={beat.still}
                        alt={beat.title}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((p) => ({ ...p, [beat.id]: true }))}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent" />
                    <span className="absolute bottom-3 left-3 font-mono text-xs tabular-nums text-white">
                      {beat.index} · {formatTime(beat.startSec)}
                    </span>
                  </button>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-semibold text-[#141413]">{beat.title}</h3>
                      <p className="text-xs leading-relaxed text-[#57554E]">{beat.narration}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#F0EFEA] text-[11px] text-[#6B6860]">
                      <span>{beat.camera}</span>
                      <button
                        type="button"
                        onClick={() => setLightboxBeat(beat)}
                        className="font-medium text-[#141413] hover:text-[#B45309] transition-colors"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Copyable Voiceover Script & Production Commands */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          <div id="script" className="lg:col-span-7 rounded-xl border border-[#E5E4DE] bg-white p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2
                  className="text-xl font-bold text-[#141413]"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  Recording Script
                </h2>
                <p className="text-xs text-[#6B6860]">177 words calibrated at 5.8 syllables/s with dramatic pauses</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('script', VOICEOVER_SCRIPT)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E4DE] px-3 py-1.5 text-xs font-medium text-[#141413] hover:bg-[#F3F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === 'script' ? <Check className="h-3.5 w-3.5 text-[#15803D]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedId === 'script' ? 'Copied' : 'Copy Script'}</span>
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#2C2B28]">
              {BEATS.map((beat) => (
                <div key={beat.id} className="flex gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#6B6860] pt-1 shrink-0">{beat.index}</span>
                  <p>{beat.narration}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="render" className="lg:col-span-5 rounded-xl border border-[#E5E4DE] bg-white p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h2
                className="text-xl font-bold text-[#141413]"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                Full-Resolution Render
              </h2>
              <p className="text-sm leading-relaxed text-[#4A4842]">
                Run the local full-HD pipeline under <span className="font-mono text-xs">REMOTION_LOOK=full</span> or
                dispatch the 8-chunk GitHub Actions workflow to compile{' '}
                <span className="font-mono text-xs">02_self_serve_grocery_v1.mp4</span> directly into GitHub Releases.
              </p>

              <div className="rounded-lg border border-[#E5E4DE] bg-[#FAFAF7] p-3.5 font-mono text-xs text-[#141413] overflow-x-auto">
                {RENDER_CMD}
              </div>

              <button
                type="button"
                onClick={() => handleCopy('cmd', RENDER_CMD)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E4DE] px-3.5 py-2 text-xs font-medium text-[#141413] hover:bg-[#F3F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === 'cmd' ? <Check className="h-3.5 w-3.5 text-[#15803D]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedId === 'cmd' ? 'Copied Command' : 'Copy Render Command'}</span>
              </button>
            </div>

            <div className="border-t border-[#E5E4DE] pt-4 text-xs text-[#6B6860] space-y-1">
              <div>Workflow: render-self-serve.yml (8 parallel workers + FFmpeg audio merge)</div>
              <div>Audio Track: animated-shorts-kit/code/public/02_self_serve_grocery_bed.mp3</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E4DE] py-8 mt-12">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#6B6860]">
          <span>Saunders 1916 Reel · Built on untouched v2 animated-shorts-kit</span>
          <span>1080x1920 Portrait · 30 fps</span>
        </div>
      </footer>

      {/* Lightbox Modal for High-Resolution Inspection */}
      {lightboxBeat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxBeat(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxBeat.title}
        >
          <div
            className="relative max-w-md w-full rounded-2xl bg-[#141413] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxBeat(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black transition-colors"
              aria-label="Close inspection dialog"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[9/16] w-full bg-black">
              <img
                src={lightboxBeat.still}
                alt={lightboxBeat.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="p-4 text-white space-y-1 border-t border-white/10">
              <div className="text-xs font-mono text-white/60 tabular-nums">
                Beat {lightboxBeat.index} · Frame {lightboxBeat.frame} · {lightboxBeat.lighting}
              </div>
              <div className="text-sm font-medium">{lightboxBeat.narration}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

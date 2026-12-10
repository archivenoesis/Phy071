import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { TOPIC_VISUALS } from '../data/topicVisuals';
import { ModuleId } from '../types/optics';
import { TopicAnimatorVisuals } from './TopicAnimatorVisuals';

interface TopicAudioStageProps {
  moduleId: ModuleId;
  topicTitle: string;
  onClose: () => void;
}

const DEFAULT_VISUAL_DURATION = 48; // seconds when no audio file is attached yet
const SPEED_OPTIONS = [0.85, 1, 1.25, 1.5] as const;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function TopicAudioStage({ moduleId, topicTitle, onClose }: TopicAudioStageProps) {
  const spec = TOPIC_VISUALS[moduleId];
  const repoAudioUrl = `${import.meta.env.BASE_URL}audio/${spec.audioSlug}.mp3`;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const localBlobUrlRef = useRef<string | null>(null);

  const [audioSrc, setAudioSrc] = useState<string>(repoAudioUrl);
  const [audioReady, setAudioReady] = useState(false);
  const [localFileName, setLocalFileName] = useState<string | null>(null);
  const [audioDuration, setAudioDuration] = useState<number>(DEFAULT_VISUAL_DURATION);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [progress, setProgress] = useState(0); // 0..1 across topic timeline
  const [clockSec, setClockSec] = useState(0);

  // Reset stage when switching topics
  useEffect(() => {
    if (localBlobUrlRef.current) {
      URL.revokeObjectURL(localBlobUrlRef.current);
      localBlobUrlRef.current = null;
    }
    setAudioSrc(`${import.meta.env.BASE_URL}audio/${spec.audioSlug}.mp3`);
    setAudioReady(false);
    setLocalFileName(null);
    setAudioDuration(DEFAULT_VISUAL_DURATION);
    setProgress(0);
    setIsPlaying(true);
  }, [moduleId, spec.audioSlug]);

  // Cleanup any blob URL on unmount
  useEffect(() => {
    return () => {
      if (localBlobUrlRef.current) {
        URL.revokeObjectURL(localBlobUrlRef.current);
      }
    };
  }, []);

  // Apply playbackRate & mute to <audio>
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = speed;
    el.muted = isMuted;
  }, [speed, isMuted, audioSrc]);

  // Sync play/pause with <audio> when ready
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !audioReady) return;
    if (isPlaying) {
      el.play().catch(() => {
        // Browser autoplay policy may pause audio until user clicks Play
        setIsPlaying(false);
      });
    } else {
      el.pause();
    }
  }, [isPlaying, audioReady]);

  // 60fps animation clock + timeline progress driver
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;

      if (isPlaying) {
        setClockSec((prev) => prev + dt * speed);
        const el = audioRef.current;
        if (audioReady && el && Number.isFinite(el.duration) && el.duration > 0) {
          setProgress(Math.min(1, el.currentTime / el.duration));
        } else {
          setProgress((prev) => {
            const next = prev + (dt * speed) / DEFAULT_VISUAL_DURATION;
            return next >= 1 ? 0 : next;
          });
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, audioReady]);

  const handleLocalFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localBlobUrlRef.current) {
      URL.revokeObjectURL(localBlobUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    localBlobUrlRef.current = url;
    setLocalFileName(file.name);
    setAudioReady(false);
    setProgress(0);
    setAudioSrc(url);
    setIsPlaying(true);
    e.target.value = '';
  };

  const handleSeekFraction = (frac: number) => {
    const clamped = Math.max(0, Math.min(0.999, frac));
    setProgress(clamped);
    const el = audioRef.current;
    if (audioReady && el && Number.isFinite(el.duration) && el.duration > 0) {
      el.currentTime = clamped * el.duration;
    }
  };

  const activeSceneIdx = Math.max(
    0,
    spec.scenes.findIndex((s) => progress >= s.startFrac && progress <= s.endFrac)
  );
  const activeScene = spec.scenes[activeSceneIdx] ?? spec.scenes[0];
  const sceneSpan = Math.max(0.01, activeScene.endFrac - activeScene.startFrac);
  const sceneProgress = Math.max(0, Math.min(1, (progress - activeScene.startFrac) / sceneSpan));

  const effectiveDuration = audioReady ? audioDuration : DEFAULT_VISUAL_DURATION;
  const elapsedSeconds = progress * effectiveDuration;

  return (
    <section
      aria-label="Animated visuals and podcast audio player"
      className="rounded-2xl border border-slate-300 bg-slate-900 p-4 text-slate-100 shadow-lg dark:border-slate-700 sm:p-5"
    >
      {/* Hidden <audio> element (on-demand load only when stage is open) */}
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (Number.isFinite(dur) && dur > 0) {
            setAudioDuration(dur);
            setAudioReady(true);
          }
        }}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setAudioReady(false);
          setAudioDuration(DEFAULT_VISUAL_DURATION);
        }}
      />

      {/* Top Header */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold tracking-wide text-sky-400 uppercase">
              Audio &amp; Animated Visuals
            </span>
            <span className="text-[11px] text-slate-400">
              {audioReady
                ? localFileName
                  ? `· Playing local file: ${localFileName}`
                  : `· Synced to ${spec.audioSlug}.mp3`
                : '· Interactive Visual Mode (attach NotebookLM audio anytime)'}
            </span>
          </div>
          <h3 className="truncate text-sm font-bold text-white sm:text-base">{topicTitle}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.m4a,.ogg"
            onChange={handleLocalFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:bg-slate-700 whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5 text-sky-400" />
            {localFileName ? 'Change Audio' : 'Attach Audio (.mp3 / .wav)'}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close animated explainer"
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 transition hover:bg-slate-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Live Optical Visual Stage */}
      <TopicAnimatorVisuals
        spec={spec}
        scene={activeScene}
        sceneIndex={activeSceneIdx}
        sceneProgress={sceneProgress}
        clockSec={clockSec}
      />

      {/* Transport & Scrubber Controls */}
      <div className="mt-3.5 space-y-3">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-500"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span className="ml-1.5">{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              handleSeekFraction(0);
              setIsPlaying(true);
            }}
            aria-label="Restart"
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-200 transition hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          {/* Timeline Scrubber */}
          <div className="flex min-w-[160px] flex-1 items-center gap-2.5">
            <span className="font-mono text-[11px] tabular-nums text-slate-300">
              {formatTime(elapsedSeconds)}
            </span>
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(progress * 1000)}
              onChange={(e) => handleSeekFraction(Number(e.target.value) / 1000)}
              aria-label="Playback timeline"
              className="h-2 flex-1 cursor-pointer accent-sky-500"
            />
            <span className="font-mono text-[11px] tabular-nums text-slate-400">
              {formatTime(effectiveDuration)}
            </span>
          </div>

          {/* Speed & Audio Controls */}
          <div className="flex items-center gap-1.5">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSpeed(opt)}
                className={`min-h-[36px] rounded-lg px-2 py-1 font-mono text-[11px] font-semibold transition ${
                  speed === opt
                    ? 'bg-sky-600 text-white'
                    : 'border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {opt}×
              </button>
            ))}

            {audioReady && (
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 transition hover:bg-slate-700"
              >
                {isMuted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-sky-400" />}
              </button>
            )}
          </div>
        </div>

        {/* 4 Scene Jump Chapters */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {spec.scenes.map((sc, idx) => {
            const active = idx === activeSceneIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  handleSeekFraction(sc.startFrac + 0.002);
                  setIsPlaying(true);
                }}
                className={`rounded-xl border px-3 py-2 text-left transition ${
                  active
                    ? 'border-sky-500 bg-sky-950/70 text-white'
                    : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="block font-mono text-[10px] font-semibold text-sky-400">
                  Scene {idx + 1} ·{' '}
                  {sc.kind === 'live-graph'
                    ? 'Live Graph'
                    : sc.kind === 'ray-sim'
                      ? 'Ray Animation'
                      : sc.kind === 'exam-spotlight'
                        ? 'Exam Trap'
                        : 'Concept Motion'}
                </span>
                <span className="mt-0.5 block truncate text-xs font-semibold">{sc.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

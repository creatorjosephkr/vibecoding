import { ChangeEvent, MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Film,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Sparkles,
  Upload,
  Volume2,
  VolumeX
} from 'lucide-react';

type StudioMode = 'voice' | 'logo';
type VoicePreset = 'neon' | 'sunset' | 'clean';
type LogoPreset = 'sweep' | 'geometric' | 'shutter';
type BuiltinSymbol = 'code' | 'spark' | 'coffee' | 'wave';

interface ScriptCue {
  start: number;
  end: number;
  text: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
}

interface LogoSamplePreset {
  id: string;
  label: string;
  brandName: string;
  brandSlogan: string;
  colorId: string;
  symbol: BuiltinSymbol;
  style: LogoPreset;
}

const SAMPLE_AUDIO_SRC = './audio/motion-sample-narration.mp3';
const SAMPLE_DURATION = 16.5;

const DEFAULT_SCRIPT_TEXT = `0.00 | 코드를 외우지 않아도 괜찮아요.
2.39 | 내 목소리와 아이디어를 입력하면,
4.72 | 글자가 음악처럼 살아 움직입니다!
7.23 | 클릭 한 번으로 스타일을 바꾸고,
9.64 | 나만의 브랜드 로고까지 멋지게 완성!
12.36 | 지금 바로 바이브 코딩 모션그래픽을 시작해 보세요.`;

const BRAND_COLORS = [
  { id: 'blue', label: '로열 블루', hex: '#2563eb', soft: '#60a5fa' },
  { id: 'violet', label: '바이올렛', hex: '#7c3aed', soft: '#c084fc' },
  { id: 'emerald', label: '에메랄드', hex: '#059669', soft: '#34d399' },
  { id: 'rose', label: '로즈 코랄', hex: '#e11d48', soft: '#fb7185' },
  { id: 'gold', label: '앰버 골드', hex: '#d97706', soft: '#fbbf24' }
];

const BUILTIN_SYMBOLS: { id: BuiltinSymbol; label: string }[] = [
  { id: 'code', label: '</> 코드' },
  { id: 'spark', label: '✦ 스파크' },
  { id: 'coffee', label: '☕ 커피' },
  { id: 'wave', label: '▶ 웨이브' }
];

const LOGO_SAMPLE_PRESETS: LogoSamplePreset[] = [
  {
    id: 'creator-joseph',
    label: '샘플 1 · CREATOR JOSEPH',
    brandName: 'CREATOR JOSEPH',
    brandSlogan: '아이디어가 앱이 되는 순간',
    colorId: 'blue',
    symbol: 'code',
    style: 'sweep'
  },
  {
    id: 'sorisoop',
    label: '샘플 2 · SORISOOP STUDIO',
    brandName: 'SORISOOP STUDIO',
    brandSlogan: 'AI로 피어나는 나만의 사운드',
    colorId: 'emerald',
    symbol: 'wave',
    style: 'geometric'
  },
  {
    id: 'vibe-lab',
    label: '샘플 3 · VIBE CODING LAB',
    brandName: 'VIBE CODING LAB',
    brandSlogan: '코드 대신 상상으로 만드는 세상',
    colorId: 'violet',
    symbol: 'spark',
    style: 'shutter'
  }
];

const CANVAS_W = 960;
const CANVAS_H = 540;
const LOGO_DURATION = 5.2;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeOutExpo(t: number): number {
  const c = clamp01(t);
  return c === 1 ? 1 : 1 - Math.pow(2, -10 * c);
}

function easeInCubic(t: number): number {
  const c = clamp01(t);
  return c * c * c;
}

function easeOutBack(t: number): number {
  const c = clamp01(t);
  const c1 = 1.95;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

function parseScriptToCues(rawText: string, totalDuration: number): ScriptCue[] {
  const lines = rawText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return [{ start: 0, end: Math.max(totalDuration, 5), text: '텍스트를 입력하면 음성에 맞춰 날아옵니다!' }];
  }

  const parsedTimed: { start: number; text: string }[] = [];
  let allTimed = true;
  for (const line of lines) {
    const match = line.match(/^(\d+(?:\.\d+)?)\s*\|\s*(.+)$/);
    if (match) {
      parsedTimed.push({ start: parseFloat(match[1]), text: match[2].trim() });
    } else {
      allTimed = false;
      break;
    }
  }

  const safeDur = Math.max(totalDuration || SAMPLE_DURATION, 4);

  if (allTimed && parsedTimed.length > 0) {
    parsedTimed.sort((a, b) => a.start - b.start);
    return parsedTimed.map((item, idx) => ({
      start: item.start,
      end: idx < parsedTimed.length - 1 ? parsedTimed[idx + 1].start : safeDur,
      text: item.text
    }));
  }

  const step = safeDur / lines.length;
  return lines.map((text, idx) => ({
    start: Number((idx * step).toFixed(2)),
    end: Number(((idx + 1) * step).toFixed(2)),
    text: text.replace(/^\d+(?:\.\d+)?\s*\|\s*/, '')
  }));
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawBuiltinSymbol(
  ctx: CanvasRenderingContext2D,
  symbol: BuiltinSymbol,
  cx: number,
  cy: number,
  size: number,
  accentHex: string,
  accentSoft: string
) {
  ctx.save();
  ctx.translate(cx, cy);

  const box = size;
  const grad = ctx.createLinearGradient(-box / 2, -box / 2, box / 2, box / 2);
  grad.addColorStop(0, accentHex);
  grad.addColorStop(1, accentSoft);

  drawRoundedRect(ctx, -box / 2, -box / 2, box, box, box * 0.24);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = Math.max(4, box * 0.075);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const u = box * 0.26;
  if (symbol === 'code') {
    ctx.beginPath();
    ctx.moveTo(-u * 0.45, -u * 0.65);
    ctx.lineTo(-u * 1.1, 0);
    ctx.lineTo(-u * 0.45, u * 0.65);
    ctx.moveTo(u * 0.45, -u * 0.65);
    ctx.lineTo(u * 1.1, 0);
    ctx.lineTo(u * 0.45, u * 0.65);
    ctx.moveTo(u * 0.16, -u * 0.85);
    ctx.lineTo(-u * 0.16, u * 0.85);
    ctx.stroke();
  } else if (symbol === 'spark') {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4 - Math.PI / 2;
      const rad = i % 2 === 0 ? u * 1.18 : u * 0.36;
      const px = Math.cos(angle) * rad;
      const py = Math.sin(angle) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (symbol === 'coffee') {
    ctx.beginPath();
    ctx.ellipse(0, 0, u * 0.8, u * 1.08, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = Math.max(3, box * 0.06);
    ctx.beginPath();
    ctx.moveTo(-u * 0.22, -u * 0.78);
    ctx.quadraticCurveTo(u * 0.26, 0, -u * 0.16, u * 0.78);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-u * 0.55, -u * 0.78);
    ctx.lineTo(u * 0.85, 0);
    ctx.lineTo(-u * 0.55, u * 0.78);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

interface PositionedWord {
  word: string;
  x: number;
  y: number;
  width: number;
  fontSize: number;
  isHero: boolean;
  index: number;
}

function layoutKineticWords(
  ctx: CanvasRenderingContext2D,
  text: string
): PositionedWord[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  // Choose one "hero" punch word per phrase (last word or word with exclamation)
  const heroIdx =
    words.findIndex((w) => w.includes('!') || w.includes('모션그래픽') || w.includes('완성')) >= 0
      ? words.findIndex((w) => w.includes('!') || w.includes('모션그래픽') || w.includes('완성'))
      : words.length - 1;

  const baseSize = words.length >= 6 ? 48 : 56;
  const heroSize = Math.round(baseSize * 1.32);

  // Measure each word
  const measured = words.map((word, idx) => {
    const isHero = idx === heroIdx;
    const fontSize = isHero ? heroSize : baseSize;
    ctx.font = `900 ${fontSize}px Pretendard, -apple-system, sans-serif`;
    const width = ctx.measureText(word).width + (isHero ? 26 : 6);
    return { word, fontSize, width, isHero, index: idx };
  });

  // Pack into balanced centered rows (maxWidth 800px)
  const maxRowW = 800;
  const gapX = 24;
  const rows: typeof measured[] = [];
  let currentRow: typeof measured = [];
  let rowW = 0;

  for (const item of measured) {
    const nextW = currentRow.length === 0 ? item.width : rowW + gapX + item.width;
    if (currentRow.length > 0 && (nextW > maxRowW || currentRow.length >= 3)) {
      rows.push(currentRow);
      currentRow = [item];
      rowW = item.width;
    } else {
      currentRow.push(item);
      rowW = nextW;
    }
  }
  if (currentRow.length > 0) rows.push(currentRow);

  const rowHeights = rows.map((r) => Math.max(...r.map((w) => w.fontSize)) * 1.35);
  const totalH = rowHeights.reduce((a, b) => a + b, 0);
  let cursorY = (CANVAS_H - 34) / 2 - totalH / 2;

  const placed: PositionedWord[] = [];
  rows.forEach((row, rIdx) => {
    const rh = rowHeights[rIdx];
    const totalRowW =
      row.reduce((acc, w) => acc + w.width, 0) + gapX * Math.max(0, row.length - 1);
    let cursorX = CANVAS_W / 2 - totalRowW / 2;
    for (const item of row) {
      placed.push({
        ...item,
        x: cursorX + item.width / 2,
        y: cursorY + rh / 2
      });
      cursorX += item.width + gapX;
    }
    cursorY += rh;
  });

  return placed;
}

export function MotionGraphicsPlayground({ mode = 'voice' }: { mode?: StudioMode }) {
  // Mode 1: Dynamic Kinetic Voice + Text state
  const [voicePreset, setVoicePreset] = useState<VoicePreset>('neon');
  const [scriptText, setScriptText] = useState(DEFAULT_SCRIPT_TEXT);
  const [audioSrc, setAudioSrc] = useState(SAMPLE_AUDIO_SRC);
  const [audioLabel, setAudioLabel] = useState('기본 예시 음성 (Yuna · 16.5초)');
  const [audioDuration, setAudioDuration] = useState(SAMPLE_DURATION);
  const [currentTime, setCurrentTime] = useState(0);
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);

  // Mode 2: Brand Logo Reveal state (starts auto-playing sample loop!)
  const [activeSampleId, setActiveSampleId] = useState<string>('creator-joseph');
  const [logoPreset, setLogoPreset] = useState<LogoPreset>('sweep');
  const [brandName, setBrandName] = useState('CREATOR JOSEPH');
  const [brandSlogan, setBrandSlogan] = useState('아이디어가 앱이 되는 순간');
  const [brandColorId, setBrandColorId] = useState('blue');
  const [builtinSymbol, setBuiltinSymbol] = useState<BuiltinSymbol>('code');
  const [logoSfxEnabled, setLogoSfxEnabled] = useState(true);
  const [logoAutoLoop, setLogoAutoLoop] = useState(true);
  const [customLogoName, setCustomLogoName] = useState<string | null>(null);
  const [isLogoPlaying, setIsLogoPlaying] = useState(true);

  // Recording & feedback state
  const [isRecording, setIsRecording] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const recordAudioDestRef = useRef<MediaStreamAudioDestinationNode | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const customAudioUrlRef = useRef<string | null>(null);
  const customLogoImgRef = useRef<HTMLImageElement | null>(null);

  // Dynamic motion state refs (never trigger React rerenders per frame)
  const particlesRef = useRef<Particle[]>([]);
  const shockwavesRef = useRef<Shockwave[]>([]);
  const lastSceneIdxRef = useRef<number>(-1);
  const prevSceneTextRef = useRef<string>('');
  const sceneEnteredAtRef = useRef<number>(0);
  const demoStartTsRef = useRef<number>(performance.now());
  const logoStartTsRef = useRef<number>(performance.now());
  const logoTimeRef = useRef<number>(0);
  const logoImpactBurstDoneRef = useRef<boolean>(false);

  const cues = useMemo(
    () => parseScriptToCues(scriptText, audioDuration),
    [scriptText, audioDuration]
  );

  const selectedBrandColor =
    BRAND_COLORS.find((c) => c.id === brandColorId) ?? BRAND_COLORS[0];

  const ensureAudioGraph = useCallback(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.72;

      const dest = ctx.createMediaStreamDestination();
      const source = ctx.createMediaElementSource(audioEl);
      source.connect(analyser);
      analyser.connect(ctx.destination);
      analyser.connect(dest);

      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceNodeRef.current = source;
      recordAudioDestRef.current = dest;
    }

    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
  }, []);

  const playLogoIntroSound = useCallback(() => {
    if (!logoSfxEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
        recordAudioDestRef.current = audioCtxRef.current.createMediaStreamDestination();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.24, now);
      master.connect(ctx.destination);
      if (recordAudioDestRef.current) {
        master.connect(recordAudioDestRef.current);
      }

      // Rising shimmer whoosh (0.0s -> 0.9s)
      const oscSweep = ctx.createOscillator();
      const sweepGain = ctx.createGain();
      oscSweep.type = 'sine';
      oscSweep.frequency.setValueAtTime(140, now);
      oscSweep.frequency.exponentialRampToValueAtTime(560, now + 0.85);
      sweepGain.gain.setValueAtTime(0.001, now);
      sweepGain.gain.linearRampToValueAtTime(0.3, now + 0.45);
      sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
      oscSweep.connect(sweepGain);
      sweepGain.connect(master);
      oscSweep.start(now);
      oscSweep.stop(now + 1.0);

      // Deep sub impact + warm chord chime at logo impact (~0.85s)
      const sub = ctx.createOscillator();
      const subG = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(135, now + 0.82);
      sub.frequency.exponentialRampToValueAtTime(48, now + 1.25);
      subG.gain.setValueAtTime(0.001, now + 0.82);
      subG.gain.linearRampToValueAtTime(0.42, now + 0.85);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
      sub.connect(subG);
      subG.connect(master);
      sub.start(now + 0.82);
      sub.stop(now + 1.35);

      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        const start = now + 0.88 + idx * 0.085;
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.001, start);
        g.gain.linearRampToValueAtTime(0.24, start + 0.035);
        g.gain.exponentialRampToValueAtTime(0.001, start + 1.65);
        osc.connect(g);
        g.connect(master);
        osc.start(start);
        osc.stop(start + 1.7);
      });
    } catch {
      // ignore Web Audio block
    }
  }, [logoSfxEnabled]);

  const stopRecordingIfActive = useCallback(() => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
    setIsRecording(false);
  }, []);

  useEffect(() => {
    return () => {
      if (customAudioUrlRef.current) {
        URL.revokeObjectURL(customAudioUrlRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const spawnBurst = useCallback((x: number, y: number, count: number, palette: string[]) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 6.8;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.0,
        size: 3.5 + Math.random() * 6,
        life: 0,
        maxLife: 28 + Math.random() * 26,
        color: palette[i % palette.length]
      });
    }
    if (particlesRef.current.length > 220) {
      particlesRef.current.splice(0, particlesRef.current.length - 220);
    }
  }, []);

  const spawnShockwave = useCallback((x: number, y: number, maxRadius: number, color: string) => {
    shockwavesRef.current.push({
      x,
      y,
      radius: 16,
      maxRadius,
      life: 0,
      maxLife: 26,
      color
    });
    if (shockwavesRef.current.length > 8) {
      shockwavesRef.current.shift();
    }
  }, []);

  const handleCanvasClick = (e: MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
    const palette =
      mode === 'voice'
        ? voicePreset === 'neon'
          ? ['#38bdf8', '#a855f7', '#f472b6', '#fde047']
          : voicePreset === 'sunset'
          ? ['#f97316', '#ec4899', '#facc15', '#ffffff']
          : ['#2563eb', '#06b6d4', '#6366f1', '#10b981']
        : [selectedBrandColor.hex, selectedBrandColor.soft, '#fde047', '#ffffff'];
    spawnBurst(x, y, 22, palette);
    spawnShockwave(x, y, 160, palette[0]);
  };

  // Main 60fps animation engine
  useEffect(() => {
    let rafId = 0;
    const freqData = new Uint8Array(64);
    let lastTimeUiSync = 0;

    const getPalette = (preset: VoicePreset) =>
      preset === 'neon'
        ? ['#38bdf8', '#c084fc', '#f472b6', '#fde047']
        : preset === 'sunset'
        ? ['#ea580c', '#db2777', '#f59e0b', '#fb7185']
        : ['#2563eb', '#0ea5e9', '#6366f1', '#10b981'];

    const drawVoiceFrame = (ctx: CanvasRenderingContext2D, nowMs: number) => {
      const audioEl = audioRef.current;
      const totalDur = Math.max(audioDuration, 4);
      // When paused, run a live silent kinetic demo loop so users immediately see flying/pushing motion!
      const t = isVoicePlaying
        ? audioEl?.currentTime ?? 0
        : (((nowMs - demoStartTsRef.current) / 1000) % totalDur);

      if (nowMs - lastTimeUiSync > 120) {
        lastTimeUiSync = nowMs;
        setCurrentTime(isVoicePlaying ? t : 0);
      }

      let energy = 0;
      let bass = 0;
      if (analyserRef.current && isVoicePlaying) {
        analyserRef.current.getByteFrequencyData(freqData);
        let sum = 0;
        for (let i = 0; i < 32; i++) sum += freqData[i];
        energy = sum / (32 * 255);
        bass = (freqData[0] + freqData[1] + freqData[2] + freqData[3]) / (4 * 255);
      } else {
        // Energetic synthetic beat pulse for the silent live preview
        const beat = Math.pow(Math.abs(Math.sin(nowMs * 0.0052)), 3);
        for (let i = 0; i < 32; i++) {
          freqData[i] = Math.round(
            38 + beat * 115 + Math.sin(nowMs * 0.008 + i * 0.55) * 42
          );
        }
        energy = 0.25 + beat * 0.35;
        bass = 0.22 + beat * 0.48;
      }

      // Active cue lookup
      let activeIdx = cues.findIndex((c) => t >= c.start && t < c.end);
      if (activeIdx === -1) {
        activeIdx = t >= (cues[cues.length - 1]?.start ?? 0) ? cues.length - 1 : 0;
      }
      const cue = cues[activeIdx] ?? cues[0];
      const cueElapsed = Math.max(0, t - cue.start);

      // Detect scene transition -> trigger shove-out + shockwave + particles!
      const palette = getPalette(voicePreset);
      if (lastSceneIdxRef.current !== activeIdx) {
        if (lastSceneIdxRef.current >= 0 && cues[lastSceneIdxRef.current]) {
          prevSceneTextRef.current = cues[lastSceneIdxRef.current].text;
        } else {
          prevSceneTextRef.current = '';
        }
        lastSceneIdxRef.current = activeIdx;
        sceneEnteredAtRef.current = nowMs;
        spawnBurst(CANVAS_W / 2, CANVAS_H / 2 - 10, 26, palette);
        spawnShockwave(CANVAS_W / 2, CANVAS_H / 2 - 10, 320, palette[activeIdx % palette.length]);
      }

      const sinceEnterSec = (nowMs - sceneEnteredAtRef.current) / 1000;
      const isDark = voicePreset === 'neon';

      // Camera shake on scene impact (decays rapidly over 0.32s)
      const shakeAmt = sinceEnterSec < 0.32 ? (1 - sinceEnterSec / 0.32) * 14 : bass > 0.65 ? (bass - 0.65) * 12 : 0;
      const shakeX = (Math.random() - 0.5) * shakeAmt;
      const shakeY = (Math.random() - 0.5) * shakeAmt;

      // Dynamic background
      if (voicePreset === 'neon') {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#090d1f');
        bg.addColorStop(0.5, '#172554');
        bg.addColorStop(1, '#3b0764');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Moving reactive neon plasma orbs
        const ox1 = 220 + Math.sin(nowMs * 0.0018) * 120;
        const oy1 = 150 + Math.cos(nowMs * 0.0015) * 60;
        const g1 = ctx.createRadialGradient(ox1, oy1, 10, ox1, oy1, 180 + bass * 170);
        g1.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
        g1.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        const ox2 = 740 + Math.cos(nowMs * 0.0016) * 110;
        const oy2 = 380 + Math.sin(nowMs * 0.002) * 60;
        const g2 = ctx.createRadialGradient(ox2, oy2, 10, ox2, oy2, 190 + energy * 165);
        g2.addColorStop(0, 'rgba(232, 121, 249, 0.42)');
        g2.addColorStop(1, 'rgba(232, 121, 249, 0)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      } else if (voicePreset === 'sunset') {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#fff7ed');
        bg.addColorStop(0.5, '#ffedd5');
        bg.addColorStop(1, '#fce7f3');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        ctx.fillStyle = 'rgba(249, 115, 22, 0.2)';
        ctx.beginPath();
        ctx.arc(140 + Math.sin(nowMs * 0.002) * 40, 420, 125 + bass * 85, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(236, 72, 153, 0.17)';
        ctx.beginPath();
        ctx.arc(820 + Math.cos(nowMs * 0.002) * 40, 120, 115 + energy * 95, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#ffffff');
        bg.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        ctx.fillStyle = 'rgba(37, 99, 235, 0.09)';
        ctx.beginPath();
        ctx.arc(780, 110, 150 + bass * 90, 0, Math.PI * 2);
        ctx.fill();
      }

      // Kinetic diagonal speed lines streaking across background
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(125, 211, 252, 0.16)' : 'rgba(37, 99, 235, 0.12)';
      ctx.lineWidth = 2.5;
      const lineSpeed = (nowMs * (0.45 + energy * 0.9)) % 1400;
      for (let i = 0; i < 8; i++) {
        const ly = 55 + i * 64;
        const lx = ((lineSpeed + i * 210) % 1400) - 240;
        const len = 90 + energy * 180;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + len, ly - 16);
        ctx.stroke();
      }
      ctx.restore();

      // Background giant kinetic ghost typography drifting fast
      ctx.save();
      ctx.font = '900 130px Pretendard, -apple-system, sans-serif';
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.04)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const ghostX = CANVAS_W / 2 + Math.sin(nowMs * 0.0014 + activeIdx) * 140;
      ctx.fillText(cue.text, ghostX, CANVAS_H / 2 + 10);
      ctx.restore();

      // Bottom audio-reactive equalizer bars
      const barCount = 34;
      const barW = 14;
      const gap = 9;
      const totalBarW = barCount * (barW + gap) - gap;
      const barStartX = (CANVAS_W - totalBarW) / 2;
      for (let i = 0; i < barCount; i++) {
        const val = freqData[i % 32] / 255;
        const h = 8 + val * 84;
        const bx = barStartX + i * (barW + gap);
        const barGrad = ctx.createLinearGradient(bx, CANVAS_H - 22 - h, bx, CANVAS_H - 22);
        barGrad.addColorStop(0, palette[0]);
        barGrad.addColorStop(1, palette[1]);
        ctx.fillStyle = barGrad;
        ctx.globalAlpha = isDark ? 0.85 : 0.42;
        drawRoundedRect(ctx, bx, CANVAS_H - 22 - h, barW, h, 7);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Apply dynamic camera transform (shake + subtle alternating tilt + progressive zoom)
      ctx.save();
      const camZoom = 0.96 + Math.min(0.11, cueElapsed * 0.042) + bass * 0.04;
      const camTilt = (activeIdx % 2 === 0 ? -1 : 1) * 0.032 * (1 - clamp01(sinceEnterSec / 1.4));
      ctx.translate(CANVAS_W / 2 + shakeX, CANVAS_H / 2 + shakeY);
      ctx.rotate(camTilt);
      ctx.scale(camZoom, camZoom);
      ctx.translate(-CANVAS_W / 2, -CANVAS_H / 2);

      // 1) PREVIOUS SCENE GETTING SHOVED / PUSHED OUT OFF SCREEN! (0.0s -> 0.48s)
      const shoveDuration = 0.48;
      if (prevSceneTextRef.current && sinceEnterSec < shoveDuration) {
        const p = easeInCubic(sinceEnterSec / shoveDuration);
        const pushDir = activeIdx % 3; // 0: shoved far left, 1: shoved far right, 2: launched upward
        const pushX = pushDir === 0 ? -p * 1050 : pushDir === 1 ? p * 1050 : 0;
        const pushY = pushDir === 2 ? -p * 620 : p * 90;
        const pushRot = pushDir === 0 ? -p * 0.32 : pushDir === 1 ? p * 0.32 : p * 0.2;
        const prevWords = layoutKineticWords(ctx, prevSceneTextRef.current);

        ctx.save();
        ctx.translate(CANVAS_W / 2 + pushX, CANVAS_H / 2 + pushY);
        ctx.rotate(pushRot);
        ctx.scale(1 - p * 0.35, 1 - p * 0.35);
        ctx.translate(-CANVAS_W / 2, -CANVAS_H / 2);
        ctx.globalAlpha = Math.max(0, 1 - p * 1.15);

        for (const pw of prevWords) {
          ctx.font = `900 ${pw.fontSize}px Pretendard, -apple-system, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
          ctx.fillText(pw.word, pw.x, pw.y);
        }
        ctx.restore();
      }

      // 2) CURRENT SCENE: STAGGERED WORDS FLYING IN, SLAMMING, AND GROWING HUGE!
      const words = layoutKineticWords(ctx, cue.text);
      const staggerInterval = Math.min(0.16, 0.52 / Math.max(1, words.length));

      words.forEach((w) => {
        const wordStart = w.index * staggerInterval;
        const wt = (sinceEnterSec - wordStart) / 0.36;
        if (wt < 0) return;

        const enterEase = easeOutBack(clamp01(wt));
        const slideEase = easeOutExpo(clamp01(wt));
        const modeKind = (activeIdx * 2 + w.index) % 5;

        let dx = 0;
        let dy = 0;
        let scale = 1;
        let rot = 0;
        let skewX = 0;

        if (modeKind === 0) {
          // Whip in violently from far left
          dx = (1 - slideEase) * -820;
          skewX = (1 - slideEase) * -0.45;
          scale = 0.85 + enterEase * 0.15;
        } else if (modeKind === 1) {
          // Whip in violently from far right
          dx = (1 - slideEase) * 820;
          skewX = (1 - slideEase) * 0.45;
          scale = 0.85 + enterEase * 0.15;
        } else if (modeKind === 2) {
          // Giant Zoom-Slam from camera lens
          scale = 3.2 - slideEase * 2.2;
          rot = (1 - slideEase) * -0.22;
        } else if (modeKind === 3) {
          // Sky drop slam
          dy = (1 - enterEase) * -460;
          scale = 0.7 + enterEase * 0.3;
        } else {
          // Bottom rocket pop
          dy = (1 - enterEase) * 440;
          rot = (1 - slideEase) * 0.16;
          scale = 0.65 + enterEase * 0.35;
        }

        // Hero word swells dynamically on voice bass & breathes energetically
        const heroPulse = w.isHero
          ? 1 + bass * 0.22 + Math.sin(nowMs * 0.01) * 0.035
          : 1 + bass * 0.06;

        ctx.save();
        ctx.translate(w.x + dx, w.y + dy);
        ctx.rotate(rot);
        ctx.transform(1, 0, skewX, 1, 0, 0);
        ctx.scale(scale * heroPulse, scale * heroPulse);
        ctx.globalAlpha = clamp01(wt * 2.4);

        ctx.font = `900 ${w.fontSize}px Pretendard, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Punchy kinetic pill highlight behind hero word
        if (w.isHero) {
          const padX = 20;
          const boxW = w.width + padX * 0.4;
          const boxH = w.fontSize * 1.18;
          const pillGrad = ctx.createLinearGradient(-boxW / 2, -boxH / 2, boxW / 2, boxH / 2);
          pillGrad.addColorStop(0, palette[0]);
          pillGrad.addColorStop(1, palette[1]);
          ctx.fillStyle = pillGrad;
          ctx.shadowColor = `${palette[0]}99`;
          ctx.shadowBlur = 24 + bass * 20;
          drawRoundedRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, 18);
          ctx.fill();
          ctx.shadowBlur = 0;

          ctx.fillStyle = '#ffffff';
          ctx.fillText(w.word, 0, 2);
        } else {
          if (isDark) {
            ctx.shadowColor = 'rgba(56, 189, 248, 0.7)';
            ctx.shadowBlur = 16;
            ctx.fillStyle = '#ffffff';
          } else if (voicePreset === 'sunset') {
            ctx.fillStyle = '#431407';
          } else {
            ctx.fillStyle = '#0f172a';
          }
          ctx.fillText(w.word, 0, 0);
        }
        ctx.restore();
      });

      ctx.restore(); // end camera transform

      // Top HUD badge (scene counter + live preview / synced indicator)
      ctx.save();
      const hudText = isVoicePlaying
        ? `🔊 SYNC LIVE · SCENE ${String(activeIdx + 1).padStart(2, '0')} / ${String(cues.length).padStart(2, '0')}`
        : `⚡ 모션 미리보기 · 아래 [예시 음성으로 재생]을 눌러 소리까지 확인하세요`;
      ctx.font = '700 15px Pretendard, -apple-system, sans-serif';
      const hudW = ctx.measureText(hudText).width + 30;
      drawRoundedRect(ctx, 28, 24, hudW, 34, 17);
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.88)';
      ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.45)' : 'rgba(37,99,235,0.28)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e40af';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(hudText, 43, 41);
      ctx.restore();

      // Timeline progress bar
      const ratio = totalDur > 0 ? clamp01(t / totalDur) : 0;
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.1)';
      ctx.fillRect(0, CANVAS_H - 8, CANVAS_W, 8);
      ctx.fillStyle = palette[0];
      ctx.fillRect(0, CANVAS_H - 8, CANVAS_W * ratio, 8);
    };

    const drawLogoFrame = (ctx: CanvasRenderingContext2D, nowMs: number) => {
      let t = logoTimeRef.current;
      if (isLogoPlaying) {
        const elapsed = (nowMs - logoStartTsRef.current) / 1000;
        if (elapsed >= LOGO_DURATION) {
          if (isRecording) {
            t = LOGO_DURATION;
            logoTimeRef.current = LOGO_DURATION;
            setIsLogoPlaying(false);
            stopRecordingIfActive();
          } else if (logoAutoLoop) {
            logoStartTsRef.current = nowMs;
            logoImpactBurstDoneRef.current = false;
            t = 0;
            logoTimeRef.current = 0;
          } else {
            t = LOGO_DURATION;
            logoTimeRef.current = LOGO_DURATION;
            setIsLogoPlaying(false);
          }
        } else {
          t = elapsed;
          logoTimeRef.current = elapsed;
        }
      }

      const accent = selectedBrandColor.hex;
      const accentSoft = selectedBrandColor.soft;
      const title = brandName.trim() || 'YOUR BRAND';
      const slogan = brandSlogan.trim() || '당신의 브랜드 슬로건';
      const isDark = logoPreset !== 'geometric';

      // Trigger impact burst once per loop at 0.85s
      if (t >= 0.85 && !logoImpactBurstDoneRef.current) {
        logoImpactBurstDoneRef.current = true;
        spawnBurst(CANVAS_W / 2, CANVAS_H / 2 - 62, 28, [accent, accentSoft, '#fde047', '#ffffff']);
        spawnShockwave(CANVAS_W / 2, CANVAS_H / 2 - 62, 240, accentSoft);
      }

      // Background
      if (logoPreset === 'sweep') {
        const bg = ctx.createRadialGradient(
          CANVAS_W / 2,
          CANVAS_H / 2 - 20,
          30,
          CANVAS_W / 2,
          CANVAS_H / 2,
          640
        );
        bg.addColorStop(0, '#1e293b');
        bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        const haloP = easeOutCubic(t / 1.2);
        const halo = ctx.createRadialGradient(
          CANVAS_W / 2,
          CANVAS_H / 2 - 58,
          10,
          CANVAS_W / 2,
          CANVAS_H / 2 - 58,
          290 * haloP
        );
        halo.addColorStop(0, `${accent}66`);
        halo.addColorStop(1, `${accent}00`);
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      } else if (logoPreset === 'geometric') {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#ffffff');
        bg.addColorStop(1, '#eef2ff');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        const ringP = easeOutExpo(t / 1.15);
        ctx.save();
        ctx.translate(CANVAS_W / 2, CANVAS_H / 2 - 62);
        ctx.rotate(t * 0.45);
        ctx.strokeStyle = `${accent}38`;
        ctx.lineWidth = 3.5;
        ctx.setLineDash([28, 16]);
        ctx.beginPath();
        ctx.arc(0, 0, 230 - ringP * 135, 0, Math.PI * 2);
        ctx.stroke();

        ctx.rotate(-t * 0.9);
        ctx.strokeStyle = `${accentSoft}66`;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([16, 12]);
        ctx.beginPath();
        ctx.arc(0, 0, 155 - ringP * 72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#0f172a');
        bg.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      }

      // Phase 0: Orbiting energy comets converging to logo center (0.0s -> 0.95s)
      if (t < 1.0) {
        const p = easeOutCubic(t / 0.9);
        for (let i = 0; i < 6; i++) {
          const baseAngle = (i * Math.PI) / 3 + t * 3.4;
          const dist = (1 - p) * 260;
          const cx = CANVAS_W / 2 + Math.cos(baseAngle) * dist;
          const cy = CANVAS_H / 2 - 62 + Math.sin(baseAngle) * dist;
          ctx.save();
          ctx.fillStyle = i % 2 === 0 ? accentSoft : '#ffffff';
          ctx.shadowColor = accent;
          ctx.shadowBlur = 16;
          ctx.globalAlpha = 1 - p * 0.7;
          ctx.beginPath();
          ctx.arc(cx, cy, 5 + (1 - p) * 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Phase 1: Logo Emblem slam & float (0.72s -> 1.45s)
      const logoRaw = clamp01((t - 0.72) / 0.65);
      const logoP = easeOutBack(logoRaw);
      const logoFloat = t > 1.4 ? Math.sin((t - 1.4) * 2.4) * 4 : 0;
      const logoY = CANVAS_H / 2 - 68 + logoFloat;
      const logoSize = 118;

      if (logoRaw > 0) {
        ctx.save();
        ctx.translate(CANVAS_W / 2, logoY);
        if (logoPreset === 'shutter') {
          const slideY = (1 - easeOutExpo(logoRaw)) * 68;
          ctx.translate(0, slideY);
          ctx.scale(0.85 + logoP * 0.15, 0.85 + logoP * 0.15);
        } else {
          ctx.scale(logoP, logoP);
          ctx.rotate((1 - easeOutExpo(logoRaw)) * -0.25);
        }
        ctx.globalAlpha = clamp01(logoRaw * 2.2);

        if (customLogoImgRef.current && customLogoImgRef.current.complete) {
          drawRoundedRect(ctx, -logoSize / 2, -logoSize / 2, logoSize, logoSize, 26);
          ctx.save();
          ctx.clip();
          ctx.drawImage(
            customLogoImgRef.current,
            -logoSize / 2,
            -logoSize / 2,
            logoSize,
            logoSize
          );
          ctx.restore();
        } else {
          drawBuiltinSymbol(ctx, builtinSymbol, 0, 0, logoSize, accent, accentSoft);
        }
        ctx.restore();
      }

      // Shutter horizontal laser divider
      if (logoPreset === 'shutter') {
        const lineP = easeOutExpo(clamp01(t / 0.85));
        const lineW = 540 * lineP;
        const lineGrad = ctx.createLinearGradient(
          CANVAS_W / 2 - lineW / 2,
          0,
          CANVAS_W / 2 + lineW / 2,
          0
        );
        lineGrad.addColorStop(0, `${accent}00`);
        lineGrad.addColorStop(0.5, accentSoft);
        lineGrad.addColorStop(1, `${accent}00`);
        ctx.fillStyle = lineGrad;
        ctx.fillRect(CANVAS_W / 2 - lineW / 2, CANVAS_H / 2 + 12, lineW, 3);
      }

      // Phase 2: Letter-by-letter kinetic brand name reveal (1.15s -> 2.45s)
      const chars = Array.from(title);
      const fontSize = title.length > 16 ? 44 : 56;
      ctx.save();
      ctx.font = `900 ${fontSize}px Pretendard, -apple-system, sans-serif`;
      const extraTrack = (1 - easeOutCubic(clamp01((t - 1.15) / 1.1))) * 10;
      const charWidths = chars.map((ch) => ctx.measureText(ch).width + extraTrack);
      const totalTitleW = charWidths.reduce((a, b) => a + b, 0);
      let cx = CANVAS_W / 2 - totalTitleW / 2;

      chars.forEach((ch, idx) => {
        const charDelay = 1.12 + idx * 0.045;
        const cp = clamp01((t - charDelay) / 0.42);
        const charW = charWidths[idx];
        if (cp > 0) {
          const e = easeOutBack(cp);
          const cy = CANVAS_H / 2 + 56 + (1 - easeOutExpo(cp)) * 46;
          ctx.save();
          ctx.translate(cx + charW / 2, cy);
          ctx.scale(0.6 + e * 0.4, 0.6 + e * 0.4);
          ctx.globalAlpha = clamp01(cp * 2.2);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
          if (isDark) {
            ctx.shadowColor = `${accent}99`;
            ctx.shadowBlur = 18;
          }
          ctx.fillText(ch, 0, 0);
          ctx.restore();
        }
        cx += charW;
      });
      ctx.restore();

      // Accent divider bar expanding from center
      if (logoPreset !== 'shutter') {
        const divP = easeOutExpo(clamp01((t - 1.75) / 0.7));
        const divW = 220 * divP;
        const divGrad = ctx.createLinearGradient(
          CANVAS_W / 2 - divW / 2,
          0,
          CANVAS_W / 2 + divW / 2,
          0
        );
        divGrad.addColorStop(0, accent);
        divGrad.addColorStop(1, accentSoft);
        ctx.fillStyle = divGrad;
        drawRoundedRect(ctx, CANVAS_W / 2 - divW / 2, CANVAS_H / 2 + 96, divW, 4, 2);
        ctx.fill();
      }

      // Phase 3: Slogan glide-up (2.15s -> 3.15s)
      const sloganP = easeOutExpo(clamp01((t - 2.15) / 0.75));
      if (sloganP > 0) {
        ctx.save();
        ctx.font = '700 24px Pretendard, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.globalAlpha = sloganP;
        ctx.fillStyle = isDark ? '#e2e8f0' : '#475569';
        ctx.fillText(slogan, CANVAS_W / 2, CANVAS_H / 2 + 132 + (1 - sloganP) * 26);
        ctx.restore();
      }

      // Dramatic diagonal metallic Light Sweep across logo & title (2.1s -> 3.25s)
      if (t >= 2.05 && t <= 3.3) {
        const sweepP = (t - 2.05) / 1.25;
        const sx = -200 + sweepP * (CANVAS_W + 400);
        ctx.save();
        const sheen = ctx.createLinearGradient(sx - 100, 0, sx + 100, 0);
        sheen.addColorStop(0, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.5, isDark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.65)');
        sheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.beginPath();
        ctx.moveTo(sx - 80, 0);
        ctx.lineTo(sx + 80, 0);
        ctx.lineTo(sx - 45, CANVAS_H);
        ctx.lineTo(sx - 205, CANVAS_H);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Top sample label pill
      ctx.save();
      const badge = `✦ BRAND INTRO SAMPLE · ${t.toFixed(1)}s / ${LOGO_DURATION.toFixed(1)}s`;
      ctx.font = '700 14px Pretendard, -apple-system, sans-serif';
      const bw = ctx.measureText(badge).width + 28;
      drawRoundedRect(ctx, 28, 24, bw, 32, 16);
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.9)';
      ctx.fill();
      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e40af';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(badge, 42, 40);
      ctx.restore();

      // Timeline bar
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.1)';
      ctx.fillRect(0, CANVAS_H - 8, CANVAS_W, 8);
      ctx.fillStyle = accent;
      ctx.fillRect(0, CANVAS_H - 8, CANVAS_W * clamp01(t / LOGO_DURATION), 8);
    };

    const drawEffects = (ctx: CanvasRenderingContext2D) => {
      // Shockwaves
      const waves = shockwavesRef.current;
      for (let i = waves.length - 1; i >= 0; i--) {
        const sw = waves[i];
        sw.life += 1;
        const p = sw.life / sw.maxLife;
        if (p >= 1) {
          waves.splice(i, 1);
          continue;
        }
        const r = sw.radius + easeOutExpo(p) * (sw.maxRadius - sw.radius);
        ctx.save();
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = (1 - p) * 6;
        ctx.globalAlpha = (1 - p) * 0.7;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Particles
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy += 0.11;
        p.life += 1;
        const alpha = 1 - p.life / p.maxLife;
        if (alpha <= 0) {
          list.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const render = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          if (mode === 'voice') {
            drawVoiceFrame(ctx, nowMs);
          } else {
            drawLogoFrame(ctx, nowMs);
          }
          drawEffects(ctx);
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    audioDuration,
    brandName,
    brandSlogan,
    builtinSymbol,
    cues,
    isLogoPlaying,
    isRecording,
    isVoicePlaying,
    logoAutoLoop,
    logoPreset,
    mode,
    selectedBrandColor.hex,
    selectedBrandColor.soft,
    spawnBurst,
    spawnShockwave,
    stopRecordingIfActive,
    voicePreset
  ]);

  const handleToggleVoicePlay = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    ensureAudioGraph();
    if (audioEl.paused) {
      if (audioEl.currentTime >= audioDuration - 0.1) {
        audioEl.currentTime = 0;
      }
      lastSceneIdxRef.current = -1;
      prevSceneTextRef.current = '';
      try {
        await audioEl.play();
        setIsVoicePlaying(true);
        setStatusMessage(null);
      } catch {
        setStatusMessage('브라우저 오디오 재생이 차단되었습니다. 다시 한 번 재생 버튼을 눌러주세요.');
      }
    } else {
      audioEl.pause();
      setIsVoicePlaying(false);
    }
  };

  const handleRestartVoice = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    ensureAudioGraph();
    audioEl.currentTime = 0;
    lastSceneIdxRef.current = -1;
    prevSceneTextRef.current = '';
    try {
      await audioEl.play();
      setIsVoicePlaying(true);
    } catch {
      setIsVoicePlaying(false);
    }
  };

  const handleUploadAudio = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customAudioUrlRef.current) {
      URL.revokeObjectURL(customAudioUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    customAudioUrlRef.current = url;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsVoicePlaying(false);
    setAudioSrc(url);
    setAudioLabel(`내 음성: ${file.name}`);
    setStatusMessage(`"${file.name}" 음성이 연결되었습니다. 아래 대본을 수정한 뒤 재생해 보세요!`);
  };

  const handleResetSampleAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsVoicePlaying(false);
    setAudioSrc(SAMPLE_AUDIO_SRC);
    setAudioLabel('기본 예시 음성 (Yuna · 16.5초)');
    setScriptText(DEFAULT_SCRIPT_TEXT);
    setStatusMessage('기본 예시 음성과 대본으로 복원했습니다.');
  };

  const handleApplyLogoSample = (sample: LogoSamplePreset) => {
    customLogoImgRef.current = null;
    setCustomLogoName(null);
    setActiveSampleId(sample.id);
    setBrandName(sample.brandName);
    setBrandSlogan(sample.brandSlogan);
    setBrandColorId(sample.colorId);
    setBuiltinSymbol(sample.symbol);
    setLogoPreset(sample.style);
    logoStartTsRef.current = performance.now();
    logoTimeRef.current = 0;
    logoImpactBurstDoneRef.current = false;
    setIsLogoPlaying(true);
  };

  const handleUploadLogo = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        customLogoImgRef.current = img;
        setCustomLogoName(file.name);
        setActiveSampleId('custom');
        handlePlayLogoWithSound();
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleClearCustomLogo = () => {
    customLogoImgRef.current = null;
    setCustomLogoName(null);
  };

  const handlePlayLogoWithSound = () => {
    logoStartTsRef.current = performance.now();
    logoTimeRef.current = 0;
    logoImpactBurstDoneRef.current = false;
    setIsLogoPlaying(true);
    playLogoIntroSound();
  };

  const handleRecordVideo = async () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined') {
      setStatusMessage(
        '이 브라우저에서는 영상 녹화(MediaRecorder)를 지원하지 않습니다. 크롬/엣지 브라우저를 권장합니다.'
      );
      return;
    }

    if (isRecording) {
      stopRecordingIfActive();
      return;
    }

    try {
      const canvasStream = canvas.captureStream(30);
      if (mode === 'voice') {
        ensureAudioGraph();
      } else if (logoSfxEnabled) {
        playLogoIntroSound();
      }

      const combinedTracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
      if (recordAudioDestRef.current) {
        combinedTracks.push(...recordAudioDestRef.current.stream.getAudioTracks());
      }
      const combinedStream = new MediaStream(combinedTracks);

      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? 'video/webm;codecs=vp9,opus'
        : MediaRecorder.isTypeSupported('video/webm')
        ? 'video/webm'
        : '';

      const recorder = mimeType
        ? new MediaRecorder(combinedStream, { mimeType })
        : new MediaRecorder(combinedStream);

      recordedChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) recordedChunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download =
          mode === 'voice' ? 'vibe-kinetic-typography.webm' : 'vibe-logo-reveal.webm';
        a.click();
        URL.revokeObjectURL(url);
        setIsRecording(false);
        setStatusMessage('모션그래픽 영상(.webm) 파일이 다운로드되었습니다!');
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setStatusMessage('녹화 중입니다... 재생이 끝나면 자동으로 .webm 파일이 저장됩니다.');

      if (mode === 'voice') {
        const audioEl = audioRef.current;
        if (audioEl) {
          audioEl.currentTime = 0;
          lastSceneIdxRef.current = -1;
          prevSceneTextRef.current = '';
          await audioEl.play();
          setIsVoicePlaying(true);
        }
      } else {
        logoStartTsRef.current = performance.now();
        logoTimeRef.current = 0;
        logoImpactBurstDoneRef.current = false;
        setIsLogoPlaying(true);
      }
    } catch {
      setIsRecording(false);
      setStatusMessage('영상 녹화를 시작하지 못했습니다. 재생 버튼을 먼저 한 번 누른 뒤 다시 시도해 보세요.');
    }
  };

  return (
    <div className="widget-card motion-studio-card">
      <div className="widget-header">
        <div className="widget-title">
          <Film size={20} color="#2563eb" />
          <span>
            {mode === 'voice'
              ? '예시 1 스튜디오 · 다이나믹 음성 연동 텍스트 모션그래픽'
              : '예시 2 샘플 스튜디오 · 회사 이름 & 로고 인트로 모션그래픽'}
          </span>
        </div>
        <span className="widget-badge">
          {mode === 'voice' ? '단어 비행 · 확대 · 밀어내기' : '5초 샘플 자동 재생 · 커스텀 가능'}
        </span>
      </div>

      <div className="motion-stage-wrap">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="motion-canvas"
          onClick={handleCanvasClick}
          title="화면을 클릭하면 충격파와 파티클이 터집니다!"
        />
        <div className="motion-stage-hint">
          <Sparkles size={14} />
          <span>
            {mode === 'voice'
              ? '화면이 실시간으로 미리 움직이고 있습니다! 아래 [예시 음성으로 재생]을 누르면 음성에 딱 맞춰 터지고, 캔버스를 클릭하면 파티클이 솟아납니다.'
              : '샘플 브랜드 로고 인트로가 자동 재생 중입니다! 아래 샘플 버튼을 바꿔보거나 내 회사 이름·로고를 직접 넣어보세요.'}
          </span>
        </div>
      </div>

      {mode === 'voice' && (
        <audio
          ref={audioRef}
          src={audioSrc}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setAudioDuration(d);
          }}
          onEnded={() => {
            setIsVoicePlaying(false);
            stopRecordingIfActive();
          }}
        />
      )}

      {statusMessage && <div className="motion-status-bar">{statusMessage}</div>}

      {mode === 'voice' ? (
        <div className="motion-controls-panel">
          <div className="motion-action-row">
            <button type="button" className="btn-primary" onClick={handleToggleVoicePlay}>
              {isVoicePlaying ? <Pause size={16} /> : <Play size={16} />}
              <span>{isVoicePlaying ? '일시정지' : '예시 음성으로 재생'}</span>
            </button>
            <button type="button" className="btn-secondary" onClick={handleRestartVoice}>
              <RotateCcw size={15} />
              <span>처음부터</span>
            </button>
            <button
              type="button"
              className={`btn-secondary ${isRecording ? 'is-recording' : ''}`}
              onClick={handleRecordVideo}
            >
              <Film size={15} />
              <span>{isRecording ? '녹화 중지·저장' : '영상(.webm) 녹화 저장'}</span>
            </button>
            <a
              href={SAMPLE_AUDIO_SRC}
              download="motion-sample-narration.mp3"
              className="btn-secondary motion-download-link"
            >
              <Download size={15} />
              <span>예시 음성(.mp3) 다운</span>
            </a>
          </div>

          <div className="motion-meta-row">
            <span>
              현재 오디오: <strong>{audioLabel}</strong> ({currentTime.toFixed(1)}s /{' '}
              {audioDuration.toFixed(1)}s)
            </span>
            <div className="motion-upload-group">
              <label className="copy-btn motion-upload-label">
                <Upload size={14} />
                <span>내 음성 파일 올리기</span>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleUploadAudio}
                  style={{ display: 'none' }}
                />
              </label>
              {audioSrc !== SAMPLE_AUDIO_SRC && (
                <button type="button" className="copy-btn" onClick={handleResetSampleAudio}>
                  기본 음성 복원
                </button>
              )}
            </div>
          </div>

          <div className="motion-option-block">
            <div className="motion-option-label">모션 스타일 선택</div>
            <div className="tab-row">
              {[
                { id: 'neon' as const, label: '네온 키네틱 팝' },
                { id: 'sunset' as const, label: '선셋 매거진 타이포' },
                { id: 'clean' as const, label: '클린 스튜디오' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tab-btn ${voicePreset === item.id ? 'is-active' : ''}`}
                  onClick={() => setVoicePreset(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="motion-option-block">
            <label htmlFor="motion-script-input" className="motion-option-label">
              음성 대본 텍스트 (<code>초 | 문장</code> 또는 줄바꿈만 입력하면 자동 타이밍 배분)
            </label>
            <textarea
              id="motion-script-input"
              className="motion-script-textarea"
              rows={6}
              value={scriptText}
              onChange={(e) => setScriptText(e.target.value)}
            />
          </div>
        </div>
      ) : (
        <div className="motion-controls-panel">
          <div className="motion-option-block">
            <div className="motion-option-label">샘플 모션그래픽 바로 보기 (클릭해 비교해 보세요)</div>
            <div className="tab-row">
              {LOGO_SAMPLE_PRESETS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  className={`tab-btn ${activeSampleId === sample.id ? 'is-active' : ''}`}
                  onClick={() => handleApplyLogoSample(sample)}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <div className="motion-action-row">
            <button type="button" className="btn-primary" onClick={handlePlayLogoWithSound}>
              <Play size={16} />
              <span>소리 켜고 5초 인트로 재생</span>
            </button>
            <button
              type="button"
              className={`btn-secondary ${isRecording ? 'is-recording' : ''}`}
              onClick={handleRecordVideo}
            >
              <Film size={15} />
              <span>{isRecording ? '녹화 중지·저장' : '5초 영상(.webm) 녹화 저장'}</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setLogoAutoLoop((prev) => !prev)}
            >
              <Repeat size={15} />
              <span>자동 반복 {logoAutoLoop ? 'ON' : 'OFF'}</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setLogoSfxEnabled((prev) => !prev)}
            >
              {logoSfxEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>효과음 {logoSfxEnabled ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          <div className="motion-form-grid">
            <div className="motion-option-block">
              <label htmlFor="motion-brand-name" className="motion-option-label">
                회사 / 브랜드 이름
              </label>
              <input
                id="motion-brand-name"
                type="text"
                className="motion-text-input"
                value={brandName}
                onChange={(e) => {
                  setBrandName(e.target.value);
                  setActiveSampleId('custom');
                }}
                placeholder="예: CREATOR JOSEPH"
              />
            </div>

            <div className="motion-option-block">
              <label htmlFor="motion-brand-slogan" className="motion-option-label">
                한 줄 슬로건
              </label>
              <input
                id="motion-brand-slogan"
                type="text"
                className="motion-text-input"
                value={brandSlogan}
                onChange={(e) => {
                  setBrandSlogan(e.target.value);
                  setActiveSampleId('custom');
                }}
                placeholder="예: 아이디어가 앱이 되는 순간"
              />
            </div>
          </div>

          <div className="motion-option-block">
            <div className="motion-option-label">연출 스타일</div>
            <div className="tab-row">
              {[
                { id: 'sweep' as const, label: '라이트 스윕 글로우' },
                { id: 'geometric' as const, label: '기하학 조립 팝' },
                { id: 'shutter' as const, label: '시네마틱 셔터 라인' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tab-btn ${logoPreset === item.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setLogoPreset(item.id);
                    logoStartTsRef.current = performance.now();
                    logoTimeRef.current = 0;
                    logoImpactBurstDoneRef.current = false;
                    setIsLogoPlaying(true);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="motion-form-grid">
            <div className="motion-option-block">
              <div className="motion-option-label">브랜드 컬러</div>
              <div className="motion-color-row">
                {BRAND_COLORS.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    className={`motion-color-chip ${brandColorId === color.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setBrandColorId(color.id);
                      setActiveSampleId('custom');
                    }}
                  >
                    <span className="motion-color-dot" style={{ background: color.hex }} />
                    <span>{color.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="motion-option-block">
              <div className="motion-option-label">로고 심볼 또는 내 이미지</div>
              <div className="motion-color-row">
                {BUILTIN_SYMBOLS.map((sym) => (
                  <button
                    key={sym.id}
                    type="button"
                    className={`motion-color-chip ${
                      !customLogoName && builtinSymbol === sym.id ? 'is-active' : ''
                    }`}
                    onClick={() => {
                      handleClearCustomLogo();
                      setBuiltinSymbol(sym.id);
                      setActiveSampleId('custom');
                    }}
                  >
                    {sym.label}
                  </button>
                ))}
                <label className="copy-btn motion-upload-label">
                  <Upload size={14} />
                  <span>{customLogoName ? '로고 변경' : 'PNG/SVG 올리기'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadLogo}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

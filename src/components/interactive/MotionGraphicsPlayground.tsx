import { ChangeEvent, MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Film,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Upload,
  Volume2,
  VolumeX
} from 'lucide-react';

type StudioTab = 'voice-typo' | 'logo-reveal';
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

const CANVAS_W = 960;
const CANVAS_H = 540;
const LOGO_DURATION = 5.0;

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function easeOutBack(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

function parseScriptToCues(rawText: string, totalDuration: number): ScriptCue[] {
  const lines = rawText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return [{ start: 0, end: Math.max(totalDuration, 5), text: '텍스트를 입력하면 음성에 맞춰 움직입니다!' }];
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

function wrapKoreanWords(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [text];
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
      const rad = i % 2 === 0 ? u * 1.15 : u * 0.38;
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

export function MotionGraphicsPlayground() {
  const [activeTab, setActiveTab] = useState<StudioTab>('voice-typo');

  // Tab 1: Voice + Text Kinetic Typography state
  const [voicePreset, setVoicePreset] = useState<VoicePreset>('neon');
  const [scriptText, setScriptText] = useState(DEFAULT_SCRIPT_TEXT);
  const [audioSrc, setAudioSrc] = useState(SAMPLE_AUDIO_SRC);
  const [audioLabel, setAudioLabel] = useState('기본 예시 음성 (Yuna · 16.5초)');
  const [audioDuration, setAudioDuration] = useState(SAMPLE_DURATION);
  const [currentTime, setCurrentTime] = useState(0);
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);

  // Tab 2: Brand Logo Reveal state
  const [logoPreset, setLogoPreset] = useState<LogoPreset>('sweep');
  const [brandName, setBrandName] = useState('CREATOR JOSEPH');
  const [brandSlogan, setBrandSlogan] = useState('아이디어가 앱이 되는 순간');
  const [brandColorId, setBrandColorId] = useState('blue');
  const [builtinSymbol, setBuiltinSymbol] = useState<BuiltinSymbol>('code');
  const [logoSfxEnabled, setLogoSfxEnabled] = useState(true);
  const [customLogoName, setCustomLogoName] = useState<string | null>(null);
  const [logoTime, setLogoTime] = useState(2.6);
  const [isLogoPlaying, setIsLogoPlaying] = useState(false);

  // Recording state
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
  const particlesRef = useRef<Particle[]>([]);
  const logoStartTsRef = useRef<number>(0);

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
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.78;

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
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
      master.gain.setValueAtTime(0.22, now);
      master.connect(ctx.destination);
      if (recordAudioDestRef.current) {
        master.connect(recordAudioDestRef.current);
      }

      // Soft rising shimmer whoosh (0.0s -> 1.1s)
      const oscSweep = ctx.createOscillator();
      const sweepGain = ctx.createGain();
      oscSweep.type = 'sine';
      oscSweep.frequency.setValueAtTime(160, now);
      oscSweep.frequency.exponentialRampToValueAtTime(520, now + 0.95);
      sweepGain.gain.setValueAtTime(0.001, now);
      sweepGain.gain.linearRampToValueAtTime(0.28, now + 0.5);
      sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);
      oscSweep.connect(sweepGain);
      sweepGain.connect(master);
      oscSweep.start(now);
      oscSweep.stop(now + 1.2);

      // Clean warm chord chime at logo impact (1.1s & 1.35s)
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        const start = now + 1.05 + idx * 0.09;
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.001, start);
        g.gain.linearRampToValueAtTime(0.24, start + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, start + 1.6);
        osc.connect(g);
        g.connect(master);
        osc.start(start);
        osc.stop(start + 1.65);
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

  // Cleanup URLs & audio on unmount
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

  // Stop playback when switching tabs
  useEffect(() => {
    if (activeTab === 'logo-reveal' && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsVoicePlaying(false);
    }
    if (activeTab === 'voice-typo') {
      setIsLogoPlaying(false);
    }
    stopRecordingIfActive();
  }, [activeTab, stopRecordingIfActive]);

  const spawnBurst = useCallback((x: number, y: number, count: number, palette: string[]) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 4.5;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 3 + Math.random() * 5,
        life: 0,
        maxLife: 32 + Math.random() * 28,
        color: palette[i % palette.length]
      });
    }
    if (particlesRef.current.length > 160) {
      particlesRef.current.splice(0, particlesRef.current.length - 160);
    }
  }, []);

  const handleCanvasClick = (e: MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
    const palette =
      activeTab === 'voice-typo'
        ? voicePreset === 'neon'
          ? ['#38bdf8', '#a855f7', '#f472b6', '#fde047']
          : voicePreset === 'sunset'
          ? ['#f97316', '#ec4899', '#facc15', '#ffffff']
          : ['#2563eb', '#06b6d4', '#6366f1', '#10b981']
        : [selectedBrandColor.hex, selectedBrandColor.soft, '#fde047', '#ffffff'];
    spawnBurst(x, y, 18, palette);
  };

  // Main 60fps animation loop for both tabs
  useEffect(() => {
    let rafId = 0;
    const freqData = new Uint8Array(64);

    const drawVoiceFrame = (ctx: CanvasRenderingContext2D, nowMs: number) => {
      const audioEl = audioRef.current;
      const t = audioEl ? audioEl.currentTime : 0;
      setCurrentTime(t);

      let energy = 0;
      let bass = 0;
      if (analyserRef.current && isVoicePlaying) {
        analyserRef.current.getByteFrequencyData(freqData);
        let sum = 0;
        for (let i = 0; i < 32; i++) sum += freqData[i];
        energy = sum / (32 * 255);
        bass = (freqData[0] + freqData[1] + freqData[2] + freqData[3]) / (4 * 255);
      } else {
        // Gentle idle pulse so preview always looks alive
        for (let i = 0; i < 32; i++) {
          freqData[i] = Math.round(
            26 + Math.sin(nowMs * 0.003 + i * 0.45) * 16 + Math.cos(nowMs * 0.002 + i) * 10
          );
        }
        energy = 0.14 + Math.sin(nowMs * 0.0025) * 0.05;
        bass = 0.12;
      }

      // Find active cue
      let activeIdx = cues.findIndex((c) => t >= c.start && t < c.end);
      if (activeIdx === -1) {
        activeIdx = t >= (cues[cues.length - 1]?.start ?? 0) ? cues.length - 1 : 0;
      }
      const cue = cues[activeIdx] ?? cues[0];
      const cueDuration = Math.max(0.4, cue.end - cue.start);
      const localProgress = isVoicePlaying
        ? Math.max(0, Math.min(1, (t - cue.start) / cueDuration))
        : 0.65;

      // Background by preset
      if (voicePreset === 'neon') {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#0b1120');
        bg.addColorStop(0.55, '#172554');
        bg.addColorStop(1, '#2e1065');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Audio-reactive glowing orbs
        const orb1R = 160 + bass * 130;
        const g1 = ctx.createRadialGradient(200, 140, 10, 200, 140, orb1R);
        g1.addColorStop(0, 'rgba(56, 189, 248, 0.38)');
        g1.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        const orb2R = 180 + energy * 140;
        const g2 = ctx.createRadialGradient(770, 390, 10, 770, 390, orb2R);
        g2.addColorStop(0, 'rgba(192, 132, 252, 0.36)');
        g2.addColorStop(1, 'rgba(192, 132, 252, 0)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Reactive bottom equalizer bars
        const barCount = 32;
        const barW = 14;
        const gap = 10;
        const totalW = barCount * (barW + gap) - gap;
        const startX = (CANVAS_W - totalW) / 2;
        for (let i = 0; i < barCount; i++) {
          const val = freqData[i] / 255;
          const h = 10 + val * 96;
          const x = startX + i * (barW + gap);
          const barGrad = ctx.createLinearGradient(x, CANVAS_H - 36 - h, x, CANVAS_H - 36);
          barGrad.addColorStop(0, '#38bdf8');
          barGrad.addColorStop(1, '#a855f7');
          ctx.fillStyle = barGrad;
          drawRoundedRect(ctx, x, CANVAS_H - 36 - h, barW, h, 7);
          ctx.fill();
        }
      } else if (voicePreset === 'sunset') {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#fff7ed');
        bg.addColorStop(0.5, '#ffedd5');
        bg.addColorStop(1, '#fce7f3');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Bold floating editorial circles
        ctx.save();
        ctx.fillStyle = 'rgba(249, 115, 22, 0.16)';
        ctx.beginPath();
        ctx.arc(150, 420, 120 + bass * 60, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(236, 72, 153, 0.14)';
        ctx.beginPath();
        ctx.arc(820, 120, 110 + energy * 75, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Graphic rhythm wave ribbon
        ctx.save();
        ctx.strokeStyle = 'rgba(234, 88, 12, 0.35)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 0; x <= CANVAS_W; x += 18) {
          const idx = Math.floor((x / CANVAS_W) * 31);
          const amp = (freqData[idx] / 255) * 44;
          const y = CANVAS_H - 72 + Math.sin(x * 0.025 + nowMs * 0.005) * (10 + amp);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      } else {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#ffffff');
        bg.addColorStop(1, '#eff6ff');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Subtle grid dots
        ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
        for (let gx = 48; gx < CANVAS_W; gx += 48) {
          for (let gy = 48; gy < CANVAS_H; gy += 48) {
            ctx.beginPath();
            ctx.arc(gx, gy, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Smooth wave curves
        ctx.save();
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.26)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 0; x <= CANVAS_W; x += 14) {
          const idx = Math.floor((x / CANVAS_W) * 31);
          const amp = (freqData[idx] / 255) * 52;
          const y = CANVAS_H - 76 + Math.sin(x * 0.02 + nowMs * 0.0045) * (8 + amp);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Top status pill
      const isDark = voicePreset === 'neon';
      ctx.save();
      const pillText = `SCENE ${String(activeIdx + 1).padStart(2, '0')} / ${String(cues.length).padStart(2, '0')}`;
      ctx.font = '700 16px Pretendard, -apple-system, sans-serif';
      const pillW = ctx.measureText(pillText).width + 32;
      drawRoundedRect(ctx, 42, 34, pillW, 34, 17);
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(37,99,235,0.1)';
      ctx.fill();
      ctx.fillStyle = isDark ? '#e0f2fe' : voicePreset === 'sunset' ? '#c2410c' : '#1d4ed8';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(pillText, 58, 51);
      ctx.restore();

      // Dynamic Kinetic Typography rendering
      ctx.save();
      const fontSize = cue.text.length > 22 ? 44 : 52;
      ctx.font = `800 ${fontSize}px Pretendard, -apple-system, sans-serif`;
      const lines = wrapKoreanWords(ctx, cue.text, CANVAS_W - 140);
      const lineHeight = fontSize * 1.38;
      const blockHeight = lines.length * lineHeight;
      const startY = (CANVAS_H - 46) / 2 - blockHeight / 2 + lineHeight / 2;

      const enterT = easeOutBack(Math.min(1, localProgress / 0.24));
      const exitT = localProgress > 0.88 ? 1 - (localProgress - 0.88) / 0.12 : 1;
      const scalePulse = 1 + bass * 0.085;

      ctx.translate(CANVAS_W / 2, startY + (lines.length - 1) * (lineHeight / 2));
      ctx.scale(enterT * scalePulse, enterT * scalePulse);
      ctx.globalAlpha = Math.max(0, Math.min(1, exitT));

      if (voicePreset === 'sunset') {
        const slideOffset = (1 - easeOutCubic(Math.min(1, localProgress / 0.22))) * 46;
        ctx.translate(slideOffset, 0);
      }

      lines.forEach((line, lIdx) => {
        const ly = (lIdx - (lines.length - 1) / 2) * lineHeight;
        const measured = ctx.measureText(line).width;

        // Highlight accent bar behind last/active line
        if (voicePreset === 'sunset') {
          ctx.fillStyle = 'rgba(251, 146, 60, 0.28)';
          drawRoundedRect(ctx, -measured / 2 - 12, ly + fontSize * 0.12, measured + 24, 16, 8);
          ctx.fill();
        } else if (voicePreset === 'clean' && lIdx === lines.length - 1) {
          ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
          drawRoundedRect(ctx, -measured / 2 - 14, ly + fontSize * 0.15, measured + 28, 14, 7);
          ctx.fill();
        }

        if (isDark) {
          ctx.shadowColor = 'rgba(56, 189, 248, 0.65)';
          ctx.shadowBlur = 18 + bass * 18;
          ctx.fillStyle = '#ffffff';
        } else if (voicePreset === 'sunset') {
          ctx.shadowColor = 'transparent';
          ctx.fillStyle = '#431407';
        } else {
          ctx.shadowColor = 'transparent';
          ctx.fillStyle = '#0f172a';
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(line, 0, ly);
      });
      ctx.restore();

      // Overall timeline progress bar at very bottom
      const ratio = audioDuration > 0 ? Math.min(1, t / audioDuration) : 0;
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.1)';
      ctx.fillRect(0, CANVAS_H - 8, CANVAS_W, 8);
      ctx.fillStyle =
        voicePreset === 'neon' ? '#38bdf8' : voicePreset === 'sunset' ? '#ea580c' : '#2563eb';
      ctx.fillRect(0, CANVAS_H - 8, CANVAS_W * ratio, 8);
    };

    const drawLogoFrame = (ctx: CanvasRenderingContext2D, nowMs: number) => {
      let t = logoTime;
      if (isLogoPlaying) {
        const elapsed = (nowMs - logoStartTsRef.current) / 1000;
        if (elapsed >= LOGO_DURATION) {
          t = LOGO_DURATION;
          setLogoTime(LOGO_DURATION);
          setIsLogoPlaying(false);
          stopRecordingIfActive();
        } else {
          t = elapsed;
          setLogoTime(elapsed);
        }
      }

      const accent = selectedBrandColor.hex;
      const accentSoft = selectedBrandColor.soft;
      const title = brandName.trim() || 'YOUR BRAND';
      const slogan = brandSlogan.trim() || '당신의 브랜드 슬로건';

      // Background
      if (logoPreset === 'sweep') {
        const bg = ctx.createRadialGradient(CANVAS_W / 2, CANVAS_H / 2, 40, CANVAS_W / 2, CANVAS_H / 2, 620);
        bg.addColorStop(0, '#1e293b');
        bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Ambient glow behind logo
        const haloP = easeOutCubic(t / 1.3);
        const halo = ctx.createRadialGradient(
          CANVAS_W / 2,
          CANVAS_H / 2 - 42,
          10,
          CANVAS_W / 2,
          CANVAS_H / 2 - 42,
          260 * haloP
        );
        halo.addColorStop(0, `${accent}55`);
        halo.addColorStop(1, `${accent}00`);
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      } else if (logoPreset === 'geometric') {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#ffffff');
        bg.addColorStop(1, '#f1f5f9');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Geometric converging rings
        const ringP = easeOutCubic(t / 1.4);
        ctx.save();
        ctx.translate(CANVAS_W / 2, CANVAS_H / 2 - 52);
        ctx.strokeStyle = `${accent}33`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 210 - ringP * 115, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `${accentSoft}55`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 145 - ringP * 68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else {
        const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
        bg.addColorStop(0, '#0f172a');
        bg.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      }

      const isDark = logoPreset !== 'geometric';

      // Phase 1: Logo Emblem (0.0s -> 1.4s)
      const logoP = easeOutBack(Math.min(1, t / 1.25));
      const logoY = logoPreset === 'shutter' ? CANVAS_H / 2 - 68 : CANVAS_H / 2 - 62;
      const logoSize = 112;

      ctx.save();
      ctx.translate(CANVAS_W / 2, logoY);
      if (logoPreset === 'shutter') {
        const slideY = (1 - easeOutCubic(Math.min(1, (t - 0.35) / 0.9))) * 44;
        ctx.translate(0, slideY);
        ctx.globalAlpha = easeOutCubic(Math.min(1, (t - 0.3) / 0.8));
      } else {
        ctx.scale(logoP, logoP);
        ctx.globalAlpha = Math.min(1, t / 0.45);
      }

      if (customLogoImgRef.current && customLogoImgRef.current.complete) {
        drawRoundedRect(ctx, -logoSize / 2, -logoSize / 2, logoSize, logoSize, 24);
        ctx.save();
        ctx.clip();
        ctx.drawImage(customLogoImgRef.current, -logoSize / 2, -logoSize / 2, logoSize, logoSize);
        ctx.restore();
      } else {
        drawBuiltinSymbol(ctx, builtinSymbol, 0, 0, logoSize, accent, accentSoft);
      }
      ctx.restore();

      // Shutter horizontal line (shutter preset)
      if (logoPreset === 'shutter') {
        const lineP = easeOutCubic(Math.min(1, t / 0.9));
        const lineW = 460 * lineP;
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

      // Phase 2: Brand Name (1.1s -> 2.6s)
      const titleRaw = Math.max(0, Math.min(1, (t - 1.05) / 1.0));
      const titleEase = easeOutCubic(titleRaw);
      ctx.save();
      ctx.font = `900 ${title.length > 16 ? 44 : 56}px Pretendard, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = titleEase;
      ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
      const titleY = CANVAS_H / 2 + 56 + (1 - titleEase) * 28;
      if (isDark) {
        ctx.shadowColor = `${accent}88`;
        ctx.shadowBlur = 18;
      }
      ctx.fillText(title, CANVAS_W / 2, titleY);
      ctx.restore();

      // Accent divider bar (1.8s -> 2.7s)
      if (logoPreset !== 'shutter') {
        const divP = easeOutCubic(Math.max(0, Math.min(1, (t - 1.75) / 0.75)));
        const divW = 180 * divP;
        ctx.fillStyle = accent;
        drawRoundedRect(ctx, CANVAS_W / 2 - divW / 2, CANVAS_H / 2 + 96, divW, 4, 2);
        ctx.fill();
      }

      // Phase 3: Slogan (2.2s -> 3.4s)
      const sloganEase = easeOutCubic(Math.max(0, Math.min(1, (t - 2.15) / 0.85)));
      ctx.save();
      ctx.font = '600 24px Pretendard, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = sloganEase;
      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.fillText(slogan, CANVAS_W / 2, CANVAS_H / 2 + 132 + (1 - sloganEase) * 18);
      ctx.restore();

      // Dramatic diagonal Light Sweep sheen (1.85s -> 3.0s)
      if (logoPreset === 'sweep' && t >= 1.85 && t <= 3.1) {
        const sweepP = (t - 1.85) / 1.25;
        const sx = -180 + sweepP * (CANVAS_W + 360);
        ctx.save();
        const sheen = ctx.createLinearGradient(sx - 90, 0, sx + 90, 0);
        sheen.addColorStop(0, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.5, 'rgba(255,255,255,0.22)');
        sheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.beginPath();
        ctx.moveTo(sx - 70, 0);
        ctx.lineTo(sx + 70, 0);
        ctx.lineTo(sx - 40, CANVAS_H);
        ctx.lineTo(sx - 180, CANVAS_H);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Progress indicator
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.1)';
      ctx.fillRect(0, CANVAS_H - 8, CANVAS_W, 8);
      ctx.fillStyle = accent;
      ctx.fillRect(0, CANVAS_H - 8, CANVAS_W * Math.min(1, t / LOGO_DURATION), 8);
    };

    const drawParticles = (ctx: CanvasRenderingContext2D) => {
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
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
          if (activeTab === 'voice-typo') {
            drawVoiceFrame(ctx, nowMs);
          } else {
            drawLogoFrame(ctx, nowMs);
          }
          drawParticles(ctx);
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    activeTab,
    audioDuration,
    brandName,
    brandSlogan,
    builtinSymbol,
    cues,
    isLogoPlaying,
    isVoicePlaying,
    logoPreset,
    logoTime,
    selectedBrandColor.hex,
    selectedBrandColor.soft,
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

  const handleUploadLogo = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        customLogoImgRef.current = img;
        setCustomLogoName(file.name);
        handlePlayLogo();
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleClearCustomLogo = () => {
    customLogoImgRef.current = null;
    setCustomLogoName(null);
  };

  const handlePlayLogo = () => {
    logoStartTsRef.current = performance.now();
    setLogoTime(0);
    setIsLogoPlaying(true);
    playLogoIntroSound();
    spawnBurst(CANVAS_W / 2, CANVAS_H / 2 - 40, 20, [
      selectedBrandColor.hex,
      selectedBrandColor.soft,
      '#ffffff'
    ]);
  };

  const handleRecordVideo = async () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined') {
      setStatusMessage('이 브라우저에서는 영상 녹화(MediaRecorder)를 지원하지 않습니다. 크롬/엣지 브라우저를 권장합니다.');
      return;
    }

    if (isRecording) {
      stopRecordingIfActive();
      return;
    }

    try {
      const canvasStream = canvas.captureStream(30);
      if (activeTab === 'voice-typo') {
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
          activeTab === 'voice-typo' ? 'vibe-kinetic-typography.webm' : 'vibe-logo-reveal.webm';
        a.click();
        URL.revokeObjectURL(url);
        setIsRecording(false);
        setStatusMessage('모션그래픽 영상(.webm) 파일이 다운로드되었습니다!');
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setStatusMessage('녹화 중입니다... 재생이 끝나면 자동으로 .webm 파일이 저장됩니다.');

      if (activeTab === 'voice-typo') {
        const audioEl = audioRef.current;
        if (audioEl) {
          audioEl.currentTime = 0;
          await audioEl.play();
          setIsVoicePlaying(true);
        }
      } else {
        logoStartTsRef.current = performance.now();
        setLogoTime(0);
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
          <span>바이브 코딩 모션그래픽 스튜디오 (직접 체험)</span>
        </div>
        <span className="widget-badge">16:9 HD · 캔버스 클릭 인터랙션</span>
      </div>

      <div className="tab-row" role="tablist" aria-label="모션그래픽 예시 선택">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'voice-typo' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('voice-typo')}
        >
          예시 1 · 음성 연동 텍스트 모션그래픽
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'logo-reveal' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('logo-reveal')}
        >
          예시 2 · 회사 이름 & 로고 리빌
        </button>
      </div>

      <div className="motion-stage-wrap">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="motion-canvas"
          onClick={handleCanvasClick}
          title="화면을 클릭하면 인터랙티브 파티클이 터집니다!"
        />
        <div className="motion-stage-hint">
          <Sparkles size={14} />
          <span>캔버스 화면을 클릭해 보세요 — 인터랙티브 파티클이 음성과 함께 반응합니다!</span>
        </div>
      </div>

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

      {statusMessage && <div className="motion-status-bar">{statusMessage}</div>}

      {activeTab === 'voice-typo' ? (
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
          <div className="motion-action-row">
            <button type="button" className="btn-primary" onClick={handlePlayLogo}>
              <Play size={16} />
              <span>5초 로고 인트로 재생</span>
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
              onClick={() => setLogoSfxEnabled((prev) => !prev)}
            >
              {logoSfxEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>인트로 효과음 {logoSfxEnabled ? 'ON' : 'OFF'}</span>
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
                onChange={(e) => setBrandName(e.target.value)}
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
                onChange={(e) => setBrandSlogan(e.target.value)}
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
                    setLogoTime(0);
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
                    onClick={() => setBrandColorId(color.id)}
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

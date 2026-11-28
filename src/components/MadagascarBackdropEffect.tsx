import React, { useEffect, useRef } from 'react';

export type MadagascarBackdropVariant =
  | 'discovery'
  | 'explorer'
  | 'invest'
  | 'other'
  | 'connect'
  | 'dossiers'
  | 'simulator'
  | 'help'
  | 'auth';

export const MADAGASCAR_SECTION_BG: Record<MadagascarBackdropVariant, string> = {
  discovery: 'bg-gradient-to-br from-[#0b1711] via-[#131c17] to-[#24120b]',
  explorer: 'bg-gradient-to-br from-[#09121a] via-[#131a21] to-[#26140a]',
  invest: 'bg-gradient-to-br from-[#061811] via-[#0c2118] to-[#19180e]',
  other: 'bg-gradient-to-br from-[#1f100b] via-[#1b1513] to-[#0b1b14]',
  connect: 'bg-gradient-to-br from-[#0b1615] via-[#121a20] to-[#21130f]',
  dossiers: 'bg-gradient-to-br from-[#0e151d] via-[#111c19] to-[#21150e]',
  simulator: 'bg-gradient-to-br from-[#081418] via-[#0d1b18] to-[#1a140d]',
  help: 'bg-gradient-to-br from-[#091716] via-[#101920] to-[#20120c]',
  auth: 'bg-gradient-to-br from-[#091511] via-[#10181b] to-[#20110b]',
};

interface BokehOrb {
  baseX: number;
  baseY: number;
  radius: number;
  speedX: number;
  speedY: number;
  phase: number;
  color: string;
}

interface WaveSpec {
  yFactor: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phaseOffset: number;
  strokeColor: string;
  fillColorTop: string;
  lineWidth: number;
  tiltFactor?: number;
}

interface VariantPreset {
  orbs: BokehOrb[];
  waves: WaveSpec[];
  showGrid?: boolean;
  gridColor?: string;
  showHorizonNodes?: boolean;
}

const VARIANT_PRESETS: Record<MadagascarBackdropVariant, VariantPreset> = {
  discovery: {
    orbs: [
      { baseX: 0.16, baseY: 0.18, radius: 260, speedX: 0.00045, speedY: 0.00032, phase: 0.2, color: 'rgba(255, 255, 255, 0.09)' },
      { baseX: 0.82, baseY: 0.22, radius: 310, speedX: 0.00038, speedY: 0.00041, phase: 1.8, color: 'rgba(252, 61, 50, 0.20)' },
      { baseX: 0.54, baseY: 0.56, radius: 320, speedX: 0.00031, speedY: 0.00027, phase: 3.1, color: 'rgba(234, 88, 12, 0.14)' },
      { baseX: 0.24, baseY: 0.78, radius: 330, speedX: 0.00035, speedY: 0.00036, phase: 4.4, color: 'rgba(0, 166, 81, 0.20)' },
      { baseX: 0.84, baseY: 0.82, radius: 280, speedX: 0.00042, speedY: 0.00029, phase: 5.5, color: 'rgba(0, 126, 58, 0.18)' },
    ],
    waves: [
      { yFactor: 0.26, amplitude: 32, frequency: 0.0026, speed: 0.012, phaseOffset: 0.4, strokeColor: 'rgba(255, 255, 255, 0.16)', fillColorTop: 'rgba(255, 255, 255, 0.045)', lineWidth: 1.5 },
      { yFactor: 0.52, amplitude: 42, frequency: 0.0021, speed: 0.0095, phaseOffset: 2.1, strokeColor: 'rgba(252, 61, 50, 0.28)', fillColorTop: 'rgba(252, 61, 50, 0.065)', lineWidth: 2 },
      { yFactor: 0.77, amplitude: 38, frequency: 0.0024, speed: 0.011, phaseOffset: 4.0, strokeColor: 'rgba(0, 166, 81, 0.30)', fillColorTop: 'rgba(0, 166, 81, 0.07)', lineWidth: 2 },
    ],
  },
  explorer: {
    orbs: [
      { baseX: 0.78, baseY: 0.16, radius: 360, speedX: 0.00036, speedY: 0.0003, phase: 0.8, color: 'rgba(234, 88, 12, 0.22)' },
      { baseX: 0.2, baseY: 0.26, radius: 290, speedX: 0.00042, speedY: 0.00028, phase: 2.1, color: 'rgba(255, 255, 255, 0.08)' },
      { baseX: 0.48, baseY: 0.58, radius: 340, speedX: 0.0003, speedY: 0.00035, phase: 3.4, color: 'rgba(252, 61, 50, 0.17)' },
      { baseX: 0.18, baseY: 0.84, radius: 340, speedX: 0.00034, speedY: 0.00031, phase: 4.9, color: 'rgba(0, 166, 81, 0.22)' },
      { baseX: 0.86, baseY: 0.78, radius: 300, speedX: 0.00039, speedY: 0.00026, phase: 5.8, color: 'rgba(245, 158, 11, 0.14)' },
    ],
    waves: [
      { yFactor: 0.22, amplitude: 36, frequency: 0.0022, speed: 0.01, phaseOffset: 0.9, strokeColor: 'rgba(255, 255, 255, 0.15)', fillColorTop: 'rgba(255, 255, 255, 0.04)', lineWidth: 1.5, tiltFactor: -0.06 },
      { yFactor: 0.48, amplitude: 44, frequency: 0.0019, speed: 0.0085, phaseOffset: 2.7, strokeColor: 'rgba(252, 61, 50, 0.28)', fillColorTop: 'rgba(234, 88, 12, 0.07)', lineWidth: 2, tiltFactor: 0.05 },
      { yFactor: 0.78, amplitude: 40, frequency: 0.0023, speed: 0.011, phaseOffset: 4.5, strokeColor: 'rgba(0, 166, 81, 0.28)', fillColorTop: 'rgba(0, 166, 81, 0.065)', lineWidth: 2, tiltFactor: -0.04 },
    ],
    showHorizonNodes: true,
  },
  invest: {
    orbs: [
      { baseX: 0.22, baseY: 0.22, radius: 350, speedX: 0.00034, speedY: 0.00032, phase: 0.5, color: 'rgba(0, 166, 81, 0.24)' },
      { baseX: 0.76, baseY: 0.34, radius: 320, speedX: 0.00038, speedY: 0.00029, phase: 1.9, color: 'rgba(0, 126, 58, 0.22)' },
      { baseX: 0.52, baseY: 0.64, radius: 290, speedX: 0.0003, speedY: 0.00036, phase: 3.3, color: 'rgba(255, 255, 255, 0.08)' },
      { baseX: 0.84, baseY: 0.82, radius: 310, speedX: 0.00041, speedY: 0.00028, phase: 4.6, color: 'rgba(252, 61, 50, 0.16)' },
    ],
    waves: [
      { yFactor: 0.32, amplitude: 30, frequency: 0.0028, speed: 0.011, phaseOffset: 0.2, strokeColor: 'rgba(0, 166, 81, 0.32)', fillColorTop: 'rgba(0, 166, 81, 0.08)', lineWidth: 2, tiltFactor: -0.09 },
      { yFactor: 0.58, amplitude: 38, frequency: 0.0023, speed: 0.009, phaseOffset: 1.7, strokeColor: 'rgba(255, 255, 255, 0.15)', fillColorTop: 'rgba(255, 255, 255, 0.035)', lineWidth: 1.5, tiltFactor: -0.07 },
      { yFactor: 0.84, amplitude: 34, frequency: 0.0025, speed: 0.012, phaseOffset: 3.5, strokeColor: 'rgba(252, 61, 50, 0.24)', fillColorTop: 'rgba(252, 61, 50, 0.055)', lineWidth: 1.8, tiltFactor: -0.06 },
    ],
    showGrid: true,
    gridColor: 'rgba(16, 185, 129, 0.05)',
  },
  other: {
    orbs: [
      { baseX: 0.78, baseY: 0.2, radius: 340, speedX: 0.0004, speedY: 0.00033, phase: 1.1, color: 'rgba(252, 61, 50, 0.23)' },
      { baseX: 0.3, baseY: 0.35, radius: 310, speedX: 0.00033, speedY: 0.00037, phase: 2.5, color: 'rgba(234, 88, 12, 0.20)' },
      { baseX: 0.65, baseY: 0.7, radius: 300, speedX: 0.00036, speedY: 0.00028, phase: 3.9, color: 'rgba(255, 255, 255, 0.08)' },
      { baseX: 0.2, baseY: 0.82, radius: 310, speedX: 0.00031, speedY: 0.00034, phase: 5.1, color: 'rgba(0, 166, 81, 0.18)' },
    ],
    waves: [
      { yFactor: 0.28, amplitude: 36, frequency: 0.0024, speed: 0.01, phaseOffset: 1.4, strokeColor: 'rgba(252, 61, 50, 0.28)', fillColorTop: 'rgba(252, 61, 50, 0.075)', lineWidth: 2, tiltFactor: 0.08 },
      { yFactor: 0.56, amplitude: 42, frequency: 0.002, speed: 0.0085, phaseOffset: 3.1, strokeColor: 'rgba(245, 158, 11, 0.22)', fillColorTop: 'rgba(234, 88, 12, 0.055)', lineWidth: 1.8, tiltFactor: 0.05 },
      { yFactor: 0.82, amplitude: 34, frequency: 0.0026, speed: 0.011, phaseOffset: 4.8, strokeColor: 'rgba(0, 166, 81, 0.25)', fillColorTop: 'rgba(0, 166, 81, 0.06)', lineWidth: 1.8, tiltFactor: 0.04 },
    ],
  },
  connect: {
    orbs: [
      { baseX: 0.14, baseY: 0.25, radius: 320, speedX: 0.00037, speedY: 0.0003, phase: 0.4, color: 'rgba(255, 255, 255, 0.09)' },
      { baseX: 0.5, baseY: 0.35, radius: 340, speedX: 0.00028, speedY: 0.00035, phase: 1.9, color: 'rgba(0, 166, 81, 0.20)' },
      { baseX: 0.85, baseY: 0.3, radius: 330, speedX: 0.0004, speedY: 0.00032, phase: 3.2, color: 'rgba(252, 61, 50, 0.21)' },
      { baseX: 0.4, baseY: 0.8, radius: 320, speedX: 0.00034, speedY: 0.00029, phase: 4.7, color: 'rgba(234, 88, 12, 0.16)' },
    ],
    waves: [
      { yFactor: 0.24, amplitude: 34, frequency: 0.0027, speed: 0.012, phaseOffset: 0.0, strokeColor: 'rgba(255, 255, 255, 0.16)', fillColorTop: 'rgba(255, 255, 255, 0.04)', lineWidth: 1.5, tiltFactor: 0.07 },
      { yFactor: 0.50, amplitude: 38, frequency: 0.0022, speed: -0.01, phaseOffset: 2.2, strokeColor: 'rgba(0, 166, 81, 0.29)', fillColorTop: 'rgba(0, 166, 81, 0.07)', lineWidth: 2, tiltFactor: -0.07 },
      { yFactor: 0.76, amplitude: 36, frequency: 0.0025, speed: 0.011, phaseOffset: 4.1, strokeColor: 'rgba(252, 61, 50, 0.27)', fillColorTop: 'rgba(252, 61, 50, 0.065)', lineWidth: 2, tiltFactor: 0.04 },
    ],
    showHorizonNodes: true,
  },
  dossiers: {
    orbs: [
      { baseX: 0.2, baseY: 0.2, radius: 300, speedX: 0.00032, speedY: 0.00026, phase: 0.6, color: 'rgba(255, 255, 255, 0.08)' },
      { baseX: 0.8, baseY: 0.25, radius: 310, speedX: 0.00035, speedY: 0.0003, phase: 2.0, color: 'rgba(234, 88, 12, 0.18)' },
      { baseX: 0.45, baseY: 0.75, radius: 350, speedX: 0.00029, speedY: 0.00028, phase: 3.8, color: 'rgba(0, 166, 81, 0.20)' },
    ],
    waves: [
      { yFactor: 0.45, amplitude: 26, frequency: 0.0021, speed: 0.008, phaseOffset: 0.7, strokeColor: 'rgba(255, 255, 255, 0.13)', fillColorTop: 'rgba(255, 255, 255, 0.03)', lineWidth: 1.4 },
      { yFactor: 0.68, amplitude: 32, frequency: 0.0024, speed: 0.0095, phaseOffset: 2.4, strokeColor: 'rgba(252, 61, 50, 0.25)', fillColorTop: 'rgba(252, 61, 50, 0.06)', lineWidth: 1.8 },
      { yFactor: 0.86, amplitude: 28, frequency: 0.0026, speed: 0.0105, phaseOffset: 4.3, strokeColor: 'rgba(0, 166, 81, 0.28)', fillColorTop: 'rgba(0, 166, 81, 0.07)', lineWidth: 2 },
    ],
  },
  simulator: {
    orbs: [
      { baseX: 0.18, baseY: 0.3, radius: 320, speedX: 0.0003, speedY: 0.00025, phase: 0.3, color: 'rgba(0, 166, 81, 0.19)' },
      { baseX: 0.82, baseY: 0.22, radius: 300, speedX: 0.00034, speedY: 0.00029, phase: 1.7, color: 'rgba(255, 255, 255, 0.08)' },
      { baseX: 0.55, baseY: 0.82, radius: 330, speedX: 0.00031, speedY: 0.00027, phase: 3.6, color: 'rgba(252, 61, 50, 0.18)' },
    ],
    waves: [
      { yFactor: 0.25, amplitude: 22, frequency: 0.0031, speed: 0.009, phaseOffset: 0.5, strokeColor: 'rgba(255, 255, 255, 0.14)', fillColorTop: 'rgba(255, 255, 255, 0.035)', lineWidth: 1.4 },
      { yFactor: 0.54, amplitude: 26, frequency: 0.0027, speed: 0.008, phaseOffset: 2.3, strokeColor: 'rgba(0, 166, 81, 0.26)', fillColorTop: 'rgba(0, 166, 81, 0.06)', lineWidth: 1.8 },
      { yFactor: 0.80, amplitude: 24, frequency: 0.0029, speed: 0.01, phaseOffset: 4.2, strokeColor: 'rgba(252, 61, 50, 0.24)', fillColorTop: 'rgba(252, 61, 50, 0.055)', lineWidth: 1.8 },
    ],
    showGrid: true,
    gridColor: 'rgba(255, 255, 255, 0.045)',
  },
  help: {
    orbs: [
      { baseX: 0.5, baseY: 0.24, radius: 360, speedX: 0.00034, speedY: 0.0003, phase: 0.9, color: 'rgba(0, 166, 81, 0.20)' },
      { baseX: 0.16, baseY: 0.6, radius: 310, speedX: 0.00038, speedY: 0.00034, phase: 2.3, color: 'rgba(255, 255, 255, 0.08)' },
      { baseX: 0.85, baseY: 0.65, radius: 330, speedX: 0.00036, speedY: 0.00032, phase: 3.9, color: 'rgba(252, 61, 50, 0.20)' },
      { baseX: 0.45, baseY: 0.88, radius: 300, speedX: 0.0003, speedY: 0.00028, phase: 5.0, color: 'rgba(234, 88, 12, 0.15)' },
    ],
    waves: [
      { yFactor: 0.2, amplitude: 36, frequency: 0.0025, speed: 0.011, phaseOffset: 0.2, strokeColor: 'rgba(255, 255, 255, 0.15)', fillColorTop: 'rgba(255, 255, 255, 0.04)', lineWidth: 1.5, tiltFactor: -0.04 },
      { yFactor: 0.5, amplitude: 44, frequency: 0.002, speed: 0.009, phaseOffset: 2.0, strokeColor: 'rgba(0, 166, 81, 0.28)', fillColorTop: 'rgba(0, 166, 81, 0.065)', lineWidth: 2, tiltFactor: 0.05 },
      { yFactor: 0.8, amplitude: 38, frequency: 0.0023, speed: 0.011, phaseOffset: 3.9, strokeColor: 'rgba(252, 61, 50, 0.26)', fillColorTop: 'rgba(252, 61, 50, 0.06)', lineWidth: 2, tiltFactor: -0.03 },
    ],
    showHorizonNodes: true,
  },
  auth: {
    orbs: [
      { baseX: 0.2, baseY: 0.2, radius: 300, speedX: 0.00038, speedY: 0.0003, phase: 0.5, color: 'rgba(0, 166, 81, 0.20)' },
      { baseX: 0.82, baseY: 0.28, radius: 320, speedX: 0.00034, speedY: 0.00035, phase: 2.1, color: 'rgba(252, 61, 50, 0.19)' },
      { baseX: 0.5, baseY: 0.78, radius: 310, speedX: 0.00031, speedY: 0.00027, phase: 4.0, color: 'rgba(255, 255, 255, 0.08)' },
    ],
    waves: [
      { yFactor: 0.30, amplitude: 30, frequency: 0.0025, speed: 0.01, phaseOffset: 0.4, strokeColor: 'rgba(255, 255, 255, 0.14)', fillColorTop: 'rgba(255, 255, 255, 0.035)', lineWidth: 1.5 },
      { yFactor: 0.56, amplitude: 36, frequency: 0.0021, speed: 0.009, phaseOffset: 2.2, strokeColor: 'rgba(252, 61, 50, 0.24)', fillColorTop: 'rgba(252, 61, 50, 0.055)', lineWidth: 1.8 },
      { yFactor: 0.80, amplitude: 34, frequency: 0.0024, speed: 0.011, phaseOffset: 4.1, strokeColor: 'rgba(0, 166, 81, 0.26)', fillColorTop: 'rgba(0, 166, 81, 0.06)', lineWidth: 1.8 },
    ],
  },
};

interface MadagascarBackdropEffectProps {
  variant?: MadagascarBackdropVariant;
}

export const MadagascarBackdropEffect: React.FC<MadagascarBackdropEffectProps> = ({
  variant = 'discovery',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const preset = VARIANT_PRESETS[variant] || VARIANT_PRESETS.discovery;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animationId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    const drawSubtleGrid = (color: string) => {
      const step = 64;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawSilkWave = (spec: WaveSpec) => {
      const {
        yFactor,
        amplitude,
        frequency,
        speed,
        phaseOffset,
        strokeColor,
        fillColorTop,
        lineWidth,
        tiltFactor = 0,
      } = spec;

      const baseY = height * yFactor;
      const getWaveY = (x: number) => {
        const tilt = ((x / Math.max(1, width)) - 0.5) * height * tiltFactor;
        const wave =
          Math.sin(x * frequency + time * speed + phaseOffset) * amplitude +
          Math.cos(x * (frequency * 0.55) - time * (speed * 0.7) + phaseOffset) *
            (amplitude * 0.45);
        return baseY + tilt + wave;
      };

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 24) {
        ctx.lineTo(x, getWaveY(x));
      }
      ctx.lineTo(width, height);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amplitude * 1.4, 0, baseY + 260);
      grad.addColorStop(0, fillColorTop);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      for (let x = 0; x <= width; x += 24) {
        const y = getWaveY(x);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      if (preset.showHorizonNodes) {
        for (let i = 1; i <= 4; i++) {
          const nx = (width / 5) * i + Math.sin(time * 0.008 + i + phaseOffset) * 18;
          const ny = getWaveY(nx);
          ctx.beginPath();
          ctx.arc(nx, ny, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = strokeColor;
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (preset.showGrid && preset.gridColor) {
        drawSubtleGrid(preset.gridColor);
      }

      for (const orb of preset.orbs) {
        const cx =
          width * orb.baseX + Math.sin(time * orb.speedX * 60 + orb.phase) * (width * 0.06);
        const cy =
          height * orb.baseY + Math.cos(time * orb.speedY * 60 + orb.phase) * (height * 0.05);
        const r = orb.radius * Math.max(0.9, Math.min(1.45, width / 1100));

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.55, orb.color.replace(/[\d.]+\)$/, '0.06)'));
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (const wave of preset.waves) {
        drawSilkWave(wave);
      }

      if (!prefersReducedMotion) {
        time += 1;
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    />
  );
};

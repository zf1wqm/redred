import { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { Play, Pause } from 'lucide-react';

interface HeroHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  dotColor: 'white' | 'red';
  label: string;
  detail: string;
  trackNumber: string;
}

const HERO_HOTSPOTS: HeroHotspot[] = [
  {
    id: 'spot-1',
    xPercent: 13.5,
    yPercent: 60.5,
    dotColor: 'white',
    label: '01 · TNT',
    detail: '거칠고 직관적인 오프닝 비트',
    trackNumber: '01',
  },
  {
    id: 'spot-2',
    xPercent: 44.0,
    yPercent: 54.0,
    dotColor: 'red',
    label: '02 · REDRED (TITLE)',
    detail: '코르티스가 믿는 취향과 방향의 타이틀 트랙',
    trackNumber: '02',
  },
  {
    id: 'spot-3',
    xPercent: 66.7,
    yPercent: 61.1,
    dotColor: 'white',
    label: '04 · YOUNGCREATORCREW',
    detail: '크루 에너지가 집약된 힙합 트랙',
    trackNumber: '04',
  },
  {
    id: 'spot-4',
    xPercent: 88.5,
    yPercent: 55.2,
    dotColor: 'white',
    label: '03 · ACAI',
    detail: '자유롭고 리드미컬한 신스 그루브',
    trackNumber: '03',
  },
  {
    id: 'spot-5',
    xPercent: 77.7,
    yPercent: 95.8,
    dotColor: 'red',
    label: "Lead Single from 'GREENGREEN'",
    detail: '클릭하면 REDRED 미리듣기가 재생됩니다',
    trackNumber: '02',
  },
];

interface HalftoneDot {
  nx: number;
  ny: number;
  baseRadius: number;
  zone: 'top-right' | 'bottom-left' | 'ambient';
}

function generateHalftoneDots(): HalftoneDot[] {
  const dots: HalftoneDot[] = [];

  // Top-right REDRED halftone cluster (angled 28deg grid)
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 14; col++) {
      const u = col / 13;
      const v = row / 11;
      const nx = 0.78 + u * 0.22 + (row % 2) * 0.008;
      const ny = 0.01 + v * 0.24;
      const distCorner = Math.hypot(1.0 - nx, ny);
      const strength = Math.max(0, 1 - distCorner / 0.26);
      if (strength > 0.08) {
        dots.push({
          nx,
          ny,
          baseRadius: 1.5 + strength * 7.5,
          zone: 'top-right',
        });
      }
    }
  }

  // Bottom-left halftone burst
  for (let row = 0; row < 13; row++) {
    for (let col = 0; col < 15; col++) {
      const u = col / 14;
      const v = row / 12;
      const nx = 0.01 + u * 0.23 + (row % 2) * 0.007;
      const ny = 0.67 + v * 0.32;
      const distCorner = Math.hypot(nx, 1.0 - ny);
      const strength = Math.max(0, 1 - distCorner / 0.3);
      if (strength > 0.08) {
        dots.push({
          nx,
          ny,
          baseRadius: 1.5 + strength * 8.2,
          zone: 'bottom-left',
        });
      }
    }
  }

  // Subtle ambient halftone matrix near upper edges & between typography
  for (let row = 0; row < 16; row++) {
    for (let col = 0; col < 28; col++) {
      const nx = 0.03 + (col / 27) * 0.94;
      const ny = 0.04 + (row / 15) * 0.92;
      const inTopRight = nx > 0.76 && ny < 0.26;
      const inBottomLeft = nx < 0.25 && ny > 0.66;
      if (!inTopRight && !inBottomLeft) {
        dots.push({
          nx,
          ny,
          baseRadius: 0.9,
          zone: 'ambient',
        });
      }
    }
  }

  return dots;
}

const HALFTONE_DOTS = generateHalftoneDots();

interface HeroSectionProps {
  isPlayingLead: boolean;
  onToggleLeadPreview: () => void;
  onSelectTrack: (trackNumber: string) => void;
}

export function HeroSection({
  isPlayingLead,
  onToggleLeadPreview,
  onSelectTrack,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeSpot, setActiveSpot] = useState<string | null>(null);
  const [isHoveringStage, setIsHoveringStage] = useState(false);

  // Normalized pointer (-0.5 to 0.5) for multi-plane parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 140, damping: 22 });
  const smoothY = useSpring(rawMouseY, { stiffness: 140, damping: 22 });

  // Pointer position in 0..1 normalized stage space for canvas & spotlight
  const pointerNormRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollStageY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  // Opposite depth layers for REDRED text vs foreground members
  const textX = useTransform(smoothX, [-0.5, 0.5], [26, -26]);
  const textY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const echoX = useTransform(smoothX, [-0.5, 0.5], [46, -46]);
  const echoY = useTransform(smoothY, [-0.5, 0.5], [24, -24]);

  const membersX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const membersY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  // Interactive mouse-reactive halftone dot field on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dotOffsets = HALFTONE_DOTS.map(() => ({
      dx: 0,
      dy: 0,
      scale: 1,
    }));

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.clearRect(0, 0, targetW, targetH);

      const px = pointerNormRef.current.x * targetW;
      const py = pointerNormRef.current.y * targetH;
      const active = pointerNormRef.current.active;
      const influenceRadius = Math.min(targetW, targetH) * 0.24;

      for (let i = 0; i < HALFTONE_DOTS.length; i++) {
        const dot = HALFTONE_DOTS[i];
        const state = dotOffsets[i];
        const bx = dot.nx * targetW;
        const by = dot.ny * targetH;

        let targetDx = 0;
        let targetDy = 0;
        let targetScale = 1;
        let alpha = dot.zone === 'ambient' ? 0.08 : 0.78;

        if (active) {
          const vx = bx - px;
          const vy = by - py;
          const dist = Math.hypot(vx, vy);

          if (dist < influenceRadius) {
            const norm = 1 - dist / influenceRadius;
            const ease = norm * norm;
            const push = dot.zone === 'ambient' ? 14 : 20;
            const angle = Math.atan2(vy, vx);

            targetDx = Math.cos(angle) * ease * push;
            targetDy = Math.sin(angle) * ease * push;
            targetScale =
              dot.zone === 'ambient' ? 1 + ease * 4.5 : 1 + ease * 0.95;
            alpha =
              dot.zone === 'ambient'
                ? 0.08 + ease * 0.65
                : Math.min(1, 0.78 + ease * 0.22);
          }
        }

        state.dx += (targetDx - state.dx) * 0.16;
        state.dy += (targetDy - state.dy) * 0.16;
        state.scale += (targetScale - state.scale) * 0.16;

        const drawX = bx + state.dx;
        const drawY = by + state.dy;
        const r = dot.baseRadius * (targetW / 1440) * state.scale;

        if (r > 0.45 && alpha > 0.05) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(230, 0, 18, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rawMouseX.set(nx - 0.5);
    rawMouseY.set(ny - 0.5);
    pointerNormRef.current = { x: nx, y: ny, active: true };
    setSpotlightPos({ x: nx * 100, y: ny * 100 });
    if (!isHoveringStage) setIsHoveringStage(true);
  };

  const handlePointerLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
    pointerNormRef.current.active = false;
    setIsHoveringStage(false);
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative z-10 mx-auto max-w-[1440px] px-4 pt-2 pb-16 sm:px-8 md:px-14 md:pb-24"
    >
      <motion.div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{
          y: scrollStageY,
          rotateX: stageRotateX,
          rotateY: stageRotateY,
          transformPerspective: 1400,
        }}
        className="relative mx-auto aspect-[1440/896] w-full max-w-[1180px] overflow-hidden bg-white shadow-[0_28px_70px_-28px_rgba(0,0,0,0.22)]"
      >
        {/* Dynamic Crimson Ambient Aura following cursor behind members */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(420px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(230,0,18,0.14), transparent 68%)`,
            opacity: isHoveringStage ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        />

        {/* Layer 1A: Kinetic Chromatic Echo behind REDRED */}
        <motion.div
          aria-hidden="true"
          style={{ x: echoX, y: echoY }}
          className="pointer-events-none absolute inset-x-[-2%] top-0 z-5 opacity-[0.16] mix-blend-multiply"
        >
          <img
            src="/assets/cortis/hero-redred.png"
            alt=""
            referrerPolicy="no-referrer"
            className="block h-auto w-full select-none blur-[1px]"
          />
        </motion.div>

        {/* Layer 1B: Giant REDRED Red Display Typography (Reverse Parallax) */}
        <motion.div
          style={{ x: textX, y: textY }}
          className="pointer-events-none absolute inset-x-[-1%] top-0 z-10"
        >
          <img
            src="/assets/cortis/hero-redred.png"
            alt="REDRED"
            referrerPolicy="no-referrer"
            className="block h-auto w-full select-none"
          />
        </motion.div>

        {/* Layer 2: Foreground 5-Member Cutout (Forward Parallax) */}
        <motion.div
          style={{ x: membersX, y: membersY }}
          className="pointer-events-none absolute inset-[-1.5%] z-20"
        >
          <img
            src="/assets/cortis/hero-members.png"
            alt="CORTIS 5 Members — Lead Single REDRED"
            referrerPolicy="no-referrer"
            className="block h-full w-full select-none object-cover"
          />
        </motion.div>

        {/* Layer 3: Mouse-Reactive Interactive Halftone Dot Field Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 h-full w-full"
        />

        {/* Layer 4: Subtle Monochrome Rim Spotlight following pointer over members */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(240px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(255,255,255,0.22), transparent 72%)`,
            opacity: isHoveringStage ? 1 : 0,
            mixBlendMode: 'overlay',
          }}
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-200"
        />

        {/* Layer 5: Interactive Member & Single Hotspots */}
        {HERO_HOTSPOTS.map((spot) => {
          const isOpen = activeSpot === spot.id;
          return (
            <div
              key={spot.id}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              className="absolute z-40 -translate-x-1/2 -translate-y-1/2"
            >
              <button
                type="button"
                aria-label={spot.label}
                onMouseEnter={() => setActiveSpot(spot.id)}
                onMouseLeave={() => setActiveSpot(null)}
                onClick={() => onSelectTrack(spot.trackNumber)}
                className="group relative flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
              >
                <span
                  className={`absolute h-6 w-6 rounded-full transition-transform duration-300 group-hover:scale-150 ${
                    spot.dotColor === 'red'
                      ? 'bg-[#E60012]/40'
                      : 'bg-white/35'
                  }`}
                />
                <span
                  className={`relative h-2.5 w-2.5 rounded-full shadow-sm transition-transform duration-200 group-hover:scale-125 ${
                    spot.dotColor === 'red'
                      ? 'bg-[#E60012] ring-2 ring-white/85'
                      : 'bg-white ring-2 ring-black/25'
                  }`}
                />
              </button>

              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="pointer-events-none absolute bottom-8 left-1/2 z-50 w-52 -translate-x-1/2 border border-white/15 bg-[#111111]/95 px-3 py-2 text-left text-white shadow-xl backdrop-blur-md"
                >
                  <p className="text-[11px] font-bold tracking-wide text-[#FF2B2B]">
                    {spot.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-white/80">
                    {spot.detail}
                  </p>
                </motion.div>
              )}
            </div>
          );
        })}

        {/* Bottom-left Quick Audio Preview CTA */}
        <button
          type="button"
          onClick={onToggleLeadPreview}
          className="absolute bottom-3 left-3 z-40 inline-flex items-center gap-2 bg-black/85 px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] text-white backdrop-blur-sm transition-all duration-200 hover:bg-[#E60012] focus-visible:outline-2 focus-visible:outline-white sm:bottom-5 sm:left-5"
        >
          {isPlayingLead ? (
            <>
              <Pause className="h-3.5 w-3.5 fill-current" />
              <span>REDRED PLAYING</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>PLAY REDRED</span>
            </>
          )}
        </button>
      </motion.div>
    </section>
  );
}

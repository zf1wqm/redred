import { useRef, useMemo } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
} from 'motion/react';

interface ScrollHalftoneClusterProps {
  className?: string;
  direction?: 'left' | 'right';
  density?: 'normal' | 'dense';
}

interface DotPoint {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  layer: 'inner' | 'outer';
}

export function ScrollHalftoneCluster({
  className = '',
  direction = 'left',
  density = 'normal',
}: ScrollHalftoneClusterProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 180,
    damping: 30,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
  });

  const sign = direction === 'left' ? 1 : -1;

  // Parallax & rotation across viewport traversal
  const yShift = useTransform(smoothProgress, [0, 1], [55, -75]);
  const xShift = useTransform(smoothProgress, [0, 1], [-22 * sign, 26 * sign]);
  const outerRotate = useTransform(smoothProgress, [0, 1], [-24 * sign, 28 * sign]);
  const innerRotate = useTransform(smoothProgress, [0, 1], [18 * sign, -32 * sign]);
  const baseScale = useTransform(smoothProgress, [0, 0.5, 1], [0.88, 1.08, 0.92]);
  const clusterOpacity = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [0.35, 0.78, 0.78, 0.4]);

  // Subtle kinetic stretch/pulse on fast scrolling
  const velocityScale = useTransform(
    smoothVelocity,
    [-2500, 0, 2500],
    [1.08, 1, 1.08]
  );

  const dots = useMemo(() => {
    const points: DotPoint[] = [];
    const gridCount = density === 'dense' ? 17 : 15;
    const step = 300 / gridCount;

    for (let row = 0; row < gridCount; row++) {
      for (let col = 0; col < gridCount; col++) {
        const cx = 10 + col * step + (row % 2) * (step * 0.45);
        const cy = 10 + row * step;
        const dist = Math.hypot(cx - 150, cy - 150);
        if (dist > 142) continue;

        const norm = 1 - dist / 142;
        const r = 1.4 + Math.pow(norm, 1.35) * 6.4;
        const opacity = 0.22 + norm * 0.55;

        points.push({
          cx,
          cy,
          r,
          opacity,
          layer: dist < 82 ? 'inner' : 'outer',
        });
      }
    }
    return points;
  }, [density]);

  const innerDots = useMemo(() => dots.filter((d) => d.layer === 'inner'), [dots]);
  const outerDots = useMemo(() => dots.filter((d) => d.layer === 'outer'), [dots]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={{
        y: yShift,
        x: xShift,
        scale: baseScale,
        opacity: clusterOpacity,
      }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.div style={{ scale: velocityScale }} className="relative h-full w-full">
        {/* Outer halftone dot ring rotating in scroll direction */}
        <motion.svg
          viewBox="0 0 300 300"
          style={{ rotate: outerRotate }}
          className="absolute inset-0 h-full w-full"
        >
          {outerDots.map((dot, idx) => (
            <circle
              key={`o-${idx}`}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill="#9E9E9E"
              fillOpacity={dot.opacity}
            />
          ))}
        </motion.svg>

        {/* Inner halftone core counter-rotating for moiré depth */}
        <motion.svg
          viewBox="0 0 300 300"
          style={{ rotate: innerRotate }}
          className="absolute inset-0 h-full w-full"
        >
          {innerDots.map((dot, idx) => (
            <circle
              key={`i-${idx}`}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill="#8D8D8D"
              fillOpacity={dot.opacity}
            />
          ))}
        </motion.svg>
      </motion.div>
    </motion.div>
  );
}

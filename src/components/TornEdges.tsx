import { motion, useScroll, useSpring } from 'motion/react';

export function PageRedThread() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.0005,
  });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1920 6400"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full select-none"
    >
      {/* Subtle paper shadow under the red thread */}
      <motion.path
        d="M -20 980 C 260 1160, 340 1560, 700 1600 C 1020 1640, 1240 1960, 1620 2020 C 1880 2060, 1940 2200, 1760 2340 C 1540 2510, 1080 2290, 720 2430 C 420 2545, 380 3010, 220 3380 C 100 3660, 40 3920, -20 4050"
        fill="none"
        stroke="rgba(0,0,0,0.08)"
        strokeWidth="5"
        strokeLinecap="round"
        style={{ pathLength: smoothProgress }}
      />
      {/* Upper winding crimson thread */}
      <motion.path
        d="M -20 980 C 260 1160, 340 1560, 700 1600 C 1020 1640, 1240 1960, 1620 2020 C 1880 2060, 1940 2200, 1760 2340 C 1540 2510, 1080 2290, 720 2430 C 420 2545, 380 3010, 220 3380 C 100 3660, 40 3920, -20 4050"
        fill="none"
        stroke="#E60012"
        strokeWidth="3.2"
        strokeLinecap="round"
        style={{ pathLength: smoothProgress }}
      />
      {/* Lower sweeping crimson thread across MV & Streaming */}
      <motion.path
        d="M -20 4030 C 280 4140, 680 4120, 1180 4340 C 1580 4510, 1670 4980, 1710 5380 C 1745 5720, 1840 5980, 1950 6180"
        fill="none"
        stroke="#E60012"
        strokeWidth="3.2"
        strokeLinecap="round"
        style={{ pathLength: smoothProgress }}
      />
    </svg>
  );
}

/**
 * Jagged torn paper border SVG wrapper for the About photo
 */
export function TornRedAboutBacking({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 540"
      preserveAspectRatio="none"
      className={className}
    >
      <path
        fill="#E60012"
        d="M14,22 L38,14 L64,20 L92,8 L126,18 L158,6 L195,16 L232,10 L268,20 L306,9 L345,17 L384,6 L422,19 L460,11 L498,18 L536,8 L572,16 L586,28 L578,64 L592,98 L580,136 L594,174 L582,212 L595,254 L581,292 L593,334 L579,372 L591,412 L583,452 L590,492 L578,522 L542,516 L504,528 L466,515 L428,526 L388,514 L348,528 L310,516 L270,529 L232,517 L192,526 L154,514 L116,527 L76,515 L38,524 L12,508 L20,468 L6,428 L18,388 L8,348 L22,306 L9,264 L20,224 L8,182 L21,142 L10,102 L19,62 Z"
      />
    </svg>
  );
}

/**
 * Wide jagged torn red paper backing spanning all 3 Visual Gallery frames
 */
export function TornRedGalleryBacking({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 680"
      preserveAspectRatio="none"
      className={className}
    >
      <path
        fill="#E60012"
        d="M54,132 L108,118 L168,128 L224,114 L288,126 L346,112 L388,122 L404,42 L456,28 L514,40 L574,22 L636,34 L696,18 L758,32 L820,16 L882,30 L944,20 L1004,38 L1036,120 L1096,112 L1158,126 L1220,114 L1284,128 L1346,116 L1392,130 L1384,196 L1398,258 L1382,322 L1396,386 L1380,450 L1392,514 L1378,566 L1322,554 L1260,568 L1198,554 L1136,566 L1076,554 L1038,564 L1018,648 L956,634 L894,652 L832,638 L770,656 L708,640 L646,654 L584,638 L522,652 L460,636 L402,648 L384,562 L324,554 L262,568 L200,554 L138,568 L76,554 L48,540 L62,478 L46,416 L60,354 L48,292 L62,230 Z"
      />
    </svg>
  );
}

/**
 * White torn-paper top edge cutting into the dark Music Video band
 */
export function TornPaperEdgeTop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1920 88"
      preserveAspectRatio="none"
      className="block h-10 w-full md:h-16"
    >
      {/* Subtle paper tear fold shadow */}
      <path
        fill="#E5E5E5"
        d="M0,0 L1920,0 L1920,42 L1855,34 L1790,52 L1720,38 L1645,58 L1560,44 L1485,62 L1410,48 L1335,64 L1260,42 L1185,54 L1110,36 L1035,52 L960,28 L885,46 L810,30 L735,44 L660,22 L585,38 L510,20 L435,34 L360,18 L285,32 L210,16 L135,30 L60,18 L0,28 Z"
      />
      <path
        fill="#1E1E1E"
        d="M0,34 L60,22 L135,36 L210,20 L285,38 L360,22 L435,40 L510,26 L585,44 L660,28 L735,50 L810,36 L885,52 L960,34 L1035,58 L1110,42 L1185,60 L1260,48 L1335,70 L1410,54 L1485,68 L1560,50 L1645,64 L1720,44 L1790,58 L1855,40 L1920,48 L1920,88 L0,88 Z"
      />
    </svg>
  );
}

/**
 * White torn-paper bottom edge closing the dark Music Video band
 */
export function TornPaperEdgeBottom() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1920 88"
      preserveAspectRatio="none"
      className="block h-10 w-full md:h-16"
    >
      <path
        fill="#1E1E1E"
        d="M0,0 L1920,0 L1920,36 L1840,26 L1760,48 L1680,32 L1600,52 L1520,34 L1440,56 L1360,40 L1280,58 L1200,44 L1120,62 L1040,46 L960,60 L880,42 L800,56 L720,38 L640,54 L560,36 L480,52 L400,32 L320,48 L240,28 L160,44 L80,26 L0,40 Z"
      />
      <path
        fill="#F7F7F7"
        fillOpacity="0.98"
        d="M0,44 L80,30 L160,48 L240,32 L320,52 L400,36 L480,56 L560,40 L640,58 L720,42 L800,60 L880,46 L960,64 L1040,50 L1120,66 L1200,48 L1280,62 L1360,44 L1440,60 L1520,38 L1600,56 L1680,36 L1760,52 L1840,30 L1920,40 L1920,88 L0,88 Z"
      />
    </svg>
  );
}

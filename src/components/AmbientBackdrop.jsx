import { motion } from 'framer-motion';

const STEP_PALETTES = {
  1: {
    topBlob: 'rgba(246, 198, 206, 0.34)',
    bottomBlob: 'rgba(250, 224, 196, 0.36)',
    showFloatingDots: true,
  },
  2: {
    topBlob: 'rgba(248, 203, 184, 0.32)',
    bottomBlob: 'rgba(244, 186, 198, 0.28)',
    showFloatingDots: true,
  },
  3: {
    // Màn hình 3 giữ tông tĩnh lặng, ấm áp như giấy thư tay
    topBlob: 'rgba(240, 214, 206, 0.26)',
    bottomBlob: 'rgba(245, 232, 216, 0.30)',
    showFloatingDots: false,
  },
  4: {
    topBlob: 'rgba(246, 192, 198, 0.34)',
    bottomBlob: 'rgba(252, 222, 202, 0.36)',
    showFloatingDots: true,
  },
};

const FLOATING_CHARMS = [
  { id: 1, symbol: '✦', left: '12%', top: '18%', duration: 6.2, delay: 0 },
  { id: 2, symbol: '♥', left: '84%', top: '24%', duration: 7.4, delay: 1.1 },
  { id: 3, symbol: '✦', left: '78%', top: '72%', duration: 6.8, delay: 0.5 },
  { id: 4, symbol: '♥', left: '16%', top: '78%', duration: 8.0, delay: 1.8 },
];

export function AmbientBackdrop({ step }) {
  const palette = STEP_PALETTES[step] || STEP_PALETTES[1];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Subtle warm dot-paper texture */}
      <div className="absolute inset-0 paper-dots opacity-45" />

      {/* Top pastel watercolor glow */}
      <motion.div
        animate={{
          backgroundColor: palette.topBlob,
          scale: [1, 1.08, 1],
          x: [0, 10, 0],
        }}
        transition={{
          backgroundColor: { duration: 0.7 },
          scale: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
          x: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -top-24 -right-20 w-64 h-64 rounded-full blur-3xl"
      />

      {/* Bottom warm peach/blush glow */}
      <motion.div
        animate={{
          backgroundColor: palette.bottomBlob,
          scale: [1, 1.1, 1],
          x: [0, -10, 0],
        }}
        transition={{
          backgroundColor: { duration: 0.7 },
          scale: { duration: 8.5, repeat: Infinity, ease: 'easeInOut' },
          x: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full blur-3xl"
      />

      {/* Tiny subtle pastel charms drifting gently (paused on sincere Step 3) */}
      {palette.showFloatingDots &&
        FLOATING_CHARMS.map((charm) => (
          <motion.span
            key={charm.id}
            style={{ left: charm.left, top: charm.top }}
            animate={{
              y: [0, -12, 0],
              opacity: [0.22, 0.52, 0.22],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: charm.duration,
              delay: charm.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute text-[11px] text-[#D97777] select-none"
          >
            {charm.symbol}
          </motion.span>
        ))}
    </div>
  );
}

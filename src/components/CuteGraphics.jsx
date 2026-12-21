import { motion } from 'framer-motion';

/**
 * Phong bì thư tình dễ thương có má hồng & dấu sáp trái tim (dùng cho Màn hình 1)
 */
export function CuteLoveEnvelopeSvg({ className = 'w-20 h-20' }) {
  return (
    <motion.svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={{ y: [0, -4, 0], rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Soft shadow */}
      <ellipse cx="48" cy="83" rx="28" ry="5" fill="#E8C9C3" fillOpacity="0.45" />
      {/* Envelope body */}
      <rect
        x="14"
        y="26"
        width="68"
        height="48"
        rx="12"
        fill="#FFFDF9"
        stroke="#E6BEB8"
        strokeWidth="2.5"
      />
      {/* Inner cream tint */}
      <path
        d="M17 69L40 48M79 69L56 48"
        stroke="#F2D8D3"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Envelope top flap */}
      <path
        d="M16 32.5C16 28.9 18.9 26 22.5 26H73.5C77.1 26 80 28.9 80 32.5L51.8 53.2C49.5 54.9 46.5 54.9 44.2 53.2L16 32.5Z"
        fill="#FCECE9"
        stroke="#E6BEB8"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Cute blushing cheeks */}
      <ellipse cx="29" cy="59" rx="4.2" ry="2.4" fill="#F5B4B4" fillOpacity="0.65" />
      <ellipse cx="67" cy="59" rx="4.2" ry="2.4" fill="#F5B4B4" fillOpacity="0.65" />
      {/* Little cute eyes */}
      <circle cx="34" cy="55.5" r="1.7" fill="#5A4B44" />
      <circle cx="62" cy="55.5" r="1.7" fill="#5A4B44" />
      {/* Cute smile */}
      <path
        d="M44.5 60C45.8 61.8 50.2 61.8 51.5 60"
        stroke="#5A4B44"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Heart wax seal */}
      <motion.g
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '48px', originY: '48px' }}
      >
        <circle cx="48" cy="48" r="10" fill="#D97777" />
        <path
          d="M48 53.2C47.7 53.2 47.4 53.1 47.2 52.9C44.4 50.5 42.3 48.6 42.3 46.2C42.3 44.5 43.6 43.2 45.3 43.2C46.4 43.2 47.4 43.8 48 44.7C48.6 43.8 49.6 43.2 50.7 43.2C52.4 43.2 53.7 44.5 53.7 46.2C53.7 48.6 51.6 50.5 48.8 52.9C48.6 53.1 48.3 53.2 48 53.2Z"
          fill="#FFFDF9"
        />
      </motion.g>
      {/* Floating tiny sparkle above */}
      <motion.path
        d="M78 14L79.4 17.6L83 19L79.4 20.4L78 24L76.6 20.4L73 19L76.6 17.6L78 14Z"
        fill="#E9A3A3"
        animate={{ scale: [0.8, 1.18, 0.8], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '78px', originY: '19px' }}
      />
      <motion.circle
        cx="20"
        cy="17"
        r="2.5"
        fill="#F2B8B5"
        animate={{ y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />
    </motion.svg>
  );
}

/**
 * Con dấu trái tim tối giản, ấm áp cho thiệp xin lỗi (Màn hình 3)
 */
export function CuteHeartSealSvg({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="18" cy="18" r="16" fill="#FBECEC" stroke="#EAC8C8" strokeWidth="1.5" />
      <circle
        cx="18"
        cy="18"
        r="12"
        stroke="#DF9A9A"
        strokeWidth="1"
        strokeDasharray="2.5 2.5"
      />
      <path
        d="M18 24.4C17.6 24.4 17.3 24.3 17 24C13.6 21.1 11 18.8 11 15.8C11 13.7 12.6 12.1 14.7 12.1C16 12.1 17.2 12.8 18 13.9C18.8 12.8 20 12.1 21.3 12.1C23.4 12.1 25 13.7 25 15.8C25 18.8 22.4 21.1 19 24C18.7 24.3 18.4 24.4 18 24.4Z"
        fill="#D97777"
      />
    </svg>
  );
}

/**
 * Ly trà sữa/đồ ăn ấm áp dễ thương có trái tim bay lên (Màn hình 4)
 */
export function CuteTreatCupSvg({ className = 'w-14 h-14' }) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Straw */}
      <path
        d="M37 10L33.5 24"
        stroke="#D97777"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Cup body */}
      <path
        d="M18 24H46L42.5 52C42.1 55 39.6 57 36.6 57H27.4C24.4 57 21.9 55 21.5 52L18 24Z"
        fill="#F9EFE6"
        stroke="#DFC4B2"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Milk tea fill */}
      <path
        d="M19.8 32H44.2L41.8 51.2C41.5 53.5 39.5 55.2 37.2 55.2H26.8C24.5 55.2 22.5 53.5 22.2 51.2L19.8 32Z"
        fill="#EED3BD"
      />
      {/* Boba pearls */}
      <circle cx="27" cy="51" r="2.2" fill="#5D483F" />
      <circle cx="32.5" cy="52" r="2.2" fill="#5D483F" />
      <circle cx="37.5" cy="50.5" r="2.2" fill="#5D483F" />
      <circle cx="30" cy="47.2" r="2" fill="#5D483F" />
      <circle cx="35.5" cy="46.8" r="2" fill="#5D483F" />
      {/* Cup lid */}
      <rect
        x="15"
        y="20"
        width="34"
        height="5.5"
        rx="2.75"
        fill="#FFFDF9"
        stroke="#DFC4B2"
        strokeWidth="2"
      />
      {/* Cute face on cup */}
      <circle cx="27.5" cy="39" r="1.4" fill="#4A3C35" />
      <circle cx="36.5" cy="39" r="1.4" fill="#4A3C35" />
      <path
        d="M30.2 41.5C31.1 42.6 32.9 42.6 33.8 41.5"
        stroke="#4A3C35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="24.5" cy="41" rx="2.2" ry="1.3" fill="#E89A9A" fillOpacity="0.65" />
      <ellipse cx="39.5" cy="41" rx="2.2" ry="1.3" fill="#E89A9A" fillOpacity="0.65" />
      {/* Rising mini heart */}
      <motion.path
        d="M49 17.5C48.8 17.5 48.6 17.4 48.4 17.2C46.5 15.6 45 14.3 45 12.6C45 11.4 45.9 10.5 47.1 10.5C47.9 10.5 48.6 10.9 49 11.5C49.4 10.9 50.1 10.5 50.9 10.5C52.1 10.5 53 11.4 53 12.6C53 14.3 51.5 15.6 49.6 17.2C49.4 17.4 49.2 17.5 49 17.5Z"
        fill="#D97777"
        animate={{ y: [3, -4, 3], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

/**
 * Thanh sóng nhạc nhảy nhỏ xinh khi nhạc nền đang phát
 */
export function MiniSoundBars({ colorClass = 'bg-current' }) {
  return (
    <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
      {[0, 0.18, 0.34].map((delay, idx) => (
        <motion.span
          key={idx}
          animate={{ height: ['35%', '100%', '45%', '85%', '35%'] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          }}
          className={`w-[2.5px] rounded-full ${colorClass}`}
        />
      ))}
    </span>
  );
}

/**
 * Pháo hoa tim & sao pastel bay nhẹ khi cô ấy bấm xác nhận ở Màn hình 4
 */
const CELEBRATION_PARTICLES = [
  { id: 1, icon: '💖', x: -72, y: -64, delay: 0.02, scale: 1.1 },
  { id: 2, icon: '✨', x: 76, y: -56, delay: 0.08, scale: 1 },
  { id: 3, icon: '💗', x: -54, y: -96, delay: 0.14, scale: 0.9 },
  { id: 4, icon: '🌸', x: 58, y: -92, delay: 0.18, scale: 1.05 },
  { id: 5, icon: '✨', x: -88, y: -22, delay: 0.1, scale: 0.85 },
  { id: 6, icon: '💕', x: 88, y: -18, delay: 0.12, scale: 0.95 },
  { id: 7, icon: '⭐', x: 0, y: -108, delay: 0.05, scale: 0.95 },
];

export function CuteCelebrationBurst({ variant = 'coming_down' }) {
  const particles =
    variant === 'coming_down'
      ? CELEBRATION_PARTICLES
      : [
          { id: 1, icon: '☁️', x: -64, y: -58, delay: 0.04, scale: 1 },
          { id: 2, icon: '✨', x: 66, y: -52, delay: 0.1, scale: 0.95 },
          { id: 3, icon: '🤍', x: 0, y: -86, delay: 0.14, scale: 1 },
          { id: 4, icon: '✨', x: -56, y: -18, delay: 0.18, scale: 0.8 },
        ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, p.x * 0.85, p.x],
            y: [0, p.y * 0.85, p.y - 14],
            scale: [0.3, p.scale * 1.15, p.scale * 0.85],
            rotate: [0, p.x > 0 ? 16 : -16],
          }}
          transition={{
            duration: 1.85,
            delay: p.delay,
            ease: 'easeOut',
          }}
          className="absolute text-xl select-none"
        >
          {p.icon}
        </motion.span>
      ))}
    </div>
  );
}

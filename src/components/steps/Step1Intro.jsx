import { useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { ArrowRight, Radio, VolumeX } from 'lucide-react';
import { MiniSoundBars } from '../CuteGraphics';

const TAP_CHARMS = ['💖', '🌹', '✨', '💗', '🐷'];

export function Step1Intro({
  config,
  isMusicPlaying,
  musicError,
  onToggleMusic,
  onNext,
}) {
  const { screen1, audio } = config;
  const heroImage = screen1.heroImage || '/images/hero-chibi.png';
  const hopControls = useAnimationControls();
  const [tapBurst, setTapBurst] = useState([]);
  const burstIdRef = useRef(0);

  const handleChibiTap = () => {
    hopControls.start({
      y: [0, -14, 2, -5, 0],
      rotate: [0, -6, 5, -2, 0],
      scaleX: [1, 0.94, 1.07, 0.99, 1],
      scaleY: [1, 1.08, 0.93, 1.02, 1],
      transition: { duration: 0.45, ease: 'easeOut' },
    });

    const newItems = Array.from({ length: 3 }, (_, idx) => {
      const id = ++burstIdRef.current;
      const icon = TAP_CHARMS[(id + idx) % TAP_CHARMS.length];
      const dx = Math.round((Math.random() - 0.5) * 110);
      const dy = -44 - Math.round(Math.random() * 40);
      const rotate = Math.round((Math.random() - 0.5) * 40);
      return { id, icon, dx, dy, rotate };
    });

    const newIds = new Set(newItems.map((i) => i.id));
    setTapBurst((prev) => [...prev.slice(-9), ...newItems]);

    window.setTimeout(() => {
      setTapBurst((prev) => prev.filter((item) => !newIds.has(item.id)));
    }, 720);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between gap-2.5">
      {/* Hàng trên cùng: Badge thông báo không bị cắt chữ (...) + nút Nhạc gọn cùng 1 hàng */}
      <div className="shrink-0 flex items-center justify-between gap-1.5">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#FCEAEA]/90 border border-[#F4D5D5] text-[#B95B5B] text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap shadow-[0_2px_10px_rgba(217,119,119,0.08)]"
        >
          <Radio className="w-3 h-3 shrink-0 animate-pulse" />
          <span>{screen1.badge}</span>
        </motion.div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onToggleMusic}
          aria-pressed={isMusicPlaying}
          aria-label={isMusicPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
          className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-full border text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
            isMusicPlaying
              ? 'bg-gradient-to-r from-[#E08383] to-[#D97777] border-[#D97777] text-white shadow-[0_6px_16px_rgba(217,119,119,0.32)]'
              : 'bg-white/90 border-[#EADFD6] text-[#726A60] hover:border-[#D97777]/50 hover:text-[#2D2A26] shadow-[0_2px_8px_rgba(45,42,38,0.04)]'
          }`}
        >
          {isMusicPlaying ? (
            <MiniSoundBars colorClass="bg-white" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 shrink-0" />
          )}
          <span>{isMusicPlaying ? audio.labelOn : audio.labelOff}</span>
        </motion.button>
      </div>

      {/* Khu vực giữa tự co giãn linh hoạt để luôn vừa khít 100dvh */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-3 py-1">
        {/* Ảnh chibi tự co giãn theo chiều cao màn hình */}
        <motion.div
          initial={{ x: 64, opacity: 0, rotate: -6, scale: 0.9 }}
          animate={{ x: 0, opacity: 1, rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 210, damping: 18 }}
          className="relative flex-1 min-h-0 max-h-[225px] w-full max-w-[240px] flex flex-col items-center justify-end"
        >
          {/* Pastel radial halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(246,192,202,0.52) 0%, rgba(252,226,204,0.28) 54%, transparent 74%)',
            }}
          />

          {/* Soft radar ripple */}
          <motion.span
            aria-hidden="true"
            animate={{ scale: [0.85, 1.32, 1.5], opacity: [0.35, 0.14, 0] }}
            transition={{ duration: 2.9, repeat: Infinity, ease: 'easeOut' }}
            className="pointer-events-none absolute top-6 w-32 h-32 rounded-full border border-[#E49A9A]/55"
          />

          {/* Floating playful charms */}
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, -8, 0], x: [0, -3, 0], rotate: [-10, 10, -10] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none select-none absolute top-6 left-2 text-base"
          >
            🌹
          </motion.span>
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, -12], opacity: [0, 1, 0], scale: [0.7, 1.15, 0.9] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
            className="pointer-events-none select-none absolute top-2 left-10 text-sm"
          >
            💗
          </motion.span>
          <motion.span
            aria-hidden="true"
            animate={{ scale: [0.8, 1.25, 0.8], rotate: [0, 18, 0], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="pointer-events-none select-none absolute top-3 right-6 text-sm"
          >
            ✨
          </motion.span>
          <motion.span
            aria-hidden="true"
            animate={{ x: [0, 12], opacity: [0, 0.85, 0], scale: [0.75, 1.1, 0.9] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
            className="pointer-events-none select-none absolute bottom-8 right-0 text-sm"
          >
            💨
          </motion.span>

          {/* Interactive bouncy chibi button */}
          <motion.button
            type="button"
            onClick={handleChibiTap}
            animate={hopControls}
            aria-label="Chạm vào tên ngốc đang đứng đợi"
            className="relative z-10 h-full max-h-[210px] w-full flex items-end justify-center cursor-pointer focus:outline-none touch-manipulation select-none"
            style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
          >
            <motion.img
              src={heroImage}
              alt="Chibi ôm hoa đứng cạnh xe máy đợi dưới trọ"
              draggable={false}
              loading="eager"
              decoding="sync"
              animate={{
                y: [0, -6, 0],
                rotate: [-2, 2, -2],
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 3.1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="max-h-full max-w-full w-auto h-full object-contain pointer-events-none select-none drop-shadow-[0_10px_16px_rgba(45,42,38,0.16)]"
            />

            {/* Tap burst charms */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-20">
              <AnimatePresence>
                {tapBurst.map((item) => (
                  <motion.span
                    key={item.id}
                    initial={{ opacity: 1, x: 0, y: -10, scale: 0.6 }}
                    animate={{
                      opacity: 0,
                      x: item.dx,
                      y: item.dy,
                      scale: 1.25,
                      rotate: item.rotate,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="absolute text-xl select-none"
                  >
                    {item.icon}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </motion.button>

          {/* Ground contact shadow */}
          <motion.div
            aria-hidden="true"
            animate={{ scaleX: [1, 0.85, 1], opacity: [0.35, 0.2, 0.35] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none shrink-0 w-32 h-2.5 -mt-1 rounded-full bg-[#B98D84] blur-[4px]"
          />
        </motion.div>

        {/* Warm blush-bordered message card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 relative w-full rounded-[24px] bg-white/92 backdrop-blur-sm border border-[#F0E1DB] px-5 py-4 shadow-[0_12px_32px_rgba(217,119,119,0.09)] space-y-2"
        >
          <div
            className="mx-auto flex items-center justify-center gap-1.5 text-[#E39B9B]"
            aria-hidden="true"
          >
            <span className="w-5 h-[1.5px] rounded-full bg-[#F2D3D3]" />
            <span className="text-[10px]">♥</span>
            <span className="w-5 h-[1.5px] rounded-full bg-[#F2D3D3]" />
          </div>

          <h1
            className="text-[18.5px] leading-[1.38] font-bold text-[#2D2A26]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {screen1.warningMessage}
          </h1>
          <p className="text-xs leading-relaxed text-[#726A60]">
            {screen1.subNote}
          </p>
        </motion.div>

        {musicError && (
          <p className="shrink-0 text-[11px] text-[#B95B5B]">
            Chưa phát được nhạc nền — hãy kiểm tra link audio trong config.js
          </p>
        )}
      </div>

      {/* Nút hành động chính luôn cố định gọn gàng ở đáy */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.15 }}
        className="shrink-0 pt-1"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="btn-shimmer w-full min-h-[50px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#E28585] via-[#D97777] to-[#CF6B6B] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(217,119,119,0.34)] transition-shadow cursor-pointer"
        >
          <span>{screen1.ctaButton}</span>
          <motion.span
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  );
}

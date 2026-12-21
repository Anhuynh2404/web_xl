import { motion } from 'framer-motion';
import { ArrowRight, Radio, Volume2, VolumeX } from 'lucide-react';

export function Step1Intro({
  config,
  isMusicPlaying,
  musicError,
  onToggleMusic,
  onNext,
}) {
  const { screen1, audio } = config;

  return (
    <div className="flex flex-col h-full justify-between gap-6">
      {/* Top row: Subtle status + Music toggle at top-right corner */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="min-w-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8E8E8] text-[#B95B5B] text-[11px] font-medium"
        >
          <Radio className="w-3.5 h-3.5 shrink-0 animate-pulse" />
          <span className="truncate">{screen1.badge}</span>
        </motion.div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onToggleMusic}
          aria-pressed={isMusicPlaying}
          aria-label={isMusicPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
          className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-full border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
            isMusicPlaying
              ? 'bg-[#D97777] border-[#D97777] text-white shadow-[0_4px_12px_rgba(217,119,119,0.28)]'
              : 'bg-white border-[#E6DDD0] text-[#726A60] hover:border-[#D97777]/50 hover:text-[#2D2A26]'
          }`}
        >
          {isMusicPlaying ? (
            <Volume2 className="w-4 h-4 shrink-0" />
          ) : (
            <VolumeX className="w-4 h-4 shrink-0" />
          )}
          <span>{isMusicPlaying ? audio.labelOn : audio.labelOff}</span>
        </motion.button>
      </div>

      {/* Main focal icebreaker message */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-1">
        {/* Soft radar pulse emblem */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative mb-7 flex items-center justify-center"
        >
          <motion.span
            animate={{ scale: [1, 1.55, 1.85], opacity: [0.4, 0.15, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-20 h-20 rounded-full bg-[#D97777]/25"
          />
          <motion.span
            animate={{ scale: [1, 1.32, 1.55], opacity: [0.45, 0.2, 0] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: 'easeOut',
              delay: 0.65,
            }}
            className="absolute w-20 h-20 rounded-full bg-[#D97777]/20"
          />
          <div className="relative w-20 h-20 rounded-full bg-white border border-[#EAE2D6] shadow-[0_10px_30px_rgba(217,119,119,0.16)] flex items-center justify-center">
            <span className="text-3xl select-none" role="img" aria-label="alert">
              🥺
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="rounded-3xl bg-white/90 border border-[#EAE2D6] px-6 py-7 shadow-[0_10px_32px_rgba(45,42,38,0.04)] space-y-3.5"
        >
          <h1
            className="text-[21px] leading-[1.42] font-bold text-[#2D2A26]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {screen1.warningMessage}
          </h1>
          <p className="text-xs leading-relaxed text-[#726A60]">
            {screen1.subNote}
          </p>
        </motion.div>

        {musicError && (
          <p className="mt-3 text-[11px] text-[#B95B5B]">
            Chưa phát được nhạc nền — hãy kiểm tra link audio trong config.js
          </p>
        )}
      </div>

      {/* Single primary CTA button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full min-h-[52px] py-4 px-5 rounded-2xl bg-[#D97777] hover:bg-[#C66363] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(217,119,119,0.3)] transition-colors cursor-pointer"
        >
          <span>{screen1.ctaButton}</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </div>
  );
}

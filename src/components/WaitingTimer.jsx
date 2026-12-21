import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { MiniSoundBars } from './CuteGraphics';

export function formatElapsedTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function WaitingTimer({
  label,
  elapsedSeconds,
  showQuickMute = false,
  onToggleMusic,
}) {
  const formatted = formatElapsedTime(elapsedSeconds);

  return (
    <div className="relative z-10 shrink-0 pt-2 flex items-center justify-between gap-2">
      {showQuickMute ? (
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label="Tắt nhạc nền"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FCEAEA]/90 border border-[#F3D2D2] text-[#D97777] text-[10.5px] font-semibold cursor-pointer shrink-0"
        >
          <MiniSoundBars colorClass="bg-[#D97777]" />
          <span>Tắt nhạc</span>
        </button>
      ) : (
        <span />
      )}

      <div className="max-w-full inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-[#EFE1DB] shadow-[0_3px_10px_rgba(217,119,119,0.08)] backdrop-blur-md">
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D97777] opacity-65" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#D97777]" />
        </span>
        <motion.span
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex shrink-0"
        >
          <Clock className="w-3 h-3 text-[#D97777]" />
        </motion.span>
        <p className="text-[10.5px] leading-tight text-[#6C645B] font-medium truncate">
          {label}:{' '}
          <span className="font-bold tabular-nums text-[#2D2A26]">
            {formatted}
          </span>
        </p>
      </div>
    </div>
  );
}

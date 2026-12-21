import { Clock } from 'lucide-react';

export function formatElapsedTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function WaitingTimer({ label, elapsedSeconds }) {
  const formatted = formatElapsedTime(elapsedSeconds);

  return (
    <div className="shrink-0 px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex justify-end pointer-events-none">
      <div className="pointer-events-auto max-w-full inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5EFE6]/95 border border-[#E6DDD0] shadow-[0_2px_10px_rgba(45,42,38,0.06)] backdrop-blur-sm">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D97777] opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D97777]" />
        </span>
        <Clock className="w-3.5 h-3.5 text-[#D97777] shrink-0" />
        <p className="text-[11px] leading-tight text-[#6C645B] font-medium truncate">
          {label}:{' '}
          <span className="font-semibold tabular-nums text-[#2D2A26]">
            {formatted}
          </span>
        </p>
      </div>
    </div>
  );
}

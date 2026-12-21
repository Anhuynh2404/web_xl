import { motion } from 'framer-motion';
import { ArrowLeft, Volume2 } from 'lucide-react';

export function ProgressBar({
  currentStep,
  totalSteps,
  stepTitle,
  isMusicPlaying,
  onToggleMusic,
  onBack,
}) {
  const progressPercent = (currentStep / totalSteps) * 100;

  return (
    <header className="shrink-0 px-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 bg-[#FDFBF7]/90 backdrop-blur-sm border-b border-[#EAE2D6]/70">
      <div className="flex items-center justify-between min-h-[44px] mb-1.5 gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Quay lại bước trước"
              className="min-w-[44px] min-h-[44px] -ml-2.5 rounded-full flex items-center justify-center text-[#726A60] hover:text-[#2D2A26] hover:bg-[#F5EFE6] active:bg-[#EFE6DA] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          ) : (
            <span className="w-2 h-2 rounded-full bg-[#D97777] shrink-0 mr-1" />
          )}
          <span className="text-xs font-medium tracking-wide uppercase text-[#726A60] truncate">
            Bước {currentStep}/{totalSteps} · {stepTitle}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Nếu nhạc đang bật ở các bước sau, hiển thị nút tắt nhanh với vùng chạm 44x44px */}
          {currentStep > 1 && isMusicPlaying && (
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label="Tắt nhạc nền"
              title="Đang phát nhạc nền (bấm để tắt)"
              className="min-w-[44px] min-h-[44px] -my-2 flex items-center justify-center cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-[#F8E8E8] text-[#D97777] flex items-center justify-center hover:bg-[#F2DADA] transition-colors">
                <Volume2 className="w-4 h-4" />
              </span>
            </button>
          )}

          {/* Visual step dots */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: totalSteps }, (_, idx) => {
              const stepNum = idx + 1;
              const isActive = stepNum === currentStep;
              const isPassed = stepNum < currentStep;
              return (
                <span
                  key={stepNum}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-5 bg-[#D97777]'
                      : isPassed
                        ? 'w-2 bg-[#D97777]/55'
                        : 'w-2 bg-[#E3D9CC]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Slim top progress bar */}
      <div className="h-1 w-full rounded-full bg-[#EDE6DC] overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[#D97777]"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        />
      </div>
    </header>
  );
}

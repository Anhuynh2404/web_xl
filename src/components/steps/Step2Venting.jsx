import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';

export function getAngerMilestone(level, milestones) {
  return (
    milestones.find((m) => level >= m.min && level <= m.max) ||
    milestones[milestones.length - 1]
  );
}

export function Step2Venting({
  config,
  angerLevel,
  onAngerChange,
  punchCount,
  onPunch,
  onNext,
}) {
  const { screen2 } = config;
  const punchControls = useAnimationControls();
  const [floatingHits, setFloatingHits] = useState([]);
  const hitIdRef = useRef(0);

  const currentMilestone = useMemo(
    () => getAngerMilestone(angerLevel, screen2.angerMilestones),
    [angerLevel, screen2.angerMilestones]
  );

  const sliderProgress = ((angerLevel - 1) / 99) * 100;

  const handlePunchClick = () => {
    onPunch();

    // Haptic feedback nhẹ trên điện thoại Android nếu hỗ trợ
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(18);
    }

    // Hiệu ứng shake tức thì mỗi lần bấm
    punchControls.start({
      x: [0, -9, 9, -6, 6, -2, 0],
      rotate: [0, -5, 5, -3, 3, 0],
      scale: [1, 0.91, 1.05, 1],
      transition: { duration: 0.32, ease: 'easeOut' },
    });

    // Chữ hiệu ứng nhỏ bay lên xung quanh nút
    const words = screen2.punchSection.hitWords;
    const word = words[hitIdRef.current % words.length];
    const id = ++hitIdRef.current;
    const offsetX = Math.round((Math.random() - 0.5) * 90);

    setFloatingHits((prev) => [...prev.slice(-5), { id, word, offsetX }]);
    window.setTimeout(() => {
      setFloatingHits((prev) => prev.filter((item) => item.id !== id));
    }, 650);
  };

  const counterText =
    punchCount > 0
      ? screen2.punchSection.counterTemplate.replace('{count}', String(punchCount))
      : screen2.punchSection.emptyCounterText;

  return (
    <div className="flex flex-col h-full justify-between gap-4">
      <div className="space-y-3.5 pt-0.5">
        {/* Heading */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D97777]">
            <Flame className="w-3.5 h-3.5" />
            <span>{screen2.badge}</span>
          </div>
          <h2
            className="text-xl font-bold text-[#2D2A26] leading-snug"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {screen2.title}
          </h2>
        </div>

        {/* Phần A: Thanh trượt đo độ giận (1 - 100) */}
        <div className="rounded-3xl bg-white border border-[#EAE2D6] p-4 shadow-[0_6px_22px_rgba(45,42,38,0.04)] space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#726A60]">
              {screen2.sliderLabel}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F8E8E8] text-[#B95B5B] text-xs font-bold tabular-nums">
              {angerLevel} / 100
            </span>
          </div>

          {/* Emoji + mô tả trạng thái đổi mượt theo 4 mốc */}
          <div className="flex items-center gap-3.5 rounded-2xl bg-[#FDFBF7] border border-[#F0E9DE] px-3.5 py-3 min-h-[72px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentMilestone.label}
                initial={{ scale: 0.65, rotate: -10, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0.65, rotate: 10, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                className="text-3xl leading-none select-none shrink-0"
                role="img"
                aria-label={currentMilestone.label}
              >
                {currentMilestone.emoji}
              </motion.span>
            </AnimatePresence>

            <div className="min-w-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMilestone.label}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <p className="text-sm font-bold text-[#2D2A26] leading-snug">
                    {currentMilestone.label}
                  </p>
                  <p className="text-xs text-[#726A60] leading-relaxed mt-0.5">
                    {currentMilestone.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Range Slider with comfortable touch padding */}
          <div className="space-y-1">
            <div className="py-2.5 flex items-center">
              <input
                type="range"
                min={1}
                max={100}
                value={angerLevel}
                onChange={(e) => onAngerChange(Number(e.target.value))}
                aria-label={screen2.sliderLabel}
                className="anger-slider"
                style={{
                  background: `linear-gradient(to right, #D97777 0%, #D97777 ${sliderProgress}%, #EAE2D6 ${sliderProgress}%, #EAE2D6 100%)`,
                }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-medium text-[#8B8278] px-0.5">
              <span>1 · Dỗi nhẹ</span>
              <span>50</span>
              <span>100 · Đuổi về</span>
            </div>
          </div>
        </div>

        {/* Phần B: Nút tròn lớn xả stress */}
        <div className="rounded-3xl bg-white border border-[#EAE2D6] px-4 py-4 shadow-[0_6px_22px_rgba(45,42,38,0.04)] flex flex-col items-center text-center overflow-hidden">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#726A60] mb-3">
            {screen2.punchSection.label}
          </span>

          <div className="relative flex items-center justify-center my-1">
            {/* Floating hit words on tap */}
            <AnimatePresence>
              {floatingHits.map((hit) => (
                <motion.span
                  key={hit.id}
                  initial={{ opacity: 1, y: -12, x: hit.offsetX, scale: 0.85 }}
                  animate={{ opacity: 0, y: -68, x: hit.offsetX, scale: 1.12 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.58, ease: 'easeOut' }}
                  className="pointer-events-none absolute top-0 z-20 text-xs font-bold text-[#C66363] whitespace-nowrap select-none"
                >
                  {hit.word}
                </motion.span>
              ))}
            </AnimatePresence>

            <motion.button
              type="button"
              animate={punchControls}
              onClick={handlePunchClick}
              className="relative w-32 h-32 rounded-full bg-gradient-to-b from-[#E18787] to-[#D97777] hover:from-[#D97777] hover:to-[#C66363] text-white shadow-[0_12px_28px_rgba(217,119,119,0.38)] border-4 border-[#F8E8E8] flex flex-col items-center justify-center gap-1 px-3 select-none cursor-pointer focus:outline-none active:shadow-[0_4px_14px_rgba(217,119,119,0.4)]"
            >
              <span className="text-2xl leading-none" role="img" aria-label="punch">
                👊
              </span>
              <span className="text-[12px] font-bold leading-tight">
                {screen2.punchSection.buttonText}
              </span>
            </motion.button>
          </div>

          {/* Combo counter */}
          <motion.div
            key={punchCount}
            initial={punchCount > 0 ? { scale: 1.07 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 24 }}
            className={`mt-3 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              punchCount > 0
                ? 'bg-[#F8E8E8] text-[#B95B5B]'
                : 'bg-[#F5EFE6] text-[#726A60]'
            }`}
          >
            {counterText}
          </motion.div>
        </div>
      </div>

      {/* Primary button to Step 3 */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNext}
        className="w-full min-h-[50px] py-3.5 px-5 rounded-2xl bg-[#D97777] hover:bg-[#C66363] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(217,119,119,0.28)] transition-colors cursor-pointer"
      >
        <span>{screen2.ctaButton}</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </div>
  );
}

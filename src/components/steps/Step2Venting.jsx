import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';
import { playPunchSound } from '../../utils/sound';

const DEFAULT_HIT_ICONS = ['👊', '💥', '💢', '⭐', '💫'];

// Bảng màu & chuyển động riêng cho 3 cấp độ giận (hồng phấn -> cam đào -> đỏ san hô)
const ANGER_TIERS = [
  {
    glow: 'radial-gradient(circle, rgba(244,182,198,0.58) 0%, rgba(244,182,198,0.18) 52%, rgba(253,251,247,0) 74%)',
    stickerShadow: 'drop-shadow(0 8px 16px rgba(232,148,172,0.34))',
    badgeClass: 'bg-[#FCEBF0] text-[#B85571] border-[#F6D2DD]',
    thumbColor: '#E58FA5',
    thumbGlow: 'rgba(229, 143, 165, 0.45)',
    fillEnd: '#E892A8',
    idleAnimate: {
      rotate: [-3.5, 3.5, -3.5],
      y: [0, -3, 0],
    },
    idleTransition: {
      duration: 2.8,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  {
    glow: 'radial-gradient(circle, rgba(246,166,120,0.55) 0%, rgba(246,166,120,0.18) 52%, rgba(253,251,247,0) 74%)',
    stickerShadow: 'drop-shadow(0 8px 18px rgba(230,132,88,0.34))',
    badgeClass: 'bg-[#FDEEE5] text-[#C25C36] border-[#F8D4BF]',
    thumbColor: '#E37E5B',
    thumbGlow: 'rgba(227, 126, 91, 0.48)',
    fillEnd: '#E27A58',
    idleAnimate: {
      y: [0, -5, 0, -2.5, 0],
      scale: [1, 1.03, 0.99, 1.015, 1],
    },
    idleTransition: {
      duration: 1.45,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  {
    glow: 'radial-gradient(circle, rgba(226,102,102,0.56) 0%, rgba(226,102,102,0.2) 52%, rgba(253,251,247,0) 74%)',
    stickerShadow: 'drop-shadow(0 10px 20px rgba(208,78,78,0.38))',
    badgeClass: 'bg-[#FBE4E4] text-[#B83B3B] border-[#F3C0C0]',
    thumbColor: '#C84C4C',
    thumbGlow: 'rgba(200, 76, 76, 0.5)',
    fillEnd: '#C84C4C',
    idleAnimate: {
      x: [-2.5, 2.5, -2, 2, -1.5, 1.5, 0],
      rotate: [-1.8, 1.8, -1.3, 1.3, 0],
    },
    idleTransition: {
      duration: 0.45,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
];

function FloatingMoodIcons({ tierIndex }) {
  if (tierIndex === 0) {
    return (
      <>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, -6, 0], x: [0, 3, 0], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none select-none absolute -top-1 left-2 text-base"
        >
          ☁️
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, -4, 0], scale: [0.85, 1.15, 0.85], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="pointer-events-none select-none absolute top-2 right-1 text-sm"
        >
          ✨
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, -4, 0], opacity: [0.55, 0.95, 0.55] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
          className="pointer-events-none select-none absolute bottom-2 left-1 text-xs"
        >
          ✨
        </motion.span>
      </>
    );
  }

  if (tierIndex === 1) {
    return (
      <>
        <motion.span
          aria-hidden="true"
          animate={{ scale: [0.88, 1.24, 0.88], rotate: [-6, 6, -6] }}
          transition={{ duration: 0.95, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none select-none absolute -top-1 right-1 text-lg"
        >
          💢
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={{ scale: [0.75, 1.1, 0.75], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="pointer-events-none select-none absolute top-5 left-0 text-xs"
        >
          💢
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={{ x: [0, -4, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="pointer-events-none select-none absolute bottom-2 right-1 text-sm"
        >
          💨
        </motion.span>
      </>
    );
  }

  return (
    <>
      <motion.span
        aria-hidden="true"
        animate={{ y: [10, -18], opacity: [0, 1, 0.9, 0], scale: [0.8, 1.12, 0.95] }}
        transition={{ duration: 1.35, repeat: Infinity, ease: 'easeOut' }}
        className="pointer-events-none select-none absolute bottom-1 left-2 text-lg"
      >
        🔥
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ y: [10, -20], opacity: [0, 1, 0.9, 0], scale: [0.75, 1.08, 0.9] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut', delay: 0.45 }}
        className="pointer-events-none select-none absolute bottom-2 right-1 text-lg"
      >
        🔥
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ y: [4, -10, 4], scale: [0.9, 1.18, 0.9], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        className="pointer-events-none select-none absolute -top-1 right-2 text-base"
      >
        ⚡
      </motion.span>
    </>
  );
}

export function getAngerMilestone(level, milestones) {
  return (
    milestones.find((m) => level >= m.min && level <= m.max) ||
    milestones[milestones.length - 1]
  );
}

export function getPunchStage(count, stages) {
  return (
    stages.find((stage) => count >= stage.min && count <= stage.max) ||
    stages[stages.length - 1]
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
  const { screen2, punchStages } = config;
  const punchControls = useAnimationControls();
  const [floatingIcons, setFloatingIcons] = useState([]);
  const [impactPulseKey, setImpactPulseKey] = useState(0);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const effectIdRef = useRef(0);

  // Preload toàn bộ ảnh trạng thái độ giận + 4 ảnh cấp độ đấm ngay khi mở Màn hình 2
  useEffect(() => {
    const allImages = [
      ...screen2.angerMilestones.map((m) => m.image),
      ...punchStages.map((s) => s.image),
    ].filter(Boolean);

    allImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [screen2.angerMilestones, punchStages]);

  const currentMilestoneIndex = useMemo(() => {
    const idx = screen2.angerMilestones.findIndex(
      (m) => angerLevel >= m.min && angerLevel <= m.max
    );
    return idx >= 0 ? idx : screen2.angerMilestones.length - 1;
  }, [angerLevel, screen2.angerMilestones]);

  const currentMilestone = screen2.angerMilestones[currentMilestoneIndex];

  const tierIndex = useMemo(() => {
    const total = screen2.angerMilestones.length;
    if (total <= 1) return 0;
    const ratio = currentMilestoneIndex / (total - 1);
    if (ratio <= 0.34) return 0;
    if (ratio <= 0.7) return 1;
    return 2;
  }, [currentMilestoneIndex, screen2.angerMilestones.length]);

  const tierStyle = ANGER_TIERS[tierIndex];

  const currentPunchStage = useMemo(
    () => getPunchStage(punchCount, punchStages),
    [punchCount, punchStages]
  );

  const sliderProgress = ((angerLevel - 1) / 99) * 100;

  const handleFacePunch = (event) => {
    const nextCount = punchCount + 1;
    onPunch();
    setImpactPulseKey((prev) => prev + 1);

    playPunchSound(nextCount);

    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(20);
    }

    punchControls.start({
      x: [0, -12, 12, -8, 6, 0],
      y: [0, 3, -2, 2, 0],
      rotate: [0, -6, 6, -3, 2, 0],
      scaleX: [1, 1.09, 0.94, 1],
      scaleY: [1, 0.88, 1.04, 1],
      transition: { duration: 0.15, ease: 'easeOut' },
    });

    const rect = event.currentTarget.getBoundingClientRect();
    const hasPointerCoords = event.clientX !== 0 || event.clientY !== 0;
    const originX = hasPointerCoords ? event.clientX - rect.left : rect.width / 2;
    const originY = hasPointerCoords ? event.clientY - rect.top : rect.height / 2;

    const iconsPool = screen2.punchSection.hitIcons?.length
      ? screen2.punchSection.hitIcons
      : DEFAULT_HIT_ICONS;

    const newItems = Array.from({ length: 2 }, () => {
      const id = ++effectIdRef.current;
      const icon = iconsPool[Math.floor(Math.random() * iconsPool.length)];
      const angle = Math.random() * Math.PI * 2;
      const distance = 34 + Math.random() * 40;
      const dx = Math.round(Math.cos(angle) * distance);
      const dy = Math.round(Math.sin(angle) * distance - 20);
      const rotate = Math.round((Math.random() - 0.5) * 50);

      return { id, icon, x: originX, y: originY, dx, dy, rotate };
    });

    const newIds = new Set(newItems.map((item) => item.id));
    setFloatingIcons((prev) => [...prev.slice(-10), ...newItems]);

    window.setTimeout(() => {
      setFloatingIcons((prev) => prev.filter((item) => !newIds.has(item.id)));
    }, 560);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between gap-2.5">
      {/* Giữ sẵn các ảnh mốc độ giận ở trạng thái đã decode */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed w-0 h-0 overflow-hidden opacity-0"
      >
        {screen2.angerMilestones.map((m) =>
          m.image ? (
            <img
              key={m.image}
              src={m.image}
              alt=""
              loading="eager"
              decoding="sync"
            />
          ) : null
        )}
      </div>

      {/* Tiêu đề gọn ở đỉnh màn hình */}
      <div className="shrink-0 flex items-center justify-between gap-2">
        <h2
          className="text-[17px] font-bold text-[#2D2A26] leading-snug"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {screen2.title}
        </h2>
        <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FCEAEA]/90 text-[10.5px] font-semibold text-[#C65E5E]">
          <Flame className="w-3 h-3" />
          <span>{screen2.badge}</span>
        </span>
      </div>

      {/* Vùng giữa co giãn linh hoạt (chỉ cuộn nội bộ nếu màn hình cực nhỏ, nút dưới luôn cố định) */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden soft-scroll flex flex-col justify-center gap-2.5 py-0.5">
        {/* Phần A: Thang đo độ giận — 1 card tổng thoáng mắt, tự co giãn theo dvh */}
        <div className="shrink-0 rounded-[24px] bg-white/92 backdrop-blur-sm border border-[#F0E1DB] px-4 pt-3 pb-2.5 shadow-[0_8px_24px_rgba(217,119,119,0.07)] overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#726A60]">
              {screen2.sliderLabel}
            </span>
            <motion.span
              key={tierIndex}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold tabular-nums transition-colors duration-300 ${tierStyle.badgeClass}`}
            >
              {angerLevel} / 100
            </motion.span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="relative w-40 h-[min(126px,15.5dvh)] flex items-center justify-center">
              {/* Vầng sáng mờ radial glow đổi màu theo độ giận */}
              <motion.div
                aria-hidden="true"
                animate={{
                  background: tierStyle.glow,
                  scale: isDraggingSlider ? 1.09 : 1,
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="pointer-events-none absolute w-32 h-32 rounded-full blur-md"
              />

              <FloatingMoodIcons tierIndex={tierIndex} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMilestone.image || currentMilestone.label}
                  initial={{ scale: 0.68, opacity: 0, y: 6 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.72, opacity: 0, y: -5 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="relative z-10"
                >
                  <motion.div
                    animate={tierStyle.idleAnimate}
                    transition={tierStyle.idleTransition}
                    style={{ filter: tierStyle.stickerShadow }}
                    className="w-[min(116px,14.5dvh)] h-[min(120px,15dvh)] rounded-[28px] border-4 border-white bg-gradient-to-b from-[#FFFDFB] to-[#FFF6F2] flex items-center justify-center overflow-hidden p-1"
                  >
                    {currentMilestone.image ? (
                      <img
                        src={currentMilestone.image}
                        alt={currentMilestone.label}
                        draggable={false}
                        loading="eager"
                        decoding="sync"
                        className="w-full h-full object-contain select-none pointer-events-none"
                      />
                    ) : (
                      <span
                        className="text-5xl leading-none select-none"
                        role="img"
                        aria-label={currentMilestone.label}
                      >
                        {currentMilestone.emoji}
                      </span>
                    )}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-1.5 min-h-[42px] flex flex-col items-center justify-center px-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMilestone.label}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-0.5"
                >
                  <p
                    className="text-[15px] font-bold text-[#2D2A26] leading-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {currentMilestone.label}
                  </p>
                  <p className="text-[11.5px] text-[#726A60] leading-snug max-w-[260px] mx-auto">
                    {currentMilestone.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-1 space-y-0.5">
            <div className="py-1.5 flex items-center">
              <input
                type="range"
                min={1}
                max={100}
                value={angerLevel}
                onChange={(e) => onAngerChange(Number(e.target.value))}
                onPointerDown={() => setIsDraggingSlider(true)}
                onPointerUp={() => setIsDraggingSlider(false)}
                onPointerCancel={() => setIsDraggingSlider(false)}
                onTouchStart={() => setIsDraggingSlider(true)}
                onTouchEnd={() => setIsDraggingSlider(false)}
                aria-label={screen2.sliderLabel}
                className={`anger-slider ${isDraggingSlider ? 'is-dragging' : ''}`}
                style={{
                  '--thumb-color': tierStyle.thumbColor,
                  '--thumb-glow': tierStyle.thumbGlow,
                  background: `linear-gradient(to right, #F4B8C4 0%, ${tierStyle.fillEnd} ${sliderProgress}%, #EDE5DA ${sliderProgress}%, #EDE5DA 100%)`,
                }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-medium text-[#8B8278] px-0.5">
              <span>1 · Dỗi nhẹ</span>
              <span>50 · Giận lắm</span>
              <span>100 · Đuổi về</span>
            </div>
          </div>
        </div>

        {/* Phần B: Đấm khuôn mặt xả stress 4 cấp độ — kích thước co giãn theo dvh */}
        <div className="shrink-0 rounded-[24px] bg-white/92 backdrop-blur-sm border border-[#F0E1DB] px-4 py-3 shadow-[0_8px_24px_rgba(217,119,119,0.07)] flex flex-col items-center text-center overflow-hidden select-none">
          <div className="w-full flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#726A60]">
              {screen2.punchSection.label}
            </span>
            <motion.span
              key={punchCount}
              initial={punchCount > 0 ? { scale: 1.2 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 480, damping: 22 }}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums transition-colors ${
                punchCount > 0
                  ? 'bg-gradient-to-r from-[#E28585] to-[#D97777] text-white shadow-[0_3px_10px_rgba(217,119,119,0.35)]'
                  : 'bg-[#F5EFE6] text-[#726A60]'
              }`}
            >
              Combo: {punchCount} cú đấm
            </motion.span>
          </div>

          <div className="relative flex items-center justify-center my-0.5 touch-manipulation select-none">
            {currentPunchStage.level > 1 && (
              <motion.span
                key={`stage-wave-${currentPunchStage.level}`}
                aria-hidden="true"
                initial={{ scale: 0.92, opacity: 0.65 }}
                animate={{ scale: 1.35, opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="pointer-events-none absolute w-[min(176px,20.5dvh)] h-[min(176px,20.5dvh)] rounded-full border-2 border-[#D97777]"
              />
            )}

            <motion.button
              type="button"
              animate={punchControls}
              onClick={handleFacePunch}
              aria-label={`Đấm xả giận — ${currentPunchStage.status}`}
              className="relative w-[min(176px,20.5dvh)] h-[min(176px,20.5dvh)] rounded-full bg-[#FDFBF7] border-4 border-[#D97777]/80 ring-4 ring-[#FBEAEA] shadow-[0_12px_28px_rgba(217,119,119,0.26)] cursor-pointer focus:outline-none touch-manipulation select-none active:border-[#C66363]"
              style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
            >
              <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                {punchStages.map((stage) => {
                  const isActive = stage.level === currentPunchStage.level;
                  return (
                    <img
                      key={stage.level}
                      src={stage.image}
                      alt={stage.status}
                      loading="eager"
                      decoding="sync"
                      draggable={false}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none transition-opacity duration-75 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  );
                })}

                {impactPulseKey > 0 && (
                  <motion.span
                    key={impactPulseKey}
                    initial={{ opacity: 0.35 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full bg-[#D97777]"
                  />
                )}
              </div>

              {punchCount === 0 && (
                <motion.span
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#E28585] to-[#D97777] text-white text-[10.5px] font-semibold whitespace-nowrap shadow-[0_4px_12px_rgba(217,119,119,0.42)]"
                >
                  Chạm để đấm 👊
                </motion.span>
              )}

              <div className="pointer-events-none absolute inset-0 overflow-visible z-20">
                <AnimatePresence>
                  {floatingIcons.map((item) => (
                    <motion.span
                      key={item.id}
                      initial={{
                        opacity: 1,
                        scale: 0.7,
                        x: item.x - 14,
                        y: item.y - 14,
                        rotate: 0,
                      }}
                      animate={{
                        opacity: 0,
                        scale: 1.35,
                        x: item.x - 14 + item.dx,
                        y: item.y - 14 + item.dy,
                        rotate: item.rotate,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.52, ease: 'easeOut' }}
                      className="absolute top-0 left-0 text-2xl leading-none select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]"
                    >
                      {item.icon}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </motion.button>
          </div>

          <div className="mt-3 space-y-1.5 w-full px-1">
            <div className="min-h-[32px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentPunchStage.level}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="text-xs font-medium text-[#575048] leading-snug"
                >
                  {currentPunchStage.status}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
              {punchStages.map((stage) => {
                const isReached = currentPunchStage.level >= stage.level;
                const isCurrent = currentPunchStage.level === stage.level;
                return (
                  <motion.span
                    key={stage.level}
                    animate={{ width: isCurrent ? 20 : 7 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                    className={`h-1.5 rounded-full transition-colors duration-300 ${
                      isCurrent
                        ? 'bg-[#D97777]'
                        : isReached
                          ? 'bg-[#E9A9A9]'
                          : 'bg-[#ECE3D8]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Nút chính luôn cố định ở đáy khung 100dvh */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNext}
        className="btn-shimmer shrink-0 w-full min-h-[48px] py-3 px-5 rounded-2xl bg-gradient-to-r from-[#E28585] via-[#D97777] to-[#CF6B6B] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(217,119,119,0.3)] transition-shadow cursor-pointer"
      >
        <span>{screen2.ctaButton}</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </div>
  );
}

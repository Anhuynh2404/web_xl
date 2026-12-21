import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { CuteHeartSealSvg } from '../CuteGraphics';

const cardVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 52 : -52,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? -52 : 52,
    opacity: 0,
    scale: 0.97,
  }),
};

export function Step3Apology({ config, onNext }) {
  const cards = config.apologyCards;
  const { screen3 } = config;

  const [cardIndex, setCardIndex] = useState(0);
  const [cardDirection, setCardDirection] = useState(1);

  const dragX = useMotionValue(0);
  const cardRotate = useTransform(dragX, [-160, 0, 160], [-5.5, 0, 5.5]);

  const currentCard = cards[cardIndex];
  const isFirstCard = cardIndex === 0;
  const isLastCard = cardIndex === cards.length - 1;
  const remainingCards = cards.length - 1 - cardIndex;

  const goToCard = (nextIdx) => {
    if (nextIdx < 0 || nextIdx >= cards.length || nextIdx === cardIndex) return;
    dragX.set(0);
    setCardDirection(nextIdx > cardIndex ? 1 : -1);
    setCardIndex(nextIdx);
  };

  const handleDragEnd = (_, info) => {
    const swipeThreshold = 50;
    const velocityThreshold = 380;

    if (
      (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) &&
      !isLastCard
    ) {
      goToCard(cardIndex + 1);
    } else if (
      (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) &&
      !isFirstCard
    ) {
      goToCard(cardIndex - 1);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
      {/* Minimalist stationery eyebrow */}
      <div className="shrink-0 flex items-center justify-between pt-0.5">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B8278]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D97777]" />
          <span>{screen3.eyebrow}</span>
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#F7EFE8] text-xs font-semibold tabular-nums text-[#7C7267]">
          {currentCard.stepLabel}
        </span>
      </div>

      {/* Swipeable handcrafted stationery card centered in remaining space */}
      <div className="flex-1 min-h-0 flex flex-col justify-center">
        <div className="relative py-2">
          {remainingCards >= 2 && (
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ rotate: 1.8, y: 11, scale: 0.94 }}
              className="absolute inset-x-4 bottom-0 top-5 rounded-[26px] bg-[#F5ECE2]/75 border border-[#EAE0D4]/75"
            />
          )}
          {remainingCards >= 1 && (
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ rotate: -1.4, y: 5, scale: 0.97 }}
              className="absolute inset-x-2 bottom-1 top-3 rounded-[26px] bg-[#FAF4EC] border border-[#EDE3D7]"
            />
          )}

          <div className="relative min-h-[260px] max-h-[62dvh] flex items-stretch touch-pan-y">
            <AnimatePresence mode="wait" custom={cardDirection}>
              <motion.article
                key={currentCard.id}
                custom={cardDirection}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                style={{ x: dragX, rotate: cardRotate }}
                onDragEnd={handleDragEnd}
                className="relative z-10 w-full rounded-[26px] bg-gradient-to-b from-white to-[#FFFDF9] border border-[#EFE1DB] px-6 py-6 shadow-[0_14px_38px_rgba(45,42,38,0.06)] flex flex-col justify-between select-none cursor-grab active:cursor-grabbing overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F6D3D8] via-[#E28F8F] to-[#F6D3D8] opacity-75"
                />

                <div className="space-y-4 overflow-y-auto soft-scroll pr-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-[1.5px] rounded-full bg-[#D97777]" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B95B5B]">
                        {currentCard.category}
                      </span>
                    </div>
                    <CuteHeartSealSvg className="w-8 h-8 shrink-0 opacity-90" />
                  </div>

                  <h2
                    className="text-[21px] font-bold text-[#2D2A26] leading-[1.35]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {currentCard.title}
                  </h2>

                  <p className="text-[15px] leading-[1.78] text-[#4E4840] font-normal">
                    {currentCard.content}
                  </p>
                </div>

                <div className="shrink-0 pt-2.5 mt-4 border-t border-[#F4ECE4] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => goToCard(cardIndex - 1)}
                    disabled={isFirstCard}
                    className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-1 text-xs font-medium text-[#8B8278] hover:text-[#2D2A26] disabled:opacity-0 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Quay lại</span>
                  </button>

                  <div className="flex items-center">
                    {cards.map((card, idx) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => goToCard(idx)}
                        aria-label={`Đọc thẻ ${idx + 1}`}
                        className="min-h-[44px] px-1.5 flex items-center justify-center cursor-pointer"
                      >
                        <motion.span
                          animate={{ width: idx === cardIndex ? 24 : 8 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                          className={`h-1.5 rounded-full transition-colors duration-300 ${
                            idx === cardIndex
                              ? 'bg-[#D97777]'
                              : idx < cardIndex
                                ? 'bg-[#D97777]/45'
                                : 'bg-[#E3D9CC]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <span className="text-[11px] font-medium text-[#A2988D] w-14 text-right">
                    {isLastCard ? 'Hết' : `${cardIndex + 1}/${cards.length}`}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {!isLastCard && (
          <motion.p
            animate={{ opacity: [0.55, 0.9, 0.55] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-3 text-center text-[11px] text-[#9A9085]"
          >
            {screen3.swipeHint}
          </motion.p>
        )}
      </div>

      {/* Bottom CTA always pinned */}
      <div className="shrink-0 pt-1">
        <AnimatePresence mode="wait">
          {!isLastCard ? (
            <motion.button
              key="next-card-btn"
              type="button"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => goToCard(cardIndex + 1)}
              className="w-full min-h-[48px] py-3.5 px-5 rounded-2xl bg-[#2D2A26] hover:bg-[#3F3B36] text-[#FDFBF7] font-medium text-sm flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(45,42,38,0.16)] transition-colors cursor-pointer"
            >
              <span>{screen3.nextCardButton}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          ) : (
            <motion.button
              key="final-step-btn"
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={onNext}
              className="btn-shimmer w-full min-h-[50px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#E28585] via-[#D97777] to-[#CF6B6B] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_12px_28px_rgba(217,119,119,0.34)] transition-shadow cursor-pointer"
            >
              <span>{screen3.finalCtaButton}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

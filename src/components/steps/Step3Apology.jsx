import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft } from 'lucide-react';

const cardVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export function Step3Apology({ config, onNext }) {
  const cards = config.apologyCards;
  const { screen3 } = config;

  const [cardIndex, setCardIndex] = useState(0);
  const [cardDirection, setCardDirection] = useState(1);

  const currentCard = cards[cardIndex];
  const isFirstCard = cardIndex === 0;
  const isLastCard = cardIndex === cards.length - 1;

  const goToCard = (nextIdx) => {
    if (nextIdx < 0 || nextIdx >= cards.length || nextIdx === cardIndex) return;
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
    <div className="flex flex-col h-full justify-between gap-6">
      {/* Minimalist top header */}
      <div className="pt-2 flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8B8278]">
          {screen3.eyebrow}
        </span>
        <span className="text-xs font-medium tabular-nums text-[#8B8278]">
          {currentCard.stepLabel}
        </span>
      </div>

      {/* Swipeable spacious apology card */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="relative">
          {/* Quiet paper-stack depth behind active card */}
          {!isLastCard && (
            <div
              aria-hidden="true"
              className="absolute inset-x-3 -bottom-2.5 h-6 rounded-b-3xl bg-[#F4EDE3] border border-[#EAE2D6]/80"
            />
          )}

          <div className="relative min-h-[300px] flex items-stretch touch-pan-y">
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
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                className="relative z-10 w-full rounded-3xl bg-white border border-[#EAE2D6] px-6 py-7 shadow-[0_10px_30px_rgba(45,42,38,0.04)] flex flex-col justify-between select-none cursor-grab active:cursor-grabbing"
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-[1.5px] bg-[#D97777]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B95B5B]">
                      {currentCard.category}
                    </span>
                  </div>

                  <h2
                    className="text-[22px] font-bold text-[#2D2A26] leading-[1.35]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {currentCard.title}
                  </h2>

                  <p className="text-[15px] leading-[1.8] text-[#4E4840] font-normal">
                    {currentCard.content}
                  </p>
                </div>

                {/* Minimalist pagination footer inside card */}
                <div className="pt-3 mt-5 border-t border-[#F3ECE2] flex items-center justify-between">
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
                        <span
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === cardIndex
                              ? 'w-6 bg-[#D97777]'
                              : idx < cardIndex
                                ? 'w-2 bg-[#D97777]/45'
                                : 'w-2 bg-[#E3D9CC]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <span className="text-[11px] text-[#A2988D] w-14 text-right">
                    {isLastCard ? 'Hết' : `${cardIndex + 1}/${cards.length}`}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Subtle gesture hint */}
        {!isLastCard && (
          <p className="mt-5 text-center text-[11px] text-[#9A9085]">
            {screen3.swipeHint}
          </p>
        )}
      </div>

      {/* Bottom CTA: "Tiếp theo" for cards 1–2; only show "Nghe câu cuối nha" after reaching card 3 */}
      <div className="pt-1">
        <AnimatePresence mode="wait">
          {!isLastCard ? (
            <motion.button
              key="next-card-btn"
              type="button"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => goToCard(cardIndex + 1)}
              className="w-full min-h-[50px] py-3.5 px-5 rounded-2xl bg-[#2D2A26] hover:bg-[#3F3B36] text-[#FDFBF7] font-medium text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(45,42,38,0.14)] transition-colors cursor-pointer"
            >
              <span>{screen3.nextCardButton}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          ) : (
            <motion.button
              key="final-step-btn"
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNext}
              className="w-full min-h-[52px] py-4 px-5 rounded-2xl bg-[#D97777] hover:bg-[#C66363] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(217,119,119,0.3)] transition-colors cursor-pointer"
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

import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Heart,
  HeartHandshake,
  MapPin,
  PackageCheck,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { CuteCelebrationBurst, CuteTreatCupSvg } from '../CuteGraphics';

export function Step4Response({
  config,
  selectedVouchers,
  onToggleVoucher,
  finalChoice,
  onSelectFinalChoice,
}) {
  const { screen4, punishmentVouchers } = config;

  const closingMessage = screen4.messageTemplate.replace(
    '{treat}',
    config.treatText
  );

  const chosenVouchers = punishmentVouchers.filter((v) =>
    selectedVouchers.includes(v.id)
  );

  const confirmation = finalChoice ? screen4.confirmations[finalChoice] : null;

  return (
    <AnimatePresence mode="wait">
      {!finalChoice ? (
        <motion.div
          key="decision-view"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="flex-1 min-h-0 flex flex-col justify-between gap-3"
        >
          {/* Thẻ lời nhắn ngoài đời thực gọn gàng ở trên */}
          <div className="shrink-0 relative rounded-[24px] bg-gradient-to-br from-white via-[#FFFDFB] to-[#FFF5F2] border border-[#F0DDD8] p-4 shadow-[0_10px_28px_rgba(217,119,119,0.09)] overflow-hidden">
            <div className="flex items-center justify-between gap-2.5">
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FCEAEA] border border-[#F5D6D6] text-[#B95B5B] text-[10.5px] font-semibold">
                  <MapPin className="w-3 h-3" />
                  <span>{screen4.badge}</span>
                </div>

                <p
                  className="text-[16px] leading-[1.48] font-bold text-[#2D2A26]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  “{closingMessage}”
                </p>
              </div>

              <div className="shrink-0 -mr-1">
                <CuteTreatCupSvg className="w-14 h-14 drop-shadow-[0_6px_12px_rgba(217,119,119,0.16)]" />
              </div>
            </div>
          </div>

          {/* Danh sách phiếu phạt ở vùng giữa (tự cuộn nội bộ nếu màn hình ngắn, không đẩy nút đáy) */}
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="shrink-0 space-y-0.5 px-0.5 mb-2">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D2A26]">
                  <Ticket className="w-4 h-4 text-[#D97777]" />
                  <span>{screen4.vouchersHeading}</span>
                </div>
                {selectedVouchers.length > 0 && (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="px-2.5 py-0.5 rounded-full bg-[#FCEAEA] text-[10.5px] font-bold text-[#C65E5E]"
                  >
                    Đã chọn 1/1
                  </motion.span>
                )}
              </div>
              <p className="text-[11.5px] text-[#726A60]">
                {screen4.vouchersSubheading}
              </p>
            </div>

            <div
              className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden soft-scroll space-y-2 pb-1 pr-0.5"
              role="radiogroup"
              aria-label={screen4.vouchersHeading}
            >
              {punishmentVouchers.map((voucher) => {
                const isSelected = selectedVouchers.includes(voucher.id);
                return (
                  <motion.button
                    key={voucher.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => onToggleVoucher(voucher.id)}
                    className={`relative w-full min-h-[52px] text-left px-3.5 py-2.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-2.5 overflow-hidden ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#FFF6F6] to-[#FFFDFB] border-[#D97777] shadow-[0_5px_14px_rgba(217,119,119,0.14)]'
                        : 'bg-white/92 border-[#ECE1D8] hover:border-[#DEC9BE]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-2 bottom-2 w-1 rounded-r-full transition-colors ${
                        isSelected ? 'bg-[#D97777]' : 'bg-transparent'
                      }`}
                    />

                    <div
                      className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        isSelected
                          ? 'bg-[#D97777] border-[#D97777] text-white scale-105'
                          : 'border-[#D5C9BC] bg-[#FDFBF7]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </motion.span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[13px] font-bold text-[#2D2A26] leading-snug">
                          {voucher.title}
                        </p>
                        <span
                          className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-colors ${
                            isSelected
                              ? 'bg-[#FCEAEA] border-[#F4CECE] text-[#B95B5B]'
                              : 'bg-[#F7F1EA] border-transparent text-[#726A60]'
                          }`}
                        >
                          {voucher.tag}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#726A60] leading-snug mt-0.5">
                        {voucher.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 2 nút hành động cuối luôn cố định gọn gàng ở đáy */}
          <div className="shrink-0 space-y-2 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectFinalChoice('coming_down')}
              className="btn-shimmer w-full min-h-[48px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#E28585] via-[#D97777] to-[#CF6B6B] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(217,119,119,0.34)] transition-shadow cursor-pointer"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <Heart className="w-4 h-4 fill-current" />
              </motion.span>
              <span>{screen4.primaryAction}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectFinalChoice('leave_at_gate')}
              className="w-full min-h-[44px] py-2.5 px-4 rounded-2xl bg-white/65 hover:bg-[#F5EFE6] border border-[#E0D5C8] text-[#6E675F] hover:text-[#2D2A26] font-medium text-[12.5px] transition-colors cursor-pointer"
            >
              {screen4.secondaryAction}
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="confirmation-view"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="flex-1 min-h-0 flex flex-col justify-center items-center text-center px-1"
        >
          <div className="relative w-full rounded-[28px] bg-white/95 backdrop-blur-sm border border-[#F0DDD8] px-6 py-7 shadow-[0_16px_44px_rgba(217,119,119,0.12)] space-y-4">
            <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
              <CuteCelebrationBurst variant={finalChoice} />

              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.2, 0.45] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0 rounded-full bg-[#F5BFC4]/55 blur-md"
              />

              <motion.div
                initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.06 }}
                className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FCEAEA] to-[#F7DADA] border-2 border-white text-[#D97777] shadow-[0_8px_20px_rgba(217,119,119,0.22)] flex items-center justify-center"
              >
                {finalChoice === 'coming_down' ? (
                  <HeartHandshake className="w-8 h-8" />
                ) : (
                  <PackageCheck className="w-8 h-8" />
                )}
              </motion.div>
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEAEA] text-[11px] font-semibold text-[#B95B5B]">
                <Sparkles className="w-3 h-3" />
                <span>{confirmation.badge}</span>
              </span>

              <h2
                className="text-[21px] font-bold text-[#2D2A26] leading-[1.36]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {confirmation.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#6E675F]">
                {confirmation.message}
              </p>
            </div>

            {chosenVouchers.length > 0 && (
              <div className="pt-3.5 border-t border-dashed border-[#ECDCD5] text-left space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B8278]">
                  Phiếu phạt anh đã ghi nhận
                </p>
                <ul className="space-y-1.5">
                  {chosenVouchers.map((item) => (
                    <li
                      key={item.id}
                      className="text-xs font-semibold text-[#2D2A26] bg-[#FFF7F6] border border-[#F4DFDC] rounded-xl px-3 py-2 flex items-center gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#D97777] shrink-0" />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  HeartHandshake,
  MapPin,
  PackageCheck,
  Sparkles,
  Ticket,
} from 'lucide-react';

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
          className="flex flex-col h-full justify-between gap-4"
        >
          <div className="space-y-4 pt-0.5">
            {/* Real-life closing message card */}
            <div className="rounded-3xl bg-white border border-[#EAE2D6] p-5 shadow-[0_8px_26px_rgba(45,42,38,0.04)] space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F8E8E8] text-[#B95B5B] text-[11px] font-medium">
                <MapPin className="w-3.5 h-3.5" />
                <span>{screen4.badge}</span>
              </div>

              <p
                className="text-[17px] leading-[1.6] font-semibold text-[#2D2A26]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                “{closingMessage}”
              </p>
            </div>

            {/* Punishment / Redemption vouchers selection */}
            <div className="space-y-2.5">
              <div className="space-y-0.5 px-0.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D2A26]">
                    <Ticket className="w-3.5 h-3.5 text-[#D97777]" />
                    <span>{screen4.vouchersHeading}</span>
                  </div>
                  {selectedVouchers.length > 0 && (
                    <span className="text-[11px] font-semibold text-[#D97777]">
                      Đã chọn {selectedVouchers.length}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#726A60]">
                  {screen4.vouchersSubheading}
                </p>
              </div>

              <div className="space-y-2">
                {punishmentVouchers.map((voucher) => {
                  const isSelected = selectedVouchers.includes(voucher.id);
                  return (
                    <motion.button
                      key={voucher.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      onClick={() => onToggleVoucher(voucher.id)}
                      className={`w-full min-h-[56px] text-left px-3.5 py-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? 'bg-[#FDF4F4] border-[#D97777] shadow-[0_4px_14px_rgba(217,119,119,0.12)]'
                          : 'bg-white border-[#EAE2D6] hover:border-[#D9CBB9]'
                      }`}
                    >
                      <div
                        className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#D97777] border-[#D97777] text-white'
                            : 'border-[#D3C8B9] bg-[#FDFBF7]'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[13.5px] font-semibold text-[#2D2A26] leading-snug">
                            {voucher.title}
                          </p>
                          <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#726A60]">
                            {voucher.tag}
                          </span>
                        </div>
                        <p className="text-xs text-[#726A60] leading-relaxed mt-0.5">
                          {voucher.description}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Two final action buttons */}
          <div className="space-y-2.5 pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectFinalChoice('coming_down')}
              className="w-full min-h-[52px] py-4 px-5 rounded-2xl bg-[#D97777] hover:bg-[#C66363] text-white font-semibold text-sm shadow-[0_10px_24px_rgba(217,119,119,0.3)] transition-colors cursor-pointer"
            >
              {screen4.primaryAction}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectFinalChoice('leave_at_gate')}
              className="w-full min-h-[48px] py-3.5 px-5 rounded-2xl bg-transparent hover:bg-[#F5EFE6] border border-[#DDD3C5] text-[#6E675F] hover:text-[#2D2A26] font-medium text-[13px] transition-colors cursor-pointer"
            >
              {screen4.secondaryAction}
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="confirmation-view"
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col h-full justify-center items-center text-center px-1"
        >
          <div className="w-full rounded-3xl bg-white border border-[#EAE2D6] px-6 py-8 shadow-[0_12px_36px_rgba(45,42,38,0.05)] space-y-5">
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.08 }}
              className="mx-auto w-14 h-14 rounded-2xl bg-[#F8E8E8] text-[#D97777] flex items-center justify-center"
            >
              {finalChoice === 'coming_down' ? (
                <HeartHandshake className="w-7 h-7" />
              ) : (
                <PackageCheck className="w-7 h-7" />
              )}
            </motion.div>

            <div className="space-y-2.5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#F5EFE6] text-[11px] font-medium text-[#726A60]">
                {confirmation.badge}
              </span>

              <h2
                className="text-[21px] font-bold text-[#2D2A26] leading-[1.38]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {confirmation.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#6E675F]">
                {confirmation.message}
              </p>
            </div>

            {chosenVouchers.length > 0 && (
              <div className="pt-4 border-t border-[#F3ECE2] text-left space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B8278]">
                  Phiếu phạt anh đã ghi nhận
                </p>
                <ul className="space-y-1.5">
                  {chosenVouchers.map((item) => (
                    <li
                      key={item.id}
                      className="text-xs text-[#2D2A26] flex items-center gap-2"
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

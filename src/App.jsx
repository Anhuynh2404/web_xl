import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { APOLOGY_CONFIG } from './data/config';
import { WaitingTimer } from './components/WaitingTimer';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Step1Intro } from './components/steps/Step1Intro';
import { Step2Venting, getAngerMilestone } from './components/steps/Step2Venting';
import { Step3Apology } from './components/steps/Step3Apology';
import { Step4Response } from './components/steps/Step4Response';
import {
  notifyFinalDecision,
  notifyLinkOpened,
  notifyVentingCompleted,
} from './utils/notify';

const TOTAL_STEPS = 4;

const stepVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -28 : 28,
    opacity: 0,
  }),
};

export default function App() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // State chung thu thập toàn bộ tương tác để gửi thông báo ngầm
  const [angerLevel, setAngerLevel] = useState(
    APOLOGY_CONFIG.screen2.defaultAngerLevel
  );
  const [punchCount, setPunchCount] = useState(0);
  const [selectedVouchers, setSelectedVouchers] = useState([]);
  const [finalChoice, setFinalChoice] = useState(null);

  // Cờ chống gửi trùng thông báo
  const hasNotifiedOpenRef = useRef(false);
  const lastVentingSnapshotRef = useRef(null);
  const hasNotifiedFinalRef = useRef(false);

  // Nhạc nền (mặc định tắt để tránh lỗi autoplay trên mobile)
  const audioRef = useRef(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);

  // Bộ đếm thời gian đứng chờ chạy ngầm liên tục không reset khi chuyển bước
  useEffect(() => {
    const startTime = Date.now();
    const timer = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const handleToggleMusic = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    if (isMusicPlaying) {
      audioEl.pause();
      setIsMusicPlaying(false);
      return;
    }

    try {
      setMusicError(false);
      audioEl.volume = 0.45;
      await audioEl.play();
      setIsMusicPlaying(true);
    } catch {
      setIsMusicPlaying(false);
      setMusicError(true);
    }
  };

  const triggerStep2Notification = () => {
    const snapshot = `${angerLevel}:${punchCount}`;
    if (lastVentingSnapshotRef.current === snapshot) return;
    lastVentingSnapshotRef.current = snapshot;

    const angerMilestone = getAngerMilestone(
      angerLevel,
      APOLOGY_CONFIG.screen2.angerMilestones
    );
    notifyVentingCompleted({
      angerLevel,
      angerMilestone,
      punchCount,
    });
  };

  const goToStep = (nextStep) => {
    if (nextStep < 1 || nextStep > TOTAL_STEPS || nextStep === step) return;

    if (step === 2 && nextStep > 2) {
      triggerStep2Notification();
    }

    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  };

  // Sự kiện 1: Bấm nút ở Màn hình 1 lần đầu
  const handleStartFromStep1 = () => {
    if (!hasNotifiedOpenRef.current) {
      hasNotifiedOpenRef.current = true;
      notifyLinkOpened();
    }
    goToStep(2);
  };

  // Sự kiện 2: Bấm nút Tiếp tục để rời Màn hình 2
  const handleContinueFromStep2 = () => {
    triggerStep2Notification();
    goToStep(3);
  };

  const handlePunch = () => {
    setPunchCount((prev) => prev + 1);
  };

  // Chỉ cho phép chọn 1 trong 4 phiếu phạt
  const handleToggleVoucher = (voucherId) => {
    setSelectedVouchers((prev) =>
      prev.includes(voucherId) ? [] : [voucherId]
    );
  };

  // Sự kiện 3: Bấm nút chốt ở Màn hình 4
  const handleSelectFinalChoice = (choice) => {
    setFinalChoice(choice);

    if (!hasNotifiedFinalRef.current) {
      hasNotifiedFinalRef.current = true;
      const chosenVoucherObjects = APOLOGY_CONFIG.punishmentVouchers.filter((v) =>
        selectedVouchers.includes(v.id)
      );
      notifyFinalDecision({
        choice,
        selectedVouchers: chosenVoucherObjects,
        elapsedSeconds,
      });
    }
  };

  return (
    <div className="h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#F4EFE6]">
      {/* Phần tử audio chạy xuyên suốt các bước, chỉ phát khi người dùng chủ động bật */}
      <audio
        ref={audioRef}
        src={APOLOGY_CONFIG.audio.bgMusicUrl}
        loop
        preload="none"
        onPause={() => setIsMusicPlaying(false)}
        onPlay={() => setIsMusicPlaying(true)}
      />

      {/* Khung Mobile-first căn giữa tối đa max-w-md, vừa khít 100dvh không cuộn trang ngoài */}
      <div className="relative w-full max-w-md h-screen h-[100dvh] overflow-hidden flex flex-col justify-between bg-[#FDFBF7] text-[#2D2A26] pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))] px-4 sm:border-x sm:border-[#E8DFD2] sm:shadow-[0_18px_56px_rgba(45,42,38,0.1)]">
        {/* Nền màu nước pastel dịu nhẹ chuyển sắc theo từng bước */}
        <AmbientBackdrop step={step} />

        {/* Khu vực nội dung 4 bước vừa khít 1 màn hình (bắt đầu ngay từ đỉnh, không header) */}
        <main className="relative z-10 flex-1 min-h-0 flex flex-col overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={step}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 min-h-0 flex flex-col justify-between overflow-hidden"
            >
              {step === 1 && (
                <Step1Intro
                  config={APOLOGY_CONFIG}
                  isMusicPlaying={isMusicPlaying}
                  musicError={musicError}
                  onToggleMusic={handleToggleMusic}
                  onNext={handleStartFromStep1}
                />
              )}
              {step === 2 && (
                <Step2Venting
                  config={APOLOGY_CONFIG}
                  angerLevel={angerLevel}
                  onAngerChange={setAngerLevel}
                  punchCount={punchCount}
                  onPunch={handlePunch}
                  onNext={handleContinueFromStep2}
                />
              )}
              {step === 3 && (
                <Step3Apology
                  config={APOLOGY_CONFIG}
                  onNext={() => goToStep(4)}
                />
              )}
              {step === 4 && (
                <Step4Response
                  config={APOLOGY_CONFIG}
                  selectedVouchers={selectedVouchers}
                  onToggleVoucher={handleToggleVoucher}
                  finalChoice={finalChoice}
                  onSelectFinalChoice={handleSelectFinalChoice}
                />
              )}
            </motion.section>
          </AnimatePresence>
        </main>

        {/* Bộ đếm thời gian gọn gàng ở đáy khung (kèm nút tắt nhạc nhỏ nếu đang bật ở bước 2–4) */}
        <WaitingTimer
          label={APOLOGY_CONFIG.waitingTimerPrefix}
          elapsedSeconds={elapsedSeconds}
          showQuickMute={step > 1 && isMusicPlaying}
          onToggleMusic={handleToggleMusic}
        />
      </div>
    </div>
  );
}

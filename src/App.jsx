import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { APOLOGY_CONFIG } from './data/config';
import { ProgressBar } from './components/ProgressBar';
import { WaitingTimer } from './components/WaitingTimer';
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
    x: direction > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -32 : 32,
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

  // Cờ chống gửi trùng thông báo khi quay lại bước cũ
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

    // Nếu người dùng rời Màn hình 2 sang bước tiếp theo bằng bất kỳ cách nào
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

  const handleToggleVoucher = (voucherId) => {
    setSelectedVouchers((prev) =>
      prev.includes(voucherId)
        ? prev.filter((id) => id !== voucherId)
        : [...prev, voucherId]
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

  const currentStepMeta = APOLOGY_CONFIG.steps[step - 1] ?? {
    shortTitle: `Bước ${step}`,
  };

  return (
    <div className="min-h-screen min-h-[100dvh] h-screen h-[100dvh] w-full overflow-x-hidden flex items-center justify-center bg-[#F4EFE6]">
      {/* Phần tử audio chạy xuyên suốt các bước, chỉ phát khi người dùng chủ động bật */}
      <audio
        ref={audioRef}
        src={APOLOGY_CONFIG.audio.bgMusicUrl}
        loop
        preload="none"
        onPause={() => setIsMusicPlaying(false)}
        onPlay={() => setIsMusicPlaying(true)}
      />

      {/* Khung Mobile-first căn giữa tối đa max-w-md, cao trọn vẹn 100dvh */}
      <div className="relative w-full max-w-md h-screen h-[100dvh] bg-[#FDFBF7] text-[#2D2A26] flex flex-col overflow-hidden sm:border-x sm:border-[#E8DFD2] sm:shadow-[0_12px_48px_rgba(45,42,38,0.08)]">
        {/* Thanh tiến trình nhỏ trên cùng */}
        <ProgressBar
          currentStep={step}
          totalSteps={TOTAL_STEPS}
          stepTitle={currentStepMeta.shortTitle}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
          onBack={() => goToStep(step - 1)}
        />

        {/* Khu vực nội dung 4 bước có hiệu ứng chuyển mượt */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden soft-scroll px-5 pt-4 pb-3 flex flex-col">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={step}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col"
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

        {/* Bộ đếm thời gian chạy ngầm liên tục ở góc dưới màn hình */}
        <WaitingTimer
          label={APOLOGY_CONFIG.waitingTimerPrefix}
          elapsedSeconds={elapsedSeconds}
        />
      </div>
    </div>
  );
}

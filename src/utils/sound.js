let sharedAudioCtx = null;
let sharedMasterChain = null;
let sharedWhiteNoise = null;
let sharedPinkNoise = null;
let sharedDriveCurve = null;

function createSoftClipCurve(amount = 2.4) {
  const samples = 1024;
  const curve = new Float32Array(samples);
  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * amount);
  }
  return curve;
}

function getAudioEngine() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }

  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }

  // Master compressor giúp tiếng đấm dày, lực và không bị vỡ/rè khi spam click nhanh
  if (!sharedMasterChain || sharedMasterChain.context !== sharedAudioCtx) {
    const compressor = sharedAudioCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, sharedAudioCtx.currentTime);
    compressor.knee.setValueAtTime(12, sharedAudioCtx.currentTime);
    compressor.ratio.setValueAtTime(6, sharedAudioCtx.currentTime);
    compressor.attack.setValueAtTime(0.002, sharedAudioCtx.currentTime);
    compressor.release.setValueAtTime(0.09, sharedAudioCtx.currentTime);

    const masterGain = sharedAudioCtx.createGain();
    masterGain.gain.setValueAtTime(0.92, sharedAudioCtx.currentTime);

    compressor.connect(masterGain);
    masterGain.connect(sharedAudioCtx.destination);
    sharedMasterChain = compressor;
  }

  if (!sharedDriveCurve) {
    sharedDriveCurve = createSoftClipCurve(2.6);
  }

  return { ctx: sharedAudioCtx, output: sharedMasterChain };
}

function getWhiteNoiseBuffer(ctx) {
  if (sharedWhiteNoise && sharedWhiteNoise.sampleRate === ctx.sampleRate) {
    return sharedWhiteNoise;
  }
  const length = Math.floor(ctx.sampleRate * 0.2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  sharedWhiteNoise = buffer;
  return buffer;
}

function getPinkNoiseBuffer(ctx) {
  if (sharedPinkNoise && sharedPinkNoise.sampleRate === ctx.sampleRate) {
    return sharedPinkNoise;
  }
  const length = Math.floor(ctx.sampleRate * 0.25);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }

  sharedPinkNoise = buffer;
  return buffer;
}

/**
 * Phát tiếng đấm chân thực 4 lớp (slap crack + meaty thwack + deep sub punch + soft saturation).
 * Độ trễ 0ms, nghe chắc lực trên cả loa điện thoại và chồng tiếng mượt khi spam click.
 */
export function playPunchSound(nextCount = 1) {
  try {
    const engine = getAudioEngine();
    if (!engine) return;

    const { ctx, output } = engine;
    const now = ctx.currentTime;

    // Cú đấm ở mốc chuyển cấp độ (1, 6, 16) sẽ nặng và "đã" lực hơn một chút
    const isHeavyHit = nextCount === 1 || nextCount === 6 || nextCount === 16;
    const intensity = isHeavyHit ? 1.18 : 1;
    // Biến thiên tự nhiên để mỗi cú đấm có sắc thái hơi khác nhau như đấm thật
    const pitchVar = 0.9 + Math.random() * 0.2;

    // 1. LỚP VA CHẠM SẮC NÉT ("BỐP!" - high-mid skin impact crack, 0 -> 24ms)
    const crackSrc = ctx.createBufferSource();
    crackSrc.buffer = getWhiteNoiseBuffer(ctx);

    const crackFilter = ctx.createBiquadFilter();
    crackFilter.type = 'bandpass';
    crackFilter.frequency.setValueAtTime(2200 * pitchVar, now);
    crackFilter.frequency.exponentialRampToValueAtTime(950, now + 0.025);
    crackFilter.Q.setValueAtTime(1.1, now);

    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(0.001, now);
    crackGain.gain.linearRampToValueAtTime(0.62 * intensity, now + 0.002);
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

    crackSrc.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(output);
    crackSrc.start(now);
    crackSrc.stop(now + 0.04);

    // 2. LỚP THÂN ĐÒN DÀY ("BỤP!" - meaty mid-low crunch qua soft-clipper, 0 -> 95ms)
    const meatSrc = ctx.createBufferSource();
    meatSrc.buffer = getPinkNoiseBuffer(ctx);

    const meatFilter = ctx.createBiquadFilter();
    meatFilter.type = 'lowpass';
    meatFilter.frequency.setValueAtTime(1150 * pitchVar, now);
    meatFilter.frequency.exponentialRampToValueAtTime(190, now + 0.085);
    meatFilter.Q.setValueAtTime(1.8, now);

    const meatDrive = ctx.createWaveShaper();
    meatDrive.curve = sharedDriveCurve;
    meatDrive.oversample = '2x';

    const meatGain = ctx.createGain();
    meatGain.gain.setValueAtTime(0.001, now);
    meatGain.gain.linearRampToValueAtTime(0.95 * intensity, now + 0.004);
    meatGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    meatSrc.connect(meatFilter);
    meatFilter.connect(meatDrive);
    meatDrive.connect(meatGain);
    meatGain.connect(output);
    meatSrc.start(now);
    meatSrc.stop(now + 0.11);

    // 3. LỚP LỰC TRẦM SÂU (Sub-bass punch sweep 165Hz -> 62Hz -> 36Hz, giàu harmonic nghe rõ trên loa đt)
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(165 * pitchVar, now);
    subOsc.frequency.exponentialRampToValueAtTime(62, now + 0.035);
    subOsc.frequency.exponentialRampToValueAtTime(36, now + 0.16);

    const subDrive = ctx.createWaveShaper();
    subDrive.curve = sharedDriveCurve;

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.82 * intensity, now + 0.004);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + (isHeavyHit ? 0.19 : 0.15));

    subOsc.connect(subDrive);
    subDrive.connect(subGain);
    subGain.connect(output);
    subOsc.start(now);
    subOsc.stop(now + 0.21);

    // 4. LỚP ĐÁNH TRÚNG TRUNG TẦN (Short resonant body knock ~280Hz -> 95Hz tạo cảm giác "đã tay")
    const knockOsc = ctx.createOscillator();
    knockOsc.type = 'triangle';
    knockOsc.frequency.setValueAtTime(290 * pitchVar, now);
    knockOsc.frequency.exponentialRampToValueAtTime(92, now + 0.05);

    const knockGain = ctx.createGain();
    knockGain.gain.setValueAtTime(0.001, now);
    knockGain.gain.linearRampToValueAtTime(0.36 * intensity, now + 0.002);
    knockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.058);

    knockOsc.connect(knockGain);
    knockGain.connect(output);
    knockOsc.start(now);
    knockOsc.stop(now + 0.065);
  } catch {
    // Bỏ qua âm thầm nếu trình duyệt không hỗ trợ Web Audio API
  }
}

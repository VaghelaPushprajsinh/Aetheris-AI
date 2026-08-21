// ============================================================================
// NAADSHILP PRO AUDIO ENGINE & WEB AUDIO API VISUALIZER BRIDGE
// ============================================================================

let audioContext = null;
let analyserNode = null;
let sourceNode = null;
let synthGainNode = null;
let synthInterval = null;
let activeOscillators = [];

export function getAudioContext() {
  if (!audioContext && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioContext = new AudioContextClass();
    }
  }
  if (audioContext && audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
}

export function connectAudioElement(audioElement) {
  if (!audioElement || typeof window === 'undefined') return null;
  const ctx = getAudioContext();
  if (!ctx) return null;

  try {
    if (!analyserNode) {
      analyserNode = ctx.createAnalyser();
      analyserNode.fftSize = 128;
      analyserNode.smoothingTimeConstant = 0.85;
    }

    if (!sourceNode) {
      sourceNode = ctx.createMediaElementSource(audioElement);
      sourceNode.connect(analyserNode);
      analyserNode.connect(ctx.destination);
    }
    return analyserNode;
  } catch (err) {
    // MediaElementSource might already be connected
    return analyserNode;
  }
}

export function getAnalyserNode() {
  return analyserNode;
}

export function getFrequencyData(bufferLength = 64) {
  if (!analyserNode) {
    // Generate organic simulated frequency values if analyser is not yet active
    const data = new Uint8Array(bufferLength);
    const now = Date.now() / 300;
    for (let i = 0; i < bufferLength; i++) {
      const val = (Math.sin(now + i * 0.3) * 0.5 + 0.5) * (Math.cos(now * 0.5 + i * 0.2) * 0.5 + 0.5) * 200 + 40;
      data[i] = Math.floor(Math.max(10, Math.min(255, val)));
    }
    return data;
  }

  const dataArray = new Uint8Array(analyserNode.frequencyBinCount);
  analyserNode.getByteFrequencyData(dataArray);
  return dataArray.slice(0, bufferLength);
}

// 432Hz Sacred Natural Harmonic Resonator
export function trigger432HzResonator(onFinish) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const baseFreq = 432; // Sacred harmonic fundamental
    const harmonics = [baseFreq, baseFreq * 1.5, baseFreq * 2]; // 432Hz, 648Hz, 864Hz

    harmonics.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const peakVol = idx === 0 ? 0.16 : 0.08;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(peakVol, ctx.currentTime + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 3.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 3.7);
    });

    if (onFinish) {
      setTimeout(onFinish, 3700);
    }
  } catch (e) {
    console.error("432Hz audio trigger error:", e);
  }
}

// Procedural Melodic Synth Tone for Sound Lab preview
export function playChimeTone(freq = 432, duration = 0.8) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration + 0.05);
  } catch (err) {
    console.error("Chime error:", err);
  }
}

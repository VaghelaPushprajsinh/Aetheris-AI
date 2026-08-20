// Web Audio API Sound Engine for interactive music playback & Naadshilp resonator

let audioCtx = null;
let activeNodes = [];
let melodyInterval = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a single melodic note with realistic attack and exponential decay
export function playNote(freq, duration = 1.2, type = 'sine', volume = 0.12) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Warm envelope: soft attack, natural release
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration + 0.05);

    activeNodes.push(osc);
    osc.onended = () => {
      activeNodes = activeNodes.filter(n => n !== osc);
    };
  } catch (err) {
    console.error("Audio error:", err);
  }
}

// Play a full melodic harmonic sequence for the active track
export function startTrackAudio(trackIndex = 0, isMuted = false) {
  stopTrackAudio();
  if (isMuted) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  // 3 distinct melodic scale sequences for Pushpraj's 3 songs
  const melodies = [
    // Track 1: Chaand Ke Saaye Mein (Romantic Melodic Pentatonic)
    [261.63, 329.63, 392.00, 523.25, 440.00, 392.00, 329.63, 293.66], 
    // Track 2: Teri Yaadon Mein (Soulful Emotive Minor Progression)
    [220.00, 261.63, 329.63, 392.00, 440.00, 349.23, 329.63, 261.63],
    // Track 3: Tere Bina Khoya Khoya (Deep Acoustic Longing Cadence)
    [196.00, 246.94, 293.66, 392.00, 329.63, 293.66, 246.94, 220.00]
  ];

  const scale = melodies[trackIndex % melodies.length];
  let noteIndex = 0;

  // Play initial chord note immediately
  playNote(scale[0], 1.6, 'triangle', 0.15);

  melodyInterval = setInterval(() => {
    noteIndex = (noteIndex + 1) % scale.length;
    const freq = scale[noteIndex];
    // Alternate between triangle and sine for acoustic warmth
    playNote(freq, 1.4, noteIndex % 2 === 0 ? 'triangle' : 'sine', 0.14);

    // Add gentle sub-bass root on every 4th note
    if (noteIndex % 4 === 0) {
      playNote(freq / 2, 2.0, 'sine', 0.08);
    }
  }, 480);
}

export function stopTrackAudio() {
  if (melodyInterval) {
    clearInterval(melodyInterval);
    melodyInterval = null;
  }
  activeNodes.forEach(node => {
    try {
      node.stop();
    } catch (e) {}
  });
  activeNodes = [];
}

// 432Hz Harmonic Resonator for Naadshilp
export function playNaadshilpResonator(onComplete) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const rootFreq = 432; // Sacred harmonic frequency
    const harmonics = [432, 432 * 1.5, 432 * 2]; // Fundamental + fifth + octave

    harmonics.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const vol = i === 0 ? 0.14 : 0.06;
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + 0.6);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 3.9);
    });

    if (onComplete) {
      setTimeout(onComplete, 3800);
    }
  } catch (err) {
    console.error("Resonator error:", err);
  }
}

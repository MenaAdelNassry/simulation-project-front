export const transformToRanges = (rows) => {
  let currentFrom = 1;
  return rows.map((row) => {
    const fromValue = currentFrom;
    currentFrom += parseInt(row.prob || 0);
    return { from: fromValue, value: parseInt(row.value) };
  });
};

export const calculateTotal = (rows) => rows.reduce((sum, r) => sum + (parseInt(r.prob) || 0), 0);

export const playBeep = (frequency = 440, duration = 0.1) => {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.frequency.value = frequency;
  oscillator.type = 'sine';

  oscillator.start();
  gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
  oscillator.stop(audioCtx.currentTime + duration);
};
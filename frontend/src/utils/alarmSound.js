export const playAlarmSound = () => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  
  const createBeep = (frequency, duration) => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  };
  
  createBeep(800, 0.2);
  setTimeout(() => createBeep(800, 0.2), 300);
  setTimeout(() => createBeep(800, 0.2), 600);
};
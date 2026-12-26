const weapon = document.querySelector("#weapon");
const swingButton = document.querySelector("#swing");
let audioContext;

function playSwing() {
  audioContext ??= new AudioContext();
  const now = audioContext.currentTime;

  const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.28, audioContext.sampleRate);
  const noise = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noise.length; i++) {
    noise[i] = (Math.random() * 2 - 1) * (1 - i / noise.length);
  }

  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  source.buffer = noiseBuffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1800, now);
  filter.frequency.exponentialRampToValueAtTime(700, now + 0.22);
  filter.Q.value = 1.2;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.32, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

  source.connect(filter).connect(gain).connect(audioContext.destination);
  source.start(now);
  source.stop(now + 0.28);
}

function swing() {
  weapon.classList.remove("swinging");
  void weapon.offsetWidth;
  weapon.classList.add("swinging");
  playSwing();
  window.setTimeout(() => weapon.classList.remove("swinging"), 500);
}

weapon.addEventListener("click", swing);
swingButton.addEventListener("click", swing);

export const gardenAudio = (() => {
  const Audio = window.AudioContext ?? window.webkitAudioContext;
  const preference = "aerovault-sound";
  const cues = {
    select: [[770, 520, 0, .13]],
    plant: [[440, 480, 0, .22], [660, 690, .10, .26]],
    topup: [[830, 490, 0, .18], [1050, 670, .085, .16]],
    harvest: [[392, 410, 0, .25], [587, 605, .09, .28], [784, 806, .18, .35]],
    confirmed: [[660, 670, 0, .22], [990, 1000, .11, .32]],
  };
  let enabled = true;
  let context;
  let output;

  try { enabled = localStorage.getItem(preference) !== "off"; } catch { }

  function toggle() {
    enabled = !enabled;
    try { localStorage.setItem(preference, enabled ? "on" : "off"); } catch { }
    if (output) output.gain.setTargetAtTime(enabled ? .14 : 0, context.currentTime, .015);
    if (enabled) void play("select");
  }

  async function play(name) {
    if (!enabled || !Audio) return;
    try {
      if (!context) {
        context = new Audio();
        output = context.createGain();
        output.gain.value = .14;
        output.connect(context.destination);
      }
      if (context.state !== "running") await context.resume();
      if (!enabled) return;
      const start = context.currentTime;
      for (const [from, to, delay, duration] of cues[name]) {
        const onset = start + delay;
        const end = onset + duration;
        const tone = context.createOscillator();
        const envelope = context.createGain();
        tone.frequency.setValueAtTime(from, onset);
        tone.frequency.exponentialRampToValueAtTime(to, end);
        envelope.gain.setValueAtTime(.001, onset);
        envelope.gain.exponentialRampToValueAtTime(.24, onset + .016);
        envelope.gain.exponentialRampToValueAtTime(.001, end);
        tone.connect(envelope).connect(output);
        tone.start(onset);
        tone.stop(end);
        tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
      }
    } catch {
      // Audio availability never blocks a wallet or garden action.
    }
  }

  return { available: Boolean(Audio), get enabled() { return enabled; }, toggle, play };
})();

if (document.body.classList.contains("paused") || !OSCILLATOR)
 return

const duration = OrbitalSoundtrack.random(9, 17)
const target = BASE * (1 + OrbitalSoundtrack.random(-RANGE, RANGE))
const now = Sound.now
OSCILLATOR.frequency.cancelScheduledValues(now)
OSCILLATOR.frequency.setValueAtTime(OSCILLATOR.frequency.value, now)
OSCILLATOR.frequency.linearRampToValueAtTime(target, now + duration)

return setTimeout(() => OrbitalSoundtrack.driftSub(OSCILLATOR, target, RANGE, PERIOF_HZ_APPROX), duration * 1000)
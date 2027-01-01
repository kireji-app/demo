if (document.body.classList.contains("paused") || !OSCILLATOR)
 return

const duration = RiverRoadSoundtrack.random(9, 17)
const target = BASE * (1 + RiverRoadSoundtrack.random(-RANGE, RANGE))
const now = Sound.now
OSCILLATOR.frequency.cancelScheduledValues(now)
OSCILLATOR.frequency.setValueAtTime(OSCILLATOR.frequency.value, now)
OSCILLATOR.frequency.linearRampToValueAtTime(target, now + duration)

return setTimeout(() => RiverRoadSoundtrack.driftSub(OSCILLATOR, target, RANGE, PERIOF_HZ_APPROX), duration * 1000)
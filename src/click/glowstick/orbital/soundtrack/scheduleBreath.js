if (document.body.classList.contains("paused"))
 return

const duration = OrbitalSoundtrack.random(7, 14)
const targetFreq = OrbitalSoundtrack.random(120, 240)
const targetQ = OrbitalSoundtrack.random(0.3, 0.9)
const now = Sound.now

OrbitalSoundtrack.noiseFilter.frequency.cancelScheduledValues(now)
OrbitalSoundtrack.noiseFilter.frequency.setValueAtTime(OrbitalSoundtrack.noiseFilter.frequency.value, now)
OrbitalSoundtrack.noiseFilter.frequency.linearRampToValueAtTime(targetFreq, now + duration)

OrbitalSoundtrack.noiseFilter.Q.cancelScheduledValues(now)
OrbitalSoundtrack.noiseFilter.Q.setValueAtTime(OrbitalSoundtrack.noiseFilter.Q.value, now)
OrbitalSoundtrack.noiseFilter.Q.linearRampToValueAtTime(targetQ, now + duration)

const timeout = setTimeout(() => {
 OrbitalSoundtrack.timeouts.delete(timeout)
 OrbitalSoundtrack.scheduleBreath()
}, duration * 1000)
OrbitalSoundtrack.timeouts.add(timeout)
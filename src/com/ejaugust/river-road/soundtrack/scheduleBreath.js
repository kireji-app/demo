if (document.body.classList.contains("paused"))
 return

const duration = RiverRoadSoundtrack.random(7, 14)
const targetFreq = RiverRoadSoundtrack.random(120, 240)
const targetQ = RiverRoadSoundtrack.random(0.3, 0.9)
const now = Sound.now

RiverRoadSoundtrack.noiseFilter.frequency.cancelScheduledValues(now)
RiverRoadSoundtrack.noiseFilter.frequency.setValueAtTime(RiverRoadSoundtrack.noiseFilter.frequency.value, now)
RiverRoadSoundtrack.noiseFilter.frequency.linearRampToValueAtTime(targetFreq, now + duration)

RiverRoadSoundtrack.noiseFilter.Q.cancelScheduledValues(now)
RiverRoadSoundtrack.noiseFilter.Q.setValueAtTime(RiverRoadSoundtrack.noiseFilter.Q.value, now)
RiverRoadSoundtrack.noiseFilter.Q.linearRampToValueAtTime(targetQ, now + duration)

const timeout = setTimeout(() => {
 RiverRoadSoundtrack.timeouts.delete(timeout)
 RiverRoadSoundtrack.scheduleBreath()
}, duration * 1000)
RiverRoadSoundtrack.timeouts.add(timeout)
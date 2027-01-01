const fadeTime = 0.4

RiverRoadSoundtrack.ambienceGain.gain.setValueAtTime(RiverRoadSoundtrack.ambienceGain.gain.value, Sound.now)
RiverRoadSoundtrack.ambienceGain.gain.linearRampToValueAtTime(0, Sound.now + fadeTime)
RiverRoadSoundtrack.dryBus.gain.setValueAtTime(RiverRoadSoundtrack.dryBus.gain.value, Sound.now)
RiverRoadSoundtrack.dryBus.gain.linearRampToValueAtTime(0, Sound.now + fadeTime)

for (const timeout of RiverRoadSoundtrack.timeouts) {
 clearTimeout(timeout)
 RiverRoadSoundtrack.timeouts.delete(timeout)
}

for (const interval of RiverRoadSoundtrack.intervals) {
 clearInterval(interval)
 RiverRoadSoundtrack.intervals.delete(interval)
}

setTimeout(() => RiverRoadSoundtrack.activeNodes.forEach(node => node.onended()), fadeTime * 1000 + 80)
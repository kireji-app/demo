const fadeTime = 0.4

OrbitalSoundtrack.ambienceGain.gain.setValueAtTime(OrbitalSoundtrack.ambienceGain.gain.value, Sound.now)
OrbitalSoundtrack.ambienceGain.gain.linearRampToValueAtTime(0, Sound.now + fadeTime)
OrbitalSoundtrack.dryBus.gain.setValueAtTime(OrbitalSoundtrack.dryBus.gain.value, Sound.now)
OrbitalSoundtrack.dryBus.gain.linearRampToValueAtTime(0, Sound.now + fadeTime)

for (const timeout of OrbitalSoundtrack.timeouts) {
 clearTimeout(timeout)
 OrbitalSoundtrack.timeouts.delete(timeout)
}

for (const interval of OrbitalSoundtrack.intervals) {
 clearInterval(interval)
 OrbitalSoundtrack.intervals.delete(interval)
}

setTimeout(() => OrbitalSoundtrack.activeNodes.forEach(node => node.onended()), fadeTime * 1000 + 80)
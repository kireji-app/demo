if (document.body.classList.contains("paused"))
 return


const timeout = setTimeout(() => {
 OrbitalSoundtrack.timeouts.delete(timeout)

 const startTime = Sound.now
 const duration = OrbitalSoundtrack.random(1.4, 3.2)

 const panner = Sound.context.createStereoPanner()
 panner.pan.value = OrbitalSoundtrack.random(-0.85, 0.85)
 panner.connect(OrbitalSoundtrack.pingGain)

 const envelope = Sound.context.createGain()
 envelope.gain.setValueAtTime(0, startTime)
 envelope.gain.linearRampToValueAtTime(OrbitalSoundtrack.random(0.5, 1.0), startTime + OrbitalSoundtrack.random(0.05, 0.15))
 envelope.gain.exponentialRampToValueAtTime(0.001, startTime + duration)
 envelope.connect(panner)

 const bandpass = Sound.context.createBiquadFilter()
 bandpass.type = 'bandpass'
 bandpass.frequency.value = OrbitalSoundtrack.random(90, 420)
 bandpass.Q.value = OrbitalSoundtrack.random(4, 12)
 bandpass.connect(envelope)

 const noiseSrc = Sound.context.createBufferSource()
 noiseSrc.buffer = OrbitalSoundtrack.makeNoiseBuffer(duration + 0.2)
 noiseSrc.connect(bandpass)

 noiseSrc.start(startTime)
 noiseSrc.stop(startTime + duration + 0.1)

 OrbitalSoundtrack.schedulePing()

}, OrbitalSoundtrack.random(6000, 19000))
OrbitalSoundtrack.timeouts.add(timeout)
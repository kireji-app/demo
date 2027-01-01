if (document.body.classList.contains("paused"))
 return


const timeout = setTimeout(() => {
 RiverRoadSoundtrack.timeouts.delete(timeout)

 const startTime = Sound.now
 const duration = RiverRoadSoundtrack.random(1.4, 3.2)

 const panner = Sound.context.createStereoPanner()
 panner.pan.value = RiverRoadSoundtrack.random(-0.85, 0.85)
 panner.connect(RiverRoadSoundtrack.pingGain)

 const envelope = Sound.context.createGain()
 envelope.gain.setValueAtTime(0, startTime)
 envelope.gain.linearRampToValueAtTime(RiverRoadSoundtrack.random(0.5, 1.0), startTime + RiverRoadSoundtrack.random(0.05, 0.15))
 envelope.gain.exponentialRampToValueAtTime(0.001, startTime + duration)
 envelope.connect(panner)

 const bandpass = Sound.context.createBiquadFilter()
 bandpass.type = 'bandpass'
 bandpass.frequency.value = RiverRoadSoundtrack.random(90, 420)
 bandpass.Q.value = RiverRoadSoundtrack.random(4, 12)
 bandpass.connect(envelope)

 const noiseSrc = Sound.context.createBufferSource()
 noiseSrc.buffer = RiverRoadSoundtrack.makeNoiseBuffer(duration + 0.2)
 noiseSrc.connect(bandpass)

 noiseSrc.start(startTime)
 noiseSrc.stop(startTime + duration + 0.1)

 RiverRoadSoundtrack.schedulePing()

}, RiverRoadSoundtrack.random(6000, 19000))
RiverRoadSoundtrack.timeouts.add(timeout)
// Environmental noise.
RiverRoadSoundtrack.ambienceGain = Sound.context.createGain()
RiverRoadSoundtrack.ambienceGain.gain.setValueAtTime(0, Sound.now)
RiverRoadSoundtrack.ambienceGain.connect(Sound.output)
RiverRoadSoundtrack.subRumbleEnvelopeA = Sound.context.createGain()
RiverRoadSoundtrack.subRumbleEnvelopeA.gain.value = 0.1
RiverRoadSoundtrack.subRumbleEnvelopeA.connect(RiverRoadSoundtrack.ambienceGain)
RiverRoadSoundtrack.subRumbleEnvelopeB = Sound.context.createGain()
RiverRoadSoundtrack.subRumbleEnvelopeB.gain.value = 0.2
RiverRoadSoundtrack.subRumbleEnvelopeB.connect(RiverRoadSoundtrack.ambienceGain)
RiverRoadSoundtrack.noiseFilter = Sound.context.createBiquadFilter()
RiverRoadSoundtrack.noiseFilter.type = 'lowpass'
RiverRoadSoundtrack.noiseFilter.frequency.value = 180
RiverRoadSoundtrack.noiseFilter.Q.value = 0.5
RiverRoadSoundtrack.noiseFilter.connect(RiverRoadSoundtrack.ambienceGain)
RiverRoadSoundtrack.noiseBuffer = RiverRoadSoundtrack.makeNoiseBuffer(40)
RiverRoadSoundtrack.pingGain = Sound.context.createGain()
RiverRoadSoundtrack.pingGain.gain.value = 0.9
RiverRoadSoundtrack.pingGain.connect(RiverRoadSoundtrack.ambienceGain)

// Music.
RiverRoadSoundtrack.reverbIn = Sound.reverb()
RiverRoadSoundtrack.dryBus = Sound.context.createGain()
RiverRoadSoundtrack.dryBus.gain.setValueAtTime(0, Sound.now)
RiverRoadSoundtrack.dryBus.connect(Sound.output)
RiverRoadSoundtrack.padFilter = Sound.context.createBiquadFilter()
RiverRoadSoundtrack.padFilter.type = 'lowpass'
RiverRoadSoundtrack.padFilter.frequency.value = 850
RiverRoadSoundtrack.padFilter.Q.value = 0.45
RiverRoadSoundtrack.padFilter.connect(RiverRoadSoundtrack.dryBus)
RiverRoadSoundtrack.padFilter.connect(RiverRoadSoundtrack.reverbIn)
RiverRoadSoundtrack.lfoGain = Sound.context.createGain()
RiverRoadSoundtrack.lfoGain.gain.value = 260
RiverRoadSoundtrack.lfoGain.connect(RiverRoadSoundtrack.padFilter.frequency)
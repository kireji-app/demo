// Environmental noise.
OrbitalSoundtrack.ambienceGain = Sound.context.createGain()
OrbitalSoundtrack.ambienceGain.gain.setValueAtTime(0, Sound.now)
OrbitalSoundtrack.ambienceGain.connect(Sound.output)
OrbitalSoundtrack.subRumbleEnvelopeA = Sound.context.createGain()
OrbitalSoundtrack.subRumbleEnvelopeA.gain.value = 0.1
OrbitalSoundtrack.subRumbleEnvelopeA.connect(OrbitalSoundtrack.ambienceGain)
OrbitalSoundtrack.subRumbleEnvelopeB = Sound.context.createGain()
OrbitalSoundtrack.subRumbleEnvelopeB.gain.value = 0.2
OrbitalSoundtrack.subRumbleEnvelopeB.connect(OrbitalSoundtrack.ambienceGain)
OrbitalSoundtrack.noiseFilter = Sound.context.createBiquadFilter()
OrbitalSoundtrack.noiseFilter.type = 'lowpass'
OrbitalSoundtrack.noiseFilter.frequency.value = 180
OrbitalSoundtrack.noiseFilter.Q.value = 0.5
OrbitalSoundtrack.noiseFilter.connect(OrbitalSoundtrack.ambienceGain)
OrbitalSoundtrack.noiseBuffer = OrbitalSoundtrack.makeNoiseBuffer(40)
OrbitalSoundtrack.pingGain = Sound.context.createGain()
OrbitalSoundtrack.pingGain.gain.value = 0.9
OrbitalSoundtrack.pingGain.connect(OrbitalSoundtrack.ambienceGain)

// Music.
OrbitalSoundtrack.reverbIn = Sound.reverb()
OrbitalSoundtrack.dryBus = Sound.context.createGain()
OrbitalSoundtrack.dryBus.gain.setValueAtTime(0, Sound.now)
OrbitalSoundtrack.dryBus.connect(Sound.output)
OrbitalSoundtrack.padFilter = Sound.context.createBiquadFilter()
OrbitalSoundtrack.padFilter.type = 'lowpass'
OrbitalSoundtrack.padFilter.frequency.value = 850
OrbitalSoundtrack.padFilter.Q.value = 0.45
OrbitalSoundtrack.padFilter.connect(OrbitalSoundtrack.dryBus)
OrbitalSoundtrack.padFilter.connect(OrbitalSoundtrack.reverbIn)
OrbitalSoundtrack.lfoGain = Sound.context.createGain()
OrbitalSoundtrack.lfoGain.gain.value = 260
OrbitalSoundtrack.lfoGain.connect(OrbitalSoundtrack.padFilter.frequency)
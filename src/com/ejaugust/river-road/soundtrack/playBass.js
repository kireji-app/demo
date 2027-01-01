const duration = RiverRoadSoundtrack.beatLength * BEATS
const endTime = START_TIME + duration + 0.28
const volume = 0.65
const attack = 0.01
const release = 0.2
const sustain = 0.02

const envelope = Sound.context.createGain()
envelope.gain.setValueAtTime(0, START_TIME)
envelope.gain.linearRampToValueAtTime(volume, START_TIME + attack)
envelope.gain.linearRampToValueAtTime(sustain, START_TIME + duration - release)
envelope.gain.linearRampToValueAtTime(0, endTime)
envelope.connect(RiverRoadSoundtrack.dryBus)

const lowPassFilter = Sound.context.createBiquadFilter()
lowPassFilter.type = 'lowpass'
lowPassFilter.frequency.value = 230
lowPassFilter.Q.value = 0.6
lowPassFilter.connect(envelope)

const oscillator = Sound.context.createOscillator()
oscillator.type = 'sawtooth'
oscillator.frequency.value = Sound.toneToFrequency(TONE)
oscillator.connect(lowPassFilter)
oscillator.start(START_TIME)
oscillator.stop(endTime + 0.05)

// Track and manage node.
RiverRoadSoundtrack.activeNodes.add(oscillator)
oscillator.onended = () => {
 oscillator.onended = null
 RiverRoadSoundtrack.activeNodes.delete(oscillator)
 try { oscillator.stop() } catch { }
 oscillator.disconnect()
 lowPassFilter.disconnect()
 envelope.disconnect()
}
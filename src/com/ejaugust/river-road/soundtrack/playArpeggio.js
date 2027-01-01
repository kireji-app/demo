const duration = RiverRoadSoundtrack.beatLength / 2 * 0.78
const endTime = START_TIME + duration + 0.04
const velocity = 0.85 + Math.random() * 0.15
const frequency = Sound.toneToFrequency(TONE)

const envelope = Sound.context.createGain()
envelope.gain.setValueAtTime(0, START_TIME)
envelope.gain.linearRampToValueAtTime(0.2 * velocity, START_TIME + 0.012)
envelope.gain.linearRampToValueAtTime(0.09 * velocity, START_TIME + 0.09)
envelope.gain.setValueAtTime(0.09 * velocity, START_TIME + duration - 0.03)
envelope.gain.linearRampToValueAtTime(0, START_TIME + duration)

const lowPassFilter = Sound.context.createBiquadFilter()
lowPassFilter.type = 'lowpass'
lowPassFilter.frequency.value = 2100
lowPassFilter.Q.value = 1.1
lowPassFilter.connect(envelope)

const shimGain = Sound.context.createGain()
shimGain.gain.value = 0.15
shimGain.connect(lowPassFilter)

const sawOscillator = Sound.context.createOscillator()
sawOscillator.type = 'sawtooth'
sawOscillator.frequency.value = frequency
sawOscillator.connect(lowPassFilter)
sawOscillator.start(START_TIME)
sawOscillator.stop(endTime)

const shimOscillator = Sound.context.createOscillator()
shimOscillator.type = 'triangle'
shimOscillator.frequency.value = frequency * 2
shimOscillator.connect(shimGain)
shimOscillator.start(START_TIME)
shimOscillator.stop(endTime)

envelope.connect(RiverRoadSoundtrack.dryBus)
envelope.connect(RiverRoadSoundtrack.reverbIn)

// Track and manage node.
RiverRoadSoundtrack.activeNodes.add(shimOscillator)
shimOscillator.onended = () => {
 shimOscillator.onended = null
 RiverRoadSoundtrack.activeNodes.delete(shimOscillator)
 try { shimOscillator.stop() } catch { }
 try { sawOscillator.stop() } catch { }
 shimOscillator.disconnect()
 sawOscillator.disconnect()
 lowPassFilter.disconnect()
 envelope.disconnect()
 shimGain.disconnect()
}
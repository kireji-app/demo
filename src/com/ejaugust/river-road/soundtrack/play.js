const fadeTime = 0.4

environmentalNoise: {
 const noiseTone = 42
 // const subOscB = Sound.context.createOscillator()
 // subOscB.type = 'sine'
 // subOscB.frequency.value = noiseTone * (1 + RiverRoadSoundtrack.random(0.01, 0.022))
 // subOscB.connect(RiverRoadSoundtrack.subRumbleEnvelopeB)
 // subOscB.start()
 const noiseSrc = Sound.context.createBufferSource()
 noiseSrc.buffer = RiverRoadSoundtrack.noiseBuffer
 noiseSrc.loop = true
 noiseSrc.connect(RiverRoadSoundtrack.noiseFilter)
 noiseSrc.start()
 const subOscA = Sound.context.createOscillator()
 subOscA.type = 'sine'
 subOscA.frequency.value = noiseTone
 subOscA.connect(RiverRoadSoundtrack.subRumbleEnvelopeA)
 subOscA.start()
 // Track and manage node.
 RiverRoadSoundtrack.activeNodes.add(subOscA)
 subOscA.onended = () => {
  subOscA.onended = null
  RiverRoadSoundtrack.activeNodes.delete(subOscA)
  try { subOscA.stop() } catch { }
  // try { subOscB.stop() } catch { }
  try { noiseSrc.stop() } catch { }
  subOscA.disconnect()
  // subOscB.disconnect()
  noiseSrc.disconnect()
 }
 // RiverRoadSoundtrack.driftSub(subOscB, noiseTone * (1 + RiverRoadSoundtrack.random(0.01, 0.022)), 0.015, 0.09)
 RiverRoadSoundtrack.driftSub(subOscA, noiseTone, 0.015, 0.07)
 RiverRoadSoundtrack.scheduleBreath()
 RiverRoadSoundtrack.schedulePing()
 RiverRoadSoundtrack.ambienceGain.gain.setValueAtTime(RiverRoadSoundtrack.ambienceGain.gain.value, Sound.now)
 RiverRoadSoundtrack.ambienceGain.gain.linearRampToValueAtTime(0.4, Sound.now + fadeTime)
}

music: {
 let nextTime = null

 let lfo = Sound.context.createOscillator()
 lfo.frequency.value = 0.12
 lfo.connect(RiverRoadSoundtrack.lfoGain)
 lfo.start()
 // Track and manage node.
 RiverRoadSoundtrack.activeNodes.add(lfo)
 lfo.onended = () => {
  lfo.onended = null
  RiverRoadSoundtrack.activeNodes.delete(lfo)
  try { lfo.stop() } catch { }
  lfo.disconnect()
  lfo = null
 }

 RiverRoadSoundtrack.dryBus.gain.setValueAtTime(RiverRoadSoundtrack.dryBus.gain.value, Sound.now)
 RiverRoadSoundtrack.dryBus.gain.linearRampToValueAtTime(0.1, Sound.now + fadeTime)

 let scheduleRID = RiverRoadSoundtrack.rid

 RiverRoadSoundtrack.intervals.add(setInterval(() => {
  const now = Sound.now
  const until = now + 10
  while ((nextTime ??= now) < until) {
   const targetRID = scheduleRID

   if (nextTime !== now) {
    const delay = nextTime - now
    const timeout = setTimeout(() => {
     RiverRoadSoundtrack.timeouts.delete(timeout)
     RiverRoadSoundtrack.rid = targetRID
    }, delay * 1000)
    RiverRoadSoundtrack.timeouts.add(timeout)
   }

   const { measure, sixth } = RiverRoadSoundtrack.modelFromRID(targetRID)
   const chord = RiverRoadSoundtrack["chords.json"][measure]

   if (sixth % 2 === 0)
    RiverRoadSoundtrack.playBass(chord.bass, nextTime, 1)

   if (sixth === 0)
    RiverRoadSoundtrack.playPad(chord.pad, nextTime)

   RiverRoadSoundtrack.playArpeggio(chord.arp[sixth], nextTime)

   nextTime += RiverRoadSoundtrack.beatLength / 2

   scheduleRID = KMath.mod(targetRID + 1n, RiverRoadSoundtrack.cardinality)
  }
 }, 25))
}
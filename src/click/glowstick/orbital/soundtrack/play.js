const fadeTime = 0.4

environmentalNoise: {
 const noiseTone = 42
 // const subOscB = Sound.context.createOscillator()
 // subOscB.type = 'sine'
 // subOscB.frequency.value = noiseTone * (1 + OrbitalSoundtrack.random(0.01, 0.022))
 // subOscB.connect(OrbitalSoundtrack.subRumbleEnvelopeB)
 // subOscB.start()
 const noiseSrc = Sound.context.createBufferSource()
 noiseSrc.buffer = OrbitalSoundtrack.noiseBuffer
 noiseSrc.loop = true
 noiseSrc.connect(OrbitalSoundtrack.noiseFilter)
 noiseSrc.start()
 const subOscA = Sound.context.createOscillator()
 subOscA.type = 'sine'
 subOscA.frequency.value = noiseTone
 subOscA.connect(OrbitalSoundtrack.subRumbleEnvelopeA)
 subOscA.start()
 // Track and manage node.
 OrbitalSoundtrack.activeNodes.add(subOscA)
 subOscA.onended = () => {
  subOscA.onended = null
  OrbitalSoundtrack.activeNodes.delete(subOscA)
  try { subOscA.stop() } catch { }
  // try { subOscB.stop() } catch { }
  try { noiseSrc.stop() } catch { }
  subOscA.disconnect()
  // subOscB.disconnect()
  noiseSrc.disconnect()
 }
 // OrbitalSoundtrack.driftSub(subOscB, noiseTone * (1 + OrbitalSoundtrack.random(0.01, 0.022)), 0.015, 0.09)
 OrbitalSoundtrack.driftSub(subOscA, noiseTone, 0.015, 0.07)
 OrbitalSoundtrack.scheduleBreath()
 OrbitalSoundtrack.schedulePing()
 OrbitalSoundtrack.ambienceGain.gain.setValueAtTime(OrbitalSoundtrack.ambienceGain.gain.value, Sound.now)
 OrbitalSoundtrack.ambienceGain.gain.linearRampToValueAtTime(0.4, Sound.now + fadeTime)
}

music: {
 let nextTime = null

 let lfo = Sound.context.createOscillator()
 lfo.frequency.value = 0.12
 lfo.connect(OrbitalSoundtrack.lfoGain)
 lfo.start()
 // Track and manage node.
 OrbitalSoundtrack.activeNodes.add(lfo)
 lfo.onended = () => {
  lfo.onended = null
  OrbitalSoundtrack.activeNodes.delete(lfo)
  try { lfo.stop() } catch { }
  lfo.disconnect()
  lfo = null
 }

 OrbitalSoundtrack.dryBus.gain.setValueAtTime(OrbitalSoundtrack.dryBus.gain.value, Sound.now)
 OrbitalSoundtrack.dryBus.gain.linearRampToValueAtTime(0.8, Sound.now + fadeTime)

 let scheduleRID = OrbitalSoundtrack.rid

 /*OrbitalSoundtrack.intervals.add(setInterval(() => {
  const now = Sound.now
  const until = now + 10
  while ((nextTime ??= now) < until) {
   const targetRID = scheduleRID

   if (nextTime !== now) {
    const delay = nextTime - now
    const timeout = setTimeout(() => {
     OrbitalSoundtrack.timeouts.delete(timeout)
     OrbitalSoundtrack.rid = targetRID
    }, delay * 1000)
    OrbitalSoundtrack.timeouts.add(timeout)
   }

   const { measure, sixth } = OrbitalSoundtrack.modelFromRID(targetRID)
   const chord = OrbitalSoundtrack.manifest.chords[measure]

   if (sixth % 2 === 0)
    OrbitalSoundtrack.playBass(chord.bass, nextTime, 1)

   if (sixth === 0)
    OrbitalSoundtrack.playPad(chord.pad, nextTime)

   OrbitalSoundtrack.playArpeggio(chord.arp[sixth], nextTime)

   nextTime += OrbitalSoundtrack.beatLength / 2

   scheduleRID = KMath.mod(targetRID + 1n, OrbitalSoundtrack.cardinality)
  }
 }, 25))*/
}
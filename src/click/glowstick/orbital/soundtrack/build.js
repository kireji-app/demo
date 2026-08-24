define(OrbitalSoundtrack, {
 reverbIn: {
  value: null,
  writable: true
 },
 dryBus: {
  value: null,
  writable: true
 },
 padFilter: {
  value: null,
  writable: true
 },
 lfoGain: {
  value: null,
  writable: true
 },
 beatLength: {
  resolve() {
   return 60 / this.manifest.bpm
  }
 },
 ambienceGain: {
  value: null,
  writable: true
 },
 pingGain: {
  value: null,
  writable: true
 },
 subRumbleEnvelopeA: {
  value: null,
  writable: true
 },
 subRumbleEnvelopeB: {
  value: null,
  writable: true
 },
 timeouts: {
  value: new Set()
 },
 intervals: {
  value: new Set()
 },
 activeNodes: {
  value: new Set()
 },
})
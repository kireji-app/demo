define(RiverRoadSoundtrack, {
 bpm: {
  value: 55,
  configurable: true,
 },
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
  lazy() {
   return 60 / this.bpm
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
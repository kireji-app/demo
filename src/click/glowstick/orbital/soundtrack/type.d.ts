declare interface IOrbitalSoundtrack
 extends IMix<IOrbitalGame, IPartAny> {

 // Subparts.
 /** The current measure of the song. */
 readonly measure: IPartAny & {
  readonly chord: IOrbitalSoundtrackChord
 }
 /** The current 6/8 note of the current measure. */
 readonly sixth: IPartAny

 // Components.
 readonly pause(): void
 readonly play(): void
 readonly playArpeggio(TONES, START_TIME): void
 readonly playBass(TONE, START_TIME, BEATS): void
 readonly playPad(TONE, START_TIME): void
 readonly scheduleBreath(): void
 readonly schedulePing(): void
 readonly driftSub(OSCILLATOR: OscillatorNode, BASE: number, RANGE: number, PERIOF_HZ_APPROX: number): void
 readonly random(MIN: number, MAX: number): number
 readonly makeNoiseBuffer(SECONDS: number): AudioBuffer

 // Properties.
 readonly manifest: IOrbitalSoundtrackManifest
 readonly reverbIn?: ConvolverNode
 readonly dryBus?: GainNode
 readonly padFilter?: BiquadFilterNode
 readonly lfoGain?: GainNode
 readonly beatLength: number
 readonly timeouts?: Set<number>
 readonly intervals?: Set<number>
 readonly lfo?: OscillatorNode
 readonly ambienceGain: GainNode
 readonly pingGain: GainNode
 readonly subRumbleEnvelopeA: GainNode
 readonly subRumbleEnvelopeB: GainNode
 readonly noiseFilter: BiquadFilterNode
 readonly noiseBuffer: AudioBuffer
 readonly activeNodes: Set<OscillatorNode | AudioBufferSourceNode | ConstantSourceNode>
}

declare interface IOrbitalSoundtrackManifest
 extends IPartManifest {

 readonly chords: IOrbitalSoundtrackChord[]
 readonly bpm: number
}

interface IOrbitalSoundtrackChord {
 readonly bass: number
 readonly pad: number[]
 readonly arp: number[]
}

declare const OrbitalSoundtrack: IOrbitalSoundtrack
type OrbitalSoundtrack = T
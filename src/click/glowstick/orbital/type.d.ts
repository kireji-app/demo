declare interface IOrbitalGame
 extends IGLTFGame<IGlowstickGame> {

 // Subdomains.
 readonly soundtrack: IOrbitalSoundtrack
}

declare const OrbitalGame: IOrbitalGame
type OrbitalGame = T
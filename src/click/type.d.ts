declare interface IClick
 extends IMix<IClickApp, IGlowstickGame> {

 // Subdomains.
 readonly glowstick: IGlowstickGame
}

declare type IClickApp =
 IApp<IClick, IPart<IClickApp, IPartAny>>
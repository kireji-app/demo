declare interface ICom
 extends IMix<IComApp, IEJAugust> {

 // Subdomains.
 readonly ejaugust: IEJAugust
}

declare type IComApp =
 IApp<ICom, IPart<IComApp, IPartAny>>
declare interface IEJAugustSections
 extends IAppSections<IEJAugust, IEJAugustSubsection> {

 // Subdomains.
 readonly home: IEJAugustHome
 readonly notes: IEJAugustNotes
}

declare const EJAugustSections: IEJAugustSections
type EJAugustSections = T
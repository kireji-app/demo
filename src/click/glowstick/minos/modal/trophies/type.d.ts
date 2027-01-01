declare interface IMinosGameModalTrophies
 extends IPart<IMinosGameModal, null> {

 // Subdomains.
 readonly scroller: IScroller<IMinosGameModalTrophies>

 // Parts.
 readonly open(): void
}

declare const MinosTrophiesModal: IMinosGameModalTrophies
type MinosTrophiesModal = T
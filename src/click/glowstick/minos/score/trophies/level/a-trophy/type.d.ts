declare interface IMinosGameLevelTrophy
 extends IPart<IMinosGameTrophyCategory, null> {

 // Parts.
 /** The level that must be reached to secure this trophy. */
 readonly goal: number
}

declare const thisMinosLevelTrophy: IMinosGameLevelTrophy
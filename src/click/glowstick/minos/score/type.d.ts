declare interface IMinosGameScore
 extends IPart<IMinosGame, null>,
 IWebView {

 // Subdomains.
 readonly points: IMinosGameScorePoints
 readonly level: IMinosGameScoreLevel
 readonly trophies: IMinosGameScoreTrophies
 readonly moves: IMinosGameMovesCount
 readonly usedBomb: IBoolean<IMinosGameScore>
}

declare const MinosScore: IMinosGameScore
type MinosScore = T
if (thisMinosShapeTrophy.model)
 return true

if ((environment === "client" && Client.hydrated) && BigInt(MinosGame.board.activeTiles.size) === thisMinosShapeTrophy.size && thisMinosShapeTrophy.examine()) {
 thisMinosShapeTrophy.set()
 return true
}

return false
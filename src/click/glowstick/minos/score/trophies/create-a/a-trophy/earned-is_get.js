if (thisMinosShapeTrophy.model)
 return true

if ((environment === "client" && Client.hydrated) && BigInt(MinosGame.board.activeTiles.size) === thisMinosShapeTrophy.size && thisMinosShapeTrophy.examine()) {
 thisMinosShapeTrophy.fillRID()
 return true
}

return false
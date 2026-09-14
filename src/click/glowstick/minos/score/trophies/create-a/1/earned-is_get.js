if (thisMinosTrophy.model)
 return true

if ((environment === "client" && Client.hydrated) && MinosGame.board.activeTiles.size === 1) {
 thisMinosTrophy.fillRID()
 return true
}

return false
if (RID_IN === -1n)
 return null

const tileIndices = []

for (const tile of MinosBoard.allTiles) {

 if (RID_IN & 1n)
  tileIndices.push(tile.y * MinosBoard.width + tile.x)

 RID_IN >>= 1n
}

return {
 width: MinosBoard.width,
 tileIndices
}
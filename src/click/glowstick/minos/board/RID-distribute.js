MinosBoard.updateRID(RID_IN)

MinosBoard.activeTiles.clear()

for (let rowColumnIndex = 0; rowColumnIndex < MinosBoard.width; rowColumnIndex++) {
 MinosBoard.filledRows.add(rowColumnIndex)
 MinosBoard.filledColumns.add(rowColumnIndex)
}

for (const tile of MinosBoard.allTiles) {

 if (RID_IN & 1n) {
  MinosBoard.activeTiles.add(tile)
 } else {
  MinosBoard.filledColumns.delete(tile.x)
  MinosBoard.filledRows.delete(tile.y)
 }

 RID_IN >>= 1n
}
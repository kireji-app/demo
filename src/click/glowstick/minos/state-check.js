MinosGame.lock()

// Detonate bomb.
if (MinosBombLayer.arm !== MinosBombLayer.none) setTimeout(() => {
 let maskedRID = MinosBoard.rid
 let earnings = 0n
 const tile = MinosBoard.allTiles[Number(MinosBombLayer.arm.rid)]
 const boardSize = BigInt(MinosBoard.width)
 const isRadialBomb = MinosBombLayer.arm === MinosBombLayer.radial

 if (isRadialBomb) {
  const radius = 5n
  const r2 = radius * radius
  let radialMask = 0n
  for (let dy = -radius; dy <= radius; dy++) {
   for (let dx = -radius; dx <= radius; dx++) {
    const nx = BigInt(tile.x) + dx
    const ny = BigInt(tile.y) + dy
    if (nx >= 0n && nx < boardSize && ny >= 0n && ny < boardSize && dx * dx + dy * dy <= r2)
     radialMask |= 1n << BigInt((ny * boardSize) + nx)
   }
  }
  maskedRID &= ~radialMask
 } else {
  const rowMask = ((1n << boardSize) - 1n) << (BigInt(tile.y) * boardSize)
  maskedRID &= ~rowMask
  const oneBitPerRow = ((1n << (boardSize * boardSize)) - 1n) / ((1n << boardSize) - 1n)
  const colMask = oneBitPerRow << BigInt(tile.x)
  maskedRID &= ~colMask
 }

 MinosBombLayer.clearRID()

 if (maskedRID !== MinosBoard.rid) {
  const cachedActiveTiles = MinosBoard.activeTiles.size
  if (cachedActiveTiles === 1 && isRadialBomb)
   MinosScore.trophies.special.overkill.fillRID()
  MinosBoard.rid = maskedRID
  const earnings = cachedActiveTiles - MinosBoard.activeTiles.size
  debug(`Earned ${earnings} points!`)
  MinosPoints.incrementRID(BigInt(earnings))
  MinosMinoes.forEach(mino => mino.recompute())
 }

 MinosScore.trophies.basic.boom.fillRID()
 MinosScore.usedBomb.fillRID()
 MinosScore.trophies.checkState()
 MinosGame.checkState()
}, 250)

// Clear row or column.
else if (MinosBoard.filledRows.size || MinosBoard.filledColumns.size) setTimeout(() => {
 let maskedRID = MinosBoard.rid
 let earnings = 0
 let multiplier = 0
 const cachedActiveTiles = MinosBoard.activeTiles.size
 for (const row of MinosBoard.filledRows) {
  const rowSize = BigInt(MinosBoard.width)
  const rowTarget = BigInt(row)
  const rowMask = ((1n << rowSize) - 1n) << (rowTarget * rowSize)
  maskedRID &= ~rowMask
  earnings += 10
  multiplier++
 }
 for (const column of MinosBoard.filledColumns) {
  const N = BigInt(MinosBoard.width)
  const colTarget = BigInt(column)
  const oneBitPerRow = ((1n << (N * N)) - 1n) / ((1n << N) - 1n)
  const colMask = oneBitPerRow << colTarget
  maskedRID &= ~colMask
  earnings += 10
  multiplier++
 }

 if ((MinosBoard.filledRows.size >= 2 || MinosBoard.filledColumns.size >= 2))
  MinosScore.trophies.basic.combo.fillRID()

 if (MinosBoard.filledRows.size >= 1 && MinosBoard.filledColumns.size >= 1)
  MinosScore.trophies.basic.crosshair.fillRID()

 MinosBoard.rid = maskedRID
 earnings += cachedActiveTiles - MinosBoard.activeTiles.size
 MinosMinoes.forEach(mino => mino.recompute())
 debug(`Earned ${earnings} * ${multiplier} points!`)
 MinosPoints.incrementRID(BigInt(earnings * multiplier))
 MinosScore.trophies.checkState()
 MinosGame.checkState()
}, 1)

// Acknowledge empty board.
else if (MinosBoard.rid === 0n) setTimeout(() => {
 debug("You won!")
 setTimeout(() => {
  MinosLevel.incrementRID()
  debug(`Earned 1000 points!`)
  MinosPoints.incrementRID(1000n)
  MinosBoard.scrambleRID()
  MinosMinoes.scrambleRID()
  if (!MinosScore.usedBomb.model)
   MinosScore.trophies.special.pacifist.fillRID()
  if (MinosScore.moves.rid <= 20n) {
   MinosScore.trophies.moveLimit[20].fillRID()
   if (MinosScore.moves.rid <= 10n) {
    MinosScore.trophies.moveLimit[10].fillRID()
    if (MinosScore.moves.rid <= 4n)
     MinosScore.trophies.moveLimit[4].fillRID()
   }
  }
  MinosScore.usedBomb.clearRID()
  MinosScore.moves.clearRID()
  MinosScore.trophies.checkState()
  MinosGame.checkState()
 }, 1500)
}, 1)

else {

 if (MinosBoard.activeTiles.size === MinosBoard.width * (MinosBoard.width - 1))
  MinosScore.trophies.special.crowded.fillRID()

 // Acknowledge locked board.
 if (![...MinosMinoes].some(mino => mino.allowedTiles.size > 0)) setTimeout(() => {
  setTimeout(() => {
   MinosScore.trophies.basic.lock.fillRID()
   MinosBoard.scrambleRID()
   MinosMinoes.scrambleRID()
   MinosScore.usedBomb.clearRID()
   MinosScore.moves.clearRID()
   MinosScore.trophies.checkState()
   MinosGame.checkState()
  }, 1500)
 }, 1)

 // Continue game normally.
 else {
  MinosScore.trophies.checkState()
  MinosGame.unlock()
 }
}
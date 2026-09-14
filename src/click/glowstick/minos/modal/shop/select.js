Pointer.handle({
 click() {
  const targetMino = [...MinosGame.minoes][Number(MinosShopModal.target.rid)]
  const targetMinoIndex = targetMino.rid
  const targetMinoSellValue = Math.trunc(targetMino.price / 10)

  if (REPLACEMENT_INDEX === undefined) {
   MinosGame.score.points.incrementRID(BigInt(targetMinoSellValue))
   if ([MinosGame.primitives.radialBomb, MinosGame.primitives.crosshairBomb].includes(targetMino.primitive))
    MinosGame.score.trophies.shop.armsDealer.fillRID()
   targetMino.randomize()
  } else {
   const trueIndex = BigInt(REPLACEMENT_INDEX) + BigInt(REPLACEMENT_INDEX >= targetMinoIndex)
   const primitive = MinosGame.primitives.allPrimitives[Number(trueIndex)]
   const profit = targetMinoSellValue - primitive.price
   MinosGame.score.points.incrementRID(BigInt(profit))
   targetMino.rid = trueIndex
   if ([MinosGame.primitives.radialBomb, MinosGame.primitives.crosshairBomb].includes(primitive))
    MinosGame.score.trophies.shop.buyABomb.fillRID()
   else if (primitive === MinosGame.primitives.easyPrimitives[0])
    MinosGame.score.trophies.shop.buyAMino.fillRID()

   MinosGame.score.trophies.shop.myFirstTrade.fillRID()
  }

  MinosModal.arm = MinosModal.none

  MinosGame.checkState()
 },
 POINTER_EVENT,
 TARGET_ELEMENT
})
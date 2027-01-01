define(thisMinosMino, {
 cardinality: {
  lazy() {
   return BigInt(MinosGame.primitives.allPrimitives.length)
  }
 },
 allowedTiles: { value: new Set() }
})
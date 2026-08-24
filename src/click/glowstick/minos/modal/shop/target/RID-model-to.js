if (MODEL === null)
 return -1n

if (typeof MODEL !== "string")
 throw makeError(`unsupported model type "${typeof MODEL}"`)

const minoArray = [...MinosGame.minoes]

if (!minoArray.some(mino => mino.key === MODEL))
 throw makeError(`can't find game mino called "${MODEL}"`)

return BigInt(MODEL.slice(4))
if (MODEL === null)
 return -1n

if (typeof MODEL !== "string")
 throw __error(`unsupported model type "${typeof MODEL}"`)

const minoArray = [...MinosGame.minoes]

if (!minoArray.some(mino => mino.subdomain === MODEL))
 throw __error(`can't find game mino called "${MODEL}"`)

return BigInt(MODEL.slice(4))
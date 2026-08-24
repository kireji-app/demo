if (!MinosGame.locked)
 throw makeError('already unlocked')

MinosGame.locked = false
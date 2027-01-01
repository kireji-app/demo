MinosTrophies.recompute()

/** @type {Set<IMinosGameTrophy>} */
const newTrophies = new Set()
const newMetaTrophies = new Set()
const newMetaMetaTrophy = new Set()

for (const trophy of MinosTrophies.earned) {
 if (MinosTrophies.viewedEarned.has(trophy))
  continue

 if (trophy.parent === MinosTrophies.meta) {
  if (trophy.label !== "meta")
   newMetaTrophies.add(trophy)
  else
   newMetaMetaTrophy.add(trophy)
 } else
  newTrophies.add(trophy)
 MinosTrophies.viewedEarned.add(trophy)
}

if (newTrophies.size || newMetaTrophies.size) {
 for (const trophy of [...newTrophies, ...newMetaTrophies, ...newMetaMetaTrophy]) {
  debug(`
 🏆 ${trophy.parent.title}: ${trophy.label} 🏆
 📝 ${trophy.description}
 💰 ${trophy.reward} points
`)
  MinosScore.points.incrementRID(BigInt(trophy.reward))
 }
 Q("#trophies").innerHTML = MinosTrophies["domain.html"]
}
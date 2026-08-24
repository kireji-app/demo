if (thisMinosPointsTrophy.model)
 return true

if ((environment === "client" && Client.hydrated) && Number(MinosScore.points.rid) >= thisMinosPointsTrophy.goal) {
 thisMinosPointsTrophy.set()
 return true
}

return false
const pointsGoal = thisMinosPointsTrophy.label.startsWith("a-") ? "{n}" : thisMinosPointsTrophy.goal.toLocaleString()
return `Earn at least ${pointsGoal} points.`
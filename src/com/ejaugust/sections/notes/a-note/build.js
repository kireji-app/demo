const markupReductionFactor = 0.80
const averageWordsPerMinute = 220
const averageWordLength = 7
const noteDataLength = String(thisNote["get note.html"] ?? thisNote["note.html"] ?? "").length
const estimatedWordCharacters = noteDataLength * markupReductionFactor
const averageCharactersPerMinute = averageWordLength * averageWordsPerMinute

define(thisNote, {
 readingLength: { value: estimatedWordCharacters / averageCharactersPerMinute },
})
const sampleRate = Sound.context.sampleRate
const length = Math.floor(sampleRate * SECONDS)
const buffer = Sound.context.createBuffer(2, length, sampleRate)
for (var ch = 0; ch < 2; ch++) {
 var channelData = buffer.getChannelData(ch)
 for (var i = 0; i < length; i++)
  channelData[i] = Math.random() * 2 - 1
}
return buffer
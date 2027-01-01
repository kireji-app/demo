define(EJAugustTopics, {
 all: {
  lazy() {
   const topics = new Set()
   for (const note of EJAugustSections.notes)
    topics.add(note.topic)
   return topics
  }
 },
 cardinality: {
  lazy() {
   return this.all.size
  }
 }
})
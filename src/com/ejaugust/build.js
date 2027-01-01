define(EJAugust, {
 topics: { value: {} },
 canonicalLinks: {
  lazy() {
   return EJAugustNotes.reduce((result, note) => {
    if (note.pathname)
     result[note.pathname.slice(1)] = note.label
    return result
   }, {})
  }
 }
})
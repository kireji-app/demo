if (thisNote.enabled) {
 if (thisNote.isOpen)
  thisNote.loop?.(_.now)

 for (const subcontroller of thisNote)
  subcontroller.distributeLoop()
}
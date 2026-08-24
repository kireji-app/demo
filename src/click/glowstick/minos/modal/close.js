if (!POINTER_EVENT) {
 MinosModal.arm = MinosModal.none
 return
}

Pointer.handle({
 click() {
  MinosModal.arm = MinosModal.none
 },
 POINTER_EVENT,
 TARGET_ELEMENT
})
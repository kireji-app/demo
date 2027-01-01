const offscreenElement = document.createElement("div")
offscreenElement.innerHTML = thisMinosMino["domain.html"]
const newMinosElement = offscreenElement.querySelector(`mino-`)
Q(`#minoes mino-:nth-child(${1 + +thisMinosMino.label.slice(4)})`).replaceWith(newMinosElement)
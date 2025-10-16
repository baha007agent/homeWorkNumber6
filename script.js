const input = document.querySelector("input")
const all = document.querySelector(".all")
const left = document.querySelector(".left")

input.addEventListener("input", () => {
  let str = String(input.value)
  str = str.slice(0, 50)
  input.value = str

  all.innerText = str.length
  left.innerText = 50 - str.length


})

const text = document.getElementById("text");
const button = document.getElementById("button0");
text.innerText = "hola";

button.addEventListener("click", () => {
  changeText()
})

function changeText() {
  button.innerText = "Buenas";
}



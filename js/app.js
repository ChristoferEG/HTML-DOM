let entires = [];

const textInput = document.getElementById("textInput");
const warning = document.getElementById("warning");
const saveButton = document.getElementById("saveButton");


saveButton.addEventListener("click", () => {
  storeInput();
  showInput();
})

textInput.addEventListener("focusout", () => {
  console.log(checkInput(textInput.value));

  if (!checkInput(textInput.value)) {
    warning.innerText = "Existerar ej"
  }
  else {
    warning.innerText = "!!!"
  }
})

function checkInput(personnummer) {
  return personnummer.length === 10 || personnummer.length === 12;
}

function storeInput() {
  entires.push(textInput.value);
}

function showInput() {
  entires.forEach((element) => {
    console.log(element);
  })

}

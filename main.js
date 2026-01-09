const btn = document.getElementById("btn");
const color = document.querySelector(".color");

btn.addEventListener("click", () => {
  const red = getRandomNumber();
  const green = getRandomNumber();
  const blue = getRandomNumber();
  // const alpha = Math.random(); // Random alpha value between 0 and 1

  const rgbaColor = `rgb(${red}, ${green}, ${blue})`;
  document.body.style.backgroundColor = rgbaColor;
  color.textContent = rgbaColor;
});

function getRandomNumber() {
  return Math.floor(Math.random() * 256); // Generates a random integer between 0 and 255
}

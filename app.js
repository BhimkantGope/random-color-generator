let btn = document.querySelector("button");

btn.addEventListener("click", function() {
  let randomColor = getRandomColor();

  let h3 = document.querySelector("h3");
  h3.innerText = randomColor;

  let box = document.querySelector("div");
  box.style.backgroundColor = randomColor;
});

function getRandomColor() {
  let red = Math.floor(Math.random() * 255) + 1;
  let green = Math.floor(Math.random() * 255) + 1;
  let blue = Math.floor(Math.random() * 255) + 1;

  let color = `rgb(${red}, ${green}, ${blue})`;
  return color;
}
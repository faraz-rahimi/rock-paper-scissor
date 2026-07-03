const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissor = document.getElementById("scissor");
const paragraph = document.getElementById("paragraph");
const reset = document.getElementById("reset");
const choices = ["scissor", "paper", "rock"];
paper.addEventListener("click", () => {
  const computerChoice = Math.floor(Math.random() * 3);
  const userChoice = "paper";
  const computer = choices[computerChoice];
  if (userChoice === computer) {
    paragraph.textContent = "Tie!";
  } else if (userChoice === "paper" && computer === "rock") {
    paragraph.textContent = "You won!";
  } else if (userChoice === "paper" && computer === "scissor") {
    paragraph.textContent = "Computer won!";
  }
});

rock.addEventListener("click", () => {
  const computerChoice = Math.floor(Math.random() * 3);
  const userChoice = "rock";
  const computer = choices[computerChoice];
  if (userChoice === computer) {
    paragraph.textContent = "Tie!";
  } else if (userChoice === "rock" && computer === "scissor") {
    paragraph.textContent = "You won!";
  } else if (userChoice === "rock" && computer === "paper") {
    paragraph.textContent = "Computer won!";
  }
});

scissor.addEventListener("click", () => {
  const computerChoice = Math.floor(Math.random() * 3);
  const userChoice = "scissor";
  const computer = choices[computerChoice];
  if (userChoice === computer) {
    paragraph.textContent = "Tie!";
  } else if (userChoice === "scissor" && computer === "paper") {
    paragraph.textContent = "You won!";
  } else if (userChoice === "scissor" && computer === "rock") {
    paragraph.textContent = "Computer won!";
  }
});
reset.addEventListener("click", () => {
  paragraph.textContent = "";
});

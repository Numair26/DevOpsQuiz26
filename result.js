const score =
localStorage.getItem("score");

document.getElementById("score")
.innerHTML =
`Your Score: ${score}/5`;
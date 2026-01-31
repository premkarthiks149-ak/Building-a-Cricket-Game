let runs = 0;
let wickets = 0;
let balls = 0;
const maxOvers = 2;
const maxWickets = 5;

const ball = document.getElementById("ball");
const bat = document.getElementById("bat");
const wicketEl = document.getElementById("wicket");

function playShot() {
  if (gameOver()) return;

  bowlAnimation();

  setTimeout(() => {
    let outcome = Math.floor(Math.random() * 7);
    balls++;

    if (outcome === 0) {
      wickets++;
      wicketAnimation();
      showMessage("💥 WICKET!");
    } else {
      runs += outcome;
      hitAnimation();
      showMessage(`🔥 ${outcome} RUNS!`);
    }

    updateScore();
    checkGame();
  }, 800);
}

function bowlAnimation() {
  resetBall();
  ball.classList.add("bowl");
}

function hitAnimation() {
  bat.classList.add("hit");
  ball.classList.add("ball-hit");

  setTimeout(resetBall, 600);
}

function wicketAnimation() {
  wicketEl.classList.add("wicket-fall");
  document.body.classList.add("shake");

  setTimeout(() => {
    wicketEl.classList.remove("wicket-fall");
    document.body.classList.remove("shake");
  }, 500);
}

function resetBall() {
  ball.className = "";
  bat.className = "";
}

function updateScore() {
  document.getElementById("runs").innerText = runs;
  document.getElementById("wickets").innerText = wickets;
  document.getElementById("overs").innerText =
    Math.floor(balls / 6) + "." + (balls % 6);
}

function checkGame() {
  if (wickets >= maxWickets)
    showMessage("❌ ALL OUT!");
  else if (balls >= maxOvers * 6)
    showMessage("🏁 INNINGS OVER!");
}

function gameOver() {
  return wickets >= maxWickets || balls >= maxOvers * 6;
}

function showMessage(msg) {
  document.getElementById("message").innerText = msg;
}

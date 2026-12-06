let aktuelleRunde = new Runde();
let time = 45;
let timer = new Timer(45, document.body);
let gameOver;
const score = new Score(0, document.body);
const starter = document.getElementById("GameStarter");
const disc = document.getElementById("dis");

function Start() {
    starter.remove();
    score.create();
    disc.remove();
    timer.maxTime = time;
    timer.create();
    timer.active = true;
    if (aktuelleRunde.running) {
        aktuelleRunde.kill();
        aktuelleRunde = new Runde();
        timer.time = time;
    }
    aktuelleRunde.create();
}

function getAnswer(state) {
    if (aktuelleRunde != null) {
        aktuelleRunde.kill();
        score.score += state;
        score.show();
    }
    aktuelleRunde = new Runde();
    aktuelleRunde.create();

}

setInterval(() => {
    if (timer.active) {
        timer.time--;
        timer.setTime(timer.time);
        if (timer.time < 0) {
            console.log("finsih")
            timer.active = false;
            gameOver = new GameOver(score.score, document.body);
        }
    }
}, 1000)
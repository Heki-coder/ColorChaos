const farben = [
  "Rot",
  "Blau",
  "Grün",
  "Gelb",
  "Orange",
  "Lila",
  "Rosa",
  "Türkis",
  "Schwarz",
  "Weiß"
];

const farbcodes = [
  "#FF0000",
  "#0000FF",
  "#008000",
  "#FFFF00",
  "#FFA500",
  "#800080",
  "#FFC0CB",
  "#40E0D0",
  "#000000",
  "#FFFFFF"
];


function checkDouble(color) {

  const values = color.flat();

  return new Set(values).size !== values.length;
}

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


function randomColor() {
  const len = farben.length - 1;
  let resultArray = [];
  for (let i = 0; i < 2; i++) {
    let colorIndex = random(0, len);
    let colorHexIndex = random(0, len);
    const array = [farben[colorIndex], farbcodes[colorHexIndex]];
    resultArray.push(array);
  }
  console.log(resultArray);
  return resultArray;
}



function flashScreen(color) {
    const flash = document.querySelector(".screenFlash");

    flash.style.setProperty("--flash-color", color);

    flash.classList.remove("active");

    void flash.offsetWidth;

    flash.classList.add("active");
}

function reverse(value) {
  let result;
  if (value[0] == "#") {
    const index = farbcodes.indexOf(value);
    result = farben[index];
  }
  else {
    const index = farben.indexOf(value);
    result = farbcodes[index];
  }

  return result;
}

function reverseArray(array) {
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      array[i][j] = reverse(array[i][j]);
    }
  }

  return array;
}

class Button {
  constructor(text, color, x, parent, state) {

    // save Attributs
    this.text = text;
    this.color = color;
    this.x = x;
    this.parent = parent;
    this.state = state;

    // create Button
    this.#create();
  }

  #create() {
    this.element = document.createElement('button');
    this.element.className = "colorButton";
    this.element.innerText = this.text;
    this.element.style.color = this.color;
    this.element.style.gridRow = 5;

    if (this.x == 0) {
      this.element.style.gridColumn = "1 / 4";
    }
    else if (this.x == 1) {
      this.element.style.gridColumn = "5 / 8";
    }


    this.parent.appendChild(this.element);
    this.element.addEventListener('click', () => {
      getAnswer(this.state);
    });
  }
}

class Title {
  constructor(text, color, parent) {
    this.text = text;
    this.color = color;
    this.parent = parent;
    this.#create();
  }

  #create() {
    this.elemnt = document.createElement('h1');
    this.elemnt.innerHTML = this.text;
    this.elemnt.className = "header";
    this.elemnt.style.color = this.color;

    this.parent.appendChild(this.elemnt);
  }
}
class Score {
  constructor(score, parent) {
      this.score = score;
      this.parent = parent;
      
    }

    create() {
      this.element = document.createElement('p');
      this.element.innerText = this.score;
      this.element.className = "Score";
      this.parent.appendChild(this.element);
    }
    setScore(score) {
      this.element.innerText = score;
      this.score = score;
    }
    show(){
      this.element.innerText = this.score;
    }
}
class Timer {
  constructor(maxTime, parent) {
    this.maxTime = maxTime;
    this.time = maxTime;
    this.active = false;
    this.parent = parent;
  }
  create() {
    this.element = document.createElement('div');
    this.element.className = "timer";
    this.text = document.createElement('span');
    this.text.innerText = this.maxTime;
    this.text.id = "timerText";
    this.parent.appendChild(this.element);
    this.element.appendChild(this.text);
  }
  setTime(time) {
    const p = `${(time / this.maxTime) * 100}%`;
    this.text.innerText = time;
    this.element.style.setProperty("--progress", p);

  }
}
class GameOver {
  constructor(score, parent) {
    this.score = score;
    this.parent = parent;
    this.#create();
  }
  #create() {
    // div
    this.element = document.createElement('div');
    this.element.className = "GameOver";
    this.parent.appendChild(this.element);
    
    // Title
    this.titleElement = document.createElement('h1');
    this.titleElement.innerText = "Game Over";
    this.titleElement.classList = "headerOver";
    this.element.appendChild(this.titleElement);
    
    // Score
    this.scoreElement = document.createElement('p');
    this.scoreElement.innerText = this.score;
    this.scoreElement.className = "ScoreOver";
    this.element.appendChild(this.scoreElement);

    // Button tryAgain

    this.buttonElement = document.createElement('button');
    this.buttonElement.classList = "ButtonOver";
    this.buttonElement.innerText = "Nochmal Spielen";
    this.element.appendChild(this.buttonElement);
    this.buttonElement.addEventListener('click', () => {
      Start();
      this.#kill();
    })
    
  }
  #kill() {
    this.element.remove();
  }
}

class Runde {
  constructor() {
    this.running = false;
    this.parent = document.createElement('div');
    this.parent.className = "playGround"
    document.body.appendChild(this.parent);
  }

  create() {
    this.running = true;
    this.color = randomColor();

    while (checkDouble(this.color)) {
      this.color = randomColor();
    }
    // Create Title
    this.title = new Title(randomColor()[0][0], this.color[0][1], this.parent);
    console.info(this.color[0][1]);
    this.buttons = [];

    // create Button
    const randomIndex = random(0, 1);
    this.color = reverseArray(this.color)
    for (let i = 0; i < 2; i++) {
      const temp = new Button(this.color[i][1], this.color[i][0], (randomIndex + i) % 2, this.parent, Boolean((i + 1) % 2));
      this.buttons.push(temp);
    } 
  }
  kill() {
    this.parent.remove();
  }
}
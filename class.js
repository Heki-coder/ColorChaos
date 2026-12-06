const farben = [
  ["Rot", "#FF0000"],
  ["Blau", "#0000FF"],
  ["Grün", "#008000"],
  ["Gelb", "#FFFF00"],
  ["Orange", "#FFA500"],
  ["Lila", "#800080"],
  ["Rosa", "#FFC0CB"],
  ["Türkis", "#40E0D0"],
  ["Schwarz", "#000000"],
  ["Weiß", "#FFFFFF"]
];



function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomColor() {
  const max = farben.length - 1;
  const index = random(0, max);
  const color = farben[index];

  return color;
}

function getBgColor(hex) {
  const [r, g, b] = hex.match(/[a-f\d]{2}/gi).map(v => parseInt(v, 16));

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  let s = 0;
  let l = (max + min) / 510;

  if (delta !== 0) {
    s = delta / (255 - Math.abs(2 * l * 255 - 255));

    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);

    h = (h + 360) % 360;
  }

  const luminance = color => {
    const c = color.map(v => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };

  let best = null;
  let bestScore = Infinity;

  for (let light = 0.01; light <= 0.99; light += 0.002) {
    const c = (1 - Math.abs(2 * light - 1)) * s;
    const x = c * (1 - Math.abs((h / 60 + 3) % 2 - 1));
    const m = light - c / 2;

    const values = h < 60 ? [c, x, 0]
      : h < 120 ? [x, c, 0]
        : h < 180 ? [0, c, x]
          : h < 240 ? [0, x, c]
            : h < 300 ? [x, 0, c]
              : [c, 0, x];

    const candidate = values.map(v => Math.round((v + m) * 255));

    const l1 = luminance([r, g, b]);
    const l2 = luminance(candidate);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

    if (ratio >= 4.5) {
      const score = Math.abs(light - l);
      if (score < bestScore) {
        best = candidate;
        bestScore = score;
      }
    }
  }

  if (!best) best = luminance([r, g, b]) > 0.179 ? [0, 0, 0] : [255, 255, 255];

  return "#" + best.map(v => v.toString(16).padStart(2, "0")).join("");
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
    // Create Title
    this.Fakecolor = randomColor();
    this.color = randomColor();
    while (this.color == this.Fakecolor) {
      this.color = randomColor()
    } 
    this.title = new Title(this.color[0], this.Fakecolor[1], this.parent);
    this.Buttons = [];

    // create Button
    const RandomValue = random(0, 1);
    let temp = new Button(this.color[0], this.Fakecolor[1], RandomValue, this.parent, false);
    this.Buttons.push(temp);
    temp = new Button(this.Fakecolor[0], this.color[1], Number(!RandomValue), this.parent, true);
    this.Buttons.push(temp);
  }

  kill() {
    this.parent.remove();
  }
}

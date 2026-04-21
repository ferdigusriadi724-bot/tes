const grid = document.getElementById("grid");
const start = document.getElementById("start");
const timeEl = document.getElementById("time");
const result = document.getElementById("result");

let time = 30;
let holes = [];
let running = false;
let interval;

for (let i = 0; i < 9; i++) {
  const hole = document.createElement("div");
  hole.classList.add("hole");

  const banana = document.createElement("div");
  banana.classList.add("banana");
  banana.textContent = "🍌";

  hole.appendChild(banana);

  hole.onclick = () => {
    if (hole.classList.contains("show")) {
      bananaCount++;
      hole.classList.remove("show");
    }
  };

  grid.appendChild(hole);
  holes.push(hole);
}

let bananaCount = 0;

function spawn() {
  const h = holes[Math.floor(Math.random() * holes.length)];
  h.classList.add("show");

  setTimeout(() => {
    h.classList.remove("show");
  }, 2000);
}

start.onclick = () => {
  running = true;
  bananaCount = 0;
  time = 30;
  result.innerText = "";

  interval = setInterval(() => {
    spawn();
  }, 800);

  const timer = setInterval(() => {
    time--;
    timeEl.innerText = time;

    if (time <= 0) {
      clearInterval(interval);
      clearInterval(timer);

      result.innerText =
        `BUSYET ${bananaCount} PISANG\nmonyet aja 6-8 pisang 😏`;

      start.innerText = "Lihat Kejutan 🎁";
      start.onclick = () => {
        window.location.href = "hbd.html";
      };
    }
  }, 1000);
};

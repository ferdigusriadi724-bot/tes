const yes = document.getElementById("yes");
const no = document.getElementById("no");

yes.onclick = () => {
  window.location.href = "game.html";
};

no.onmouseover = () => {
  no.style.position = "absolute";
  no.style.top = Math.random() * 80 + "%";
  no.style.left = Math.random() * 80 + "%";
};

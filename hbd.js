const gift = document.getElementById("gift");
const cam = document.getElementById("cam");

gift.onclick = () => {
  gift.innerText = "⏳ membuka...";

  setTimeout(() => {
    gift.innerText = "💥";

    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        cam.style.display = "block";
        cam.srcObject = stream;
      })
      .catch(() => {
        alert("kamera tidak bisa dibuka");
      });

  }, 5000);
};

// Open modal
document.getElementById("surpriseBtn").onclick = () => {
  document.getElementById("passwordModal").style.visibility = "visible";
};

// Password check (PASSWORD = 191181)
document.getElementById("submitPassword").onclick = () => {
  const val = document.getElementById("passwordInput").value;
  if (val === "191181") {
    document.getElementById("passwordModal").style.visibility = "hidden";
    document.getElementById("secretMessage").classList.remove("hidden");
    startConfetti();
  } else {
    alert("Wrong password!");
  }
};

// Confetti
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  for (let i = 0; i < 200; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: 5 + Math.random() * 7,
      speed: 2 + Math.random() * 4,
      color: ["#ffac33", "#ff6b6b", "#8ac926", "#1982c4"][Math.floor(Math.random()*4)]
    });
  }

  function update() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p => {
      p.y += p.speed;
      if (p.y > canvas.height) p.y = -10;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    requestAnimationFrame(update);
  }

  update();
}

// ================= CANVAS =================
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// ================= ÁRBOL =================
function branch(x, y, length, angle, thickness) {
  ctx.beginPath();
  ctx.lineWidth = thickness;
  ctx.strokeStyle = "#5b3a29";
  ctx.lineCap = "round";

  ctx.moveTo(x, y);
  const x2 = x + length * Math.cos(angle);
  const y2 = y + length * Math.sin(angle);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  if (length < 14) {
    // 🍃 hojas estáticas
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.fillStyle = "rgba(46,139,87,0.85)";
      ctx.arc(
        x2 + (Math.random() - 0.5) * 18,
        y2 + (Math.random() - 0.5) * 18,
        6 + Math.random() * 3,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    return;
  }

  branch(x2, y2, length * 0.75, angle - 0.45, thickness * 0.7);
  branch(x2, y2, length * 0.75, angle + 0.45, thickness * 0.7);
}

function drawTree() {
  branch(canvas.width * 0.25, canvas.height - 20, 160, -Math.PI / 2, 18);
}

// ================= PÉTALOS =================
let petals = [];

function createPetal() {
  return {
    x: Math.random() * canvas.width,
    y: -20,
    size: 6 + Math.random() * 6,
    speed: 0.6 + Math.random() * 1.2,
    drift: (Math.random() - 0.5) * 0.6,
    rot: Math.random() * Math.PI
  };
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.fillStyle = "rgba(255,182,193,0.85)";
  ctx.beginPath();
  ctx.ellipse(0, 0, p.size, p.size / 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ================= CORAZONES =================
let hearts = [];
let heartsActive = false; // ⛔ corazones apagados al inicio


function createHeart() {
  return {
    x: Math.random() * canvas.width,
    y: -20,
    size: 10 + Math.random() * 6,
    speed: 0.5 + Math.random(),
    drift: (Math.random() - 0.5) * 0.4,
    alpha: 0.9
  };
}

function drawHeart(h) {
  ctx.fillStyle = `rgba(220,20,60,${h.alpha})`;
  ctx.beginPath();
  ctx.moveTo(h.x, h.y);
  ctx.bezierCurveTo(
    h.x - h.size, h.y - h.size,
    h.x - h.size * 2, h.y + h.size,
    h.x, h.y + h.size * 2
  );
  ctx.bezierCurveTo(
    h.x + h.size * 2, h.y + h.size,
    h.x + h.size, h.y - h.size,
    h.x, h.y
  );
  ctx.fill();
}

// ================= ANIMACIÓN =================
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawTree();

  if (petals.length < 80 && Math.random() < 0.4) petals.push(createPetal());
if (heartsActive && hearts.length < 35 && Math.random() < 0.2) {
  hearts.push(createHeart());
}


  petals.forEach(p => {
    p.y += p.speed;
    p.x += p.drift;
    p.rot += 0.01;
    drawPetal(p);
  });

  hearts.forEach(h => {
    h.y += h.speed;
    h.x += h.drift;
    drawHeart(h);
  });

  petals = petals.filter(p => p.y < canvas.height + 20);
  hearts = hearts.filter(h => h.y < canvas.height + 20);

  requestAnimationFrame(animate);
}

animate();

// ================= CRONÓMETRO =================
const startDate = new Date("2025-12-14T00:00:00");

setInterval(() => {
  const now = new Date();
  let diff = now - startDate;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff %= 1000 * 60 * 60 * 24;
  const h = Math.floor(diff / (1000 * 60 * 60));
  diff %= 1000 * 60 * 60;
  const m = Math.floor(diff / (1000 * 60));
  const s = Math.floor(diff / 1000);

  document.getElementById("timer").innerText =
    `✨ Mi amor por ti comenzó hace ${d} días, ${h} horas, ${m} minutos y ${s} segundos ✨💕 

    Yo solamente estaba buscando una pequeña cosa en el mundo infinito, 
    pero encontré algo infinito en este mundo tan pequeño 🐤🌙 
    Te encontré a ti 🤍`;
}, 1000);

// ================= MÚSICA + MENSAJE =================
document.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("music");
  const yesBtn = document.getElementById("yes");

  yesBtn.addEventListener("click", () => {
    // ❤️ activar corazones
    heartsActive = true;

    // 🎶 música
    music.currentTime = 0;
    music.volume = 0.4;
    music.play();

    // 💓 texto con latido
    const msg = document.createElement("div");
    msg.innerHTML = "Sabía que dirías que sí mi niña 🥰<br>Te amo ❤️<br>Nos vemos el 14 🌹🌷";
    msg.style.position = "fixed";
    msg.style.top = "50%";
    msg.style.left = "50%";
    msg.style.transform = "translate(-50%, -50%) scale(1)";
    msg.style.background = "rgba(255,255,255,0.95)";
    msg.style.padding = "30px 45px";
    msg.style.borderRadius = "25px";
    msg.style.fontSize = "26px";
    msg.style.textAlign = "center";
    msg.style.color = "#7a1c1c";
    msg.style.zIndex = "9999";
    msg.style.transition = "transform 0.4s ease-in-out";

    document.body.appendChild(msg);

    // 💓 animación de latido
    setInterval(() => {
      msg.style.transform = "translate(-50%, -50%) scale(1.08)";
      setTimeout(() => {
        msg.style.transform = "translate(-50%, -50%) scale(1)";
      }, 300);
    }, 900);
  });
});


// ================= BOTÓN NO =================
const noBtn = document.getElementById("no");

noBtn.style.position = "relative";

noBtn.addEventListener("mouseenter", () => {
  const moveX = Math.random() * 300 - 150;
  const moveY = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${moveX}px, ${moveY}px) scale(0.85)`;
});

noBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const moveX = Math.random() * 400 - 200;
  const moveY = Math.random() * 300 - 150;

  noBtn.style.transform = `translate(${moveX}px, ${moveY}px) scale(0.7)`;
});


canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100vw";
canvas.style.height = "100vh";
canvas.style.pointerEvents = "none"; // no bloquea botones
canvas.style.zIndex = "1";


// ================= SPARKLES =================
function createSparkles(x, y) {
  for (let i = 0; i < 20; i++) {
    const spark = document.createElement("span");
    spark.className = "sparkle";
    spark.style.left = x + "px";
    spark.style.top = y + "px";

    const angle = Math.random() * 2 * Math.PI;
    const distance = 30 + Math.random() * 30;

    spark.style.setProperty("--dx", Math.cos(angle) * distance + "px");
    spark.style.setProperty("--dy", Math.sin(angle) * distance + "px");

    document.body.appendChild(spark);

    setTimeout(() => spark.remove(), 800);
  }
}

// ✨ activar sparkles al dar click en Sí
document.getElementById("yes").addEventListener("click", (e) => {
  const rect = e.target.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  createSparkles(x, y);
});

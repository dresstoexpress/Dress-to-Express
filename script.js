function goToPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const star of stars) {
    star.y += 0.05;
    if (star.y > canvas.height) star.y = 0;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
    ctx.fill();
  }
  requestAnimationFrame(animate);
}
animate();

function goToPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

function generateLook() {
  document.getElementById("bot-response").classList.remove("hidden");
}

function showDesign() {
  document.getElementById("design-response").classList.remove("hidden");
  document.getElementById("user-confirm").classList.remove("hidden");
  document.getElementById("send-btn").classList.remove("hidden");
}

function showProgress() {
  document.getElementById("progress-response").classList.remove("hidden");
  document.getElementById("send-btn").classList.add("hidden");
}

function sendConfirmation() {
  document.getElementById("send-btn").classList.add("hidden");
  document.getElementById("progress-response").classList.remove("hidden");
}





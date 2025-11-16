// Spotlight effect
const highlight = document.getElementById("highlight");
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let spotX = mouseX;
let spotY = mouseY;
let pulse = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  spotX += (mouseX - spotX) * 0.35;
  spotY += (mouseY - spotY) * 0.35;

  pulse += 0.15;
  const radius = 60 + Math.sin(pulse) * 6;
  const glowIntensity = 8 + Math.sin(pulse) * 4;
  const strongGlow = 14 + Math.sin(pulse) * 8;

  highlight.style.maskImage = `radial-gradient(circle at ${spotX}px ${spotY}px, white 0px, transparent ${radius}px)`;
  highlight.style.webkitMaskImage = `radial-gradient(circle at ${spotX}px ${spotY}px, white 0px, transparent ${radius}px)`;
  highlight.style.filter = `drop-shadow(0 0 ${glowIntensity}px rgba(255,0,0,0.9)) drop-shadow(0 0 ${strongGlow}px rgba(255,0,0,0.6))`;

  requestAnimationFrame(animate);
}
animate();

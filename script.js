for (let n = 0; n < 20; n++) {
  const bubble = document.createElement("i");
  const size = 15 + Math.random() * 60;
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";
  bubble.style.left = Math.random() * 90 + "%";
  bubble.style.animationDelay = Math.random() * 10 + "s";
  document.body.appendChild(bubble);
}
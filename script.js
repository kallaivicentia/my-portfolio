for (let n = 0; n < 20; n++) {
  const bubble = document.createElement("i");
  const size = 30 + Math.random() * 90;
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";
  bubble.style.left = Math.random() * 90 + "%";
  bubble.style.top = Math.random() * 90 + "%";
  document.body.appendChild(bubble);
}
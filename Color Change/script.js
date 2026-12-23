const boxes = document.querySelectorAll(".box");

boxes.forEach(function (box) {
  // Show this box's color when the mouse enters.
  box.addEventListener("mouseenter", function () {
    const color = box.dataset.color;
    box.style.backgroundColor = color;
    box.style.color = color === "yellow" ? "black" : "white";
  });

  // Return to white when the mouse leaves.
  box.addEventListener("mouseleave", function () {
    box.style.backgroundColor = "white";
    box.style.color = "black";
  });
});

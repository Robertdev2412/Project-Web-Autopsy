//frontend/js/ProjectWebAutopsy.js

const toolBox = document.getElementById("toolBox");

if (toolBox) {
  toolBox.addEventListener("toggle", (event) => {
    const isOpen = event.newState === "open";
    document.body.classList.toggle("no-scroll", isOpen);
  });
}

 const sections = document.querySelectorAll(".main section");
const navButtons = document.querySelectorAll("button[data-target]");

function showSection(targetId) {
  sections.forEach((section) => {
    section.classList.toggle("active", section.id === targetId);
  });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSection(button.dataset.target);
  });
});
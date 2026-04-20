const tabHeader = document.getElementById("tabHeader");
const tabContainer = document.getElementById("tabContainer");
const addTabBtn = document.getElementById("addTabBtn");
const container = document.querySelector(".container");

function clearActiveStates() {
  const allContents = document.querySelectorAll(".tabcontent");
  const allTabs = document.querySelectorAll(".tablinks");

  allContents.forEach((content) => {
    content.classList.remove("active-content");
    content.style.display = "none";
  });
  allTabs.forEach((t) => t.classList.remove("active"));
}

tabHeader.addEventListener("click", (e) => {
  if (e.target.classList.contains("tablinks")) {
    e.stopPropagation();

    const allTabs = Array.from(document.querySelectorAll(".tablinks"));
    const index = allTabs.indexOf(e.target);
    const allContents = document.querySelectorAll(".tabcontent");

    clearActiveStates();

    e.target.classList.add("active");
    allContents[index].style.display = "block";
    allContents[index].classList.add("active-content");
    allContents[index].style.backgroundColor = "#ddd";
  }
});

addTabBtn.addEventListener("click", () => {
  const tabCount = document.querySelectorAll(".tablinks").length - 1;
  const tabName = "new tab";

  const newButton = document.createElement("button");
  newButton.className = "tablinks";
  newButton.textContent = tabName;
  tabHeader.appendChild(newButton);
  addTabBtn.before(newButton);
});

window.addEventListener("click", (e) => {
  if (!container.contains(e.target)) {
    clearActiveStates();
  }
});

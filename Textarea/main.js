const textArea = document.getElementById("textarea");
const counter = document.getElementById("counter");
const button = document.getElementById("btn");
const MAX_CHARS = 10;

textArea.addEventListener("input", () => {
  if (textArea.value.length > MAX_CHARS) {
    textArea.value = textArea.value.substring(0, MAX_CHARS);
  }

  const remaining = MAX_CHARS - textArea.value.length;
  counter.textContent = `${remaining} characters remaining`;

  if (remaining <= 0) {
    counter.classList.add("limit-reached");
    button.disabled = true;
  } else {
    counter.classList.remove("limit-reached");
    button.disabled = false;
  }
});

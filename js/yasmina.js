const form = document.getElementById("bookingForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const success = document.getElementById("success");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  success.textContent = "";
  success.style.color = "red";

  if (nameInput.value.trim() === "") {
    success.textContent = "Введите имя";
    return;
  }

  if (phoneInput.value.trim() === "") {
    success.textContent = "Введите телефон";
    return;
  }

  success.textContent = "Спасибо, " + nameInput.value + "! Мы позвоним для подтверждения.";
  success.style.color = "green";

  form.reset();
});

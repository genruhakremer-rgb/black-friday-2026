const ticker = document.querySelector(".sale-hero .mega-track");
const pauseTicker = document.querySelector(".sale-pause");
pauseTicker.hidden = false;
pauseTicker.addEventListener("click", () => {
  const paused = ticker.classList.toggle("is-paused");
  pauseTicker.textContent = paused ? "Продолжить" : "Пауза";
  pauseTicker.setAttribute("aria-label", paused ? "Продолжить бегущую строку" : "Приостановить бегущую строку");
});

const registration = document.querySelector("#registration");
const openRegistration = document.querySelector("[data-registration]");
openRegistration.addEventListener("click", (event) => {
  event.preventDefault();
  registration.showModal();
});

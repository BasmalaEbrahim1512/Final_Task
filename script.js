const welcomeButton = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function () {
  welcomeMessage.textContent = "أهلاً وسهلاً بكِ في صفحتي الشخصيه .";
});

const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("alternate-theme");

  const isAlternate = document.body.classList.contains("alternate-theme");
  themeButton.setAttribute("aria-pressed", String(isAlternate));
  themeButton.textContent = isAlternate ? "العودة للون الأصلي" : "تغيير لون الخلفية";
});

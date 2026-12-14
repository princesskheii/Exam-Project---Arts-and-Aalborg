const toggleButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

//---to save their chosen theme---//
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  toggleButton.textContent = "☀️";
} else {
  toggleButton.textContent = "🌙";
}

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    toggleButton.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    toggleButton.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

//--language toggle--//

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = localStorage.getItem("language") || "en";

function updateLanguage() {
  document.querySelectorAll("[data-en").forEach((element) => {
    element.innerHTML = element.getAttribute(`data-${currentLanguage}`);
  });
  // ----------statement in order to change my language---------- //
  if (currentLanguage === "en") {
    languageToggle.textContent = "DA";
  } else {
    languageToggle.textContent = "EN";
  }
  //--to update the doc language
  document.documentElement.lang = currentLanguage;
}

updateLanguage(); //apply the language when the page loads

//the switch happens here
languageToggle.addEventListener("click", () => {
  if (currentLanguage === "en") {
    currentLanguage = "da";
  } else {
    currentLanguage = "en";
  }
  localStorage.setItem("language", currentLanguage);

  updateLanguage();
});

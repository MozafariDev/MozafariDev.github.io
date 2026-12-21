(function () {
  "use strict";
  let text = document.querySelector(".about2");
  if (typeof Typed !== "undefined") {
    new Typed("#typed", {
      strings: ["برنامه نویس", "دانش آموز", "کلاس هشتم"],
      typeSpeed: 190,
      backSpeed: 80,
      backDelay: 3000,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });
  } else {
    console.log("Typed.js لود نشده است.");
    if (text) {
      text.innerHTML = ` `;
    }
  }
  AOS.init({
    duration: 800,
    once: true,
    offset: 100,
  });
  const menuBtn = document.getElementById("menuBtn");
  if (menuBtn) {
    menuBtn.onclick = function () {
      document.querySelector(".nav-buttons").classList.toggle("show");
    };
  }
})();

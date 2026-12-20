// main.js - Funksionet e perbashketa per te gjitha faqet (Grupi 46)

document.addEventListener("DOMContentLoaded", function () {
  // 1. Menyja ne pajisje mobile (Hamburger)
  var menuBtn = document.getElementById("menuBtn");
  var navMenu = document.getElementById("navMenu");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {
      navMenu.classList.toggle("show");
    });
  }

  // 2. Viti aktual ne footer (manipulim i objektit Date)
  var vitiEl = document.getElementById("vitiAktual");
  if (vitiEl) {
    vitiEl.textContent = new Date().getFullYear();
  }

  // 3. Statusi i orarit te punes (Hapur / Mbyllur)
  shfaqStatusinEOrarit();
});

function shfaqStatusinEOrarit() {
  var tani = new Date();
  var dita = tani.getDay(); // 0 = Diel, 1-5 = Hene-Premte, 6 = Shtune
  var ora = tani.getHours();

  var eshteHapur = false;
  var teksti = "";

  if (dita >= 1 && dita <= 5) {
    if (ora >= 8 && ora < 18) {
      eshteHapur = true;
      teksti = "Hapur tani (Hënë - Premte: 08:00 - 18:00)";
    } else {
      teksti = "Mbyllur tani (Orari: 08:00 - 18:00)";
    }
  } else if (dita === 6) {
    if (ora >= 9 && ora < 15) {
      eshteHapur = true;
      teksti = "Hapur tani (E Shtunë: 09:00 - 15:00)";
    } else {
      teksti = "Mbyllur tani (E Shtunë: 09:00 - 15:00)";
    }
  } else {
    teksti = "Mbyllur (E Diel) - Hapemi të Hënën në 08:00";
  }

  var statusBox = document.getElementById("statusiOrarit");
  if (statusBox) {
    statusBox.textContent = teksti;
    if (!eshteHapur) {
      statusBox.classList.add("mbyllur");
    }
  }

  var orariSot = document.getElementById("orariSot");
  if (orariSot) {
    orariSot.textContent = teksti;
    orariSot.style.color = eshteHapur ? "#27ae60" : "#c0392b";
  }
}

// 4. jQuery: Butoni "Kthehu lart" me fadeIn, fadeOut dhe animate
$(document).ready(function () {
  $(window).scroll(function () {
    if ($(this).scrollTop() > 250) {
      $("#backToTop").fadeIn(200);
    } else {
      $("#backToTop").fadeOut(200);
    }
  });

  $("#backToTop").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });
});

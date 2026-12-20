// kontakti.js - FAQ Accordion me jQuery (slideToggle), orari dhe validimi i kontaktit

$(document).ready(function () {
  // 1. jQuery slideToggle per pyetjet e shpeshta (FAQ)
  $(".faq-question").click(function () {
    $(this).next(".faq-answer").slideToggle(250);
  });

  // 2. Thekso diten aktuale ne tabelen e orarit
  var ditaSot = new Date().getDay();
  $('tr[data-dita="' + ditaSot + '"]').css({
    "background-color": "#fdecea",
    "font-weight": "bold"
  });
});

// 3. Validimi i formularit te kontaktit
document.addEventListener("DOMContentLoaded", function () {
  var forma = document.getElementById("formaKontaktit");
  if (!forma) return;

  forma.addEventListener("submit", function (e) {
    e.preventDefault();

    var emri = document.getElementById("kEmri").value.trim();
    var email = document.getElementById("kEmail").value.trim();
    var tema = document.getElementById("kTema").value.trim();
    var mesazhi = document.getElementById("kMesazhi").value.trim();
    var box = document.getElementById("mesazhiKontaktit");

    var valid = true;

    document.getElementById("errKEmri").textContent = emri.length < 3 ? "Shkruani emrin (min. 3 shkronja)." : "";
    if (emri.length < 3) valid = false;

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    document.getElementById("errKEmail").textContent = emailOk ? "" : "Shkruani një email të vlefshëm.";
    if (!emailOk) valid = false;

    document.getElementById("errKTema").textContent = tema.length < 3 ? "Shkruani temën e mesazhit." : "";
    if (tema.length < 3) valid = false;

    document.getElementById("errKMesazhi").textContent = mesazhi.length < 10 ? "Mesazhi duhet të ketë min. 10 karaktere." : "";
    if (mesazhi.length < 10) valid = false;

    if (!valid) {
      box.className = "message-box message-error";
      box.textContent = "Ju lutem plotësoni saktë të gjitha fushat.";
      box.style.display = "block";
      return;
    }

    box.className = "message-box message-success";
    box.textContent = "Faleminderit " + emri + "! Mesazhi juaj u dërgua me sukses.";
    box.style.display = "block";
    forma.reset();

    setTimeout(function () {
      box.style.display = "none";
    }, 5000);
  });
});

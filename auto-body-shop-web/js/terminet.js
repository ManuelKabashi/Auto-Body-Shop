// terminet.js - Validimi i formularit te termineve, Date, String, RegEx dhe DOM

var terminet = [];

document.addEventListener("DOMContentLoaded", function () {
  var forma = document.getElementById("formaTerminit");
  if (!forma) return;

  // Vendos daten minimale sot ne input date
  var sot = new Date().toISOString().split("T")[0];
  document.getElementById("dataTerminit").setAttribute("min", sot);

  // Shkronja te medha automatikisht per targen
  document.getElementById("targa").addEventListener("input", function () {
    this.value = this.value.toUpperCase();
  });

  shfaqTabelenETermineve();

  forma.addEventListener("submit", function (e) {
    e.preventDefault();
    validoDheRuajTerminin();
  });

  forma.addEventListener("reset", function () {
    pastroGabimet();
  });

  // Fshirja e nje termini nga tabela
  document.getElementById("tabelaTermineve").addEventListener("click", function (e) {
    if (e.target.classList.contains("fshij-termin-btn")) {
      var kodi = e.target.getAttribute("data-kodi");
      terminet = terminet.filter(function (t) {
        return t.kodi !== kodi;
      });
      shfaqTabelenETermineve();
    }
  });
});

function vendosGabim(inputId, errId, mesazhi) {
  var input = document.getElementById(inputId);
  var err = document.getElementById(errId);
  err.textContent = mesazhi;
  if (mesazhi !== "") {
    input.classList.add("error");
  } else {
    input.classList.remove("error");
  }
}

function pastroGabimet() {
  document.querySelectorAll(".error-text").forEach(function (el) {
    el.textContent = "";
  });
  document.querySelectorAll(".form-control").forEach(function (el) {
    el.classList.remove("error");
  });
}

// Manipulim stringu: shkronja e pare e madhe per secilen fjale
function formatoEmrin(teksti) {
  var fjalet = teksti.trim().split(" ");
  var rezultat = fjalet.map(function (f) {
    if (f.length === 0) return "";
    return f.charAt(0).toUpperCase() + f.slice(1).toLowerCase();
  });
  return rezultat.join(" ");
}

// Llogarit sa dite mbeten deri ne termin (manipulim i objektit Date)
function llogaritDitetEMbetura(dataStr) {
  var dataZgjedhur = new Date(dataStr + "T00:00:00");
  var sot = new Date();
  sot.setHours(0, 0, 0, 0);
  var diferenca = Math.round((dataZgjedhur - sot) / (1000 * 60 * 60 * 24));
  if (diferenca === 0) return "Sot";
  if (diferenca === 1) return "Nesër";
  return "Edhe " + diferenca + " ditë";
}

function validoDheRuajTerminin() {
  var emri = document.getElementById("emri").value.trim();
  var email = document.getElementById("email").value.trim();
  var telefoni = document.getElementById("telefoni").value.trim();
  var targa = document.getElementById("targa").value.trim().toUpperCase();
  var modeli = document.getElementById("modeli").value.trim();
  var sherbimi = document.getElementById("sherbimi").value;
  var dataStr = document.getElementById("dataTerminit").value;
  var pershkrimi = document.getElementById("pershkrimi").value.trim();

  var eshteValid = true;

  // 1. Validimi i emrit
  if (emri.length < 4 || emri.indexOf(" ") === -1) {
    vendosGabim("emri", "errEmri", "Shkruani emrin dhe mbiemrin e plotë.");
    eshteValid = false;
  } else {
    vendosGabim("emri", "errEmri", "");
  }

  // 2. Validimi i email-it me RegEx
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    vendosGabim("email", "errEmail", "Shkruani një email të saktë.");
    eshteValid = false;
  } else {
    vendosGabim("email", "errEmail", "");
  }

  // 3. Validimi i telefonit
  var telRegex = /^(\+383|0)?\s?4[3-9]\s?\d{3}\s?\d{3}$/;
  if (!telRegex.test(telefoni)) {
    vendosGabim("telefoni", "errTelefoni", "Shembull i saktë: +383 44 123 456 ose 044 123 456.");
    eshteValid = false;
  } else {
    vendosGabim("telefoni", "errTelefoni", "");
  }

  // 4. Validimi i targes (format KS: 01-456-AB)
  var targaRegex = /^[0-9]{2}-[0-9]{3}-[A-Z]{2}$/;
  if (!targaRegex.test(targa)) {
    vendosGabim("targa", "errTarga", "Formati i targës duhet të jetë si: 01-456-AB.");
    eshteValid = false;
  } else {
    vendosGabim("targa", "errTarga", "");
  }

  // 5. Modeli i vetures
  if (modeli.length < 3) {
    vendosGabim("modeli", "errModeli", "Shkruani markën dhe modelin e veturës.");
    eshteValid = false;
  } else {
    vendosGabim("modeli", "errModeli", "");
  }

  // 6. Sherbimi
  if (sherbimi === "") {
    vendosGabim("sherbimi", "errSherbimi", "Zgjidhni një shërbim.");
    eshteValid = false;
  } else {
    vendosGabim("sherbimi", "errSherbimi", "");
  }

  // 7. Data (jo ne te kaluaren dhe jo e Diele)
  if (dataStr === "") {
    vendosGabim("dataTerminit", "errData", "Zgjidhni datën e terminit.");
    eshteValid = false;
  } else {
    var dataZgjedhur = new Date(dataStr + "T09:00:00");
    var sot = new Date();
    sot.setHours(0, 0, 0, 0);

    if (dataZgjedhur < sot) {
      vendosGabim("dataTerminit", "errData", "Data nuk mund të jetë në të kaluarën.");
      eshteValid = false;
    } else if (dataZgjedhur.getDay() === 0) {
      vendosGabim("dataTerminit", "errData", "Të Dielën servisi është mbyllur. Zgjidhni Hënë - Shtunë.");
      eshteValid = false;
    } else {
      vendosGabim("dataTerminit", "errData", "");
    }
  }

  // 8. Pershkrimi
  if (pershkrimi.length < 10) {
    vendosGabim("pershkrimi", "errPershkrimi", "Përshkrimi duhet të ketë së paku 10 karaktere.");
    eshteValid = false;
  } else {
    vendosGabim("pershkrimi", "errPershkrimi", "");
  }

  var msgBox = document.getElementById("mesazhiTerminit");
  if (!eshteValid) {
    msgBox.className = "message-box message-error";
    msgBox.textContent = "Ju lutem korrigjoni gabimet në formular.";
    msgBox.style.display = "block";
    return;
  }

  // Gjenerimi i kodit unik me manipulim stringjesh dhe datash
  var viti = new Date().getFullYear();
  var nrRastesor = Math.floor(1000 + Math.random() * 9000);
  var kodi = "ABS-" + viti + "-" + targa.slice(-2) + nrRastesor;

  var btn = document.getElementById("ruajTerminBtn");
  btn.disabled = true;
  btn.textContent = "Duke dërguar...";

  // Simulim i shkurter i ruajtjes me setTimeout
  setTimeout(function () {
    terminet.push({
      kodi: kodi,
      emri: formatoEmrin(emri),
      telefoni: telefoni,
      modeli: modeli,
      targa: targa,
      sherbimi: sherbimi,
      data: dataStr
    });

    btn.disabled = false;
    btn.textContent = "Dërgo Rezervimin";

    msgBox.className = "message-box message-success";
    msgBox.textContent =
      "Rezervimi u regjistrua me sukses! Kodi juaj është " +
      kodi +
      " për datën " +
      dataStr +
      " (" +
      llogaritDitetEMbetura(dataStr) +
      ").";
    msgBox.style.display = "block";

    document.getElementById("formaTerminit").reset();
    pastroGabimet();
    shfaqTabelenETermineve();
  }, 500);
}

function shfaqTabelenETermineve() {
  var tbody = document.getElementById("tabelaTermineve");
  document.getElementById("numriTermineve").textContent = terminet.length;

  if (terminet.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#666;">Nuk ka ende asnjë termin të regjistruar.</td></tr>';
    return;
  }

  var rreshtat = terminet.map(function (t) {
    return (
      "<tr>" +
      "  <td><strong>" + t.kodi + "</strong></td>" +
      "  <td>" + t.emri + "<br><small>" + t.telefoni + "</small></td>" +
      "  <td>" + t.modeli + " (" + t.targa + ")</td>" +
      "  <td>" + t.sherbimi + "</td>" +
      "  <td>" + t.data + " (" + llogaritDitetEMbetura(t.data) + ")</td>" +
      '  <td><button type="button" class="btn btn-outline fshij-termin-btn" data-kodi="' + t.kodi + '">Anulo</button></td>' +
      "</tr>"
    );
  });

  tbody.innerHTML = rreshtat.join("");
}

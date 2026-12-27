// sherbimet.js - Katalogu i sherbimeve, tabela dhe kalkulatori i kostos
// Perdor: Arrays, Objects, filter, map, reduce, callback function dhe setTimeout

var sherbimet = [
  {
    kodi: "SH-01",
    emri: "Riparim Karrocerie & Shasie",
    kategoria: "karroceri",
    kategoriaTekst: "Karroceri",
    cmimi: 200,
    dite: 3,
    garancia: "5 Vjet",
    foto: "images/karroceri.jpg",
    pershkrimi: "Drejtim i pjesëve të karrocerisë pas aksidenteve dhe ndërrim panelesh."
  },
  {
    kodi: "SH-02",
    emri: "Riparim dhe Saldim Parakolpi",
    kategoria: "karroceri",
    kategoriaTekst: "Karroceri",
    cmimi: 80,
    dite: 1,
    garancia: "2 Vjet",
    foto: "images/karroceri.jpg",
    pershkrimi: "Saldim i parakolpëve plastikë dhe përgatitje për lyerje."
  },
  {
    kodi: "SH-03",
    emri: "Lyerje e një Paneli (Kabinë)",
    kategoria: "lyerje",
    kategoriaTekst: "Lyerje",
    cmimi: 100,
    dite: 2,
    garancia: "5 Vjet",
    foto: "images/lyerje.jpg",
    pershkrimi: "Lyerje e derës, krahut ose parakolpit me kod origjinal të ngjyrës."
  },
  {
    kodi: "SH-04",
    emri: "Lyerje Komplet e Veturës",
    kategoria: "lyerje",
    kategoriaTekst: "Lyerje",
    cmimi: 900,
    dite: 6,
    garancia: "5 Vjet",
    foto: "images/lyerje.jpg",
    pershkrimi: "Përgatitje e plotë dhe lyerje e tërë veturës në kabinë termike."
  },
  {
    kodi: "SH-05",
    emri: "Eliminim Breshëri (PDR) - Panel",
    kategoria: "pdr",
    kategoriaTekst: "PDR / Breshër",
    cmimi: 55,
    dite: 1,
    garancia: "E përhershme",
    foto: "images/pdr.jpg",
    pershkrimi: "Drejtim i gropëzimeve pa stuko duke ruajtur bojën origjinale."
  },
  {
    kodi: "SH-06",
    emri: "Paketë PDR Komplet (Breshër)",
    kategoria: "pdr",
    kategoriaTekst: "PDR / Breshër",
    cmimi: 320,
    dite: 2,
    garancia: "E përhershme",
    foto: "images/pdr.jpg",
    pershkrimi: "Riparim i plotë i çatisë, kapakut dhe bagazhit pa lyerje."
  },
  {
    kodi: "SH-07",
    emri: "Polim 3-Fazor i Veturës",
    kategoria: "detailing",
    kategoriaTekst: "Detailing",
    cmimi: 130,
    dite: 1,
    garancia: "1 Vit",
    foto: "images/polim.jpg",
    pershkrimi: "Heqje e gërvishtjeve sipërfaqësore dhe rikthim i shkëlqimit."
  },
  {
    kodi: "SH-08",
    emri: "Mbrojtje Qeramike e Llakut",
    kategoria: "detailing",
    kategoriaTekst: "Detailing",
    cmimi: 240,
    dite: 2,
    garancia: "3 Vjet",
    foto: "images/polim.jpg",
    pershkrimi: "Aplikim i shtresës qeramike për mbrojtje nga dielli dhe shiu."
  }
];

var kategoriaAktuale = "te-gjitha";
var tekstiKerkimit = "";

document.addEventListener("DOMContentLoaded", function () {
  shfaqSherbimet();
  shfaqTabelenECmimeve();
  krijoOpsionetEKalkulatorit();
  lidhEventet();
});

// Shfaq kartat e sherbimeve duke perdorur filter() dhe map()
function shfaqSherbimet() {
  var grid = document.getElementById("listaSherbimeve");
  var info = document.getElementById("numriSherbimeve");

  var teFiltruara = sherbimet.filter(function (s) {
    var perputhetKategoria = kategoriaAktuale === "te-gjitha" || s.kategoria === kategoriaAktuale;
    var kerko = tekstiKerkimit.trim().toLowerCase();
    var perputhetTeksti =
      s.emri.toLowerCase().includes(kerko) ||
      s.pershkrimi.toLowerCase().includes(kerko);
    return perputhetKategoria && perputhetTeksti;
  });

  info.textContent = "Po shfaqen " + teFiltruara.length + " nga " + sherbimet.length + " shërbime.";

  if (teFiltruara.length === 0) {
    grid.innerHTML = "<p>Nuk u gjet asnjë shërbim për këtë kërkim.</p>";
    return;
  }

  var kartatHtml = teFiltruara.map(function (s) {
    return (
      '<article class="card">' +
      '  <img src="' + s.foto + '" alt="' + s.emri + '">' +
      '  <div class="card-body">' +
      '    <div class="card-top-info">' +
      '      <span class="badge">' + s.kategoriaTekst + '</span>' +
      '      <span class="price">' + s.cmimi + ' &euro;</span>' +
      '    </div>' +
      '    <h3>' + s.emri + '</h3>' +
      '    <p>' + s.pershkrimi + '</p>' +
      '    <button type="button" class="btn btn-outline shto-kalk-btn" data-kodi="' + s.kodi + '">+ Shto në Kalkulator</button>' +
      '  </div>' +
      '</article>'
    );
  });

  grid.innerHTML = kartatHtml.join("");
}

// Mbush tabelen e cmimeve me map() dhe llogarit mesataren me reduce()
function shfaqTabelenECmimeve() {
  var tbody = document.getElementById("tabelaCmimeveBody");
  var rreshtat = sherbimet.map(function (s) {
    return (
      "<tr>" +
      "  <td><strong>" + s.kodi + "</strong></td>" +
      "  <td>" + s.emri + "</td>" +
      "  <td>" + s.kategoriaTekst + "</td>" +
      "  <td>" + s.dite + " ditë</td>" +
      "  <td>" + s.garancia + "</td>" +
      "  <td><strong>" + s.cmimi + " &euro;</strong></td>" +
      "</tr>"
    );
  });
  tbody.innerHTML = rreshtat.join("");

  var shuma = sherbimet.reduce(function (total, s) {
    return total + s.cmimi;
  }, 0);
  var mesatarja = Math.round(shuma / sherbimet.length);
  document.getElementById("cmimiMesatar").textContent = mesatarja + " €";
}

// Gjeneron checkbox-at per kalkulatorin e kostos
function krijoOpsionetEKalkulatorit() {
  var container = document.getElementById("opsionetKalkulatorit");
  var html = sherbimet.map(function (s) {
    return (
      '<label class="checkbox-item">' +
      '  <input type="checkbox" class="kalk-cb" value="' + s.kodi + '">' +
      '  <span>' + s.emri + ' (<strong>' + s.cmimi + ' &euro;</strong>)</span>' +
      '</label>'
    );
  });
  container.innerHTML = html.join("");
}

// Funksion me Callback qe llogarit koston me reduce()
function llogaritKoston(zgjedhjet, callback) {
  var koeficienti = parseFloat(document.getElementById("tipiVetures").value);
  var shtesaBoje = parseFloat(document.getElementById("llojiBojes").value);

  var cmimiBaze = zgjedhjet.reduce(function (shuma, s) {
    return shuma + s.cmimi;
  }, 0);

  var diteTotal = zgjedhjet.reduce(function (shuma, s) {
    return shuma + s.dite;
  }, 0);

  var shtesa = 0;
  if (zgjedhjet.length > 0) {
    shtesa = Math.round(cmimiBaze * (koeficienti - 1) + shtesaBoje);
  }

  var nentotali = cmimiBaze + shtesa;
  var zbritja = zgjedhjet.length >= 3 ? Math.round(nentotali * 0.1) : 0;
  var totali = nentotali - zbritja;

  callback({
    numri: zgjedhjet.length,
    cmimiBaze: cmimiBaze,
    shtesa: shtesa,
    zbritja: zbritja,
    dite: diteTotal,
    totali: totali
  });
}

function perditesoKalkulatorin() {
  var teZgjedhura = [];
  var checkboxes = document.querySelectorAll(".kalk-cb:checked");
  for (var i = 0; i < checkboxes.length; i++) {
    var kodi = checkboxes[i].value;
    var gjetur = sherbimet.filter(function (s) {
      return s.kodi === kodi;
    })[0];
    if (gjetur) {
      teZgjedhura.push(gjetur);
    }
  }

  llogaritKoston(teZgjedhura, function (rez) {
    document.getElementById("sherbimeZgjedhura").textContent = rez.numri;
    document.getElementById("cmimiBaze").textContent = rez.cmimiBaze + " €";
    document.getElementById("shtesaTotal").textContent = "+" + rez.shtesa + " €";
    document.getElementById("zbritjaTotal").textContent = rez.zbritja > 0 ? "-" + rez.zbritja + " €" : "0 €";
    document.getElementById("ditePunes").textContent = rez.dite + " ditë";
    document.getElementById("totaliFinal").textContent = rez.totali + " €";
  });
}

function lidhEventet() {
  // Filtrat me kategori
  var butonat = document.querySelectorAll("#kategoriaBtns .filter-btn");
  butonat.forEach(function (btn) {
    btn.addEventListener("click", function () {
      butonat.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      kategoriaAktuale = btn.getAttribute("data-kategoria");
      shfaqSherbimet();
    });
  });

  // Kerkimi me tekst
  document.getElementById("kerkoSherbim").addEventListener("input", function (e) {
    tekstiKerkimit = e.target.value;
    shfaqSherbimet();
  });

  // Shtimi ne kalkulator nga karta
  document.getElementById("listaSherbimeve").addEventListener("click", function (e) {
    if (e.target.classList.contains("shto-kalk-btn")) {
      var kodi = e.target.getAttribute("data-kodi");
      var cb = document.querySelector('.kalk-cb[value="' + kodi + '"]');
      if (cb) {
        cb.checked = true;
        perditesoKalkulatorin();
        document.getElementById("kalkulatori").scrollIntoView({ behavior: "smooth" });
      }
    }
  });

  // Eventet e kalkulatorit
  document.getElementById("opsionetKalkulatorit").addEventListener("change", perditesoKalkulatorin);
  document.getElementById("tipiVetures").addEventListener("change", perditesoKalkulatorin);
  document.getElementById("llojiBojes").addEventListener("change", perditesoKalkulatorin);

  // Pastro zgjedhjet me feedback dhe setTimeout
  document.getElementById("pastroKalkBtn").addEventListener("click", function () {
    document.querySelectorAll(".kalk-cb").forEach(function (cb) {
      cb.checked = false;
    });
    document.getElementById("tipiVetures").value = "1";
    document.getElementById("llojiBojes").value = "0";
    perditesoKalkulatorin();

    var msg = document.getElementById("mesazhiKalk");
    msg.textContent = "Zgjedhjet u pastruan me sukses.";
    setTimeout(function () {
      msg.textContent = "";
    }, 3000);
  });
}

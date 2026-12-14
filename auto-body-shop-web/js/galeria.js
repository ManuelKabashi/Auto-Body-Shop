// galeria.js - Galeria Para & Pas me filtra dhe jQuery efekte (fadeOut, fadeIn)

var punimet = [
  {
    id: 1,
    titulli: "BMW Seria 3 - Goditje Anësore",
    kategoria: "karroceri",
    kategoriaTekst: "Karroceri",
    para: "images/para1.jpg",
    pas: "images/pas1.jpg",
    pershkrimi: "Drejtim i derës dhe krahut anësor, plus lyerje me ngjyrën origjinale."
  },
  {
    id: 2,
    titulli: "VW Golf 7 - Lyerje Parakolpi & Dere",
    kategoria: "lyerje",
    kategoriaTekst: "Lyerje",
    para: "images/para2.jpg",
    pas: "images/pas2.jpg",
    pershkrimi: "Riparim i parakolpit të përparmë dhe lyerje në kabinë termike."
  },
  {
    id: 3,
    titulli: "Audi A4 - Dëmtim nga Breshëri (PDR)",
    kategoria: "pdr",
    kategoriaTekst: "PDR / Breshër",
    para: "images/para3.jpg",
    pas: "images/pas3.jpg",
    pershkrimi: "Eliminim i gropëzimeve nga breshëri pa nevojë për lyerje të re."
  }
];

function shfaqGalerine(filtri) {
  var teFiltruara = punimet.filter(function (p) {
    return filtri === "te-gjitha" || p.kategoria === filtri;
  });

  var html = teFiltruara.map(function (p) {
    return (
      '<article class="card">' +
      '  <div class="gallery-img-box">' +
      '    <img src="' + p.pas + '" alt="' + p.titulli + '" class="foto-punimit" data-gjendja="pas" data-para="' + p.para + '" data-pas="' + p.pas + '">' +
      '    <button type="button" class="toggle-photo-btn">Shiko PARA</button>' +
      '  </div>' +
      '  <div class="card-body">' +
      '    <div class="card-top-info">' +
      '      <span class="badge badge-red">' + p.kategoriaTekst + '</span>' +
      '    </div>' +
      '    <h3>' + p.titulli + '</h3>' +
      '    <p>' + p.pershkrimi + '</p>' +
      '    <button type="button" class="btn btn-outline hap-modal-btn" data-id="' + p.id + '">Krahaso Para &amp; Pas</button>' +
      '  </div>' +
      '</article>'
    );
  });

  $("#galeriaGrid").html(html.join(""));
}

$(document).ready(function () {
  shfaqGalerine("te-gjitha");

  // Filtrat e galerise
  $("#galeriaFiltrat .filter-btn").click(function () {
    $("#galeriaFiltrat .filter-btn").removeClass("active");
    $(this).addClass("active");
    var filtri = $(this).data("filter");
    shfaqGalerine(filtri);
  });

  // Nderrimi i fotos Para / Pas me jQuery fadeOut dhe fadeIn
  $("#galeriaGrid").on("click", ".toggle-photo-btn", function () {
    var btn = $(this);
    var img = btn.siblings(".foto-punimit");
    var gjendja = img.attr("data-gjendja");

    img.fadeOut(150, function () {
      if (gjendja === "pas") {
        img.attr("src", img.attr("data-para"));
        img.attr("data-gjendja", "para");
        btn.text("Shiko PAS");
      } else {
        img.attr("src", img.attr("data-pas"));
        img.attr("data-gjendja", "pas");
        btn.text("Shiko PARA");
      }
      img.fadeIn(150);
    });
  });

  // Hapja e dritares Modal me jQuery fadeIn()
  $("#galeriaGrid").on("click", ".hap-modal-btn", function () {
    var id = Number($(this).data("id"));
    var p = punimet.filter(function (item) { return item.id === id; })[0];
    if (!p) return;

    $("#modalTitulli").text(p.titulli);
    $("#modalPershkrimi").text(p.pershkrimi);
    $("#modalPara").attr("src", p.para);
    $("#modalPas").attr("src", p.pas);
    $("#fotoModal").fadeIn(200);
  });

  // Mbyllja e Modal-it me jQuery fadeOut()
  $("#mbyllModal").click(function () {
    $("#fotoModal").fadeOut(200);
  });

  $("#fotoModal").click(function (e) {
    if (e.target === this) {
      $("#fotoModal").fadeOut(200);
    }
  });
});

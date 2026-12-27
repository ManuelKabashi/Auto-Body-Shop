# Auto-Body Shop — Projekti Grupor (Grupi 46)

**Universiteti i Prishtinës** — Fakulteti i Inxhinierisë Elektrike dhe Kompjuterike (FIEK)  
**Lënda:** Programimi në Ueb nga Ana e Klientit (2026)  
**Mësimdhënës:** Prof. Ass. Dr. Dhuratë Hyseni & Ass. MSc. Ariana Kadriu  

---

## Përshkrimi i Projektit

**Auto-Body Shop** është një ueb-aplikacion për një qendër të riparimit të karrocerisë, lyerjes termike, eliminimit të breshërit (PDR) dhe polimit të veturave në Prishtinë. Projekti është ndarë në dy pjesë të veçanta sipas kërkesave të lëndës:

1. **`auto-body-shop-web/`** — Projekti kryesor i ndërtuar me **HTML5, CSS3, JavaScript dhe jQuery**.
2. **`auto-body-shop-react/`** — Projekti i veçantë i ndërtuar me **React (Vite) dhe React-Bootstrap**, i cili replikon faqen e Shërbimeve, Çmimores dhe Kalkulatorit të Kostos.

---

## Anëtarët e Grupit 46 dhe Përgjegjësitë

| # | Emri dhe Mbiemri | ID Studenti | Roli dhe Pjesa e Punuar |
|---|---|---|---|
| 1 | **Manuel Kabashi** *(Team Lead)* | 250656100004 | Menaxhimi i GitHub & Kanban Board, Review/Merge i Pull Requests, `index.html`, `css/style.css`, imazhet |
| 2 | **Andit Avdijaj** | 250656100003 | `sherbimet.html`, `js/sherbimet.js` (filtrat, kalkulatori, tabela), dizajni responsiv |
| 3 | **Enis Muslija** | 250656100002 | `galeria.html`, `js/galeria.js` (jQuery), `terminet.html`, `js/terminet.js` (validimet & datat) |
| 4 | **Usame Biljibani** | 250756100222 | `kontakti.html`, `js/kontakti.js`, `js/main.js`, projekti me React + React-Bootstrap (`auto-body-shop-react/`) |

---

## Funksionalitetet Kryesore

### 1. Projekti Kryesor (`auto-body-shop-web/`)
- **Ballina (`index.html`):**
  - Statusi dinamik i orarit të punës (*Hapur / Mbyllur tani*) i llogaritur në kohë reale përmes objektit `Date`.
  - Prezantimi i 4 shërbimeve kryesore, procesi i punës me 4 hapa (`<ol>`) dhe navigimi responsiv (meny hamburger për mobile).
- **Shërbimet, Çmimorja & Kalkulatori (`sherbimet.html` & `js/sherbimet.js`):**
  - Filtrimi dinamik i shërbimeve sipas kategorive (*Karroceri, Lyerje, PDR/Breshër, Polim & Qeramikë*) dhe kërkimi me tekst në kohë reale (`.filter()`, `.map()`).
  - Kalkulatori interaktiv i kostos me funksion `callback`, `.reduce()` dhe zbritje automatike **10%** për 3 ose më shumë shërbime, plus butoni *Pastro* me mesazh konfirmimi (`setTimeout`).
  - Tabela referuese e çmimeve me llogaritje automatike të çmimit mesatar.
- **Galeria Para & Pas (`galeria.html` & `js/galeria.js`):**
  - Filtrimi i punimeve sipas kategorisë.
  - Ndërrimi interaktiv i fotografive **Para / Pas** me efekte **jQuery** (`.fadeOut()`, `.fadeIn()`).
  - Dritare **Modal** për krahasim krah për krah të gjendjes para dhe pas riparimit.
- **Rezervimi i Termineve (`terminet.html` & `js/terminet.js`):**
  - Validim i plotë me JavaScript dhe Regular Expressions për emrin, email-in, numrin e telefonit (`+383 / 04x`) dhe formatin e targave të Kosovës (`01-456-AB`).
  - Kontrolli i datave: ndalon zgjedhjen e datave të kaluara dhe ditën e Diel (kur servisi është mbyllur), llogarit ditët e mbetura dhe gjeneron kod unik rezervimi (p.sh. `ABS-2026-AB4821`).
  - Tabela dinamike e termineve të regjistruara me mundësi anulimi.
- **Rreth Nesh & Kontakti (`kontakti.html`, `js/kontakti.js`, `js/main.js`):**
  - Informata për servisin dhe anëtarët e grupit.
  - Seksioni **FAQ Accordion** me efekt **jQuery** (`.slideToggle()`).
  - Tabela e orarit të punës që thekson automatikisht ditën aktuale dhe formulari i kontaktit me validim.
  - Butoni **Kthehu lart (Back to Top)** në të gjitha faqet me **jQuery** (`.fadeIn()`, `.fadeOut()`, `.animate()`).

### 2. Projekti i Veçantë me React + React-Bootstrap (`auto-body-shop-react/`)
- Replikon faqen e **Shërbimeve, Kalkulatorit dhe Çmimores** me komponentë të ndarë: `NavbarMenu`, `SherbimiCard`, `Kalkulatori`, `TabelaCmimeve` dhe `Footer`.
- Demonstron përdorimin e `props`, `useState`, filtrave dinamikë, kalkulatorit me zbritje automatike dhe komponentëve të **React-Bootstrap** (`Navbar`, `Card`, `Badge`, `Form`, `Table`, `Alert`).

---

## Struktura e Projektit

```text
Auto-Body-Shop/
├── auto-body-shop-web/
│   ├── index.html
│   ├── sherbimet.html
│   ├── galeria.html
│   ├── terminet.html
│   ├── kontakti.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── sherbimet.js
│   │   ├── galeria.js
│   │   ├── terminet.js
│   │   └── kontakti.js
│   └── images/
└── auto-body-shop-react/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── data/sherbimet.js
        └── components/
            ├── NavbarMenu.jsx
            ├── SherbimiCard.jsx
            ├── Kalkulatori.jsx
            ├── TabelaCmimeve.jsx
            └── Footer.jsx

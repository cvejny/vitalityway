# Vitality Way — design webu

Směr: **editoriální botanický herbář** — tištěný časopis o fytoterapii, stará
lékárnická etiketa, knižní sazba. Ne „wellness spa landing page“.

Jeden systém pro celý web, dvě barevná témata:
- **salon** (`index.html`) — zelená („moss“) na papíře,
- **semináře** (`vzdelavani.html`, `plet-v-souvislostech.html`) — vínová a krémová
  z letáků: `<body class="theme-wine">` přepíše barevné tokeny, vše ostatní je stejné.

| Soubor | Co obsahuje |
| --- | --- |
| `assets/css/site.css` | tokeny, téma `.theme-wine`, písmo, mřížka, hlavička, patička, sdílené komponenty, pohyb |
| `assets/css/salon.css` | sekce hlavní stránky |
| `assets/css/seminare.css` | výpis seminářů, rezervace (kontakt), detail semináře |
| `assets/js/site.js` | hlavička, menu, rozklikávání služeb, stav otevírací doby, odhalení nadpisů |

Každá část `site.js` se spustí jen tam, kde má na stránce své prvky.

---

## 1. Barvy

| Token | Hodnota | Použití |
| --- | --- | --- |
| `--ink` | `#1B2019` | běžný text |
| `--ink-soft` | `#4C5449` | utlumený text, eyebrow, popisy (6,9 : 1 na paper) |
| `--moss` | `#2F4232` | nadpisy, invertované sekce (Semináře, patička), focus |
| `--moss-mid` | `#4A6A47` | čísla služeb, podtitul „v souvislostech“ na detailu semináře, poznámky |
| `--paper` | `#F5F0E6` | hlavní pozadí |
| `--paper-dim` | `#E7E0D1` | hairliny, prázdné rámečky na fotky služeb |
| `--line-strong` | `#CFC6B3` | silnější hairliny (řádky služeb, tabulka) |
| `--wash` | `#D8DFD2` | hover řádku služby |
| `--clay` | `#B27A5F` | **jen netextové** akcenty: lomítko u štítku, linka pod e-mailem, tečka „zavřeno“ |
| `--clay-ink` | `#8F5A40` | akcent pro **text a CTA**: tlačítko „Objednat se“, číslo otevřené služby / na hover, štítek „dnes“ |

Téma seminářů (`.theme-wine`) mění: `--ink #261B1D`, `--ink-soft #5B4A4E`,
`--moss #5A2634` (vínová), `--moss-mid #8A4A57`, `--paper #F4EADC` (krémová z letáků),
`--paper-dim / --line #E6D6C4`, `--line-strong #D4BFA9`, `--wash #ECDCD0`.
`--cross` = barva odkazu na druhou část webu v menu (na salonu vínová, na seminářích zelená).

Pravidla:
- `--clay` na `--paper` má jen 3,2 : 1, bílá na něm 3,6 : 1 → na text a tlačítka
  vždy `--clay-ink` (5,0 : 1 na paper, bílá 5,7 : 1).
- Akcent (clay) nesmí zabrat víc než ~8 % plochy. Teď je to 0,1–0,3 %.
- Na každé stránce je aspoň jedna invertovaná sekce (třída `.invert`): salon → Semináře,
  výpis → Pro profesionály, detail → Rezervace. Patička je tmavá vždy.
  Uvnitř `.invert` se tokeny `--ink`, `--ink-soft`, `--line…` samy přepnou na světlé.
- Tlačítko na tmavé ploše je papírové (clay by tam neměl kontrast).
- **Logo** se nikdy nepřepisuje písmem, nepřebarvuje ani nefiltruje — vždy obrázky
  z originálu (zelená listů a nápisu `#587E3F`, šedozelený profil `#567475`):
  - `assets/img/logo.png` — samotná ikona (průhledná), hlavička + favicon,
  - `assets/img/logo-text.png` — nápis VITALITY WAY (průhledný, 564×64), hlavička vedle ikony,
  - `assets/img/logo-full.png` — celé logo (ikona nad nápisem) na bílém, 400×400;
    na tmavém pozadí (patička) se zobrazí v bílém kolečku (`border-radius: 50%`).

## 2. Písmo

**Jedno písmo pro celý web: Archivo** (variabilní `wght` 400–600) — nadpisy, text,
navigace, tabulky, čísla (logo je obrázek, viz pravidla loga výše). Hierarchie jen velikostí,
řezem (400 text, 500 nadpisy) a prostrkáním. **Kurzíva se nepoužívá** a v nadpisech se nemíchají dvě
písma ani dva styly (žádné `<em>` v nadpisech).

- Načítání: Google Fonts, `preconnect` + `display=swap`, subsety latin + latin-ext
  (česká diakritika: ě š č ř ž ý á í é ů ú ň ť ď Ó Ů Ě).
- Proti poskočení textu při načtení: `Archivo Fallback` (Arial s upravenou metrikou).
- Druhé písmo nepřidávat. **Zakázané:** Inter, Poppins, Montserrat, Lato, Open Sans,
  Nunito, Raleway.

| Úroveň | Velikost | Řez | Řádkování | Prostrkání |
| --- | --- | --- | --- | --- |
| H1 | `clamp(2.75rem, 6vw, 5.5rem)` | 500 | 1 | −0,035em |
| H2 | `clamp(2rem, 3.5vw, 3.25rem)` | 500 | 1,08 | −0,03em |
| H3 | `1.375rem` | 500 | 1,25 | −0,01em |
| body | `1.0625rem` | 400 | 1,65 | max 62ch |
| eyebrow | `0.75rem`, verzálky | 500 | 1,4 | 0,14em |
| motto | `clamp(2.4rem, 6.8vw, 6.5rem)` | 400 | 1 | −0,045em |
| e-mail (`.big-mail`) | `clamp(1.75rem, 3.9vw, 3.25rem)` | 500 | 1,1 | −0,035em |

- Zlomy nadpisů ručně přes `<br>` + `text-wrap: balance`.
- Čísla (služby, časy, tiráž): `.tnum` = `tabular-nums lining-nums`.

## 3. Mřížka a rytmus

- `.wrap` max 1280 px, okraj `--gutter` 24 px (mobil) / 32 px (od 1024 px).
- `.grid` = 12 sloupců, mezera = `--gutter`. Na mobilu jde vše přes celou
  šíři, umístění do sloupců se zapíná od 1024 px.
- Text ve sloupcích **2–7** (u úvodu 1–7 mezi 1024–1279 px), obrázky **8–12**.
  Fotky jsou vždy uvnitř mřížky — žádný přesah k okraji okna.
- Vše zarovnané vlevo. Vycentrované nic.
- Vertikální rytmus je **záměrně nepravidelný** (tokeny `--s-72/96/120/160`):

| Salon | Nahoře / dole |
| --- | --- |
| O mně | 120 / 72 |
| Motto | 72 / 96 |
| Služby | 72 / 120 |
| Semináře | 160 / 120 |
| Kontakt | 120 / 160 |

| Výpis seminářů | Nahoře / dole |
| --- | --- |
| Pro veřejnost | 120 / 96 |
| Pro profesionály | 96 / 160 |
| Rezervace | 120 / 160 |

| Detail semináře | Nahoře / dole |
| --- | --- |
| Celostní péče | 120 / 96 |
| Jsem jedna z vás | 96 / 72 |
| Program | 72 / 120 |
| Praktické informace | 96 / 72 |
| Rezervace | 160 / 120 |

- Místo karet a stínů: hairliny 1 px a whitespace. `border-radius` max 2 px.
  Žádný `box-shadow`.
- **Jeden předimenzovaný prvek na stránku:** salon = motto „Péče o tělo i duši
  s láskou k přírodě.“, detail semináře = obří „Pleť“. Další nepřidávat.

## 4. Sdílené komponenty (site.css)

| Třída | Co to je | Kde |
| --- | --- | --- |
| `.sec-head` | eyebrow + nadpis vlevo, úvodní odstavec vpravo | služby, skupiny seminářů, program |
| `.colophon` | tiráž: hairline + mikro-řádek vpravo | pod úvodem salonu a výpisu seminářů |
| `.svc-list` / `.svc` | řádky přes celou šíři: číslo · název · popis, hover; varianta `.svc--more` jde rozkliknout (salon.css) | služby salonu, program semináře |
| `.ledger` | tabulka s hairlinami (dny/údaje vlevo, hodnoty vpravo) | otevírací doba, praktické informace |
| `.invert` | tmavá sekce | viz výše |
| `.blocks` / `.block` | dva velké typografické bloky dělené svislou hairline, celý blok je odkaz | semináře na salonu, úvod výpisu |
| `.big-mail` | velký e-mail jako hlavní prvek | kontakt, rezervace |
| `.note` | krátká poznámka (500, `--moss-mid`) | „Budu ráda, pokud se potkáme!“ |
| `.tbd` | údaj, který se doplní („upřesníme“, „doplníme“) | semináře, panely služeb |
| `.u-link` / `.u-hover` | odkazy s 1px linkou, která na hover „přejede“ | všude |

## 5. Sekce — co je kde

**Salon**
- **Úvod:** text vlevo, vpravo jedna fotka z ošetření (3:4, max 24 rem).
  Pod tím tiráž s adresou a hodinami.
- **O mně:** text ve sloupcích 2–6, vpravo sticky svislý štítek, menší portrét Věry
  (4:5, max 13 rem) a pod ním poznámkový aparát (Komerční salon → Yellow Rose,
  Odborná poradkyně → JUST a Nahrin, depilační kosmetika, doplňky stravy, bylinná péče).
- **Motto:** předimenzovaný citát přes celou šíři.
- **Služby:** `.svc-list` 01–06. Každý řádek jde rozkliknout (`.svc--more`):
  klikací je celá hlavička (číslo · název · popis · +/−), panel má popis, cenu
  (`.svc__price`) a tři rámečky na fotky 4:5 (`.frame`, dokud jsou prázdné, mají
  jemné šrafování). Texty, ceny a fotky se doplní — návod je v komentáři v HTML.
  Bez JS zůstanou panely otevřené; skript je při načtení zavře
  (`aria-expanded`, `hidden`).
- **Semináře:** `.invert` + `.blocks`.
- **Kontakt:** `.big-mail` s předmětem „Rezervace — Vitality Way“, otevírací doba
  jako `.ledger`; JS zvýrazní dnešek a doplní stav (pražský čas). Víkend v tabulce
  není, proto se tam stav nezobrazí.

**Výpis seminářů**
- **Úvod:** nadpis + `.blocks` s kategoriemi + tiráž s kontaktem.
- **Skupiny:** rozpis jako tabulka (název a popis · termín · kapacita · cena · odkazy).
  Na mobilu se řádek složí pod sebe a popisky se ukážou u hodnot.
- **Rezervace:** kontakt (`.big-mail`, telefon, poznámka). Vlastní formulář na webu
  není — rezervace půjdou přes rezervační formulář, který dodá klientka. Až bude,
  doplní se jeho adresa do odkazů „Rezervovat“ a do připraveného (zakomentovaného)
  tlačítka „Rezervační formulář“; návod je v komentářích v HTML.

**Detail semináře**
- **Úvod:** obří „Pleť“, razítko „Prohlubte svou odbornost…“ (kolečko z letáku,
  jediný záměrně vycentrovaný a pootočený prvek), řádek „Den plný inspirace…“.
- **Celostní péče:** diagram ze 4 kruhů z letáku — hned pod úvodem.
- **Jsem jedna z vás:** text vlevo, portrét Věry 4:5 ve sloupcích 8–11 (uvnitř
  mřížky, na mobilu max 22 rem zarovnaný vpravo).
- **Program:** `.svc-list` 01–04 — stejné řádky jako služby salonu.
- **Praktické informace:** `.ledger`.
- **Rezervace:** `.invert`, e-mail a telefon; místo pro tlačítko na rezervační formulář je připravené v komentáři.

**Patička:** tmavá, celé logo v bílém kolečku (136 px), tiráž, odkazy.

## 6. Fotky

- Jednotný grading třídou `.photo` a v `.frame img`:
  `sepia(0.08) saturate(0.92) contrast(1.04)`.
- Max 2 px zaoblení, žádné stíny ani rámečky. Žádné stock fotky — chybějící
  obrázek se řeší typografií nebo plochou.
- Celou stránku překrývá zrno papíru (SVG `feTurbulence`, 3 %, `pointer-events: none`).

## 7. Pohyb — jen tři druhy

1. Fotky v úvodu: `clip-path` odhalení zdola, 700 ms `cubic-bezier(.16,1,.3,1)`, jednou.
2. Hover: 180–220 ms ease-out (řádky služeb, odkazy, tlačítka, ikona +/− u služeb).
   Panel služby se otevírá bez animace.
3. Nadpis sekce (třída `.js-reveal`, **jeden na sekci**): opacity + 12 px, 500 ms.

Vše se vypíná pod `prefers-reduced-motion: reduce`. Žádný scroll-jacking,
preloader ani vlastní kurzor.

## 8. Mikro-detaily

- Odkazy v textu: třída `.u-link` — 1px linka přes `background-image`, na hover
  „přejede“ (`background-size`). `.u-hover` = linka jen na hover.
  Barvu podkladové linky lze měnit proměnnou `--u-base`.
- Hlavička: pevná, průhledná nad úvodem; po 80 px dostane `--paper` a hairline,
  výška 88 → 64 px.
- Focus: `2px solid --moss`, offset 3 px (na tmavých plochách `--paper`).
- Česká typografie: pevná mezera (`&nbsp;`) po v, s, k, z, o, u, a, i;
  pomlčka „–“ v rozsazích a „—“ ve větách; české uvozovky „…“.

## 9. Přístupnost a SEO

- Kontrast všech textů ≥ 4,5 : 1.
- Nadpisy h1 → h2 → h3 bez přeskoků, skip link, `aria-expanded` u menu a u služeb
  (tlačítko uvnitř `<h3>`, celý řádek klikací, focus rámeček kolem celého řádku),
  Escape menu zavře, alt texty u fotek, dekorace `aria-hidden`.
- `title`, `meta description`, OG tagy na všech stránkách, JSON-LD `BeautySalon`
  na salonu (adresa, e-mail, otevírací doba Po–St a Pá).
- CSP ve `vercel.json`: `script-src 'self'` — žádné vložené skripty (JSON-LD je datový blok).

# Vitality Way — web

Statický web (HTML + CSS + trocha JavaScriptu). Nepotřebuje žádný server ani
databázi — stačí soubory otevřít nebo nahrát na hosting.

## Struktura

```
Vitalityway/
├── index.html          → hlavní stránka (rozcestník) – světlá, logo v pozadí
├── salon.html          → Salon – zeleno-bílý design (O mně, přístup, galerie, kontakt)
├── vzdelavani.html     → Vzdělávání – design dle letáků (kurz „Pleť v souvislostech")
└── assets/
    ├── css/            → styly (base, home, salon, vzdelavani)
    ├── js/main.js      → mobilní menu + animace
    └── img/logo.svg    → logo Vitality Way
```

## Jak si web prohlédnout

Nejjednodušší: dvakrát klikni na `index.html` — otevře se v prohlížeči.
(Fonty a stránky se načtou z internetu, takže je potřeba připojení.)

## Jak web zveřejnit (zdarma)

1. Jdi na [netlify.com](https://app.netlify.com/drop)
2. Přetáhni tam celou složku `Vitalityway`
3. Za pár sekund máš web online. Vlastní doménu (např. `vitalityway.cz`)
   jde přidat v nastavení.

(Funguje i Vercel, GitHub Pages nebo kterýkoli běžný webhosting.)

---

## Co si můžeš snadno upravit

### 1) Logo
Aktuálně používám rekonstrukci tvého loga jako `assets/img/logo.svg`.
Pokud chceš použít originál, ulož obrázek jako **`assets/img/logo.png`**
a ve všech `.html` souborech přepiš `assets/img/logo.svg` na
`assets/img/logo.png` (najdeš to na pár místech: hlavička, patička, favicon).

### 2) Fotky do Salonu
V `salon.html` hledej komentáře `<!-- MÍSTO PRO FOTKU ... -->`.
Šedě-zelené obdélníky s nápisem „Zde bude fotka" nahraď obrázky:

```html
<img src="assets/img/salon-hero.jpg" alt="Salon Vitality Way" />
```

Fotky ukládej do složky `assets/img/`.

### 3) Text „O mně" v Salonu
V `salon.html` v sekci `id="o-mne"` je text psaný v první osobě —
uprav ho podle sebe (roky praxe, čím jsi výjimečná apod.).

### 4) Kontakt / termíny kurzu
- **E-mail:** `vformanova@centrum.cz`
- **Telefon:** `603 268 256`
- **Adresa:** Šaldova 16, Praha 8 – Karlín
- **Termíny kurzu:** 12. 6., 17. 7., 11. 9. · Čas 10:00–17:00

Kontakty jsou v `salon.html` (sekce Kontakt) a `vzdelavani.html`
(sekce Rezervace). Termíny v `vzdelavani.html` v sekci „Praktické informace".

---

Web je responzivní (funguje na mobilu i počítači) a barevně rozdělený:
světlý rozcestník, zelený salon, vínové vzdělávání dle letáků.

# TUKE Mobility Finder

Implementovaný prototyp webovej stránky, ktorá pomáha študentom TUKE nájsť vhodnú Erasmus+ mobilitu, overiť podmienky a sledovať kroky prihlášky.

Autor: Dmytro Didkivskyi

## Inštalácia a spustenie

Potrebný je [Node.js](https://nodejs.org) (verzia LTS).

```bash
npm install
npm run dev
```

Aplikácia beží na adrese, ktorú vypíše terminál (predvolene `http://localhost:8443`).

Produkčný build: `npm run build`

## Videoprezentácia

[Odkaz na video (YouTube)](https://youtu.be/NbmtGaQzzpY)

Video ukazuje hlavný scenár, problémový scenár a zobrazenie na mobilnom zariadení.

## Prehľad výsledku

Prototyp je vytvorený v Reacte (Vite, TypeScript). Údaje o mobilitách sú simulované v súbore `src/data.ts`, backend ani databáza nie sú potrebné.

**Hlavný scenár:** výber mobility (stupeň, odbor, semester, krajina) → zoznam dostupných mobilít → detail mobility s predbežnými podmienkami → Moje kroky (checklist s priebehom).

**Problémové scenáre:**
- mobilita s nesplnenou požiadavkou (University of Oulu) → upozornenie, označená nesplnená podmienka, možnosť kontaktovať koordinátora alebo sa vrátiť na možnosti,
- filtre bez výsledkov (napr. krajina Island) → prázdny stav s tlačidlom na úpravu filtrov.

**Štruktúra kódu:**
- `src/components/` – znovupoužiteľné komponenty (Button, Header, FormField, MobilityCard, Checklist, WarningBox, EmptyState),
- `src/pages/` – obrazovky (SearchPage, ResultsPage, DetailPage, ProblemPage, StepsPage),
- `src/App.tsx` – stav aplikácie a prepínanie obrazoviek, `src/navigation.ts` – navigácia cez URL hash.

**Responzivita a prístupnosť:** mobilné menu, sémantické HTML (`header`, `nav`, `main`, `section`), popisky formulárových polí, ovládanie klávesnicou s viditeľným fokusom, `role="alert"` pre upozornenie, `aria-current` v navigácii, jazyk stránky nastavený na slovenčinu.

### Najdôležitejšie zmeny oproti digitálnemu prototypu

- Textové polia vo formulári nahradené rozbaľovacími zoznamami, aby používateľ nemohol zadať neplatnú hodnotu.
- Pridané pole „Stupeň štúdia“, keďže ponuka mobilít závisí aj od stupňa štúdia.
- Pridaný prázdny stav pre filtre bez výsledkov (v digitálnom prototype chýbal).
- Pridaná mobilná navigácia (tlačidlo Menu), digitálny prototyp bol navrhnutý len pre desktop.
- Kód vygenerovaný Figma Make bol rozdelený na samostatné komponenty a stránky; opravený jazyk dokumentu a názov stránky.

## Deklarácia použitia generatívnej AI

- **Figma Make** – vygenerovanie základnej štruktúry React projektu, komponentov a obrazoviek na základe môjho digitálneho prototypu z Figma Design (v2).
- **Claude (Anthropic)** – konzultácia postupu (export, Git), rozdelenie kódu na komponenty, úpravy prístupnosti a návrh textu README.
- Všetky výstupy AI som skontroloval, otestoval a upravil. Návrh rozhrania, používateľský výskum, testovanie a rozhodnutia o zmenách sú moja vlastná práca. Zmeny po exporte sú zdokumentované v histórii commitov.

## Reflexia

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne:**
Vo formulári som pôvodne navrhol voľné textové polia. Pri implementácii sa ukázalo, že pri voľnom texte nie je s čím hodnotu porovnať a používateľ môže zadať niečo, pre čo neexistuje žiadna mobilita. Preto som ich nahradil rozbaľovacími zoznamami.

**Ktorý problém zostal nevyriešený:**
Obrazovka „Moje kroky“ zobrazuje vždy rovnakú univerzitu a nie je prepojená s mobilitou, ktorú si používateľ uložil v detaile. Checklist na problémovej obrazovke nie je interaktívny.

**Čo by som overil alebo zmenil v ďalšej iterácii:**
Prepojil by som „Moje kroky“ s vybranou mobilitou a ukladal postup aj po zatvorení stránky. Druhým používateľským testovaním by som overil, či je upozornenie na problémovej obrazovke dostatočne zrozumiteľné.

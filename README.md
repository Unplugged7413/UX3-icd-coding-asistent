# ICD Coding Asistent

Semestrálny projekt z predmetu UX (2026/2027) — prototyp webovej aplikácie, ktorá
z neštruktúrovaného textu lekárskej správy navrhuje diagnostické kódy ICD-10.
Téma je zhodná s témou bakalárskeho projektu (automatické mapovanie klinických
správ na klasifikácie chorôb ICD-10/11).

Prototyp je napísaný v Reacte + TypeScripte (Vite, Tailwind CSS). Model je
**simulovaný** kľúčovými pravidlami (`src/lib/model.ts`) — backend ani trénovaný
model nie sú súčasťou odovzdávky. Dáta sa ukladajú lokálne do `localStorage`
prehliadača.

## Inštalácia a spustenie

```bash
npm install
npm run dev      # vývojový server (http://localhost:5173)
npm run build    # produkčný build do dist/
```

## Videoukážka

Verejný odkaz na video (YouTube – Unlisted): **[DOPLNIŤ ODKAZ]**

Video (max. 3 min) ukazuje: hlavný scenár (nová správa → analýza → kontrola
navrhnutých kódov → uloženie), problémový scenár (krátky nekonkrétny text →
model nenájde kódy → ručné vyhľadanie v katalógu) a responzivitu (mobilné
rozlíšenie). Video neobsahuje žiadne osobné údaje.

## Reflexia

1. **Ktoré pôvodné rozhodnutie bolo zlé:** Pôvodne som navrhoval, že aplikácia
   zobrazí len finálne kódy bez miery istoty modelu. Po testovaní papierového
   prototypu som zistil, že používateľ nedokáže rozoznať spoľahlivý návrh od
   chybného, a preto som pridal vizuálne percento istoty a farebné rozdelenie
   (zelená / oranžová / červená) pri každom navrhnutom kóde.
2. **Nevyriešený problém:** Zriedkavé diagnózy majú nízku hodnotu F1
   (simulovaný Macro F1 pre zriedkavé kódy ≈ 0,22). Aplikácia ich síce
   označuje, ale nevie sama rozlíšiť, či ide o reálnu zriedkavú diagnózu, alebo
   o chybu modelu. Používateľ to musí overiť ručne v katalógu.
3. **Čo v ďalšej iterácii otestovať / zmeniť:** Zmeniť testovacie scenáre tak,
   aby ich vykonával skutočný zdravotnícky kóder (nie len ja), a sledovať, či
   vie bez návodu odvodiť, kedy má kód z modelu prijať a kedy nie. Na základe
   toho zvážiť povinné potvrdenie pre kódy s istotou pod 60 %.

## Použitie AI

Pri vývoji prototypu som použil AI nástroje (Kimi) — na generovanie kódu
jednotlivých komponentov, ladenie štýlov a overenie funkčnosti. Pôvodné návrhy
(dizajn systém, štruktúra stránok, simulovaný model) som vytvoril sám a AI
používam ako pomoc pri implementácii a revízii, nie ako náhradu vlastného
rozhodovania. Celý kód som si prešiel, pochopil a upravil podľa potreby.

## Zmeny oproti digitálnemu prototypu

[UPRAVIŤ podľa toho, ako vyzeral digitálny prototyp z 2. odovzdávky — vypíš
konkrétne veci, nie všeobecnosti. Príklad štruktúry:]

- Zjednotený dizajnový systém (farby, typografia, komponenty) — v digitálnom
  prototype boli rozdielne štýly medzi obrazovkami.
- Pridaná obrazovka „Výkon modelu" s metrikami, v prototypu nebola.
- Ovládanie bolo v prototypu čiastočne len dekoratívne (tlačidlá bez odozvy),
  vo finálnom prototype je všetko funkčné vrátane ručného pridávania kódov.
- Doplnený problémový scenár: prázdny výsledok modelu s navigáciou do katalógu.
- Responzívne správanie — bocné menu sa na mobile mení na horný panel.

## FigJam

Projekt FigJam: **[DOPLNIŤ ODKAZ]**

V projekte sú:
- obrázky implementovaného prototypu (screenshoty všetkých obrazoviek),
- dokumentácia dizajnového systému (farby, typografia, komponenty),
- implementácia ďalších scenárov,
- výsledky druhého používateľského testovania a porovnanie s prvým testovaním.

## Figma Design

Odkaz na projekt Figma Design: **[DOPLNIŤ ODKAZ]**

## Druhé používateľské testovanie

[UPRAVIŤ podľa reálneho testovania — doplniť meno/rolu testovacej osoby,
dátum a výsledky. Príklad štruktúry:]

Testovanie prebehlo [DÁTUM] s [KTO – napr. spolužiaci, nie IT]. Testovacia
osoba vykonala hlavný scenár a problémový scenár bez pomoci.

| Úloha | 1. testovanie (digitálny prototyp) | 2. testovanie (implementovaný prototyp) |
|---|---|---|
| Vytvoriť novú správu a analyzovať ju | [napr. úspešne za 2 min, 2 chyby] | [napr. úspešne za 40 s, bez chýb] |
| Rozoznať nespoľahlivý návrh modelu | [výsledok] | [výsledok] |
| Vysporiadať sa s prázdnym výsledkom | scenár neexistoval | [výsledok] |

Zmeny medzi testovaniami: [čo sa zmenilo v prototypu na základe prvého
testovania a ako to ovplyvnilo výsledky druhého].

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
npm run dev      # vývojový server 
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

Pri implementácii prototypu boli v čiastkových fázach využité AI nástroje (Kimi)
ako podpora pri ladení kódu, štýlov a overovaní funkčnosti. Koncept, dizajn systém,
štruktúra stránok a simulovaný model sú výsledkom vlastného návrhu.

## Zmeny oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
|---|---|---|---|
| Digitálny prototyp mal každú obrazovku v inom štýle (wireframe bez jednotných farieb a komponentov) | Zavedený konzistentný dizajnový systém: tmavá navigácia, jednotné kartičky, tlačidlá a badge | požiadavka zadania + 1. používateľské testovanie | overené — všetkých 7 obrazoviek používa rovnaké komponenty |
| V prototypu (003, 004) bolo úpravu a manuálne pridanie kódu riešené samostatnými obrazovkami, používateľ sa strácal v prechodoch | Úprava, vyradenie aj manuálne pridanie kódu sú priamo v obrazovke výsledku, cez dialóg, bez odchodu zo stránky | 1. používateľské testovanie — testovacia osoba nevedela, ako sa vrátiť späť | overené |
| Prototyp zobrazoval len kódy bez miery istoty modelu (002 — len tlačidlá Zmeniť/Odstrániť), používateľ nevedel, ktorému návrhu veriť | Ku každému kódu pribudlo percento istoty a farebný ukazovateľ (zelená/oranžová/červená) | vlastné zistenie pri porovnaní s cieľom bakalárskeho projektu (dôraz na chybné návrhy pri zriedkavých diagnózach) | overené — vizuálne odlíšenie funguje aj v problémovom scenári (E85.4 s nízkou istotou) |
| Prototyp nemal riešený stav, keď model nič nenájde (obrazovka 006 len zobrazila upozornenie, bez ďalšej akcie) | Doplnený problémový scenár: prázdny výsledok s upozornením a priamym tlačidlom „Vyhľadať kód ručne" do katalógu | požiadavka zadania (problémový/neštandardný scenár) | overené v ukážke vo videoprezentácii |
| Samostatná obrazovka „Hotovo — súbor kódov je pripravený" (005B) bola zbytočným krokom | Nahradená stavom „dokončené" priamo v zozname správ a histórii | zjednodušenie hlavného scenára | overené |
| Prototyp mal len jednoduchú hlavnú stránku s červeným upozornením (007) | Prehľad so štatistikami, históriou správ a poslednými kódmi; obrazovky História, Katalóg ICD, Výkon modelu a Návod vôbec v prototypu neboli | rozšírenie rozsahu podľa požiadavky (viacstránková aplikácia) | overené |
| Prototyp bol navrhnutý len pre desktop | Responzívne rozloženie — bočné menu sa na mobilnom rozložení mení na horný panel s horizontálnym listovaním | požiadavka zadania (responzivita) | overené v ukážke vo videoprezentácii |

## FigJam

Projekt FigJam: https://www.figma.com/board/sOPTcpUZTn6CULwK0f0JVe/Untitled?node-id=0-1&t=itJfpOp34lWMfE4k-1

V projekte sú:
- obrázky implementovaného prototypu (screenshoty všetkých obrazoviek),
- dokumentácia dizajnového systému (farby, typografia, komponenty),
- implementácia ďalších scenárov,
- výsledky druhého používateľského testovania a porovnanie s prvým testovaním.

## Figma Design

Odkaz na projekt Figma Design: https://www.figma.com/design/ECugUDVJRBvaqma0Wkf3Kx/UX-Korolevych-Vadym---Prototyp?node-id=0-1&t=qIyeYanefMo8Anut-1


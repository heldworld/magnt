<div align="center">

<img src="../assets/magnt-logo.png" alt="Logo van magnt: Reverse Engineer Anything" width="200">

# magnt: Reverse Engineer Anything

**Zie je een functie die je goed vindt? Begrijp hoe die werkt, tot op binair niveau.**

Vraag je codeeragent naar een app, een game of een website. Met magnt kan hij erin kijken,<br />
uitleggen hoe een functie werkt, het bewijs laten zien en een versie voor jouw project bouwen.

[![GitHub-sterren](https://img.shields.io/github/stars/heldworld/rea?style=flat-square&logo=github)](https://github.com/heldworld/rea/stargazers)
[![MIT-licentie](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · **Nederlands** · [বাংলা](README_bn.md)</sub>

<a href="../getting-started/installation.md"><img alt="Aan de slag" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Je codeeragent vraagt magnt wat /usr/bin/true doet. magnt opent het in Hopper, vindt het startpunt op 0x100000368 en laat de twee instructies zien: mov w0, #0x0 en ret. Het programma meldt succes en stopt." width="1000" />

<sub>magnt opent een echt programma in Hopper voor een agent. Bij het antwoord horen de instructies waarop het gebaseerd is.</sub>

</div>

## Wat magnt doet

Zie je in een app een functie die je in je eigen product wilt hebben? Vraag je
agent om die met magnt te onderzoeken. Hij kan de app bekijken zonder de
broncode, uitleggen hoe de functie werkt, het bewijs laten zien en een versie
voor jouw project bouwen.

magnt verbindt je agent met tools om native binaries, JavaScript- en
Electron-apps, .NET-assemblies en websites te onderzoeken. Je kunt dezelfde
tools ook vanuit je terminal gebruiken. De analyse draait op je eigen computer,
en de resultaten bevatten het bewijs en de beperkingen achter elke conclusie.

## Aan de slag

Heb je [Node.js](https://nodejs.org/) geïnstalleerd,
voer dit dan uit vanuit een vertrouwde map buiten het project dat je wilt
analyseren:

```bash
npm install --global https://github.com/heldworld/rea/releases/latest/download/magnt.tgz
magnt setup
```

Kies je agent, keur het installatieplan goed en start daarna je agent opnieuw.
De setup maakt eerst een back-up van je bestaande configuratie. Native analyse
kan Hopper, Ghidra, IDA of Kuna gebruiken als je er een hebt; de setup kan na
jouw toestemming Hopper voor je installeren. Probeer daarna
[je eerste onderzoek](../getting-started/mcp-prompts.md).

Om later bij te werken voer je `magnt update` en daarna `magnt setup` uit, of
vraag je je agent om magnt bij te werken. Download magnt alleen via deze
repository.

De setup werkt met de [ondersteunde agents](../getting-started/installation.md#supported-agents);
andere agents die lokale MCP-servers ondersteunen, kunnen
[handmatige registratie](../getting-started/installation.md#mcp-registry) gebruiken.
De [installatiehandleiding](../getting-started/installation.md) behandelt ook
bijwerken en het oplossen van problemen.

## Casestudy's

### Dinosaurusgame: verander hoe snel hij loopt

<img src="../assets/readme/dino.jpg" alt="De nagebouwde dinosaurusgame midden in een sprong met een snelheidsschuif, naast het antwoord van de agent: de snelheid begint bij 6 en groeit elke update met 0,001, zolang die onder 13 ligt." width="800" />

Vind de regel die de game sneller maakt en bouw hem daarna na met een
snelheidsschuif.

### Notion: volg kopiëren van de pagina tot het klembord

<img src="../assets/readme/notion.jpg" alt="Het pad van de kopieeractie van Notion, van de pagina via de preload en het hoofdproces naar het klembord van Electron, verbonden door het kanaal notion:clipboard:write." width="800" />

Volg stap voor stap hoe de desktopapp van Notion tekst en HTML kopieert, met de
code bij elke stap.

### Aegis: bouw de inlogcodes van een Android-app na

<img src="../assets/readme/aegis.jpg" alt="Een demo die een kloktijd omzet in een blok van 30 seconden en een code van zes cijfers, naast het antwoord van de agent: de app combineert het bloknummer met de sleutel van het account." width="800" />

Ontdek hoe de authenticator Aegis zijn inlogcodes van zes cijfers maakt en bouw
de berekening daarna na met een klok die je kunt verzetten.

### DX-Ball: achterhaal de geluidspanning van een game

<img src="../assets/readme/dx-ball.jpg" alt="De berekening van de geluidspanning in DX-Ball, van de functie op 0x00406400 tot onderhouden C-code die is gecontroleerd tegen 3.205 originele gevallen." width="800" />

Achterhaal hoe de positie van een steen bepaalt waar je de klap hoort, en
controleer de nagebouwde C tegen het origineel in 3.205 gevallen.
[Repository van de reconstructie](https://github.com/N0zoM1z0/dx-ball)

### CTF: los een flag-checker op

<img src="../assets/readme/ctf.jpg" alt="Een van de maskers van de flag-checker die één positie selecteert, naast het antwoord van de agent: 26 maskers geven 26 vergelijkingen, en die oplossen geeft de flag." width="800" />

Vind de controles in de masked squares-uitdaging van DownUnderCTF, zet ze om in
vergelijkingen en bevestig de flag met het originele programma.

### TH04: achterhaal de kogelringen van een DOS-game

<img src="../assets/readme/th04.jpg" alt="Twee ringen van 16 kogels, een vaste en een die op de speler is gericht, met 16 hoekeenheden tussen elke kogel." width="800" />

Ontdek hoe de PC-98-game een ring van kogels verdeelt en op de speler richt.
[Repository van de reconstructie](https://github.com/N0zoM1z0/th04)

Heb je magnt voor iets interessants gebruikt? Deel het in een
[issue](https://github.com/heldworld/rea/issues) of een
[pull request](https://github.com/heldworld/rea/pulls), met het doel, je vraag
en wat je hebt gevonden.

## Hoe magnt werkt

1. **Jij stelt een vraag** aan je agent over een app, een game of een website op je computer.
2. **magnt kijkt erin** voor je agent, met tools zoals Hopper, Ghidra of IDA, en
   vindt de code achter de functie.
3. **Je agent leest het bewijs**: de code, waar die wordt gebruikt en wat nog
   onbekend is. Hij kan magnt vervolgvragen stellen.
4. **Je agent gebruikt wat hij heeft geleerd** om de functie uit te leggen, of
   om een versie voor jouw project te bouwen en te testen.

Agents maken verbinding met magnt via MCP, en het commandoregelprogramma voert dezelfde stappen uit.

<a id="current-status"></a>

## Wat je kunt analyseren

magnt dekt native binaries, JavaScript- en Electron-apps, websites,
.NET-assemblies, Android-apps, firmware en opgenomen runtime- en
netwerkactiviteit. Zie [ondersteunde doelen en vereisten](../reference/supported-targets.md)
en de [handleidingen](../README.md).

Je agent kan ook in een programma kijken terwijl het draait, bijvoorbeeld om het
geheugen te lezen, met Frida of, op Linux, met GDB of Rizin.

<a id="choosing-a-deep-analysis-provider"></a>

Kies voor native decompilatie een analysetool die het formaat van je doel en je
besturingssysteem ondersteunt. Zie [een analysetool voor diepgaande analyse kiezen](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Gebruik je al Ghidra of IDA? Zie [Ghidra of IDA gebruiken met een AI-agent](../providers/ida-provider.md).

## Ook inbegrepen

- **Een commandoregelprogramma.** Voer dezelfde analyse uit vanuit je terminal,
  bijvoorbeeld `magnt analyze-javascript-application /path/to/app --json`.
  Zie de [handleiding CLI en Evidence](../getting-started/cli.md).
- **Oefenomgevingen voor agents.** Bouw een lokale kopie van een opgenomen
  websessie of een Linux-desktopapp, zodat een agent een taak kan oefenen en
  het resultaat kan controleren. Zie [Een RL-omgeving bouwen](../agent-environments.md).

## Documentatie

- [Installatie en setup](../getting-started/installation.md): agents registreren, analysetools configureren, bijwerken en verwijderen.
- [Gereedheid en probleemoplossing](../getting-started/installation.md#check-readiness-for-your-task): diagnose van één agent of analyse-engine.
- [CLI en Evidence](../getting-started/cli.md): commando's, keuze van een analysetool, snapshots, importeren/exporteren en exitstatussen.
- [MCP-contracten](../reference/mcp-contracts.md) en [prompts voor agents](../getting-started/mcp-prompts.md): resultaten van tools, sessies en begeleide onderzoeken.
- [Toolcatalogus](../reference/mcp-contracts.md#generated-catalog): gegenereerd overzicht van tools, analysetools en CLI-commando's.

Meld kwetsbaarheden via [SECURITY.md](../../SECURITY.md).

## Bijdragen

We stellen je hulp bij magnt erg op prijs! [Open een issue](https://github.com/heldworld/rea/issues)
om een bug te melden of een functie voor te stellen, of
[stuur een pull request](https://github.com/heldworld/rea/pulls) om de code of
documentatie te verbeteren. Zie [CONTRIBUTING.md](../../CONTRIBUTING.md) voor
het opzetten van je ontwikkelomgeving en de controles, en de
[testhandleiding](../development/testing.md) voor de soorten verificatie.

Dank aan iedereen die magnt gebruikt, bugs meldt, builds test en fixes bijdraagt.

## Disclaimer

Zie [DISCLAIMER.md](../../DISCLAIMER.md) voor richtlijnen voor verantwoord gebruik.

Het standpunt van het project over illegaal of ongeautoriseerd gebruik geldt voor alle
versies van magnt, distributiekanalen en platforms; elke kopie behoudt
de toepasselijke licenties.

magnt is bedoeld voor legaal onderzoek, onderwijs, interoperabiliteit, het behoud
van software en de analyse van software die je bezit of mag
onderzoeken.

## Licentie

[MIT](../../LICENSE)

Code die voor magnt is geschreven, valt onder de MIT-licentie. Materiaal van derden behoudt
de eigen licenties en copyrightvermeldingen; zie
[vermeldingen van derden](../../THIRD_PARTY_NOTICES.md) voor het overzicht van
afhankelijkheden, bewaarde licentieteksten en de voorwaarden voor externe tools.

**Je moet commerciële tools legaal verkrijgen en gemachtigd zijn om ze te gebruiken**,
waaronder de decompilers van IDA Pro / Hex-Rays, Hopper en JEB, volgens hun
toepasselijke licenties. magnt verleent geen licentie, sleutel of activeringsrecht
voor deze tools. Proef- en demoversies blijven onderworpen aan de voorwaarden van de
leverancier, inclusief beperkingen voor gebruikers, functies, automatisering en het
delen van uitvoer. Gekraakte kopieën, gestolen sleutels, het ongeautoriseerd delen van
sleutels en het omzeilen van licentiebeperkingen zijn niet toegestaan. Deze richtlijnen
wijzigen de MIT-licentie of licenties van derden niet.

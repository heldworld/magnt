<div align="center">

<img src="../assets/magnt-logo.png" alt="Logo di magnt: Reverse Engineer Anything" width="200">

# magnt: Reverse Engineer Anything

**Vedi una funzionalità che ti piace? Capisci come funziona, fino al livello binario.**

Chiedi al tuo agente di programmazione di un'app, un gioco o un sito web. magnt gli permette di guardarci dentro,<br />
spiegare come funziona una funzionalità, mostrare le prove e realizzarne una versione per il tuo progetto.

[![Stelle su GitHub](https://img.shields.io/github/stars/heldworld/rea?style=flat-square&logo=github)](https://github.com/heldworld/rea/stargazers)
[![Licenza MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · **Italiano** · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../getting-started/installation.md"><img alt="Inizia" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Il tuo agente di programmazione chiede a magnt cosa fa /usr/bin/true. magnt lo apre in Hopper, trova il punto di ingresso a 0x100000368 e mostra le due istruzioni: mov w0, #0x0 e ret. Il programma segnala che è andato tutto bene ed esce." width="1000" />

<sub>magnt apre un programma reale in Hopper per un agente. La risposta arriva insieme alle istruzioni che la sostengono.</sub>

</div>

## Cosa fa magnt

Hai visto una funzionalità in un'app che vorresti nel tuo prodotto? Chiedi al
tuo agente di indagarla con magnt. Può ispezionare l'app senza il suo codice
sorgente, spiegare come funziona la funzionalità, mostrare le prove e
realizzarne una versione per il tuo progetto.

magnt collega il tuo agente a strumenti per ispezionare binari nativi, app
JavaScript ed Electron, assembly .NET e siti web. Puoi usare gli stessi
strumenti anche dal terminale. L'analisi avviene sul tuo computer e i risultati
includono le prove e i limiti dietro ogni conclusione.

## Inizia

Con [Node.js](https://nodejs.org/) installato, esegui
questo comando da una cartella attendibile, esterna al progetto che vuoi
analizzare:

```bash
npm install --global https://github.com/heldworld/rea/releases/latest/download/magnt.tgz
magnt setup
```

Scegli il tuo agente, approva il piano di configurazione, poi riavvia l'agente.
La configurazione salva prima una copia di backup delle tue impostazioni
attuali. L'analisi nativa può usare Hopper, Ghidra, IDA o Kuna, se ne hai uno;
la configurazione può installare Hopper per te dopo avertelo chiesto. Poi prova
la tua [prima indagine](../getting-started/mcp-prompts.md).

Per aggiornare in seguito, esegui `magnt update` e poi `magnt setup`, oppure
chiedi al tuo agente di aggiornare magnt. Scarica magnt solo da questo repository.

La configurazione funziona con gli [agenti supportati](../getting-started/installation.md#supported-agents);
gli altri agenti che supportano server MCP locali possono usare la
[registrazione manuale](../getting-started/installation.md#mcp-registry). La
[guida all'installazione](../getting-started/installation.md) spiega anche gli
aggiornamenti e la risoluzione dei problemi.

## Showcase

### Gioco del dinosauro: cambia la sua velocità

<img src="../assets/readme/dino.jpg" alt="Il gioco del dinosauro ricostruito a metà salto con un cursore della velocità, accanto alla risposta dell'agente: la velocità parte da 6 e cresce di 0,001 a ogni aggiornamento, finché resta sotto 13." width="800" />

Trova la regola che fa accelerare il gioco, poi ricostruiscilo con un cursore
della velocità.

### Notion: segui una copia dalla pagina agli appunti

<img src="../assets/readme/notion.jpg" alt="Il percorso dell'azione di copia di Notion, dalla pagina attraverso il preload e il processo principale fino agli appunti di Electron, collegati dal canale notion:clipboard:write." width="800" />

Segui passo dopo passo come l'app desktop di Notion copia testo e HTML, con il
codice di ogni passaggio.

### Aegis: ricostruisci i codici di accesso di un'app Android

<img src="../assets/readme/aegis.jpg" alt="Una demo che trasforma un orario in un blocco di 30 secondi e in un codice a sei cifre, accanto alla risposta dell'agente: l'app combina il numero del blocco con la chiave dell'account." width="800" />

Scopri come l'autenticatore Aegis genera i suoi codici di accesso a sei cifre,
poi ricostruisci il calcolo con un orologio che puoi spostare.

### DX-Ball: recupera la direzione del suono di un gioco

<img src="../assets/readme/dx-ball.jpg" alt="Il calcolo della direzione del suono di DX-Ball, dalla funzione a 0x00406400 al codice C mantenuto e verificato su 3.205 casi originali." width="800" />

Scopri come la posizione di un mattoncino decide da che lato senti il colpo, e
confronta il codice C ricostruito con l'originale in 3.205 casi.
[Repository della ricostruzione](https://github.com/N0zoM1z0/dx-ball)

### CTF: risolvi un controllo della flag

<img src="../assets/readme/ctf.jpg" alt="Una delle maschere del controllo della flag che seleziona una sola posizione, accanto alla risposta dell'agente: 26 maschere danno 26 equazioni, e risolverle dà la flag." width="800" />

Trova i controlli della sfida masked squares di DownUnderCTF, trasformali in
equazioni e conferma la flag con il programma originale.

### TH04: recupera gli anelli di proiettili di un gioco DOS

<img src="../assets/readme/th04.jpg" alt="Due anelli da 16 proiettili, uno fisso e uno mirato al giocatore, distanziati di 16 unità d'angolo." width="800" />

Scopri come il gioco per PC-98 distanzia i proiettili di un anello e lo punta
verso il giocatore.
[Repository della ricostruzione](https://github.com/N0zoM1z0/th04)

Hai usato magnt su qualcosa di interessante? Condividilo in una
[issue](https://github.com/heldworld/rea/issues) o in una
[pull request](https://github.com/heldworld/rea/pulls) indicando il bersaglio, la
tua domanda e cosa hai scoperto.

## Come funziona magnt

1. **Fai una domanda** al tuo agente su un'app, un gioco o un sito web sul tuo
   computer.
2. **magnt ci guarda dentro** per il tuo agente, con strumenti come Hopper, Ghidra
   o IDA, e trova il codice dietro la funzionalità.
3. **Il tuo agente legge le prove**: il codice, dove viene usato e cosa è ancora
   sconosciuto. Può fare a magnt altre domande di approfondimento.
4. **Il tuo agente usa ciò che ha imparato** per spiegare la funzionalità, oppure
   per realizzarne e testarne una versione per il tuo progetto.

Gli agenti si collegano a magnt tramite MCP, e lo strumento da riga di comando
esegue gli stessi passaggi.

<a id="current-status"></a>

## Cosa puoi analizzare

magnt copre binari nativi, app JavaScript ed Electron, siti web, assembly .NET,
app Android, firmware e attività di runtime e di rete registrate. Vedi
[bersagli supportati e requisiti](../reference/supported-targets.md) e le
[guide](../README.md).

Il tuo agente può anche guardare dentro un programma mentre è in esecuzione, per
esempio per leggerne la memoria, con Frida oppure, su Linux, con GDB o Rizin.

<a id="choosing-a-deep-analysis-provider"></a>

Per la decompilazione nativa, scegli un provider che supporti il formato del tuo
bersaglio e il tuo sistema operativo. Vedi
[scegliere un provider di analisi approfondita](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Usi già Ghidra o IDA? Vedi [usare Ghidra o IDA con un agente IA](../providers/ida-provider.md).

## Incluso anche

- **Uno strumento da riga di comando.** Esegui la stessa analisi dal terminale,
  ad esempio `magnt analyze-javascript-application /path/to/app --json`.
  Vedi la [guida CLI ed Evidence](../getting-started/cli.md).
- **Ambienti di esercitazione per agenti.** Crea una copia locale di una sessione
  web registrata o di un'app desktop Linux, così un agente può esercitarsi su un
  compito e verificarne il risultato. Vedi
  [Creare un ambiente RL](../agent-environments.md).

## Documentazione

- [Installazione e configurazione](../getting-started/installation.md): registrazione degli agenti, configurazione dei provider, aggiornamenti e disinstallazione.
- [Prontezza e risoluzione dei problemi](../getting-started/installation.md#check-readiness-for-your-task): diagnostica un agente o un motore di analisi.
- [CLI ed Evidence](../getting-started/cli.md): comandi, selezione del provider, snapshot, importazione/esportazione e codici di uscita.
- [Contratti MCP](../reference/mcp-contracts.md) e [prompt per agenti](../getting-started/mcp-prompts.md): risultati degli strumenti, sessioni e indagini guidate.
- [Catalogo degli strumenti](../reference/mcp-contracts.md#generated-catalog): inventario generato di strumenti, provider e comandi CLI.

Segnala le vulnerabilità tramite [SECURITY.md](../../SECURITY.md).

## Contribuire

Ci farebbe molto piacere il tuo aiuto con magnt! [Apri una issue](https://github.com/heldworld/rea/issues)
per segnalare un bug o suggerire una funzionalità, oppure
[invia una pull request](https://github.com/heldworld/rea/pulls) per migliorare il
codice o la documentazione. Vedi [CONTRIBUTING.md](../../CONTRIBUTING.md) per la
configurazione di sviluppo e i controlli, e la
[guida ai test](../development/testing.md) per le lane di verifica.

Grazie a tutti coloro che usano magnt, segnalano bug, provano le build e
contribuiscono con correzioni.

## Disclaimer

Consulta [DISCLAIMER.md](../../DISCLAIMER.md) per le indicazioni sull'uso responsabile.

La posizione del progetto sull'uso illegale o non autorizzato riguarda tutte le
versioni, i canali di distribuzione e le piattaforme di magnt; ogni copia mantiene
le licenze applicabili.

magnt è destinato alla ricerca, alla formazione, all’interoperabilità, alla
conservazione del software e all’analisi di software di tua proprietà o che sei
autorizzato a esaminare, nel rispetto della legge.

## Licenza

[MIT](../../LICENSE)

Il codice scritto per magnt è distribuito con licenza MIT. I materiali di terze
parti mantengono le proprie licenze e note di copyright; vedi le
[Note di terze parti](../../THIRD_PARTY_NOTICES.md) per l'elenco delle
dipendenze, i testi di licenza conservati e i termini degli strumenti esterni.

**Devi ottenere legalmente gli strumenti commerciali ed essere autorizzato a
usarli**, compresi i decompilatori IDA Pro / Hex-Rays, Hopper e JEB, secondo le
rispettive licenze. magnt non concede alcuna licenza, chiave o diritto di
attivazione per gli strumenti. Le versioni di prova e le demo restano soggette
ai termini del fornitore, comprese le limitazioni su utenti, funzionalità,
automazione e condivisione dei risultati. Copie craccate, chiavi rubate,
condivisione non autorizzata delle chiavi e aggiramento delle restrizioni di
licenza non sono consentiti. Queste indicazioni non modificano la licenza MIT né
le licenze di terze parti.

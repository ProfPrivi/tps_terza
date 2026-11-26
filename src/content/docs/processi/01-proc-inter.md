---
title: "3.1 Processi e Interruzioni"
description: "Distinzione tra programma e processo, struttura in memoria del processo, superamento del polling, classificazione delle interruzioni e ciclo ISR/IRET."
---

### Introduzione

Nello studio dei sistemi operativi e dell'architettura dei calcolatori, il funzionamento armonico dell'intero sistema si fonda su due elementi essenziali: la gestione dell'attività dei programmi in memoria e la capacità della CPU di reagire prontamente a eventi interni ed esterni. Fino a quando un programma rimane memorizzato su un disco, esso non è altro che una collezione inerte di bit; per produrre risultati concreti, deve essere prelevato, collocato nella memoria centrale e attivato sotto forma di **processo**. Contemporaneamente, un calcolatore moderno non può permettersi di sprecare tempo prezioso nell'attesa continua dei dispositivi periferici, che operano a velocità enormemente inferiori rispetto al processore. Per risolvere questa asincronia e gestire in tempo reale sia le richieste di servizio sia le situazioni anomale, l'hardware e il sistema operativo integrano il meccanismo delle **interruzioni** (*interrupt*). In questa lezione analizziamo in dettaglio la natura del processo, la distinzione tra entità statica e dinamica, le categorie di interruzioni e il preciso ciclo operativo con cui il processore le rileva, le gestisce e ritorna all'esecuzione originaria senza corruzione di dati.

---

### Sviluppo

#### 1. Dal Programma al Processo: la distinzione tra statico e dinamico
Per comprendere l'organizzazione del lavoro all'interno di un elaboratore elettronico, il primo passo fondamentale consiste nel distinguere con precisione due concetti che nel linguaggio comune vengono spesso confusi:

*   **Il Programma (Entità statica e passiva):** È un testo scritto in un linguaggio di programmazione e successivamente compilato o assemblato in codice macchina. Risiede stabilmente su una memoria di massa (disco fisso, SSD, memoria flash) sotto forma di file eseguibile. Il programma è "passivo" perché non compie alcuna azione autonoma: è semplicemente una sequenza ordinata di istruzioni codificate e di dati iniziali che occupa spazio di archiviazione ma non consuma cicli di calcolo del processore né spazio nella memoria operativa.
*   **Il Processo (Entità dinamica e attiva):** È l'istanza operativa di un programma nel momento in cui viene caricato nella memoria centrale (RAM) e la CPU inizia a eseguirne le istruzioni. Il processo è "attivo" perché evolve nel tempo: legge e modifica dati, richiede risorse al sistema operativo, avanza lungo le proprie istruzioni e modifica lo stato interno dei registri della CPU.

Tra programma e processo esiste una relazione di tipo "uno a molti": un singolo programma memorizzato su disco può essere alla base di più processi contemporaneamente attivi.

*Esempio didattico:* Se all'interno di un'aula informatica tre studenti aprono contemporaneamente lo stesso ambiente di sviluppo software o lo stesso browser Web, il file eseguibile presente sul disco del computer è unico, ma il sistema operativo crea in memoria tre processi del tutto distinti e indipendenti. Ciascuno di essi possiede i propri dati, le proprie variabili e un'area di memoria riservata non accessibile agli altri.

#### 2. La struttura del Processo nello spazio di memoria
Quando il sistema operativo genera un processo a partire da un programma eseguibile, predispone per esso uno spazio di indirizzamento in memoria centrale articolato in sezioni funzionali ben definite:
*   **Area Testo (o Codice):** Contiene le istruzioni macchina del programma. Questa zona è generalmente protetta in sola lettura per evitare che il processo stesso o altri programmi possano sovrascrivere il codice durante l'esecuzione.
*   **Area Dati (Data Segment):** Suddivisa a sua volta in memoria per le variabili globali e costanti inizializzate all'avvio, e per le variabili globali non inizializzate.
*   **Area Heap (Allocazione dinamica):** Porzione di memoria espandibile gestita dal programmatore a tempo di esecuzione per allocare strutture dati di dimensione variabile.
*   **Area Stack (Pila di esecuzione):** Struttura LIFO (*Last In, First Out*) utilizzata per memorizzare i record di attivazione delle funzioni, i parametri passati ai sottoprogrammi, gli indirizzi di rientro e le variabili locali. Lo stack cresce e si riduce dinamicamente a ogni chiamata o ritorno di funzione.

A questo spazio di memoria si associano le **risorse** assegnate al processo: il tempo di calcolo della CPU, i canali di comunicazione, le tabelle dei file aperti e i dispositivi periferici a esso dedicati.

![Figura - Struttura in memoria del processo rispetto al file del programma su disco](/tps_terza/immagini/figura_struttura_processo_memoria.png)

---

#### 3. Il problema della sincronizzazione e il superamento del Polling
I dispositivi di Input/Output (tastiere, dischi, schede di rete, sensori) operano con tempistiche e frequenze radicalmente diverse da quelle della CPU. Se la CPU dovesse attendere che una periferica completi un trasferimento, rimarrebbe inattiva per milioni di cicli di clock.

Storicamente, il primo approccio adottato per verificare lo stato delle periferiche è stato il **polling** (o controllo ciclico programmato / attesa attiva):
*   La CPU esegue un ciclo continuo in cui interroga periodicamente un registro di stato del dispositivo per controllare se un dato è pronto o se l'operazione è conclusa.
*   *Limite del polling:* Se il dispositivo è lento o inattivo, la CPU consuma la quasi totalità della propria potenza di calcolo semplicemente a controllare una condizione non verificata, sottraendo risorse a qualsiasi altra elaborazione.

Per superare questa inefficienza strutturale è stato implementato il paradigma basato su eventi tramite le **linee di interruzione**: la CPU lavora a pieno ritmo alle proprie elaborazioni; quando una periferica ha un dato pronto o necessita di intervento, è essa stessa a inviare un segnale elettrico al processore.

---

#### 4. Classificazione delle Interruzioni
Un'**interruzione** (*interrupt*) è un segnale inviato al microprocessore che richiede una sospensione temporanea del flusso delle istruzioni correnti per consentire l'esecuzione immediata di un blocco di codice specializzato.

Le interruzioni si distinguono in due grandi classi:

*   **A. Interruzioni Hardware (o Esterne — Asincrone):**
    Sono generate da componenti fisici esterni alla CPU tramite apposite linee elettriche di controllo collegate al processore (linee INT o INTR).
    *   *Carattere asincrono:* Possono manifestarsi in qualunque istante del tempo, poiché dipendono da eventi non prevedibili correlati al mondo esterno (la pressione di un tasto sulla tastiera, la ricezione di un pacchetto dalla scheda di rete, il completamento della lettura di un settore da parte del controller del disco).
    *   *Interruzioni temporizzate:* Rientra in questa classe anche il segnale generato a intervalli fissi dal temporizzatore hardware di sistema (*timer* o *clock* di sistema), impiegato dal sistema operativo per tenere traccia del tempo trascorso e regolare l'alternanza dei programmi.
    *   *Interruzioni mascherabili e non mascherabili (NMI):* Le interruzioni ordinarie possono essere temporaneamente "mascherate" (disabilitate o posticipate dalla CPU quando sta eseguendo operazioni critiche indivisibili). Esistono tuttavia interruzioni ad altissima priorità non mascherabili (*Non-Maskable Interrupts* - NMI), riservate a eventi catastrofici come errori di parità della memoria o imminenti cadute della tensione di alimentazione.

*   **B. Interruzioni Software (o Interne / Trap / Eccezioni — Sincrone):**
    Sono generate internamente alla CPU durante e a causa dell'esecuzione di una determinata istruzione macchina.
    *   *Carattere sincrono:* Si verificano esattamente in corrispondenza dell'istruzione che le ha provocate; ripetendo l'esecuzione del programma con i medesimi dati di partenza, l'interruzione si riprodurrà nello stesso punto esatto.
    *   *Eccezioni ed errori di esecuzione:* Condizioni anomale o illegali rilevate dall'unità di controllo o dall'ALU (divisione per zero, tentativo di eseguire un codice operativo inesistente o non valido, violazione dei privilegi di accesso alla memoria).
    *   *Chiamate di sistema (System Call / Trap software):* Istruzioni esplicite inserite intenzionalmente nel codice (ad esempio l'istruzione assembly `INT`) con cui un processo in modalità utente richiede un servizio a basso livello al sistema operativo (apertura di un file, scrittura a video, allocazione di memoria), provocando un passaggio controllato alla modalità supervisore.

![Figura - Classificazione tassonomica delle interruzioni: hardware esterne, eccezioni interne e chiamate software](/tps_terza/immagini/figura_classificazione_interruzioni.png)

---

#### 5. Il Meccanismo Hardware e Software di Gestione dell'Interruzione
La gestione di un'interruzione richiede una cooperazione rigorosa e sincronizzata tra la circuiteria della CPU e il software di base del sistema operativo, articolandosi in fasi sequenziali ben precise:

1.  **Riconoscimento della richiesta:**
    Al termine di ogni ciclo macchina (precisamente al termine della fase di *Execute* di ogni singola istruzione e prima del *Fetch* dell'istruzione successiva), la CPU campiona le proprie linee di richiesta di interruzione. Se è presente una richiesta e le interruzioni non sono mascherate, la richiesta viene accettata. La CPU invia sul bus un segnale di conferma denominato INTA (*Interrupt Acknowledge*).
2.  **Salvataggio dello stato minimo (Contesto hardware):**
    Prima di deviare verso la gestione dell'evento, la CPU deve garantire la possibilità di riprendere in seguito il calcolo interrotto senza alterazioni. L'hardware provvede quindi a salvare automaticamente all'interno dello **stack di sistema**:
    *   Il contenuto del **Program Counter (PC)**, che rappresenta l'indirizzo di memoria della prossima istruzione da eseguire al momento del rientro.
    *   Il contenuto del registro di stato o **PSW** (*Program Status Word*), che racchiude i flag aritmetici (riporto, zero, segno, trabocco) e lo stato dei privilegi del processore.
3.  **Individuazione della procedura di gestione tramite il Vettore delle Interruzioni:**
    A ogni sorgente o tipo di interruzione è associato un numero identificativo numerico (detto tipo o livello di interruzione). La CPU utilizza questo numero come indice per consultare una tabella residente in memoria in una posizione fissa, denominata **Vettore delle Interruzioni** (o *Interrupt Vector Table*). Ciascuna voce della tabella contiene l'indirizzo iniziale in memoria della procedura preposta a risolvere quella specifica causa.
4.  **Esecuzione della Routine di Servizio (ISR):**
    Il processore carica nel *Program Counter* l'indirizzo prelevato dalla tabella dei vettori; da questo momento il controllo passa alla **ISR** (*Interrupt Service Routine*, o gestore dell'interruzione), una procedura software del sistema operativo. La ISR compie le seguenti operazioni:
    *   Salva sullo stack i registri generali di lavoro che intende utilizzare, per non sovrascrivere i valori temporanei del processo interrotto.
    *   Interagisce con il dispositivo che ha causato l'interruzione (ad esempio legge il dato dal buffer della periferica, azzera il flag di richiesta, gestisce l'errore).
    *   Ripristina dallo stack i registri generali precedentemente salvati.
5.  **Ritorno dal gestore (Istruzione IRET):**
    La ISR si conclude con un'istruzione macchina speciale di rientro dall'interruzione (tipicamente indicata come `IRET` - *Interrupt Return*). Questa istruzione comanda all'hardware di estrarre (*pop*) dallo stack di sistema i valori originari del registro di stato (PSW) e del Program Counter (PC), ricaricandoli nei registri fisici della CPU. In questo modo il processore riprende l'esecuzione del programma originario esattamente dall'istruzione successiva a quella interrotta, in modo totalmente trasparente per il programma stesso.

![Figura - Ciclo sequenziale di gestione di un'interruzione: dal salvataggio su stack all'esecuzione della ISR e rientro con IRET](/tps_terza/immagini/figura_ciclo_gestione_interruzione.png)

*Esempio didattico applicato:* Immaginiamo che la CPU stia eseguendo una serie di calcoli scientifici in un ciclo iterativo. Durante la somma di due valori, l'utente preme un tasto sulla tastiera:
1. L'ALU completa l'addizione corrente.
2. Prima di prelevare l'istruzione successiva, l'unità di controllo rileva il segnale sulla linea INT generato dal controller della tastiera.
3. La CPU deposita nello stack il PC (indirizzo dell'istruzione successiva del programma di calcolo) e la PSW.
4. Il controller invia il codice identificativo dell'interruzione tastiera. La CPU consulta la corrispondente voce del vettore delle interruzioni e salta all'indirizzo della ISR della tastiera.
5. La ISR preleva il codice binario del tasto premuto dal registro dati della tastiera, lo deposita in un'area tampone (*buffer*) del sistema operativo e resetta la linea di richiesta.
6. L'istruzione finale `IRET` ripristina PC e PSW dallo stack.
7. La CPU riprende immediatamente il ciclo di calcolo: per il programma matematico non si è verificata alcuna alterazione logica.

:::tip[Idea chiave]
Un **programma** su disco è passivo; un **processo** in RAM è la sua esecuzione attiva (Testo + Dati + Heap + Stack + risorse). Le **interruzioni** liberano la CPU dal *polling* e seguono sempre il ciclo sicuro: **salva PC/PSW → Vettore → ISR → `IRET`**.
:::

:::caution[Errore tipico in verifica]
Non confondere le interruzioni **asincrone** (esterne/hardware, come tastiera o timer, che arrivano in un istante imprevedibile) con quelle **sincrone** (interne/software, come divisione per zero o System Call, causate esattamente dall'istruzione che la CPU sta eseguendo)!
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Qual è la relazione numerica tra programma e processo?</summary>
  <p>Una relazione <strong>uno a molti</strong>: dallo stesso identico file eseguibile su disco (1 programma) il Sistema Operativo può avviare contemporaneamente più <strong>processi</strong> indipendenti in memoria.</p>
</details>

<details>
  <summary><strong>2. Domanda rapida:</strong> Quali due registri vengono salvati automaticamente dall'hardware sullo stack di sistema prima di saltare alla ISR?</summary>
  <p>Il <strong>Program Counter (PC)</strong> (per ricordare dove riprendere) e il registro di stato <strong>PSW</strong> (flag e modalità della CPU).</p>
</details>

<details>
  <summary><strong>3. Vero o Falso:</strong> La CPU interrompe un'istruzione macchina esattamente a metà della sua fase di <em>Execute</em> appena arriva un segnale hardware sulla linea INT.</summary>
  <p><strong>Falso.</strong> La CPU completa sempre l'istruzione in corso e campiona le linee di interruzione <strong>al termine della fase di Execute</strong>, subito prima del <em>Fetch</em> dell'istruzione successiva.</p>
</details>

### Sintesi
*   Il **programma** è una sequenza passiva di istruzioni memorizzata su disco, mentre il **processo** è l'entità attiva generata dal caricamento del programma in memoria centrale con le relative risorse assegnate.
*   Uno spazio di memoria allocato per un processo si struttura in segmenti distinti: **Testo** (codice eseguibile), **Dati** (variabili globali e costanti), **Heap** (allocazione dinamica) e **Stack** (record di attivazione delle funzioni e variabili locali).
*   Il controllo ciclico programmato (**polling**) risulta inefficiente perché obbliga la CPU a un'attesa attiva, mentre il meccanismo delle **interruzioni** consente un'architettura guidata dagli eventi.
*   Le interruzioni si distinguono in **hardware esterne** (asincrone, generate da periferiche fisiche o dal timer di sistema) e **software interne** (sincrone, comprendenti le eccezioni logiche causate da errori di esecuzione e le system call invocate intenzionalmente).
*   La gestione hardware-software di un'interruzione garantisce l'integrità del sistema attraverso una sequenza standardizzata: salvataggio automatico di Program Counter e PSW nello stack, lookup dell'indirizzo nel **Vettore delle Interruzioni**, esecuzione della **ISR** (*Interrupt Service Routine*) e ripristino dello stato tramite istruzione `IRET`.

---

### Glossario
*   **Programma:** Entità statica memorizzata su supporto secondario, formata da un insieme codificato di istruzioni macchina e dati iniziali.
*   **Processo:** Entità dinamica rappresentata da un programma in corso di esecuzione nella memoria centrale, comprendente codice, dati, stack, risorse assegnate e lo stato corrente dei registri della CPU.
*   **Spazio di Indirizzamento:** L'insieme degli indirizzi di memoria centrale fisici o logici a cui un determinato processo ha facoltà di accedere durante la sua esecuzione.
*   **Heap:** Area di memoria allocata dinamicamente su richiesta del programma a tempo di esecuzione, usata per gestire strutture dati di dimensione variabile.
*   **Stack (Pila):** Struttura dati gestita con logica LIFO (ultimo entrato, primo uscito), deputata alla memorizzazione temporanea di parametri di funzione, indirizzi di rientro, contesti del processore e variabili locali.
*   **Polling (Attesa attiva):** Tecnica di gestione dell'I/O in cui la CPU controlla periodicamente e ripetutamente lo stato di una periferica tramite software, consumando cicli di calcolo nell'attesa che il dispositivo sia pronto.
*   **Interruzione (Interrupt):** Segnale hardware o software che causa la temporanea sospensione del flusso ordinario delle istruzioni della CPU, deviando l'esecuzione verso una routine preposta alla risoluzione dell'evento.
*   **Asincrono:** Evento che si manifesta in modo imprevedibile e non correlato al segnale di temporizzazione o all'istruzione che la CPU sta attualmente elaborando (caratteristico delle interruzioni hardware).
*   **Sincrono:** Evento generato in stretta correlazione temporale con l'esecuzione di una determinata istruzione del programma in corso (caratteristico delle eccezioni e delle trap).
*   **NMI (Non-Maskable Interrupt):** Interruzione hardware di massima priorità che non può essere ignorata o disabilitata via software dalla CPU, utilizzata per segnalare guasti gravi o cadute di tensione.
*   **PSW (Program Status Word):** Registro interno della CPU che conserva lo stato dell'elaborazione corrente (flag di riporto, zero, segno, overflow, modalità di esecuzione e abilitazione delle interruzioni).
*   **Vettore delle Interruzioni:** Tabella ordinata situata in memoria centrale contenente i puntatori (indirizzi iniziali) alle diverse routine di servizio assegnate ai corrispondenti segnali di interruzione.
*   **ISR (Interrupt Service Routine):** Procedura specializzata del sistema operativo scritta per gestire, risolvere e notificare l'evento che ha scatenato una specifica interruzione.
*   **IRET (Interrupt Return):** Istruzione macchina eseguita a conclusione della ISR che ripristina dallo stack i valori originari del Program Counter e della PSW, restituendo il controllo al programma sospeso.

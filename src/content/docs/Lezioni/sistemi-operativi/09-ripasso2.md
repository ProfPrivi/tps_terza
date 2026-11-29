---
title: "2 Ripasso Generale (Moduli 2.1 - 2.8)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 2 (Caratteristiche generali dei Sistemi Operativi)."
---

### Introduzione

Avete completato l'Unità 2. Qui sotto trovate 26 domande teoriche a risposta aperta suddivise per sezione: provate a rispondere a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Concetti Base, Risorse e Privilegi della CPU (Moduli 2.1 – 2.2)

**1. Che cos'è un Sistema Operativo e qual è il suo scopo principale?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È l'insieme di programmi di base che fa da intermediario tra l'utente (e i programmi applicativi) e l'hardware, creando un ambiente comodo, sicuro ed efficiente per eseguire i programmi.</p>
</details>
<br/>

**2. Spiega la doppia visione del Sistema Operativo: Top-Down e Bottom-Up.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Top-Down (Macchina Virtuale):</strong> nasconde la complessità dell'hardware offrendo all'utente astrazioni semplici (file, icone, cartelle). <strong>Bottom-Up (Gestore delle Risorse):</strong> amministra in modo equo e senza conflitti CPU, RAM, dischi e periferiche tra tutti i programmi attivi.</p>
</details>
<br/>

**3. Come funziona il modello "a buccia di cipolla" del Sistema Operativo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Organizza il SO in strati concentrici sopra l'hardware (Kernel → Gestore Memoria → Gestore I/O → File System → Shell/GUI): ogni strato dialoga solo con lo strato immediatamente inferiore e fornisce servizi a quello superiore.</p>
</details>
<br/>

**4. Descrivi passo dopo passo che cos'è il Bootstrap.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È la sequenza di avvio: all'accensione la CPU esegue il firmware presente nella ROM (BIOS/UEFI), verifica i componenti hardware (POST), localizza il Sistema Operativo sul disco, carica il Kernel nella RAM e gli passa il controllo della macchina.</p>
</details>
<br/>

**5. Che differenza c'è tra Software Applicativo e Software di Sistema?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>software applicativo</strong> è usato dagli utenti finali (browser, fogli di calcolo, giochi, CAD); il <strong>software di sistema</strong> è usato dai programmatori per creare e testare altro software (compilatori, editor, debugger). Entrambi girano sopra il SO.</p>
</details>
<br/>

**6. A cosa servono le System Call (API) e come vengono utilizzate dai programmi?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Sono le richieste standardizzate con cui un programma in modalità utente chiede al Sistema Operativo di eseguire operazioni protette sull'hardware (come leggere o scrivere un file su disco).</p>
</details>
<br/>

**7. Che cos'è la Shell e quali fasi compie ciclicamente una shell testuale?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>Shell</strong> è l'interprete dei comandi tra utente e SO (testuale o grafica GUI). Una shell testuale mostra il <em>prompt</em>, legge il comando digitato, verifica se è valido, lo passa al SO per l'esecuzione e torna ad attendere il comando successivo.</p>
</details>
<br/>

**8. Perché la CPU dispone di due modalità operative (Utente e Riservata/Supervisore)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Per sicurezza e stabilità: i normali programmi girano in <strong>Modalità Utente</strong> (con istruzioni pericolose bloccate), mentre solo il <strong>Kernel</strong> opera in <strong>Modalità Riservata</strong> potendo accedere liberamente a tutto l'hardware e alla memoria.</p>
</details>
<br/>

#### Sezione 2: Evoluzione dei SO — Batch, Multiprogrammazione e Time Sharing (Moduli 2.3 – 2.5)

**9. Come funzionava la gestione "Open Shop" nei primissimi calcolatori e qual era il suo limite?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Non esisteva alcun sistema operativo: ogni programmatore prenotava la macchina per un turno e caricava manualmente il codice in linguaggio macchina o su schede perforate. La costosissima CPU restava quasi sempre inattiva durante i lunghi tempi di preparazione umana (<em>setup</em>).</p>
</details>
<br/>

**10. Che cosa sono i sistemi Batch (a lotti), il linguaggio JCL e il Monitor?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Nei sistemi <strong>Batch</strong> i lavori (<em>Job</em>) di più utenti venivano raggruppati in sequenza su nastro magnetico ed eseguiti uno dopo l'altro senza pause umane. Il <strong>Monitor</strong> era il primissimo SO residente in RAM, che eseguiva le direttive automatiche scritte nelle schede <strong>JCL</strong> (<code>$JOB</code>, <code>$RUN</code>, <code>$END</code>).</p>
</details>
<br/>

**11. Quale grave inefficienza affliggeva i sistemi Batch monoprogrammati?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>collo di bottiglia dell'I/O</strong>: essendoci un solo programma utente in RAM, ogni volta che questo leggeva o scriveva su dischi o nastri meccanici (lentissimi), la velocissima CPU elettronica rimaneva completamente ferma ad aspettare.</p>
</details>
<br/>

**12. Come risolve la multiprogrammazione il problema dell'inattività della CPU, e cos'è il grado di multiprogrammazione?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Caricando <strong>più programmi contemporaneamente in RAM</strong>: appena un programma si ferma per un'operazione di I/O, il SO assegna subito la CPU a un altro programma pronto. Il <strong>grado di multiprogrammazione</strong> è il numero di programmi presenti simultaneamente in memoria.</p>
</details>
<br/>

**13. A cosa servono i registri limite e il timer hardware nei sistemi multiprogrammati?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I <strong>registri limite</strong> impediscono a un processo di invadere la memoria di altri programmi o del SO; il <strong>timer</strong> genera un'interruzione periodica per impedire che un programma in ciclo infinito monopolizzi la CPU.</p>
</details>
<br/>

**14. Che cos'è il DMA (Direct Memory Access) e perché introduce un vero parallelismo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È un controllore hardware che trasferisce blocchi di dati direttamente tra periferica e RAM senza impegnare la CPU. Mentre il DMA trasferisce i dati di un processo, la CPU elabora un altro processo nello stesso istante (<strong>parallelismo reale</strong>), ricevendo un'interruzione a trasferimento concluso.</p>
</details>
<br/>

**15. Spiega il funzionamento e l'utilità della tecnica dello SPOOLING.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Intercetta gli output destinati a una periferica condivisa lenta (es. stampante), li salva su file temporanei su disco (periferiche virtuali) e li invia fisicamente in coda uno completo alla volta, evitando che le stampe di più programmi si mescolino.</p>
</details>
<br/>

**16. Che differenza c'è tra programmi CPU-bound e programmi I/O-bound?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I <strong>CPU-bound</strong> svolgono lunghi calcoli intensivi usando quasi sempre la CPU e poco l'I/O; gli <strong>I/O-bound</strong> (tipicamente interattivi) usano la CPU per brevi istanti e si fermano spesso per dialogare con tastiera, monitor o dischi.</p>
</details>
<br/>

**17. Come funzionano la multiprogrammazione con priorità e quella in Time Sharing (Round Robin)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Con <strong>priorità</strong> la CPU va sempre al programma più urgente (interrompendo quelli meno prioritari). In <strong>Time Sharing</strong> ogni processo riceve la CPU a turno per un intervallo fisso chiamato <em>time slice</em> (o quantum): allo scadere del tempo viene rimesso in fondo alla coda (<strong>Round Robin</strong>), garantendo reattività agli utenti interattivi.</p>
</details>
<br/>

**18. In cosa si distingue l'architettura SMP (Symmetric Multi Processor) dalla vecchia Master-Slave?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>In <strong>SMP</strong> sono presenti più CPU fisiche con <strong>pari ruolo</strong> che condividono la stessa RAM e possono eseguire indifferentemente sia il SO sia i processi utente (vero parallelismo), mentre in Master-Slave un solo processore gestiva il SO.</p>
</details>
<br/>

#### Sezione 3: Struttura del SO, Von Neumann e Gerarchia delle Memorie (Moduli 2.6 – 2.8)

**19. Quali sono le 4 macro-risorse amministrate dal Sistema Operativo e i 3 compiti necessari per gestirle?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le 4 risorse sono: <strong>Processore</strong>, <strong>Memoria Centrale</strong>, <strong>Dispositivi di I/O</strong> e <strong>Informazioni (File)</strong>. Per ciascuna il SO deve: 1) tenere conto dello stato (libera/occupata), 2) applicare una politica di scelta, 3) eseguire i metodi operativi di allocazione e rilascio.</p>
</details>
<br/>

**20. Confronta il Modello a Strati (Layered) con l'architettura a Microkernel.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Nel <strong>modello a strati</strong> il SO è diviso in 5 livelli gerarchici chiusi sopra l'hardware. Nel <strong>Microkernel</strong> solo pochissime funzioni vitali (CPU, interruzioni, IPC) girano in Modalità Riservata, mentre file system, memoria e driver girano come processi in Modalità Utente scambiandosi messaggi (IPC), rendendo il sistema più stabile e modulare.</p>
</details>
<br/>

**21. Qual è l'idea rivoluzionaria del Modello di Von Neumann e quali sono i suoi 4 blocchi?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'idea del <strong>programma memorizzato</strong>: istruzioni e dati risiedono insieme nella stessa Memoria Centrale in formato binario. I 4 blocchi sono: <strong>CPU</strong>, <strong>Memoria Centrale</strong>, <strong>Periferiche (I/O)</strong> e <strong>Bus di Sistema</strong>.</p>
</details>
<br/>

**22. Quali sono i componenti interni della CPU e che differenza c'è tra Program Counter (PC) e Instruction Register (IR)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La CPU contiene <strong>ALU</strong> (calcoli e logica), <strong>CU</strong> (controllo e decodifica scanditi dal Clock) e <strong>Registri</strong>. Il <strong>PC</strong> contiene l'<em>indirizzo</em> della prossima istruzione da prelevare; l'<strong>IR</strong> contiene l'<em>istruzione stessa</em> attualmente in esecuzione.</p>
</details>
<br/>

**23. Descrivi i tre tipi di Bus e le tre fasi del Ciclo Macchina di Von Neumann.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I tre bus sono <strong>Bus Dati</strong> (bidirezionale), <strong>Bus Indirizzi</strong> (monodirezionale CPU → RAM) e <strong>Bus di Controllo</strong> (comandi). Il ciclo macchina ripete continuamente: <strong>1. Fetch</strong> (prelievo istruzione da RAM in IR e incremento PC), <strong>2. Decode</strong> (la CU interpreta l'istruzione), <strong>3. Execute</strong> (esecuzione tramite ALU/RAM).</p>
</details>
<br/>

**24. Come è strutturata la piramide della gerarchia delle memorie e qual è il compromesso che la governa?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Dal vertice alla base: <strong>Registri → Cache → RAM → Memorie di Massa (SSD/HDD)</strong>. Salendo verso la CPU aumentano velocità e costo per GB, mentre diminuisce la capacità; scendendo verso la base aumenta la capacità e diminuiscono costo e velocità.</p>
</details>
<br/>

**25. Qual è il ruolo della Memoria Cache e che differenza c'è tra RAM e ROM?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>Cache</strong> è una piccola memoria velocissima vicina alla CPU che conserva copie dei dati RAM usati più spesso per evitare attese. La <strong>RAM</strong> è memoria di lavoro <em>volatile</em> (si svuota allo spegnimento); la <strong>ROM</strong> è <em>non volatile</em> di sola lettura e contiene il firmware di avvio (BIOS/UEFI).</p>
</details>
<br/>

**26. Confronta le due principali tecnologie di memorie di massa: HDD e SSD.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Gli <strong>HDD</strong> usano piatti magnetici rotanti e testine meccaniche (economici e capienti, ma più lenti, rumorosi e fragili agli urti). Gli <strong>SSD</strong> usano microchip elettronici di memoria flash senza parti mobili (molto più veloci, silenziosi e resistenti agli urti).</p>
</details>
<br/>

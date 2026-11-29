---
title: "5 Ripasso Generale (Moduli 5.1 - 5.4)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 5 (Gestione dell'Input/Output)."
---

### Introduzione

Avete completato l'Unità 5. Qui sotto trovate 25 domande teoriche a risposta aperta suddivise per sezione: provate a rispondere a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Dispositivi di I/O e Controllori (Modulo 5.1)

**1. Perché la gestione dell'Input/Output è una delle parti più complesse di un Sistema Operativo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Per l'enorme <strong>eterogeneità</strong> delle periferiche, sia per funzionamento fisico sia per velocità di trasferimento (da pochi byte/s di una tastiera a diversi GB/s di un SSD moderno).</p>
</details>
<br/>

**2. Spiega la differenza tra dispositivi a blocchi e dispositivi a caratteri, facendo due esempi per categoria.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I <strong>dispositivi a blocchi</strong> (HDD, SSD, USB) scambiano pacchetti fissi indirizzabili ad accesso casuale (es. 512 B o 4 KB). I <strong>dispositivi a caratteri</strong> (tastiera, mouse, stampante) gestiscono un flusso sequenziale di singoli byte senza indirizzi di blocco.</p>
</details>
<br/>

**3. Qual è il ruolo di un Device Controller (Controllore di periferica)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È la componente elettronica che collega la periferica fisica al Bus di Sistema, traducendo i comandi della CPU in segnali elettrici per la periferica, gestendo piccoli buffer e controllando eventuali errori.</p>
</details>
<br/>

**4. Quali sono i tre tipi di registri attraverso cui la CPU interagisce con un controllore?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Registro di Controllo</strong> (per inviare comandi), <strong>Registro di Stato</strong> (per leggere se il dispositivo è pronto, occupato o in errore) e <strong>Registro/Buffer Dati</strong> (per trasferire i dati in ingresso o uscita).</p>
</details>
<br/>

**5. Che differenza c'è tra Port-Mapped I/O e Memory-Mapped I/O?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Nel <strong>Port-Mapped I/O</strong> i registri dei controller hanno indirizzi separati accessibili con istruzioni dedicate (<code>IN</code>/<code>OUT</code>). Nel <strong>Memory-Mapped I/O</strong> condividono lo spazio di indirizzi della RAM e vengono gestiti con normali istruzioni di accesso alla memoria.</p>
</details>
<br/>

#### Sezione 2: Architettura di I/O, DMA e Strati Software (Modulo 5.2)

**6. Come funziona l'I/O Programmato (Polling) e qual è il suo principale difetto?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La CPU interroga continuamente in ciclo il registro di stato della periferica (<em>attesa attiva</em>) e copia personalmente ogni byte in RAM. Il difetto è che spreca quasi tutta la potenza della CPU ad aspettare dispositivi lentissimi.</p>
</details>
<br/>

**7. In cosa migliora l'I/O guidato da interruzioni rispetto al Polling e quando diventa comunque inefficiente?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Elimina l'attesa attiva perché la CPU esegue altri processi finché la periferica non invia un interrupt. Diventa però inefficiente con dispositivi veloci ad alto volume (dischi, rete), che genererebbero milioni di interrupt al secondo (uno per byte/word).</p>
</details>
<br/>

**8. Descrivi passo dopo passo il funzionamento del DMA (Direct Memory Access).**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) La CPU imposta sul controller DMA periferica, indirizzo RAM e numero di byte da trasferire; 2) la CPU torna subito a eseguire altri processi; 3) il DMA trasferisce l'intero blocco direttamente tra periferica e RAM (via <em>cycle stealing</em>); 4) solo a blocco completato il DMA invia <strong>un unico interrupt</strong> alla CPU.</p>
</details>
<br/>

**9. Che cos'è il *Cycle Stealing* nel DMA?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È la tecnica con cui il controller DMA utilizza il Bus di Sistema per trasferire dati in RAM nei brevi cicli in cui la CPU non sta accedendo alla memoria (rallentando la CPU solo in misura trascurabile).</p>
</details>
<br/>

**10. Elenca gli strati software del sottosistema di I/O dal livello più vicino all'hardware fino all'utente.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) Gestori delle interruzioni (ISR); 2) <strong>Device Driver</strong> (specifici del dispositivo); 3) Software di I/O indipendente dal dispositivo (interfaccia uniforme, buffering, caching); 4) Software di I/O in spazio utente (librerie e spooler).</p>
</details>
<br/>

**11. Qual è la funzione di un Device Driver?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il modulo software fornito per uno specifico dispositivo hardware che traduce le chiamate standard del Sistema Operativo nei comandi precisi richiesti dai registri del relativo controller.</p>
</details>
<br/>

**12. Distingui chiaramente Buffering, Caching e Spooling.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Buffering:</strong> usa memoria temporanea per dati in transito compensando velocità diverse. <strong>Caching:</strong> conserva in memoria veloce una <em>copia</em> di dati già esistenti su disco per accelerare letture future. <strong>Spooling:</strong> salva su disco e mette in coda output diretti a periferiche lente non condivisibili (es. stampante).</p>
</details>
<br/>

#### Sezione 3: Dischi Magnetici e Scheduling del Disco (Modulo 5.3)

**13. Definisci Piatto, Traccia, Settore e Cilindro in un Hard Disk magnetico.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Piatto:</strong> disco metallico magnetizzato rotante; <strong>Traccia:</strong> anello circolare concentrico sulla superficie; <strong>Settore:</strong> spicchio della traccia (unità minima di lettura/scrittura); <strong>Cilindro:</strong> insieme di tutte le tracce con lo stesso raggio sovrapposte su tutti i piatti.</p>
</details>
<br/>

**14. Perché le testine di un Hard Disk leggono molto velocemente dati memorizzati sullo stesso cilindro?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché tutte le testine sono solidali sullo stesso braccio "a pettine": una volta raggiunto quel cilindro, possono leggere tutte le superfici corrispondenti senza dover spostare meccanicamente il braccio (zero seek time aggiuntivo).</p>
</details>
<br/>

**15. Quali sono le tre componenti del tempo di accesso a un disco magnetico e quale incide maggiormente?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) <strong>Seek Time</strong> (spostamento braccio sul cilindro — la componente <strong>più lenta e dominante</strong>); 2) <strong>Rotational Latency</strong> (attesa che il settore passi sotto la testina, in media mezzo giro); 3) <strong>Transfer Time</strong> (lettura effettiva dei bit).</p>
</details>
<br/>

**16. Perché si usano algoritmi di scheduling del disco e quale limite ha FCFS?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Servono a minimizzare il <em>Seek Time</em> ordinando le richieste per cilindro. <strong>FCFS</strong> serve le richieste nell'ordine di arrivo, provocando continui e lenti balzi casuali della testina da un bordo all'altro del disco.</p>
</details>
<br/>

**17. Spiega come funziona SSTF e qual è il suo principale difetto.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>SSTF</strong> (<em>Shortest Seek Time First</em>) sceglie sempre il cilindro in coda più vicino alla posizione attuale della testina. Riduce molto gli spostamenti ma può causare <strong>starvation</strong> ai cilindri lontani dal centro.</p>
</details>
<br/>

**18. Perché l'algoritmo SCAN è chiamato "Algoritmo dell'Elevatore" e in cosa si differenzia C-SCAN?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>In <strong>SCAN</strong> la testina sale fino a un bordo servendo tutto lungo il tragitto e poi inverte direzione tornando indietro (come un ascensore), eliminando la starvation. In <strong>C-SCAN</strong> la testina serve solo in un senso e torna a vuoto al cilindro 0, garantendo tempi di attesa più uniformi a tutti i cilindri.</p>
</details>
<br/>

#### Sezione 4: I Dischi RAID (Modulo 5.4)

**19. Cosa significa l'acronimo RAID e quali sono i suoi due obiettivi principali?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><em>Redundant Array of Independent Disks</em>: combina più dischi fisici in un'unica unità logica per aumentare le <strong>prestazioni</strong> (velocità di I/O) e/o la <strong>Fault Tolerance</strong> (tolleranza ai guasti hardware).</p>
</details>
<br/>

**20. Spiega le tre tecniche base del RAID: Striping, Mirroring e Parità.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Striping:</strong> spezza e distribuisce i blocchi su più dischi in parallelo (velocità). <strong>Mirroring:</strong> crea copie identiche speculari su dischi gemelli (sicurezza). <strong>Parità:</strong> calcola blocchi di controllo tramite XOR per ricostruire matematicamente i dati di un disco guasto risparmiando spazio.</p>
</details>
<br/>

**21. Quali sono pregi e rischi del RAID 0?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Offre 100% di capacità utile e massima velocità in lettura/scrittura grazie allo striping, ma ha <strong>zero tolleranza ai guasti</strong>: la rottura di un solo disco causa la perdita totale dei dati dell'array.</p>
</details>
<br/>

**22. Confronta RAID 1 e RAID 5 in termini di dischi minimi, capacità utile e tolleranza ai guasti.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>RAID 1</strong> (min. 2 dischi): mirroring puro, capacità utile 50% (<code>C</code> su 2 dischi), tollera 1 guasto per coppia. <strong>RAID 5</strong> (min. 3 dischi): striping + parità distribuita, capacità utile <code>(N − 1) × C</code> (più efficiente!), tollera 1 disco guasto qualsiasi.</p>
</details>
<br/>

**23. Perché nel RAID 5 la parità viene *distribuita* a rotazione su tutti i dischi invece di metterla su un solo disco dedicato?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Per evitare che un singolo disco dedicato alla parità venga scritto a ogni singola operazione diventando un <strong>collo di bottiglia</strong> e usurandosi molto prima degli altri dischi.</p>
</details>
<br/>

**24. Quando conviene scegliere RAID 6 e quando RAID 10?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>RAID 6</strong> (doppia parità, min. 4 dischi, capacità <code>(N−2)×C</code>) conviene su grandi archivi dove serve resistere al guasto simultaneo di <strong>2 dischi qualsiasi</strong>. <strong>RAID 10</strong> (mirroring + striping, 50% spazio utile) conviene per <strong>database critici</strong> che richiedono altissima velocità di scrittura senza il peso del calcolo della parità.</p>
</details>
<br/>

**25. Perché si afferma sempre che "il RAID non sostituisce il Backup"?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché il RAID protegge solo dalla rottura fisica dei dischi, mentre qualsiasi errore umano (cancellazione file), ransomware, guasto elettrico o incendio colpisce immediatamente tutto l'array: solo una copia di <strong>backup esterna</strong> protegge da questi eventi.</p>
</details>
<br/>

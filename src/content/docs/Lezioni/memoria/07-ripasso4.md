---
title: "4 Ripasso Generale (Moduli 4.1 - 4.6)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 4 (Gestione della Memoria)."
---

### Introduzione

Avete completato l'Unità 4. Qui sotto trovate 26 domande teoriche a risposta aperta suddivise per sezione: provate a rispondere a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Indirizzi, Protezione, Catena di Programmazione e Rilocazione (Moduli 4.1 – 4.2)

**1. Qual è la differenza tra indirizzo logico e indirizzo fisico?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'<strong>indirizzo logico</strong> è generato dalla CPU dal punto di vista del processo (parte sempre da 0); l'<strong>indirizzo fisico</strong> è la posizione effettiva della cella nella memoria RAM reale.</p>
</details>
<br/>

**2. Che cos'è la MMU e quali due compiti svolge con i registri Base e Limite?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>MMU</strong> (<em>Memory Management Unit</em>) è il circuito hardware che 1) controlla la protezione verificando <code>0 ≤ Logico &lt; Limite</code> (in caso contrario genera una Trap) e 2) traduce l'indirizzo calcolando <code>Fisico = Base + Logico</code>.</p>
</details>
<br/>

**3. Perché i registri Base e Limite possono essere modificati solo in Modalità Riservata?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché se un programma utente potesse alterarli, potrebbe aggirare la protezione hardware e leggere o sovrascrivere la memoria del Kernel o di altri processi.</p>
</details>
<br/>

**4. Descrivi i ruoli di Compilatore, Linker e Loader nella catena di programmazione.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>Compilatore</strong> traduce il sorgente in moduli oggetto con indirizzi rilocabili; il <strong>Linker</strong> unisce i moduli oggetto e le librerie in un unico file eseguibile su disco; il <strong>Loader</strong> carica l'eseguibile dal disco alla RAM trasformandolo in processo.</p>
</details>
<br/>

**5. Che vantaggio offre il linking dinamico (`.dll` / `.so`) rispetto al linking statico?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le librerie non vengono duplicate dentro ogni file eseguibile ma caricate in RAM una sola volta e condivise tra più processi, risparmiando spazio su disco e memoria centrale.</p>
</details>
<br/>

**6. Elenca i tre momenti in cui può avvenire l'Address Binding (associazione degli indirizzi).**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) <strong>Compile-Time</strong> (codice assoluto fisso); 2) <strong>Load-Time</strong> (rilocazione statica fatta dal Loader al caricamento); 3) <strong>Execution-Time</strong> (rilocazione dinamica eseguita dalla MMU durante l'esecuzione).</p>
</details>
<br/>

**7. Perché la rilocazione dinamica è lo standard dei Sistemi Operativi moderni rispetto a quella statica?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché traducendo gli indirizzi in hardware a tempo di esecuzione, permette al SO di spostare liberamente i processi in RAM (compattazione, swapping, memoria virtuale) e garantisce protezione continua.</p>
</details>
<br/>

#### Sezione 2: Allocazione Contigua e Frammentazione (Modulo 4.3)

**8. Qual è il limite principale delle partizioni fisse di memoria?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Limita rigidamente il grado di multiprogrammazione al numero di partizioni predefinite e genera <strong>frammentazione interna</strong> quando un processo occupa solo una parte della partizione fissa assegnata.</p>
</details>
<br/>

**9. Spiega con chiarezza la differenza tra frammentazione interna e frammentazione esterna.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>frammentazione interna</strong> è spazio sprecato <em>all'interno</em> di una partizione (o pagina) già assegnata a un processo; la <strong>frammentazione esterna</strong> è memoria libera <em>fuori</em> dai processi, sufficiente come somma totale ma spezzettata in tanti buchi non contigui troppo piccoli.</p>
</details>
<br/>

**10. Confronta le politiche di allocazione First-Fit, Best-Fit e Worst-Fit.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>First-Fit</strong> prende il primo buco sufficiente (più veloce); <strong>Best-Fit</strong> prende il buco più piccolo sufficiente (lascia però molti micro-buchi inutilizzabili); <strong>Worst-Fit</strong> prende il buco più grande (consuma subito i blocchi ampi).</p>
</details>
<br/>

**11. Che cos'è la compattazione della RAM, quale prerequisito richiede e qual è il suo difetto?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Sposta fisicamente tutti i processi attivi per fondere i buchi sparsi in un unico grande blocco libero. Richiede obbligatoriamente la <strong>rilocazione dinamica</strong>, ma è un'operazione molto lenta e costosa per la CPU.</p>
</details>
<br/>

#### Sezione 3: La Paginazione (Modulo 4.4)

**12. Che differenza c'è tra una Pagina e un Frame nella paginazione?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>pagina</strong> è un blocco di dimensione fissa dello spazio logico del processo; il <strong>frame</strong> è un blocco della stessa identica dimensione nella memoria fisica RAM.</p>
</details>
<br/>

**13. Perché la paginazione elimina completamente la frammentazione esterna?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché le pagine di un processo non devono più essere contigue in RAM: qualunque singolo frame libero in memoria fisica può ospitare qualunque pagina logica.</p>
</details>
<br/>

**14. Come avviene la traduzione di un indirizzo logico `(p, d)` tramite la Page Table?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La MMU usa il numero di pagina <code>p</code> come indice nella <em>Page Table</em> per leggere il numero di frame fisico <code>f</code>, e lo affianca allo spiazzamento interno <code>d</code> che resta invariato: <code>Indirizzo Fisico = f × Dimensione_Pagina + d</code>.</p>
</details>
<br/>

**15. Che cos'è la TLB (Translation Lookaside Buffer) e perché è fondamentale per le prestazioni?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È una piccola cache hardware velocissima nella MMU che memorizza le traduzioni <code>Pagina → Frame</code> più recenti, evitando di dover effettuare due lenti accessi in RAM (uno alla Page Table e uno al dato) per ogni istruzione.</p>
</details>
<br/>

**16. Esiste ancora frammentazione interna nella paginazione? Dove?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Sì, ma minima: può verificarsi solo nell'<strong>ultima pagina</strong> del processo se la dimensione del processo non è un multiplo esatto della dimensione della pagina (in media mezza pagina sprecata per processo).</p>
</details>
<br/>

**17. Qual è la differenza concettuale tra paginazione e segmentazione?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>paginazione</strong> divide la memoria in blocchi fisici di dimensione fissa trasparenti al programmatore; la <strong>segmentazione</strong> divide il processo in blocchi di dimensione variabile che rispecchiano la struttura logica del programma (codice, dati, stack).</p>
</details>
<br/>

#### Sezione 4: Memoria Virtuale e Rimpiazzamento delle Pagine (Moduli 4.5 – 4.6)

**18. Cos'è la Memoria Virtuale e quale proprietà dei programmi (Principio di Località) la rende così efficace?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È la tecnica che combina RAM e disco per eseguire processi anche più grandi della RAM fisica caricando solo le pagine attive. Funziona grazie al <strong>Principio di Località</strong>: i programmi riutilizzano a breve le stesse pagine (<em>località temporale</em>) e accedono a dati vicini (<em>località spaziale</em>).</p>
</details>
<br/>

**19. Spiega il significato del bit di presenza (`v`) e del *dirty bit* (`m`) nella Page Table.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>bit di presenza (<code>v</code>)</strong> dice se la pagina è già in RAM (<code>1</code>) o ancora su disco (<code>0</code>). Il <strong>dirty bit (<code>m</code>)</strong> segnala se la pagina in RAM è stata modificata (<code>1</code>), così il SO la riscrive su disco al momento della sostituzione solo se davvero necessario.</p>
</details>
<br/>

**20. Descrivi le fasi principali di gestione di un Page Fault nel Demand Paging.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) La MMU trova <code>v=0</code> e lancia una Trap al SO; 2) il SO sospende il processo e controlla la validità dell'accesso; 3) localizza la pagina su disco e trova un frame libero in RAM; 4) carica la pagina dal disco nel frame; 5) aggiorna la Page Table mettendo <code>v=1</code>; 6) il processo riprende rieseguendo l'istruzione.</p>
</details>
<br/>

**21. Che cos'è il *Thrashing* e come si risolve?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il crollo delle prestazioni dovuto a troppi processi con pochissimi frame in RAM: il sistema passa quasi tutto il tempo a gestire Page Fault verso il disco mentre la CPU resta inattiva. Si risolve riducendo il grado di multiprogrammazione (swapping) o aumentando la RAM.</p>
</details>
<br/>

**22. Come funziona l'algoritmo di rimpiazzamento FIFO e cos'è l'Anomalia di Belady?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>FIFO</strong> sostituisce la pagina entrata in RAM da più tempo. L'<strong>Anomalia di Belady</strong> è il comportamento paradossale per cui, con FIFO su certe sequenze, aumentare il numero di frame di RAM provoca un <em>aumento</em> del numero di Page Fault.</p>
</details>
<br/>

**23. Come funziona l'algoritmo Ottimo (OPT) e perché non è implementabile nei SO reali?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Sostituisce la pagina che non verrà usata per il tempo più lungo nel futuro (garantendo il minimo assoluto di Page Fault). Non è implementabile perché il SO non può prevedere con esattezza le future richieste di memoria di un programma.</p>
</details>
<br/>

**24. Spiega la logica dell'algoritmo LRU e in cosa differisce da FIFO in caso di *Hit*.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>LRU</strong> (<em>Least Recently Used</em>) scarta la pagina inutilizzata da più tempo nel passato recente. Quando avviene un <em>Hit</em>, in LRU quella pagina viene aggiornata come la più recente, mentre in FIFO la sua posizione di uscita resta invariata.</p>
</details>
<br/>

**25. Descrivi l'algoritmo Second Chance (Clock).**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Organizza i frame in cerchio con una lancetta e controlla il bit di riferimento <code>R</code>: se trova <code>R=0</code> sostituisce la pagina; se trova <code>R=1</code> le concede una seconda opportunità azzerando <code>R=0</code> e spostando la lancetta al frame successivo.</p>
</details>
<br/>

**26. Che cos'è il *Working Set* di un processo e a cosa serve?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È l'insieme delle pagine distinte usate da un processo in una finestra temporale recente <code>Δ</code>. Serve al SO per allocare abbastanza frame a ciascun processo e prevenire l'insorgere del <em>Thrashing</em>.</p>
</details>
<br/>

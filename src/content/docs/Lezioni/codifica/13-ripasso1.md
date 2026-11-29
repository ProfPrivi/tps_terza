---
title: "1 Ripasso Generale (Moduli 1.1 - 1.12)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 1 (Teoria e codifica dell'informazione)."
---

### Introduzione

Avete completato l'Unità 1. Qui sotto trovate 28 domande teoriche a risposta aperta suddivise per sezione: provate a rispondere a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Informazione, Linguaggi e Comunicazione (Moduli 1.1 – 1.3)

**1. Come si definisce l'informazione e quali due soggetti sono indispensabili per trasmetterla?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'informazione è tutto ciò che possiede un significato per l'uomo e provoca un'azione immediata oppure viene conservato per un uso futuro. La trasmissione richiede sempre un <strong>emittente</strong> (che la origina) e un <strong>ricevente</strong> (che la accoglie e la interpreta tramite un linguaggio condiviso).</p>
</details>
<br/>

**2. Che cos'è un canale di trasmissione e perché servono i codici di trasmissione?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il canale è il mezzo fisico (cavo di rame, fibra ottica, aria/etere) su cui viaggia l'informazione. Poiché il linguaggio originale (es. voce umana) non può viaggiare direttamente sul canale, deve essere convertito in un <strong>codice di trasmissione</strong> fatto di segnali compatibili con quel mezzo (es. segnali elettrici o onde radio).</p>
</details>
<br/>

**3. Qual è la differenza tra segnali analogici e segnali digitali?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I <strong>segnali analogici</strong> variano con continuità nel tempo assumendo infiniti valori; i <strong>segnali digitali</strong> sono discreti e assumono solo valori finiti associati a cifre (tipicamente 0 e 1 nei computer).</p>
</details>
<br/>

**4. Perché i linguaggi naturali non sono adatti a programmare un computer?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché i linguaggi naturali contengono <strong>ambiguità</strong> (una stessa frase può avere più significati, come "La giovane mente"). I computer richiedono <strong>linguaggi formali</strong> rigorosi e privi di eccezioni.</p>
</details>
<br/>

**5. Spiega la differenza tra alfabeto, sintassi e semantica in un linguaggio formale.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'<strong>alfabeto</strong> è l'insieme dei simboli ammessi; la <strong>sintassi</strong> è l'insieme delle regole per combinare i simboli in stringhe corrette; la <strong>semantica</strong> è il significato attribuito a quelle stringhe.</p>
</details>
<br/>

**6. Qual è la differenza tra dato e informazione nel ciclo Input → Elaborazione → Output?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>dato</strong> è un elemento grezzo in ingresso (Input, es. il PIN o l'importo digitato al Bancomat); l'<strong>informazione</strong> è il risultato utile prodotto dall'elaborazione dei dati (Output, es. il saldo aggiornato).</p>
</details>
<br/>

**7. Elenca i 6 elementi fondamentali della comunicazione secondo la teoria della comunicazione.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Mittente</strong>, <strong>destinatario</strong>, <strong>messaggio</strong>, <strong>contesto</strong> (circostanze condivise), <strong>codice</strong> (regole/lingua comune) e <strong>contatto</strong> (mezzo trasmissivo).</p>
</details>
<br/>

**8. Che differenza c'è tra interfaccia testuale (CLI) e interfaccia grafica (GUI), e a cosa servono i GUI testing tools?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>CLI</strong> permette di interagire solo digitando comandi testuali da tastiera; la <strong>GUI</strong> utilizza finestre, icone, puntatore mouse, touch e suoni. I <strong>GUI testing tools</strong> sono strumenti automatici che collaudano l'interfaccia grafica simulando i comportamenti dell'utente.</p>
</details>
<br/>

#### Sezione 2: Sistemi Posizionali, Aritmetica Binaria e Basi 8/16 (Moduli 1.4 – 1.6)

**9. Cosa significa che il sistema decimale e il sistema binario sono sistemi posizionali?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Significa che ogni cifra assume un peso diverso a seconda della posizione occupata nel numero, pari a una potenza crescente della base (10 o 2) partendo da destra con esponente 0.</p>
</details>
<br/>

**10. Che cos'è un bit e perché i computer usano la base 2?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>bit</strong> (<em>Binary digiT</em>) è la cifra binaria (0 o 1) e costituisce l'unità elementare di informazione. I computer usano la base 2 perché i loro circuiti elettronici distinguono in modo affidabile solo due stati fisici (acceso/spento).</p>
</details>
<br/>

**11. Descrivi il procedimento per convertire un numero da binario a decimale e viceversa.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Binario → Decimale:</strong> si moltiplica ogni cifra per la corrispondente potenza di 2 (da 2<sup>0</sup> a destra) e si sommano i prodotti. <strong>Decimale → Binario:</strong> si divide ripetutamente il numero per 2 fino a quoziente 0 e si leggono i resti <strong>dal basso verso l'alto</strong>.</p>
</details>
<br/>

**12. Quali sono le regole di base dell'addizione binaria?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>0+0=0</code>, <code>0+1=1</code>, <code>1+0=1</code>, <code>1+1=10</code> (scrivo 0 con riporto di 1) e <code>1+1+1=11</code> (scrivo 1 con riporto di 1).</p>
</details>
<br/>

**13. Come esegue una CPU la sottrazione tramite il complemento a 2?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Pareggia il numero di bit, calcola il complemento a 2 del sottraendo (inverte tutti i bit e somma 1), esegue una normale <strong>addizione</strong> tra il primo numero e il complemento ottenuto, e infine <strong>scarta</strong> l'eventuale riporto finale a sinistra.</p>
</details>
<br/>

**14. Quali simboli usa il sistema esadecimale e perché è così utile in informatica?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Usa 16 simboli: le cifre <code>0–9</code> e le lettere <code>A–F</code> (che valgono da 10 a 15). È utilissimo perché 16 = 2<sup>4</sup>, quindi ogni singola cifra esadecimale riassume esattamente <strong>4 bit</strong> (una quaterna o <em>nibble</em>).</p>
</details>
<br/>

**15. Come si converte direttamente un numero da binario a esadecimale e da binario a ottale?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Partendo sempre <strong>da destra verso sinistra</strong>, si raggruppano i bit in <strong>quaterne</strong> (gruppi di 4) per l'esadecimale o in <strong>triplette</strong> (gruppi di 3) per l'ottale, completando l'eventuale ultimo gruppo a sinistra con zeri e traducendo ciascun gruppo nella cifra corrispondente.</p>
</details>
<br/>

#### Sezione 3: Interi con Segno, Numeri Reali e Standard IEEE 754 (Moduli 1.7 – 1.9)

**16. Che differenza c'è tra Byte e Parola (Word) e perché la lunghezza della Word è importante?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>Byte</strong> è sempre una sequenza di 8 bit; la <strong>Parola (Word)</strong> è il blocco di byte (16, 32 o 64 bit) elaborato dalla CPU in un singolo ciclo. Maggiore è la lunghezza della parola, maggiore è la potenza e l'ampiezza di calcolo del processore.</p>
</details>
<br/>

**17. Qual è il significato del primo bit a sinistra nella rappresentazione degli interi con segno e qual è il range su *n* bit in complemento a 2?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il primo bit a sinistra è il <strong>bit di segno</strong> (<code>0</code> = positivo/zero, <code>1</code> = negativo). Su <em>n</em> bit in complemento a 2 il range va da <strong>−2<sup>n−1</sup></strong> a <strong>+2<sup>n−1</sup> − 1</strong> (su 8 bit: da −128 a +127).</p>
</details>
<br/>

**18. Qual è la differenza tra notazione a virgola fissa (fixed point) e a virgola mobile (floating point)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>In <strong>virgola fissa</strong> il punto decimale resta fermo ed è adatto a numeri di grandezza moderata; in <strong>virgola mobile</strong> il numero è diviso in <em>mantissa</em> ed <em>esponente</em>, permettendo al punto di scorrere per rappresentare in modo compatto numeri piccolissimi o enormi.</p>
</details>
<br/>

**19. Cosa significa normalizzare un numero binario in virgola mobile e quale proprietà fondamentale ne deriva?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Significa spostare il punto (modificando di conseguenza l'esponente di 2) fino a ottenere una mantissa compresa tra 1 e 2 (<code>1.bbbb × 2^n</code>). Ne deriva che la parte intera davanti al punto vale <strong>sempre 1</strong>.</p>
</details>
<br/>

**20. Come sono ripartiti i 32 bit della singola precisione nello Standard IEEE 754?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>1 bit</strong> per il Segno (S), <strong>8 bit</strong> per l'Esponente polarizzato (con Bias 127) e <strong>23 bit</strong> per la parte frazionaria della Mantissa.</p>
</details>
<br/>

**21. Spiega i due "trucchi" dello standard IEEE 754: bit nascosto e Bias (polarizzazione).**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>bit nascosto</strong> omette di memorizzare l'<code>1</code> iniziale (sempre presente nei numeri binari normalizzati), regalando 1 bit extra di precisione. Il <strong>Bias</strong> (127 in singola precisione) si somma all'esponente reale per memorizzare sempre un numero positivo senza bisogno di un segno dedicato all'esponente.</p>
</details>
<br/>

**22. Come rappresenta lo standard IEEE 754 i tre casi speciali: Zero, Infinito e NaN?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Zero:</strong> esponente tutto 0 e mantissa tutta 0. <strong>Infinito (±∞):</strong> esponente tutto 1 e mantissa tutta 0. <strong>NaN (Not a Number):</strong> esponente tutto 1 e mantissa diversa da 0.</p>
</details>
<br/>

#### Sezione 4: Codifica Testi, Grafica e Multimedialità (Moduli 1.10 – 1.12)

**23. Confronta ASCII standard, ASCII esteso e Unicode.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>ASCII standard</strong> usa 7 bit (128 caratteri, alfabeto inglese e controlli). <strong>ASCII esteso</strong> usa 8 bit (256 caratteri, aggiunge le lettere accentate europee). <strong>Unicode</strong> arriva fino a 32 bit per codificare oltre un milione di caratteri di tutte le lingue del mondo (con varianti come UTF-8 che ottimizzano lo spazio).</p>
</details>
<br/>

**24. Che differenza c'è tra grafica vettoriale e grafica raster (bitmap)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>grafica vettoriale</strong> usa formule e primitive geometriche (scalabile all'infinito senza perdita di qualità, ideale per loghi e schemi); la <strong>grafica raster</strong> è una griglia fissa di <strong>pixel</strong> (ideale per fotografie, ma se ingrandita sgrana a causa dell'<em>interpolazione</em>).</p>
</details>
<br/>

**25. Quando conviene scegliere `.jpg`, quando `.gif` e quando `.png` sul Web?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>.jpg</strong> per fotografie leggere (16 milioni di colori, compressione <em>lossy</em>, nessuna trasparenza); <strong>.gif</strong> per semplici animazioni o grafiche a max 256 colori con trasparenza (<em>lossless</em>); <strong>.png</strong> quando servono milioni di colori, trasparenza e compressione <em>lossless</em> senza perdita di qualità.</p>
</details>
<br/>

**26. Che cos'è il campionamento audio e in cosa differiscono un file WAV, un MP3 e un file MIDI?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>campionamento</strong> digitalizza il suono misurando l'onda analogica a intervalli di tempo regolari. Il <strong>WAV</strong> è audio non compresso (alta qualità, pesante); l'<strong>MP3</strong> è audio compresso <em>lossy</em> (scarta frequenze inudibili, molto più leggero); il <strong>MIDI</strong> non contiene audio registrato ma solo lo spartito digitale di note e strumenti.</p>
</details>
<br/>

**27. Cosa indicano Aspect Ratio, FPS e frame interlacciato in un video digitale?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Aspect Ratio</strong> è il rapporto larghezza/altezza dell'immagine (es. 16:9); <strong>FPS</strong> è il numero di fotogrammi mostrati al secondo (es. 25 PAL o 30 NTSC); un frame <strong>interlacciato</strong> è composto sovrapponendo due semiquadri (uno con le righe orizzontali dispari e uno con le pari).</p>
</details>
<br/>

**28. Che cos'è un Codec e perché è indispensabile per i file video?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Codec</strong> significa <em>Compressore-Decompressore</em>: è il software che comprime l'enorme mole di dati audio e pixel di un video in fase di acquisizione (es. H.264, Xvid) e la decomprime in tempo reale durante la riproduzione.</p>
</details>
<br/>

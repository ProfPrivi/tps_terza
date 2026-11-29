---
title: "0.0 Esercitazioni Guidate (Taglio Teorico)"
description: "Raccolta di esercizi cartacei svolti per la preparazione alle verifiche sui Moduli 1, 2, 3, 4 e 5 di TPS classe terza."
---

### Introduzione

Il corso di TPS della classe terza ha un **taglio prettamente teorico d'aula** (senza ore di laboratorio al PC). Questa sezione raccoglie esclusivamente **esercizi svolti e tracce di allenamento su carta** suddivisi per modulo, utili per consolidare calcoli, diagrammi di Gantt e tabelle in vista delle verifiche.

---

### Modulo 1 — Codifica dell'Informazione

**1. Converti in binario il numero decimale `53`<sub>10</sub>.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>Divisioni successive per 2: 53→26 (r 1), 26→13 (r 0), 13→6 (r 1), 6→3 (r 0), 3→1 (r 1), 1→0 (r 1). Leggendo dal basso verso l'alto: <strong><code>110101</code><sub>2</sub></strong> (verifica: 32 + 16 + 4 + 1 = 53).</p>
</details>
<br/>

**2. Converti direttamente in esadecimale il numero binario `1101011101`<sub>2</sub>.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>Raggruppiamo in quaterne da destra aggiungendo zeri a sinistra: <code>0011</code> <code>0101</code> <code>1101</code> → 3, 5, D → <strong><code>35D</code><sub>16</sub></strong>.</p>
</details>
<br/>

**3. Rappresenta in Complemento a 2 su 8 bit il numero `−18`.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>+18 su 8 bit è <code>00010010</code>. Inversione bit (C1): <code>11101101</code>. Somma +1 (C2): <strong><code>11101110</code></strong>.</p>
</details>
<br/>

**4. Decodifica la stringa IEEE 754 a 32 bit: `0 10000001 01000000000000000000000`.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>Segno <code>0</code> (+). Esponente <code>10000001</code><sub>2</sub> = 129 → 129 − 127 = <strong>+2</strong>. Mantissa con bit nascosto: <code>1,01</code><sub>2</sub> = 1,25. Risultato: +1,25 × 2<sup>2</sup> = <strong>+5</strong>.</p>
</details>
<br/>

---

### Modulo 2 — Caratteristiche Generali dei SO

**5. Due programmi P<sub>1</sub> e P<sub>2</sub> eseguono ciascuno 2 ms di CPU, 4 ms di I/O e 2 ms di CPU. Confronta tempo totale e uso CPU tra monoprogrammazione e multiprogrammazione ideale.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>In <strong>monoprogrammazione</strong> girano in sequenza: (2+4+2) + (2+4+2) = <strong>16 ms</strong> (CPU attiva 8 ms su 16 = 50%). In <strong>multiprogrammazione</strong> durante i 4 ms di I/O di P<sub>1</sub> avanza P<sub>2</sub>: tempo totale circa <strong>10 ms</strong> (utilizzo CPU ~80%).</p>
</details>
<br/>

---

### Modulo 3 — Gestione dei Processi (Scheduling CPU)

**6. Tre processi arrivano tutti a `t = 0` nell'ordine `P1` (burst 9 ms), `P2` (burst 3 ms), `P3` (burst 6 ms). Calcola il Waiting Time medio con FCFS e con SJF non-preemptive.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>FCFS (P1 → P2 → P3):</strong> Gantt: P1 [0–9], P2 [9–12], P3 [12–18]. WT: P1=0, P2=9, P3=12 → media = (0+9+12)/3 = <strong>7 ms</strong>.<br/>
  <strong>SJF (P2 → P3 → P1):</strong> Gantt: P2 [0–3], P3 [3–9], P1 [9–18]. WT: P2=0, P3=3, P1=9 → media = (0+3+9)/3 = <strong>4 ms</strong> (quasi dimezzata!).</p>
</details>
<br/>

**7. Con gli stessi processi (`P1=9, P2=3, P3=6` arrivati a `t = 0`), calcola gli istanti di completamento e il Turnaround Time medio con Round Robin (`q = 4 ms`).**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>Gantt RR (q=4): P1 [0–4] (resta 5) → P2 [4–7] (<strong>fine 7</strong>) → P3 [7–11] (resta 2) → P1 [11–15] (resta 1) → P3 [15–17] (<strong>fine 17</strong>) → P1 [17–18] (<strong>fine 18</strong>).<br/>
  TT: P1=18, P2=7, P3=17 → Turnaround medio = (18+7+17)/3 = <strong>14 ms</strong>.</p>
</details>
<br/>

---

### Modulo 4 — Gestione della Memoria (Paginazione e Page Replacement)

**8. In un sistema a paginazione con pagine da `4.096 byte` (4 KB), la Page Table di un processo contiene: Pagina 0 → Frame 3, Pagina 1 → Frame 7, Pagina 2 → Frame 1. Traduci in indirizzo fisico l'indirizzo logico `9.000`.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>Calcoliamo pagina e offset: <code>p = 9000 div 4096 = 2</code>; <code>d = 9000 mod 4096 = 9000 − 8192 = 808</code>.<br/>
  Dalla Page Table: Pagina 2 → <strong>Frame 1</strong>.<br/>
  Indirizzo fisico = <code>1 × 4096 + 808 = <strong>4.904</strong></code>.</p>
</details>
<br/>

**9. Con 3 frame liberi inizialmente vuoti e la sequenza di richieste `1, 2, 3, 4, 1, 2, 5, 1`, quanti Page Fault generano FIFO e LRU?**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>FIFO:</strong> [1] PF → [1,2] PF → [1,2,3] PF → [4,2,3] PF → [4,1,3] PF → [4,1,2] PF → [5,1,2] PF → [5,1,2] Hit → <strong>7 Page Fault</strong>.<br/>
  <strong>LRU:</strong> [1] PF → [1,2] PF → [1,2,3] PF → [4,2,3] PF (esce 1) → [4,1,3] PF (esce 2) → [4,1,2] PF (esce 3) → [5,1,2] PF (esce 4) → [5,1,2] Hit → <strong>7 Page Fault</strong> su questa breve sequenza (prova nel simulatore della lezione 4.6 la sequenza completa per vedere il vantaggio netto di LRU!).</p>
</details>
<br/>

---

### Modulo 5 — Gestione dell'Input/Output (Disco e RAID)

**10. La testina di un disco (cilindri `0–199`) si trova al cilindro `50` e arrivano le richieste `82, 170, 43, 140, 24`. Calcola lo spostamento totale della testina con FCFS e con SSTF.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>FCFS (50 → 82 → 170 → 43 → 140 → 24):</strong> |82−50| + |170−82| + |43−170| + |140−43| + |24−140| = 32 + 88 + 127 + 97 + 116 = <strong>460 cilindri</strong>.<br/>
  <strong>SSTF (50 → 43 → 24 → 82 → 140 → 170):</strong> |43−50| + |24−43| + |82−24| + |140−82| + |170−140| = 7 + 19 + 58 + 58 + 30 = <strong>172 cilindri</strong>.</p>
</details>
<br/>

**11. Un server monta 6 dischi da `4 TB` ciascuno. Calcola la capacità utile e il numero massimo di dischi guasti tollerati in RAID 0, RAID 5, RAID 6 e RAID 10.**
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>
  • <strong>RAID 0:</strong> <code>6 × 4 = 24 TB</code> utili · Tollera <strong>0 dischi</strong>.<br/>
  • <strong>RAID 5:</strong> <code>(6 − 1) × 4 = 20 TB</code> utili · Tollera <strong>1 disco qualsiasi</strong>.<br/>
  • <strong>RAID 6:</strong> <code>(6 − 2) × 4 = 16 TB</code> utili · Tollera <strong>2 dischi qualsiasi</strong>.<br/>
  • <strong>RAID 10:</strong> <code>(6 / 2) × 4 = 12 TB</code> utili · Tollera <strong>1 disco per ciascuna delle 3 coppie mirror</strong> (fino a 3 dischi se in coppie distinte).
  </p>
</details>
<br/>

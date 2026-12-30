title: Apa Itu DIAC & TRIAC? Thyristor Dua Arah dan Fungsinya
description: Pelajari cara DIAC dan TRIAC bekerja sebagai sakelar dua arah untuk mengendalikan daya secara efisien pada rangkaian arus bolak-balik (AC).
image: /component_all_diac.png

# DIAC/TRIAC

**DIAC** (Diode for Alternating Current) dan **TRIAC** (Triode for Alternating Current) adalah dua jenis thyristor dua arah yang digunakan pada rangkaian arus bolak-balik (AC) untuk mengendalikan daya pada perangkat listrik. Berikut penjelasan masing-masing:  

---

## **DIAC**  
### **Definisi:**  
DIAC adalah **dioda dua arah dengan dua terminal** yang menghantarkan arus listrik hanya setelah **tegangan breakover (VBO)** tercapai sesaat. DIAC termasuk keluarga thyristor, tetapi **tidak memiliki terminal gate**.  

### **Cara Kerja:**  
- DIAC tetap dalam **keadaan tidak menghantar** selama tegangan pada terminalnya berada di bawah tegangan breakover.  
- Ketika tegangan melampaui nilai ini pada **salah satu arah**, DIAC tiba-tiba mulai menghantar.  
- DIAC terus menghantar sampai arus yang melewatinya turun di bawah nilai tertentu yang disebut **arus holding (IH)**, lalu kembali ke keadaan tidak menghantar.  

### **Karakteristik Utama:**  
✔ **Dua arah** – Menghantarkan arus ke kedua arah.  
✔ **Tanpa terminal gate** – Aktivasi hanya bergantung pada tegangan di terminalnya.  
✔ **Tegangan breakover simetris** – Tegangan pemicu biasanya sama pada kedua arah.  
✔ **Terutama digunakan sebagai komponen pemicu** untuk thyristor lain, khususnya TRIAC.  

### **Aplikasi Utama:**  
- **Rangkaian pemicu TRIAC** (misalnya pada dimmer lampu dan pengatur kecepatan motor).  
- **Rangkaian proteksi tegangan lebih.**  
- **Pemicu lampu neon.**  

---

## **TRIAC**  
### **Definisi:**  
TRIAC adalah **thyristor dua arah dengan tiga terminal** (dua terminal utama dan satu gate) yang digunakan untuk **pengendalian daya AC**. TRIAC dapat dibayangkan sebagai **dua SCR (thyristor satu arah) yang dihubungkan antiparalel dengan gate disatukan.**  

### **Cara Kerja:**  
- TRIAC dapat menghantarkan arus ke **kedua arah** di antara dua terminal utamanya ketika diberi **arus gate** yang sesuai.  
- Setelah terpicu, TRIAC **tetap menghantar** meskipun sinyal gate dihilangkan, selama arus utama tidak turun di bawah **arus holding**.  
- TRIAC padam ketika arus utama mendekati nol pada akhir setiap setengah siklus tegangan AC.  

### **Karakteristik Utama:**  
✔ **Dua arah** – Dapat mengendalikan arus pada kedua arah tegangan AC.  
✔ **Terminal gate** – Aktivasi dikendalikan oleh sinyal yang diberikan ke gate.  
✔ **Dapat dipicu oleh sinyal gate positif atau negatif**, apa pun polaritas tegangan terminal utamanya.  
✔ **Menangani daya lebih besar** daripada DIAC.  

### **Aplikasi Utama:**  
- **Dimmer lampu.**  
- **Pengatur kecepatan motor AC** (kipas angin, motor kecil).  
- **Pengatur pemanas.**  
- **Relai solid-state AC.**  
- **Rangkaian pensakelaran AC.**  

---

### **Ringkasan Perbandingan**  
| Fitur        | DIAC | TRIAC |
|--------------|------|-------|
| **Terminal** | 2 (A1, A2) | 3 (MT1, MT2, Gate) |
| **Pemicuan** | Berdasarkan tegangan (VBO) | Dikendalikan arus gate |
| **Konduksi** | Dua arah | Dua arah |
| **Ada terminal gate?** | Tidak | Ya |
| **Penggunaan umum** | Memicu TRIAC | Pengendalian daya pada rangkaian AC |

### **Singkatnya:**  
- **DIAC** = **Komponen pemicu** (tanpa gate, pensakelaran dikendalikan tegangan).  
- **TRIAC** = **Komponen pengendali daya** (dikendalikan gate, dipakai pada dimmer & pengatur motor).  

Keduanya penting dalam **pengaturan daya AC**, dan pada banyak rangkaian DIAC berperan sebagai **pemicu** bagi TRIAC.
### *Lihat komponen lainnya:*
- [Resistor.](/component/resistance)
- [Kapasitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Induktor.](/component/inductor)
- [Optocoupler.](/component/optoCoupler)
- [Regulator.](/component/regulator)
- [Dioda.](/component/diode)
- [Transformator.](/component/transformer)
- [Resonator keramik.](/component/ceramic-resonator)
- [Relai.](/component/relay)
- [Sekering.](/component/fuse)
- [Mikrofon elektret.](/component/electret-micro)
- [Kristal kuarsa.](/component/quartz)
- [NE555 (IC timer).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC audio).](/component/tda2822)
- [LM386 (IC audio).](/component/lm386)
- [TDA3886 (IC audio).](/component/tda3886)
- [74HCxx (IC logika).](/component/serie74hcxx)

title: Apa Itu Thyristor (SCR)? Prinsip Kerja & Rangkaian
description: Pelajari cara thyristor bekerja sebagai sakelar yang dikendalikan secara elektronik: pemicuan gate, arus anode ke katode, dan SCR.
image: /component_thyristor.png

# Thyristor  
![Gambar thyristor](/component_thyristor.png)
Sakelar listrik khusus yang memerlukan "dorongan" kecil (arus singkat) untuk menyala dan mengalirkan arus besar. Setelah menyala, thyristor terus menghantarkan arus meskipun "dorongan" awalnya hilang, dan hanya padam ketika arus yang melewatinya terputus (dipaksa menjadi nol).  

## **Definisi:**  
Thyristor adalah komponen semikonduktor satu arah dengan tiga terminal (anode, katode, gate) yang bekerja sebagai sakelar yang dikendalikan secara elektronik dan dipicu oleh arus singkat pada gate. Setelah terpicu, thyristor menghantarkan arus besar dari anode ke katode dan tetap menghantar meskipun arus gate dihilangkan, sampai arus utama terputus atau dibalik.  

### **Mari kita uraikan lebih jauh:**  

### **Struktur:**  
Thyristor terdiri dari empat lapisan bahan semikonduktor yang didoping bergantian tipe P dan N (PNPN), membentuk tiga sambungan (junction).  

 ### **Terminal:**  
*Thyristor memiliki tiga terminal utama:*  
- **Anode (A):** Tempat masuknya arus positif.  
- **Katode (K):** Tempat keluarnya arus (sisi negatif).  
- **Gate (G):** Elektrode kontrol yang memulai konduksi.  

 ## **Cara Kerja:**  
- **Keadaan memblokir (OFF):** Selama tidak ada arus yang diberikan ke gate (atau jika tegangan anode-katode terlalu rendah), thyristor tidak menghantarkan arus. Perilakunya seperti sakelar terbuka.  
- **Pemicuan (menyala):** Dengan memberikan arus positif singkat ke gate terhadap katode, thyristor "terpicu". Sambungan internalnya terbias sedemikian rupa sehingga arus besar dapat mengalir dari anode ke katode.  
- **Keadaan menghantar (ON):** Setelah terpicu, thyristor tetap menghantar meskipun arus gate dihilangkan. Perilakunya seperti sakelar tertutup. Arus terus mengalir selama tegangan positif antara anode dan katode dipertahankan dan arusnya tidak terputus.  
- **Pemadaman:** Untuk memadamkan thyristor dan mengembalikannya ke keadaan memblokir, arus anode-katode harus diturunkan di bawah nilai tertentu (disebut arus holding) atau tegangan anode-katode harus dibalik.  

### **Poin Penting untuk Diingat:**  
- **Satu arah:** Arus hanya dapat mengalir ke satu arah, dari anode ke katode.  
- **Dikendalikan arus:** Penyalaan dimulai oleh arus gate.  
- **Mempertahankan diri:** Setelah menyala, thyristor tetap menyala selama arus utama tidak terputus.  

**Singkatnya,** bayangkan sebuah gerbang yang tertutup sampai menerima dorongan kecil untuk membuka. Setelah terbuka, gerbang tetap terbuka meskipun dorongannya hilang, dan baru menutup bila aliran orang yang melewatinya benar-benar berhenti.  

*Thyristor banyak digunakan dalam aplikasi pengendalian daya, seperti:*  
- Dimmer lampu  
- Pengatur motor  
- Catu daya  
- Sistem penyearah AC  

---
### *Lihat komponen lainnya:*
- [Resistor.](/component/resistance)
- [Kapasitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Dioda.](/component/diode)
- [Induktor.](/component/inductor)
- [Optocoupler.](/component/optoCoupler)
- [Regulator.](/component/regulator)
- [Sensor efek Hall.](/component/hallSensor)
- [DIAC-TRIAC.](/component/diac)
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

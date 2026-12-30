title: Regulator Tegangan Linear: Seri 78XX, LM317 & LDO
description: Semua tentang regulator tegangan linear: cara menjaga tegangan keluaran tetap stabil meskipun tegangan masukan atau arus beban berubah.
image: /component_all_regulator.png

# Regulator Linear  

Regulator linear adalah rangkaian elektronika yang menjaga tegangan keluaran tetap konstan meskipun tegangan masukan, arus beban, atau suhu berubah. Regulator ini membuang kelebihan tegangan sebagai panas; disebut "linear" karena transistor pengaturnya bekerja di daerah linear, bukan sebagai sakelar.  

Singkatnya, komponen ini menerima tegangan masukan yang berubah-ubah dan menghasilkan tegangan keluaran yang stabil dengan nilai yang telah ditentukan.  
![Gambar jenis-jenis regulator linear](/componentOpen/types_of_regulators.png)

## **Skema Regulator Tegangan Variabel dengan LM317:**  

![Skema regulator linear](/componentOpen/schematics_regulator.png)
![Skema regulator 7805](/componentOpen/7805_schematic.png)

### **Poin Penting:**  

- **Tegangan keluaran konstan:** Ini fungsi utamanya. Regulator memastikan perangkat yang dicatu menerima tegangan stabil yang dibutuhkan agar bekerja dengan baik.  
- **Disipasi panas:** Kelebihan tegangan (selisih antara tegangan masukan dan keluaran) dikalikan arus beban dibuang sebagai panas. Inilah keterbatasan utama regulator linear, karena menurunkan efisiensi dan sering memerlukan heatsink.  
- **Sederhana dan berderau rendah:** Regulator linear umumnya mudah diterapkan dan menghasilkan tegangan keluaran dengan derau elektronik yang sangat kecil.  

### **Contoh Regulator Linear yang Umum:**  

1. **LDO (Low Dropout Regulator):**  
   - Jenis regulator linear yang dioptimalkan untuk bekerja dengan selisih tegangan masukan dan keluaran yang kecil ("tegangan dropout").  
   - Lebih efisien daripada regulator linear standar bila tegangan masukan hanya sedikit lebih tinggi dari tegangan keluaran yang diinginkan.  
   - Banyak dipakai pada aplikasi bertenaga baterai.  

2. **LM317:**  
   - Regulator tegangan linear yang dapat diatur.  
   - Tegangan keluarannya dapat ditentukan dengan dua resistor eksternal.  
   - Mampu memberikan rentang tegangan keluaran yang lebar dan arus keluaran yang memadai.  

3. **Seri 78xx:**  
   - Regulator tegangan linear positif dengan nilai tetap.  
   - "xx" menunjukkan tegangan keluaran tetapnya (misalnya 7805 menghasilkan +5V, 7812 menghasilkan +12V).  
   - Mudah digunakan dan banyak tersedia untuk memperoleh tegangan positif yang teregulasi.  
   - Pasangannya, **seri 79xx**, menghasilkan tegangan negatif yang teregulasi (misalnya 7905 untuk -5V).  

---
### *Lihat komponen lainnya:*
- [Resistor.](/component/resistance)
- [Kapasitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Induktor.](/component/inductor)
- [Optocoupler.](/component/optoCoupler)
- [Dioda.](/component/diode)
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

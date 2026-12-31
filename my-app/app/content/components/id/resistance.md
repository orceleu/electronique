title: Apa Itu Resistor? Resistansi, Jenis & Kode Warna
description: Pelajari konsep resistansi listrik, cara resistor membatasi arus, dan penerapannya pada Hukum Ohm dalam rangkaian elektronika.
image: /component_all_resistance.png

# Konsep Resistansi
Resistansi (hambatan) adalah perlawanan suatu rangkaian terhadap aliran arus listrik. Resistansi membatasi aliran arus: makin tinggi resistansi, makin sulit arus (diukur dalam ampere, A) mengalir. Prinsip ini digambarkan dengan sempurna oleh Hukum Ohm (V = R × I). Konsepnya dapat dipahami sebagai berikut: makin besar resistansi (R), makin tinggi tegangan (V) yang diperlukan untuk mengalirkan arus (I) tertentu.
  ![Gambar sederhana tentang volt, ampere, dan ohm](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
Sederhananya, resistor adalah komponen elektronika yang membatasi aliran arus listrik.
Pada rangkaian di bawah ini terlihat bahwa makin tinggi resistansi, makin sulit arus lewat, sehingga LED makin redup. Tanpa resistor, LED akan langsung terbakar.

 ![Resistansi adalah perlawanan suatu rangkaian terhadap aliran arus listrik.](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Catatan: resistor tidak memiliki polaritas.**
Ada berbagai jenis resistor dengan bentuk dan fungsi yang berbeda. Perhatikan jenis-jenisnya beserta simbolnya:
 ![Berbagai jenis resistor](/componentOpen/resistance_type_img.png)
## Resistor Tetap.
Resistor tetap adalah komponen elektronika pasif yang nilai resistansinya konstan dan tidak dapat diubah. Resistor ini dirancang untuk memberikan perlawanan yang tepat terhadap aliran arus listrik dalam rangkaian, sehingga membatasi aliran elektron sesuai Hukum Ohm (V = R × I). Resistor tetap umum dipakai untuk mengatur arus, membagi tegangan, atau melindungi komponen elektronika lain.
Karakteristik utama:
- *1. Nilai tetap:* Resistansi ditentukan saat pembuatan dan tidak berubah.  
- *2. Presisi:* Sering ditandai dengan kode warna atau angka yang menunjukkan resistansinya dalam ohm (Ω).  

- *3. Aplikasi:* Digunakan di hampir semua rangkaian elektronika, dari peralatan rumah tangga hingga sistem industri.  
Resistor tetap terdiri dari beberapa jenis, masing-masing dengan karakteristik khusus untuk aplikasi tertentu.
**Berikut jenis-jenis utamanya:**  
- *3, 4, 5, 6 gelang*  
- *Keramik*  
- *SMD (Surface Mount Device), dll.*  

Seri resistor E6, E12, E24, E48, E96, dan E192 termasuk seri nilai standar yang ditetapkan oleh standar IEC 60063. Seri ini berisi nilai resistansi baku yang tersebar secara logaritmik untuk mencakup suatu rentang nilai dengan presisi tertentu. Berikut penjelasan setiap seri:  
### Seri E6.  
- *Presisi:* ±20%  
- *Jumlah nilai per dekade:* 6  
- *Nilai:* 1.0, 1.5, 2.2, 3.3, 4.7, 6.8  
- *Penggunaan:* Aplikasi umum yang tidak memerlukan presisi tinggi.  

### Seri E12.  
- *Presisi:* ±10%  
- *Jumlah nilai per dekade:* 12  
- *Nilai:* 1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2  
- *Penggunaan:* Rangkaian umum yang cukup dengan presisi sedang.  

### Seri E24.  
- *Presisi:* ±5%.  
- *Jumlah nilai per dekade:* 24  
### Seri E48.  
- *Presisi:* ±2%.  
### Seri E96  
- *Presisi:* ±1%.  
### Seri E192  
- *Presisi:* ±0.5%, ±0.25%, atau lebih baik  

 **4. Tabel Kode Warna Resistor:**  
*Anda dapat menghitung nilainya dengan mudah memakai kalkulator kami.*

 [Buka kalkulator kode warna (cari kode warna).](/calc/resistance-to-color)

 atau

 [Buka kalkulator kode warna (cari nilai).](/calc/resistor-code)
  ![Tabel kode warna resistor 4 gelang](/Resistor_4_band_Table.png)

 ![Tabel kode warna resistor 4, 5, dan 6 gelang](/resistor_4_5_6_bands.png)

### Resistor Keramik dan Resistor Kawat (Wirewound):
Resistor keramik dan resistor kawat mampu membuang lebih banyak panas. Nilai resistansinya biasanya tercetak langsung pada badannya.



### Resistor SMD:
Resistor SMD (Surface Mount Device) adalah komponen elektronika yang dirancang untuk dipasang langsung di permukaan papan sirkuit cetak (PCB) tanpa lubang tembus. Resistor SMD banyak dipakai dalam elektronika modern karena ukurannya kecil, mudah dirakit secara otomatis, dan kinerjanya baik.  



### *Rumus Hubungan Seri dan Paralel:*
- **Hubungan seri:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Hubungan paralel:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...





## Resistor Variabel:

Jenis-jenisnya meliputi:  

**Potensiometer:**
Potensiometer adalah komponen elektronika untuk mengatur resistansi secara variabel. Sering dipakai untuk mengatur parameter seperti volume audio, kecerahan layar, atau kecepatan motor.  

**Termistor:**
Termistor adalah komponen elektronika yang resistansinya berubah terhadap suhu. Digunakan untuk mengukur, mengendalikan, atau mengompensasi perubahan suhu dalam berbagai sistem.  

**Fotoresistor (LDR):**
Fotoresistor, juga disebut LDR (Light Dependent Resistor) atau sel fotokonduktif, adalah komponen elektronika yang resistansinya berubah menurut intensitas cahaya. Umum dipakai untuk mendeteksi cahaya dan sering dipasang pada sistem pengatur lampu otomatis.  


**MOV (Metal Oxide Varistor):**
MOV (Metal Oxide Varistor) adalah komponen elektronika untuk melindungi rangkaian dari lonjakan tegangan sesaat. MOV bekerja sebagai "penangkal petir" bagi peralatan elektronika dengan menyerap lonjakan tegangan dan mencegah kerusakan komponen peka. Berikut penjelasan rinci tentang cara kerja, karakteristik, dan aplikasinya.  

*Cara kerja:*
MOV adalah komponen nonlinear yang resistansinya berubah menurut tegangan yang diberikan:  
- *Pada kondisi normal:* Resistansi MOV sangat tinggi dan hanya arus yang sangat kecil yang lewat.  
- *Saat terjadi lonjakan tegangan:* Ketika tegangan melampaui ambang tertentu (disebut tegangan breakdown), resistansi MOV turun tajam, sehingga arus dapat lewat dan energi lonjakan dibuang.  

Setelah lonjakan berlalu, MOV kembali ke keadaan semula, asalkan lonjakan tidak melampaui batas kemampuannya.

### *Lihat komponen lainnya:*
- [Kapasitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Dioda.](/component/diode)
- [Thyristor.](/component/thyristor)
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

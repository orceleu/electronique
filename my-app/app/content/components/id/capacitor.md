title: Apa Itu Kapasitor? Jenis, Fungsi & Simbolnya
description: Pahami cara kapasitor menyimpan energi listrik dalam medan listrik. Pelajari berbagai jenis kapasitor, bahan dielektrik, dan simbol skemanya.
image: /component_all_capacitor.png

# Kapasitor

Kapasitor adalah komponen elektronika pasif yang digunakan untuk menyimpan energi listrik dalam medan listrik. Kapasitor berperan sebagai penampung muatan listrik dan terdiri dari dua pelat konduktif (disebut elektrode) yang dipisahkan oleh bahan isolator (disebut dielektrik). Ketika tegangan diberikan pada kedua pelat, muatan listrik yang berlawanan terkumpul di masing-masing pelat dan menciptakan medan listrik.  

Ada berbagai jenis kapasitor dengan susunan dan cara kerja yang berbeda. Perhatikan jenis-jenisnya beserta simbolnya.  
![Berbagai jenis kapasitor dengan susunan dan cara kerja yang berbeda.](/componentOpen/types_of_capacitors.png)

**Cara kerja:**  
*Pengisian:* Ketika tegangan diberikan, elektron terkumpul pada satu pelat sehingga bermuatan negatif, sedangkan pelat lainnya kehilangan elektron sehingga bermuatan positif.  
*Pengosongan:* Ketika sumber tegangan dilepas, kapasitor dapat melepaskan energi yang tersimpan.  

## Karakteristik Utama:
*Kapasitansi (C):* Diukur dalam farad (F), menunjukkan jumlah muatan yang dapat disimpan kapasitor pada tegangan tertentu. Kapasitansi bergantung pada luas permukaan pelat, jarak antarpelat, dan sifat dielektriknya.  
*Tegangan nominal:* Tegangan maksimum yang dapat ditahan kapasitor tanpa risiko breakdown (kegagalan dielektrik).  

**Aplikasi:**  
- **Penyaringan (filter):** Pada catu daya, untuk meratakan tegangan.  
- **Penyimpanan energi:** Pada rangkaian elektronika, untuk menyediakan daya sesaat.  
- **Kopling & dekopling:** Untuk menahan arus searah (DC) sambil melewatkan arus bolak-balik (AC).  
- **Pewaktuan:** Pada rangkaian pewaktu (seperti osilator).  

## Jenis-Jenis Kapasitor

## Berpolaritas:

### **Kapasitor Elektrolit (Elko)**
![Kapasitor elektrolit adalah jenis kapasitor berpolaritas yang menggunakan elektrolit](/componentOpen/electrolytic_cap.png)

Kapasitor elektrolit adalah jenis kapasitor berpolaritas yang menggunakan elektrolit (cair atau padat) sebagai salah satu elektrodenya untuk mencapai kapasitansi besar dalam ukuran yang ringkas. Ini salah satu kapasitor yang paling banyak dipakai dalam elektronika, terutama pada rangkaian yang membutuhkan nilai kapasitansi besar. Kapasitansinya tinggi (dari mikrofarad (µF) hingga farad (F)), tetapi tegangan nominalnya terbatas.  

*Aplikasi:*  
 *Filter catu daya:* Untuk meratakan tegangan DC setelah penyearahan (misalnya C1).
 ![Skema filter catu daya: meratakan tegangan DC setelah penyearahan](/componentOpen/diodebridge.png)
 *Kopling AC:* Pada rangkaian audio, untuk menahan DC sambil melewatkan sinyal AC.  
 *Penyimpanan energi:* Pada rangkaian yang memerlukan kapasitansi besar.  

**Perhatian:**  
*Polaritas terbalik:* Memasang dengan polaritas terbalik dapat merusak kapasitor secara parah, menyebabkan kebocoran elektrolit, atau bahkan ledakan.  
*Umur pakai:* Umur kapasitor elektrolit terbatas, terutama jika terkena suhu tinggi.  

---  

## Nonpolar:  

### **1. Kapasitor Keramik**


  - Dielektriknya terbuat dari keramik, bahan yang tidak menghantarkan listrik.  
  - Biasanya kecil dan murah.
  
**Karakteristik:**

  - *Nonpolar:* Dapat dipasang dengan arah mana pun.  
  - *Kapasitansi rendah:* Umumnya dalam kisaran pikofarad (pF) hingga mikrofarad (µF).  
  - *Kinerja frekuensi tinggi:* Sangat baik untuk frekuensi tinggi karena induktansinya rendah.  
  - *Stabilitas suhu:* Sangat baik pada tipe C0G/NP0, tetapi jauh lebih rendah pada tipe berkapasitansi tinggi (X7R, Y5V).
  
 **Aplikasi:**  
  - Dekopling pada rangkaian digital.  
  - Filter frekuensi tinggi.  
  - Rangkaian RF (frekuensi radio).  
*Kekurangan:*
  - Kapasitansi rendah dibandingkan kapasitor elektrolit.  
  - Pada tipe berkapasitansi tinggi, kapasitansi turun saat tegangan DC naik, dan efek piezoelektrik dapat menimbulkan derau.  

---  

### **2. Kapasitor Film**

*Deskripsi:*
   Dielektriknya berupa film plastik (poliester, polipropilena, polikarbonat, dll.).  
   Elektrodenya sering berupa logam yang dilapiskan pada film.  
*Karakteristik:*  
  - Nonpolar: Dapat digunakan pada rangkaian AC maupun DC.  
  - Kapasitansi sedang: Dari nanofarad (nF) hingga mikrofarad (µF).  
  - Rugi-rugi rendah: Stabilitas sangat baik dan disipasi energi rendah.  
  - Umur panjang: Sangat andal dan tahan lama.  
 **Aplikasi:**  
  - Filter audio (kualitas suara tinggi).  
  - Kopling dan dekopling pada rangkaian analog.  
  - Rangkaian daya (polipropilena untuk tegangan tinggi).  
 **Kekurangan:**  
  - Lebih besar daripada kapasitor keramik untuk nilai kapasitansi yang setara.  
  - Lebih mahal daripada kapasitor keramik.  

---  

### **3. Kapasitor Variabel (Varco)**  
- **Deskripsi:**  
  - Kapasitansinya dapat diatur, baik secara manual maupun elektronik.  
  - Sering terdiri dari pelat logam yang dapat bergerak (rotor) dan pelat tetap (stator), dipisahkan oleh dielektrik (udara, keramik, dll.).  
- **Karakteristik:**  
  - Kapasitansi dapat diatur: Berubah sesuai posisi pelat.  
  - Rentang kapasitansi: Umumnya dari beberapa pikofarad (pF) hingga beberapa ratus pF.  
  - Nonpolar: Dapat digunakan pada rangkaian AC maupun DC.  
- **Aplikasi:**  
  - Penalaan frekuensi pada radio (radio kristal atau radio transistor lama).  
  - Rangkaian penala RF dalam elektronika.  
- **Kekurangan:**  
  - Rapuh secara mekanis (untuk model manual).  
  - Kapasitansi terbatas dibandingkan jenis lain.  

---  

### **Membaca Nilai Kapasitor**

**Kapasitor keramik:**
 ![Cara membaca nilai kapasitor keramik](/componentOpen/capacitor_decodage.png)
Membaca nilai → gunakan **kalkulator**.
### *Lihat komponen lainnya:*
- [Resistor.](/component/resistance)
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

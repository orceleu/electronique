title: Apa Itu Transistor & Cara Kerjanya? BJT dan FET
description: Pelajari dasar-dasar transistor: BJT, FET, perbedaan NPN dan PNP, serta cara transistor memperkuat atau mensakelar sinyal listrik.
image: /component_all_transistor.png

# Transistor  

Transistor adalah komponen elektronika mendasar yang berperan penting dalam penguatan dan pensakelaran sinyal listrik. Transistor dipakai luas pada banyak perangkat elektronika seperti komputer, televisi, ponsel, radio, dll. (sebuah prosesor dapat berisi miliaran transistor berukuran nanometer). Transistor bipolar tersusun dari tiga lapisan bahan semikonduktor: tipe N (negatif), tipe P (positif), dan kembali tipe N (negatif), atau sebaliknya, sehingga membentuk dua sambungan PN. Transistor dapat dibagi menjadi dua jenis utama: **transistor sambungan bipolar (BJT)** dan **transistor efek medan (FET)**.  

Lihat gambar dan simbolnya di bawah ini:  

---
   ![Gambar simbol dan jenis transistor.](/componentOpen/transistors_types.png)

## **Bipolar (BJT - Bipolar Junction Transistor)**  
Transistor bipolar adalah komponen elektronika dengan tiga terminal (emiter, basis, kolektor) yang terdiri dari tiga lapisan semikonduktor yang didoping (NPN atau PNP). Transistor ini berfungsi sebagai sakelar atau penguat arus: arus kecil pada **basis** mengendalikan arus yang lebih besar antara **emiter** dan **kolektor**. Ada dua jenis utama, **NPN** dan **PNP**, yang berbeda dalam polaritas tegangan dan arah arus.  

### **Konsep Gain (Penguatan)**  
Gain adalah kemampuan transistor memperkuat sinyal listrik, baik arus, tegangan, maupun daya. Ini parameter mendasar yang menunjukkan seberapa besar transistor menaikkan amplitudo (tinggi/tegangan) suatu sinyal.  

Ada dua jenis gain utama pada transistor bipolar, yang umum digunakan dalam **konfigurasi common-emitter**, yaitu susunan paling lazim untuk penguatan:  

1. **Gain arus (β atau hFE)**  
   - Rasio antara **arus kolektor (Ic)**, yaitu arus keluaran, dan **arus basis (Ib)**, yaitu arus masukan.  
   - Menunjukkan berapa kali transistor memperkuat arus yang masuk ke basis untuk menghasilkan arus lebih besar di kolektor.  
   - Nilai β umumnya berkisar antara **50 dan 300** untuk transistor sinyal kecil, tetapi bisa berbeda untuk transistor daya atau konfigurasi khusus seperti pasangan Darlington.  
   - **Rumus:** β = Ic / Ib  

2. **Gain tegangan (Av)**  
   - Dalam rangkaian penguat dengan transistor bipolar, gain tegangan adalah rasio antara **tegangan keluaran (di kolektor)** dan **tegangan masukan (di basis)**.  
   - Nilai gain ini bergantung pada konfigurasi rangkaian (resistor yang dipakai, dll.) dan karakteristik transistor.  

Singkatnya, **gain** transistor bipolar adalah faktor yang menunjukkan berapa kali sinyal masukan dilipatgandakan menjadi sinyal keluaran. Gain tinggi berarti penguatan lebih besar. Parameter ini sangat penting untuk menentukan kinerja rangkaian penguat berbasis transistor bipolar. Perlu dicatat bahwa gain transistor tidak konstan dan dapat berubah menurut arus kolektor, tegangan kolektor-emiter, suhu, dan frekuensi sinyal.  

---  
![Gambar perbandingan transistor FET dan BJT](/componentOpen/fet_vs_bjt.png)

## **Efek Medan (FET - Field-Effect Transistor)**  
Transistor efek medan adalah komponen elektronika dengan tiga terminal (**source, drain, gate**) yang arusnya antara source dan drain dikendalikan oleh **medan listrik** yang diberikan pada gate. Berbeda dari transistor bipolar yang dikendalikan arus, FET **dikendalikan tegangan**, sehingga impedansi masukannya sangat tinggi. Ada dua jenis utama: **JFET (Junction FET)** dan **MOSFET (Metal-Oxide-Semiconductor FET)**, masing-masing dengan subkategori (kanal N atau kanal P, mode enhancement atau depletion untuk MOSFET). Singkatnya, FET adalah sakelar atau penguat yang dikendalikan tegangan.  

### **1. JFET (Junction Field-Effect Transistor)**  
JFET adalah jenis transistor efek medan yang konduksinya antara source dan drain dikendalikan oleh tegangan pada gate.  

**Poin penting:**  
- **Bekerja dengan medan listrik:** Berbeda dari transistor bipolar yang dikendalikan arus, JFET memakai medan listrik untuk mengatur lebar kanal konduktif antara source dan drain.  
- **Sambungan PN:** Gate dibentuk oleh sambungan PN dengan kanal konduktif. Memberi tegangan mundur pada sambungan ini menciptakan daerah deplesi yang menyempitkan kanal, sehingga arus antara source dan drain berkurang.  
- **Kendali tegangan:** Perubahan kecil pada tegangan gate dapat menyebabkan perubahan besar pada arus drain-source.  
- **Impedansi masukan tinggi:** Karena sambungan PN dibias mundur, impedansi masukan gate JFET sangat tinggi, artinya hampir tidak menarik arus dari rangkaian kontrol.  
- **Dua jenis:** JFET kanal N dan kanal P, tergantung tipe semikonduktor yang dipakai untuk kanal konduktif.  
- **Aplikasi:** Digunakan pada penguat, sakelar, dan rangkaian berimpedansi masukan tinggi.  

### **2. MOSFET (Metal-Oxide-Semiconductor FET)**  
MOSFET adalah jenis transistor efek medan lain, tetapi berbeda dari JFET dalam cara gate mengendalikan arus.  

**Poin penting:**  
- **Gate terisolasi:** Ciri khas MOSFET adalah gate-nya diisolasi dari kanal konduktif oleh lapisan oksida tipis (biasanya silikon dioksida, SiO₂). Dari susunan inilah berasal nama "Metal-Oxide-Semiconductor."  
- **Kendali medan listrik (tanpa arus gate):** Memberi tegangan pada gate menciptakan medan listrik melalui oksida. Medan ini menarik (atau menolak) pembawa muatan (elektron atau hole) di kanal di bawahnya, sehingga mengatur konduktivitasnya dan arus antara source dan drain. Berkat isolasi gate, arus gate praktis nol.  
- **Dua mode kerja:**  
  - **Mode enhancement:** Tidak ada kanal pada tegangan gate nol. Memberi tegangan gate yang sesuai menciptakan kanal konduktif. Ini jenis yang paling umum dipakai sebagai sakelar.  
  - **Mode depletion:** Kanal sudah ada pada tegangan gate nol. Memberi tegangan gate yang sesuai (berpolaritas berlawanan) mengurangi konduktivitas kanal dengan menolak pembawa muatan.  
- **Dua jenis kanal:** Seperti JFET, MOSFET tersedia dalam jenis **kanal N (NMOS)** dan **kanal P (PMOS)**, tergantung pembawa muatan mayoritas di kanalnya.  
- **Impedansi masukan luar biasa tinggi:** Isolasi oksida pada gate membuat impedansi masukan MOSFET lebih tinggi lagi daripada JFET, umumnya beberapa gigaohm.  
- **Aplikasi:** MOSFET ada di mana-mana dalam elektronika digital (mikroprosesor, memori), catu daya, penguatan, dan pensakelaran daya.  

### **FET Daya RF (LDMOS - Laterally Diffused MOSFET)**  
LDMOS adalah **MOSFET RF berdaya tinggi** khusus dengan **struktur lateral** untuk kemampuan tegangan yang lebih baik.  

**Poin penting:**  
- **Struktur lateral:** Berbeda dari MOSFET daya konvensional yang berstruktur vertikal, transistor LDMOS memiliki desain planar (lateral). Konfigurasi ini mengoptimalkan sebaran medan listrik dan meningkatkan ketahanan tegangan.  
- **Difusi ganda:** Kanal dibentuk melalui dua tahap difusi pengotor, sehingga panjang dan doping-nya dapat dikendalikan dengan presisi untuk mengoptimalkan kinerja RF dan tegangan breakdown.  
- **Aplikasi utama:** Penguat daya RF untuk base station seluler, radar, siaran radio/TV, pemanas RF/gelombang mikro industri, dan beberapa aplikasi audio berdaya tinggi.  

## **Hibrida (IGBT - Insulated Gate Bipolar Transistor)**  
IGBT adalah transistor hibrida yang menggabungkan **MOSFET (masukan)** dan **transistor bipolar (keluaran)**. IGBT dikendalikan oleh tegangan gate-emiter (seperti MOSFET), tetapi memiliki karakteristik konduksi (antara kolektor dan emiter) transistor bipolar.  

**Kelebihan:**  
- Daya penggerak gate rendah (seperti MOSFET).  
- Rugi konduksi lebih rendah (untuk ukuran chip yang sama) daripada MOSFET tegangan tinggi.  
- Dapat menangani tegangan jauh lebih tinggi daripada MOSFET.  

**Aplikasi:**  
- Elektronika daya (inverter, penggerak motor, kendaraan listrik).  

---  

### **Tabel Ringkasan**  

| **Jenis**      | **Metode Kendali** | **Fitur Utama**                      | **Aplikasi**                         |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Arus (basis)     | Gain arus tinggi, pensakelaran cepat | Penguat, rangkaian analog            |  
| **JFET**       | Tegangan (gate)   | Impedansi masukan tinggi, desain sederhana | Penguat berderau rendah, sakelar analog |  
| **MOSFET**     | Tegangan (gate)   | Impedansi masukan sangat tinggi, mudah diperkecil | Logika digital, elektronika daya |  
| **LDMOS**      | Tegangan (gate)   | Dioptimalkan untuk RF/daya tinggi    | Base station seluler, radar          |  
| **IGBT**       | Tegangan (gate)   | Efisiensi daya tinggi                | Penggerak motor, inverter, kendaraan listrik |  

### *Lihat komponen lainnya:*
- [Resistor.](/component/resistance)
- [Kapasitor.](/component/capacitor)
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

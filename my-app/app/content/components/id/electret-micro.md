title: Apa Itu Mikrofon Elektret? Cara Kerja & Jenisnya
description: Kenali mikrofon kondensor elektret. Pelajari bagaimana muatan elektrostatik bawaannya membuatnya ideal untuk ponsel dan perangkat portabel.
image: /component_micro.png

# Mikrofon Elektret

Mikrofon elektret adalah jenis mikrofon kondensor (kapasitif) yang menggunakan bahan elektret dengan muatan elektrostatik permanen. Berbeda dengan mikrofon kondensor tradisional yang memerlukan tegangan bias dari luar, mikrofon elektret sudah memiliki muatan ini di dalamnya, sehingga lebih sederhana, lebih kecil, dan sering kali lebih murah. Mikrofon ini dipakai sangat luas dalam beragam aplikasi, dari ponsel hingga sistem perekaman profesional.

*Berikut penjelasan rinci tentang mikrofon elektret:*

## 1. **Prinsip Kerja**
Mikrofon elektret bekerja berdasarkan perubahan kapasitansi sebuah kapasitor akibat gelombang suara. Mikrofon ini terdiri dari dua bagian utama yang membentuk kapasitor:

- **Diafragma:** Membran tipis (biasanya dari plastik Mylar atau Teflon) yang dilapisi bahan konduktif (sering berupa lapisan tipis emas atau aluminium). Diafragma ini adalah salah satu pelat kapasitor dan bergetar mengikuti gelombang suara yang datang.
- **Backplate (pelat belakang):** Pelat logam tetap yang menjadi pelat kapasitor lainnya. Salah satu dari kedua pelat ini (biasanya backplate, kadang diafragma) dibuat dengan bahan elektret.

## **Apa itu elektret?**  
Elektret adalah bahan dielektrik (isolator listrik) yang telah mengalami polarisasi listrik permanen. Polarisasi ini serupa dengan magnetisasi permanen pada magnet. Setelah dimuati, elektret mempertahankan muatan listrik internalnya dalam waktu yang sangat lama (puluhan bahkan ratusan tahun) tanpa memerlukan sumber daya dari luar. Bahan elektret yang umum mencakup polimer tertentu seperti Teflon FEP, polikarbonat, dan polipropilena, yang dimuati dengan medan listrik kuat saat produksi atau dengan penembakan elektron.

**Bagaimana suara diubah menjadi sinyal listrik:**
1. **Gelombang suara:** Perubahan tekanan udara akibat gelombang suara membuat diafragma mikrofon bergetar.
2. **Perubahan kapasitansi:** Jarak antara diafragma yang bergetar dan backplate yang tetap (elektret) berubah mengikuti getaran ini. Karena kapasitansi kapasitor berbanding terbalik dengan jarak antarpelatnya (C = εA/d, dengan C kapasitansi, ε permitivitas bahan di antara pelat, A luas pelat, dan d jarak antarpelat), kapasitansi kapasitor yang dibentuk oleh diafragma dan backplate berubah mengikuti gelombang suara.
3. **Perubahan tegangan (potensial):** Elektret, dengan muatan listrik permanennya, menjaga muatan kapasitor tetap konstan. Ketika kapasitansi berubah karena gerakan diafragma, tegangan (potensial) antara pelat kapasitor harus berubah (Q = CV, dengan Q muatan, C kapasitansi, dan V tegangan). Karena Q konstan (berkat elektret), perubahan C menyebabkan perubahan V.
4. **Penguatan oleh FET terintegrasi:** Perubahan tegangan yang dihasilkan kapasitor elektret sangat kecil dan impedansi keluarannya sangat tinggi. Agar sinyal ini dapat digunakan, sebagian besar mikrofon elektret memiliki transistor efek medan (FET) langsung di dalam rumah mikrofon. FET ini bekerja sebagai pengubah impedansi (buffer) yang mengubah impedansi tinggi kapasitor menjadi impedansi keluaran yang jauh lebih rendah, sehingga sinyal dapat dikirim lebih jauh tanpa rugi yang berarti. FET memerlukan catu daya luar yang kecil (biasanya antara 1.5 V dan 10 V) untuk bekerja. Catu daya ini sering disebut "tegangan bias", meskipun tidak digunakan untuk membias elektretnya sendiri.
5. **Sinyal keluaran:** Keluaran FET adalah sinyal tegangan bolak-balik yang mewakili perubahan tekanan suara yang ditangkap diafragma.

## 2. **Komponen Utama Mikrofon Elektret**
- **Kapsul elektret:** Inti dari mikrofon, berisi diafragma, backplate (dengan elektret), dan sering kali FET penyesuai impedansi. Ukurannya biasanya kecil (diameter beberapa milimeter).
- **Diafragma:** Membran bergetar yang dilapisi bahan konduktif.
- **Backplate (elektret):** Pelat tetap dari bahan elektret atau pelat logam yang dilapisi bahan elektret.
- **FET (transistor efek medan):** Pengubah impedansi yang terpasang di dalam kapsul atau sangat dekat dengannya. Memerlukan catu daya luar untuk bekerja.
- **Rumah (housing):** Melindungi komponen internal dan menjadi antarmuka mekanis untuk pemasangan.
- **Konektor keluaran:** Menghubungkan mikrofon ke preamplifier atau perangkat perekam lain. Konektor yang umum meliputi TRS (jack), XLR, dan konektor khusus untuk perangkat tertentu.

## 3. **Jenis-Jenis Mikrofon Elektret**
Mikrofon elektret dapat dikelompokkan menurut beberapa kriteria:

### **Jenis diafragma:**
  - *Mikrofon elektret foil:* Film elektret tipis sekaligus menjadi diafragma.
  - *Mikrofon elektret belakang (back electret):* Elektret menyatu dengan backplate. Ini jenis yang paling umum.
  - *Mikrofon elektret depan (front electret):* Elektret dilapiskan pada sisi dalam penutup depan kapsul, tanpa backplate terpisah.

### **Direktivitas (pola polar):** Seperti semua mikrofon, mikrofon elektret tersedia dengan berbagai direktivitas, yang menentukan kepekaannya terhadap suara dari berbagai arah:
  - *Omnidirectional:* Peka terhadap suara dari semua arah.
  - *Cardioid:* Lebih peka terhadap suara dari depan dan menolak suara dari belakang.
  - *Supercardioid dan hypercardioid:* Direktivitas lebih sempit daripada cardioid, dengan sedikit kepekaan di belakang.
  - *Bidirectional (angka 8):* Peka terhadap suara dari depan dan belakang, serta menolak suara dari samping.

### **Jenis keluaran:**
  - *Mikrofon dua kabel:* Memiliki dua kabel: satu untuk sinyal keluaran sekaligus daya FET, dan satu lagi untuk ground.
  - *Mikrofon tiga kabel:* Memiliki tiga kabel: satu untuk sinyal keluaran, satu untuk daya FET, dan satu ground terpisah.

## **Aplikasi:**
  - *Mikrofon ponsel dan perangkat portabel:* Kecil, ringan, dan hemat daya.
  - *Mikrofon headset dan earphone:* Sering berukuran mini dengan direktivitas cardioid untuk memisahkan suara pembicara dari derau sekitar.
  - *Mikrofon lavalier (clip-on):* Mikrofon kecil omnidirectional atau cardioid untuk wawancara dan presentasi.
  - *Mikrofon perekaman (amatir dan profesional):* Tersedia dengan berbagai direktivitas dan kualitas audio.
  - *Mikrofon untuk sistem pengawasan dan keamanan.*

### 4. **Kelebihan Mikrofon Elektret**
- **Sederhana dan ringkas:** Karena tidak memerlukan tegangan bias luar yang rumit, desainnya bisa sangat kecil.
- **Biaya lebih rendah:** Umumnya lebih murah diproduksi daripada mikrofon kondensor dengan bias luar.
- **Konsumsi daya rendah:** Penguat FET terintegrasi hanya mengonsumsi arus yang sangat kecil, sehingga ideal untuk perangkat portabel bertenaga baterai.
- **Sensitivitas dan respons frekuensi yang baik:** Untuk banyak aplikasi, sensitivitas dan respons frekuensinya sebanding dengan mikrofon kondensor tradisional.
- **Cukup tangguh:** Meskipun peka terhadap guncangan mekanis yang kuat, umumnya lebih tangguh daripada beberapa jenis mikrofon lain.

### 5. **Kekurangan Mikrofon Elektret**
- **Umur elektret:** Walaupun muatan elektret dirancang bertahan sangat lama, muatan ini dapat berkurang perlahan seiring waktu, terutama pada suhu dan kelembapan ekstrem, sehingga sensitivitasnya menurun.
- **Kualitas audio bervariasi:** Kualitas audio bisa sangat berbeda tergantung desain dan mutu komponennya. Model murah dapat memiliki derau lebih besar dan respons frekuensi kurang linear dibandingkan mikrofon kondensor studio berkualitas tinggi.
- **Perlu catu daya (untuk FET):** Kapsulnya sendiri tidak memerlukan bias, tetapi FET terintegrasi membutuhkan catu daya kecil.
- **Peka terhadap interferensi elektromagnetik (EMI):**
Rangkaian penguat terintegrasi dapat terganggu interferensi
 jika mikrofon tidak diberi pelindung (shield) yang baik.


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
- [Kristal kuarsa.](/component/quartz)
- [NE555 (IC timer).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC audio).](/component/tda2822)
- [LM386 (IC audio).](/component/lm386)
- [TDA3886 (IC audio).](/component/tda3886)
- [74HCxx (IC logika).](/component/serie74hcxx)

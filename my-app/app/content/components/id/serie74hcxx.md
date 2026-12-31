title: Seri 74HCxx: IC Gerbang Logika Digital & Fungsinya
description: Panduan keluarga High-speed CMOS 74HCxx. Pelajari fungsi logika, gerbang NAND, inverter, dan shift register untuk rangkaian digital.
image: /74hcxx.png

# 74HCXX

"Seri 74HCxx" adalah keluarga IC logika digital populer yang memakai teknologi High-speed CMOS (Complementary Metal-Oxide-Semiconductor). Keluarga ini termasuk dalam seri IC logika 7400 yang lebih besar, yang mencakup berbagai teknologi logika (TTL, LS, HCT, dll.). Tanda "xx" mewakili nomor yang menunjukkan fungsi logika IC tersebut (misalnya 74HC00 adalah empat gerbang NAND 2 masukan, 74HC04 adalah enam inverter, 74HC32 adalah empat gerbang OR 2 masukan, dll.).

### IC 74HCxx yang Umum

| Nomor IC | Fungsi |
|-----------|----------|
| 74HC00 | Empat gerbang NAND 2 masukan |
| 74HC02 | Empat gerbang NOR 2 masukan |
| 74HC04 | Enam inverter (gerbang NOT) |
| 74HC08 | Empat gerbang AND 2 masukan |
| 74HC32 | Empat gerbang OR 2 masukan |
| 74HC74 | Dua flip-flop tipe D dengan preset dan clear |
| 74HC138 | Dekoder/demultiplexer 3 ke 8 jalur |
| 74HC139 | Dua dekoder/demultiplexer 2 ke 4 jalur |
| 74HC151 | Multiplexer 8 ke 1 |
| 74HC153 | Dua multiplexer 4 ke 1 |
| 74HC164 | Shift register 8-bit masukan serial/keluaran paralel |
| 74HC165 | Shift register 8-bit masukan paralel/keluaran serial |
| 74HC573 | Delapan latch transparan tipe D (3-state) |
| 74HC574 | Delapan flip-flop tipe D (3-state) |
| 74HC595 | Shift register 8-bit dengan register penyimpan keluaran (3-state) |

Tabel ini menampilkan beberapa IC seri 74HCxx yang paling sering dijumpai. Masih banyak IC lain dalam keluarga ini, dengan beragam fungsi logika untuk berbagai kebutuhan elektronika digital.

### Karakteristik Rinci Seri 74HCxx

## 1. Teknologi High-Speed CMOS (HCMOS)

| Karakteristik | Deskripsi |
|---------------|-------------|
| Konsumsi daya rendah | Konsumsi arus statis sangat rendah (ketika masukan tidak berubah keadaan), sehingga ideal untuk aplikasi bertenaga baterai |
| Kecepatan pensakelaran tinggi | "HC" berarti High-speed CMOS, dengan kecepatan sebanding TTL 74LS sambil mempertahankan keunggulan daya CMOS |
| Rentang tegangan catu lebar | Biasanya 2V hingga 6V, memberi keleluasaan desain lebih besar daripada TTL |
| Kekebalan derau tinggi | Lebih kebal terhadap derau daripada TTL karena ambang masukannya sebanding dengan tegangan catu |
| Impedansi masukan tinggi | Impedansi masukan yang sangat tinggi memungkinkan lebih banyak masukan dihubungkan ke satu keluaran (fan-out tinggi) |
| Kepekaan terhadap ESD | Lebih peka terhadap pelepasan muatan elektrostatik daripada TTL, sehingga perlu penanganan yang hati-hati |

## 2. Kompatibilitas dan Fungsi Logika

| Fitur | Deskripsi |
|---------|-------------|
| Fungsi logika standar | Mencakup gerbang dasar (AND, NAND, OR, NOR, XOR, NOT), flip-flop, pencacah, shift register, multiplexer, dekoder, buffer, dan transceiver bus |
| Kompatibilitas pin | Dirancang kompatibel pin dengan banyak IC TTL seri 74LS (tetapi perbedaan level tegangan harus diperhatikan) |
| Varian HCT | Seri 74HCTxx memiliki ambang masukan yang kompatibel dengan TTL sambil mempertahankan level keluaran CMOS |

## 3. Karakteristik Listrik Umum

| Parameter | Nilai |
|-----------|-------|
| Tegangan catu (VCC) | 2V hingga 6V (kinerja ditentukan pada 2V, 4.5V, dan 6V) |
| Arus catu statis (ICC) | Sangat rendah, biasanya beberapa mikroampere (µA) |
| Level tegangan masukan (VIL max) | Sekitar 0.3 × VCC (0.5V pada 2V, 1.35V pada 4.5V, 1.8V pada 6V) |
| Level tegangan masukan (VIH min) | Sekitar 0.7 × VCC (1.5V pada 2V, 3.15V pada 4.5V, 4.2V pada 6V) |
| Level tegangan keluaran (VOL max) | Sangat dekat dengan 0V pada arus keluaran rendah |
| Level tegangan keluaran (VOH min) | Sangat dekat dengan VCC pada arus keluaran rendah |
| Arus keluaran (IOH/IOL) | Kemampuan memasok/menyerap arus sedang (beberapa mA) |
| Tunda propagasi (tpd) | Biasanya sekitar sepuluh nanodetik (ns) pada 4.5V |

### 4. Aplikasi Umum
IC 74HCxx digunakan dalam beragam aplikasi elektronika digital, antara lain:
- Logika kontrol dan antarmuka
- Sistem digital berbasis mikrokontroler
- Otomasi dan robotika
- Instrumentasi elektronika
- Sistem embedded
- Proyek elektronika hobi dan pendidikan
- "Glue logic" untuk menghubungkan komponen sistem digital

### Ringkasan
Seri 74HCxx adalah keluarga IC logika CMOS berkecepatan tinggi dengan konsumsi daya rendah, kecepatan pensakelaran yang baik, rentang tegangan kerja yang lebar, dan kompatibilitas dengan banyak fungsi logika TTL.
 Seri ini menjadi solusi serbaguna untuk berbagai aplikasi digital.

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
- [TDA3886 (IC audio).](/component/tda3886)
- [LM386 (IC audio).](/component/lm386)

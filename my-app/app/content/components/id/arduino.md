title: Apa Itu Arduino? Panduan Mikrokontroler untuk Pemula
description: Mulai belajar papan Arduino. Lihat betapa mudahnya memprogram elektronika, menulis kode, dan membuat proyek mikrokontroler pertama Anda.
image: /arduino/components/board.png

# Apa Itu Arduino dan Bagaimana Cara Memulainya?

Arduino adalah papan mikrokontroler yang membuat pemrograman elektronika menjadi sangat mudah. Ini cara mudah untuk mulai mengenal mikrokontroler, dan sangat saya rekomendasikan karena Anda bisa langsung menulis kode dan membuat sesuatu sejak awal.

Anda bisa memakainya untuk membuat hal sederhana seperti LED berkedip, maupun hal yang canggih seperti robot yang terhubung ke internet. Dengan Arduino, Anda dapat membuat proyek elektronika yang keren tanpa harus mempelajari banyak teori. Dan itu menyenangkan!

Papan ini memiliki sejumlah input dan output yang dikendalikan oleh perintah sederhana yang Anda tulis dalam program di komputer.

![Gambar papan Arduino](/arduino/components/board.png)

## Untuk Apa Arduino Digunakan?

Arduino adalah papan dengan mikrokontroler yang dapat diprogram dengan mudah dari Arduino IDE.

Mikrokontroler adalah chip kecil dengan sejumlah pin input dan output. Anda dapat menulis kode, misalnya untuk mengatur sebuah output menjadi HIGH atau LOW. Jika Anda menghubungkan LED (Light-Emitting Diode) ke output tersebut, LED akan menyala atau padam, tergantung apakah output itu HIGH atau LOW.

Ini sangat menarik karena berarti Anda bisa mengendalikan benda di dunia nyata dengan kode!

Anda juga tidak terbatas pada LED berkedip. Anda bisa membuat remote control sendiri, menghubungkan radar untuk mendeteksi napas Anda, atau hampir apa pun yang dapat Anda bayangkan.

Perbedaan antara Arduino dan mikrokontroler polos adalah papan Arduino sudah dilengkapi komponen tambahan sehingga bisa langsung dicolokkan ke port USB komputer. Arduino juga hadir dengan perangkat lunak yang membuat penulisan dan pengunggahan kode sangat mudah.

Sebagai contoh, Anda bisa membuat osiloskop hanya dengan 7 baris kode.

Arduino dirancang agar sangat mudah digunakan, bahkan oleh orang tanpa latar belakang teknik. Namun, karena prototipe dapat dibuat dan dijalankan dengan cepat dan mudah, Arduino juga menjadi alat yang sangat berguna bagi para profesional.

## Dasar-Dasar Arduino

Untuk memprogram Arduino, Anda perlu menulis kode C++ di Arduino IDE, lalu mengompilasi dan mengunggahnya ke papan Arduino.

Struktur dasar kode yang Anda tulis dan unggah ke Arduino terlihat seperti ini:

![Gambar kode Arduino: struktur dasar](/arduino/components/codesimple.png)


Fungsi setup() berjalan satu kali setiap kali Arduino dinyalakan. Di sinilah Anda menyiapkan semua yang dibutuhkan program, misalnya pin mana yang menjadi input dan output.

Fungsi loop() dimulai setelah fungsi setup() selesai, lalu berjalan berulang-ulang sampai Anda mematikan daya Arduino.

![Gambar kode Arduino di IDE](/arduino/components/ide.png)

## *Input dan Output*

Input dan output adalah pin pada Arduino yang dapat Anda gunakan untuk memasukkan informasi ke Arduino (input) atau membuat sesuatu terjadi di luar Arduino (output).

Misalnya, jika Anda menghubungkan LED ke sebuah output, Anda dapat menyalakan dan memadamkannya dengan perintah digitalWrite() di dalam kode program:

![Gambar kode Arduino untuk mengendalikan LED](/arduino/components/initializeide.png)

![Gambar papan Arduino dengan LED](/arduino/components/board2.png)

Anda juga bisa menghubungkan benda lain: buzzer untuk menghasilkan suara, atau motor untuk menggerakkan sesuatu. Artinya, Arduino dapat “melakukan sesuatu” di dunia nyata.

Input digunakan untuk memperoleh informasi tentang apa yang terjadi di dunia nyata. Misalnya, Anda dapat memeriksa apakah tombol ditekan dengan perintah digitalRead(). Atau Anda dapat memeriksa suhu ruangan dengan menghubungkan sensor suhu dan memakai perintah analogRead().

Dengan menggabungkan input, output, dan beberapa perintah logika dasar, Anda dapat membuat berbagai hal berjalan otomatis. Contohnya, sinar laser yang mendeteksi orang melewati pintu lalu membunyikan “ding-dong” untuk memberi tahu penjaga toko bahwa ada pelanggan masuk.

## Ringkasan Papan-Papan Arduino

![Jenis papan Arduino yang umum](/arduino/components/component_type_arduino.png)

Ada banyak papan Arduino yang tersedia. Saat artikel ini ditulis, toko resmi Arduino menawarkan 52 papan berbeda. Saya biasanya menyarankan untuk mulai belajar dengan papan UNO atau Leonardo. Keduanya kurang lebih setara, tetapi Leonardo memiliki beberapa fitur USB tambahan.

Jika Anda punya kebutuhan khusus, seperti banyak input/output, WiFi, daya pemrosesan lebih besar, atau papan berukuran kecil, berikut ringkasan jenis papan Arduino yang utama:

### **Arduino UNO**

Ini adalah papan Arduino “klasik” yang dipakai kebanyakan orang saat memulai. Bentuknya mudah digunakan, dan Anda bisa dengan mudah menarik kabel jumper ke breadboard untuk menghubungkan komponen.

Papan ini memiliki 14 pin input/output digital (6 di antaranya dapat dipakai sebagai output PWM), 6 input analog, koneksi USB, dan jack daya.

UNO berbasis mikrokontroler ATmega328P yang tidak memiliki komunikasi USB bawaan. Sebagai gantinya, papan ini memakai prosesor kedua untuk komunikasi USB-ke-serial, yang menghubungkan mikrokontroler ke port USB komputer.


![Gambar papan Arduino UNO](/arduino/components/board.png)

### **Arduino Leonardo**

Arduino Leonardo tampak seperti UNO dan mirip dalam banyak hal. Namun, karena berbasis ATmega32u4, papan ini unggul dengan komunikasi USB bawaan. Leonardo dapat meniru periferal komputer seperti mouse dan keyboard, sehingga sangat berguna untuk proyek yang berinteraksi langsung dengan komputer.

### **Arduino Micro**

Papan Micro pada dasarnya adalah versi kecil dari Leonardo. Jika Anda membutuhkan papan dengan fungsi USB yang tidak memakan banyak tempat, inilah pilihannya. Ukurannya yang kecil membuatnya ideal untuk proyek dengan ruang terbatas.

### **Arduino Nano**

*Papan Nano pada dasarnya adalah versi kecil dari UNO.*

Seperti Micro, papan ini dirancang agar pas di breadboard dan memiliki dua baris pin yang sesuai dengan jarak lubang breadboard standar. Dengan begitu, Anda mudah membuat prototipe tanpa perlu menyolder.

### **Arduino Mega**

Jika Anda membutuhkan lebih banyak pin input dan output, pilihlah Arduino Mega. Papan ini berbasis mikrokontroler ATmega2560 dan dirancang untuk proyek yang memerlukan lebih banyak jalur I/O, memori sketch, dan RAM.

Papan ini memiliki 54 pin input/output digital (15 di antaranya dapat dipakai sebagai output PWM), 16 input analog, 4 UART (port serial perangkat keras), koneksi USB, dan jack daya.

Mega sangat cocok untuk proyek kompleks yang memerlukan banyak sensor, data dalam jumlah besar, atau keduanya. Contohnya robotika, instalasi LED besar, atau pencatatan data yang terperinci.

### **Arduino Due**

Arduino Due berbasis prosesor ARM 32-bit. Jumlah pin input/output digitalnya sama dengan Arduino Mega, tetapi jauh lebih bertenaga.

Papan ini memiliki 54 pin input/output digital (12 di antaranya dapat dipakai sebagai output PWM), 12 input analog, 4 UART (port serial perangkat keras), clock 84 MHz, koneksi yang mendukung USB OTG, 2 DAC (digital ke analog), 2 TWI, jack daya, header SPI, dan header JTAG.

Due sangat tepat untuk aplikasi berat yang memerlukan pemrosesan cepat, komputasi kompleks, atau pengukuran analog presisi tinggi.

### **Arduino Giga**

Arduino GIGA R1 WiFi adalah papan baru yang ukurannya kurang lebih sama dengan Mega dan Due, tetapi dengan beberapa fitur istimewa.

Papan ini memiliki Wi-Fi dan Bluetooth, sehingga mudah dihubungkan ke perangkat lain atau ke internet.

Papan ini juga memiliki dua inti mikrokontroler, bukan satu. Yang satu berjalan pada 480 MHz dan yang lain pada 240 MHz, dan keduanya dapat saling berkomunikasi. Artinya, Anda dapat memakai dua bahasa pemrograman, Arduino dan MicroPython, pada saat yang sama.

Ada pula beberapa jenis konektor tambahan yang memudahkan pembuatan proyek: konektor USB-A, jack 3.5mm (seperti untuk headphone), konektor USB-C, konektor JTAG, dan konektor kamera.


### **Arduino Mkr**

Keluarga MKR adalah kumpulan papan dan modul yang bisa dipadukan untuk membuat proyek keren tanpa kabel tambahan. Setiap papan (kecuali MKR Zero) dilengkapi modul radio khusus untuk terhubung melalui Wi-Fi, Bluetooth, LoRa, Sigfox, atau NB-IoT.

### **Arduino Portenta**

Arduino Portenta adalah papan yang dirancang untuk tugas berat.

Papan ini cocok untuk keperluan industri, komputasi kompleks, dan menjalankan robot. Papan utamanya, Portenta H7, memiliki prosesor dual-core yang mampu menangani tugas berat dengan sangat baik.

Papan ini memiliki Wi-Fi dan Bluetooth, dan beberapa versi bahkan dapat terhubung ke jaringan seluler.

### Tutorial Arduino Lainnya

- [Dasar-dasar pemrograman Arduino](/component/arduino)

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

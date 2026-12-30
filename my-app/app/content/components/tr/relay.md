title: Röle Nedir? Nasıl Çalışır? Çeşitleri ve Kontakları
description: Elektromekanik ve elektronik röleleri keşfedin. Düşük gerilimli bir kontrol devresinin yüksek güçlü cihazları nasıl güvenle anahtarlayabildiğini öğrenin.
image: /component_relais.png

# Röle  
Röle, yüksek güçlü (veya yüksek gerilimli) bir devrenin düşük güçlü (veya düşük gerilimli) bir kontrol devresiyle kontrol edilmesini sağlayan elektromekanik veya elektronik bir anahtardır. Başka bir deyişle aracı görevi görür ve küçük bir akımın çok daha büyük bir akımı kontrol etmesini sağlar.  

Röleyi ayrıntılı olarak anlamak için temel yönlerini, çeşitlerini, çalışmasını, başlıca özelliklerini ve kullanım alanlarını inceleyelim:  

## 1. **Temel Çalışma Prensibi (Elektromekanik Röle)**  
Rölelerin çoğu elektromekaniktir ve elektromanyetizma prensibiyle çalışır. Şu parçalardan oluşurlar:  
- **Bobin (elektromıknatıs):** Ferromanyetik bir çekirdeğin etrafına sarılmış iletken tel sargısı. Bobinden elektrik akımı geçtiğinde manyetik alan oluşur.  
- **Armatür (hareketli kontak):** Bobinin oluşturduğu manyetik alan tarafından çekilen hareketli parça (genellikle ferromanyetik metalden yapılır).  
- **Geri çekme yayı:** Bobin enerjisizken armatürü dinlenme konumunda tutan yay.  
- **Elektrik kontakları:** Kontrol edilen devrenin bağlandığı noktalardır. Genellikle iki tür kontak ve bir ortak uç bulunur:  
  - **Normalde açık (NO):** Bobin enerjisizken bu kontaklar açıktır (devre kesiktir); bobin enerjilenip armatürü çektiğinde kapanır (devre tamamlanır).  
  - **Normalde kapalı (NC):** Bobin enerjisizken bu kontaklar kapalıdır (devre tamamlanmıştır); bobin enerjilenip armatürü çektiğinde açılır (devre kesilir).  
  - **Ortak kontak (COM):** Bobinin durumuna göre NO veya NC kontağına bağlanan uç.  

**Adım adım çalışması:**  
1. **Kontrol devresi (düşük güç):** Röle bobinine düşük şiddette bir elektrik akımı uygulanır.  
2. **Manyetik alanın oluşması:** Bobinden geçen akım, çekirdeğin etrafında manyetik alan oluşturur.  
3. **Armatürün çekilmesi:** Manyetik alan, geri çekme yayının kuvvetini yenerek armatürü çeker.  
4. **Kontakların durum değiştirmesi:** Armatürün hareketi elektrik kontaklarının durumunu değiştirir:  
   - Normalde açık (NO) kontaklar kapanır ve kontrol edilen devreden akım geçmesine izin verir.  
   - Normalde kapalı (NC) kontaklar açılır ve kontrol edilen devredeki akımı keser.  
5. **Başlangıç durumuna dönüş:** Bobin akımı kesildiğinde manyetik alan kaybolur. Yayın kuvveti armatürü ilk konumuna geri getirir ve kontaklar dinlenme durumuna döner (NO açık, NC kapalı).  

## 2. **Röle Çeşitleri**  
Farklı uygulamalara uygun çok çeşitli röleler vardır:  
- **Elektromekanik röleler (EMR):** Yukarıda anlatılan, mekanik kontakları hareket ettirmek için elektromıknatıs kullanan türdür. Sağlamdırlar ve yüksek akımları anahtarlayabilirler.  
- **Reed röleler:** Vakumlu veya inert gazla doldurulmuş bir cam tüp içinde hava geçirmez biçimde kapatılmış kontaklar kullanır. Harici bir elektromıknatısla çalıştırılırlar. Hızlı, uzun ömürlü ve düşük kontak dirençlidirler, ancak darbe ve titreşime daha duyarlıdırlar.  
- **Katı hal röleleri (SSR):** Hareketli parçaları yoktur. Akımı anahtarlamak için yarı iletken bileşenler (tristörler, triyaklar veya MOSFET’ler gibi) kullanırlar. Daha hızlı, sessiz ve uzun ömürlüdürler, elektrik arkı oluşturmazlar; ancak gerilim düşümleri daha yüksek olabilir ve ısı üretirler.  
- **Zaman röleleri:** Kontrol akımı uygulandıktan veya kesildikten sonra kontakların durum değiştirmesini geciktiren bir mekanizma (elektronik, pnömatik veya termal) içerir.  
- **Güç röleleri:** Yüksek akım ve gerilimleri anahtarlamak için tasarlanmıştır. Endüstride, otomotivde ve ev aletlerinde kullanılır.  
- **Minyatür röleler:** Küçük ve hafiftir; düşük ve orta güçlü sinyalleri anahtarlamak için PCB’lerde kullanılır.  
- **Koruma röleleri:** Güç sistemlerinde arızaları (aşırı akım, düşük gerilim vb.) algılayıp ekipmanı korumak için devre kesicileri açtırmakta kullanılır.  
- **Otomotiv röleleri:** Araçlardaki zorlu ortamlar (titreşim, aşırı sıcaklıklar vb.) için özel olarak tasarlanmıştır.  

### 3. **Rölelerin Temel Özellikleri**  
- **Bobin gerilimi:** Bobini beslemek ve röleyi çektirmek için gereken gerilim. Yaygın gerilimler 5V, 12V, 24V DC ile 24V, 110V, 230V AC’dir.  
- **Bobin akımı:** Belirtilen kontrol geriliminde bobinin çektiği akım.  
- **Bobin direnci:** Bobin sargısının elektriksel direnci.  
- **Kontak değeri (gerilim):** Kontakların güvenle anahtarlayabileceği en yüksek gerilim.  
- **Kontak değeri (akım):** Kontakların güvenle anahtarlayabileceği en yüksek akım. Anahtarlama kapasitesinin yük türüne (rezistif, endüktif, kapasitif) göre değişebileceğini unutmayın.  
- **Kontak yapısı:** Kontakların sayısını ve türünü (NO, NC, COM) gösterir. Yaygın gösterimler şunlardır:  
  - **SPST (tek kutup, tek konum):** Normalde açık (SPST-NO) veya normalde kapalı (SPST-NC) tek bir kontak takımı.  
  - **SPDT (tek kutup, çift konum):** Diğer iki kontaktan (biri NO, biri NC) birine bağlanabilen ortak bir kontak.  
  - **DPST (çift kutup, tek konum):** Aynı anda çalışan, her biri NO veya NC olan iki kontak takımı.  
  - **DPDT (çift kutup, çift konum):** Aynı anda çalışan iki SPDT kontak takımı.  
- **Çekme süresi:** Bobin enerjilendikten sonra kontakların durum değiştirmesi için gereken süre.  
- **Bırakma süresi:** Bobin akımı kesildikten sonra kontakların dinlenme durumuna dönmesi için gereken süre.  
- **Ömür (mekanik ve elektriksel):** Rölenin arızalanmadan önce mekanik olarak (yüksüz) ve elektriksel olarak (belirtilen yük altında) yapabileceği anahtarlama sayısı.  
- **Dielektrik dayanımı:** Rölenin farklı devreleri (bobin ve kontaklar) arasında elektriksel delinme olmadan dayanabileceği en yüksek gerilim.  
- **Kontak direnci:** Kapalı kontaklar arasındaki elektriksel direnç; güç kaybını en aza indirmek için mümkün olduğunca düşük olmalıdır.  

### 4. **Rölelerin Kullanım Alanları**  
Röleler, aşağıdakiler dahil çok geniş bir alanda kullanılır:  
- **Endüstriyel otomasyon:** Motorların, valflerin, konveyörlerin ve diğer endüstriyel ekipmanın kontrolü.  
- **Otomotiv:** Farların, marş motorlarının, kornaların vb. anahtarlanması.  
- **Ev aletleri:** Isıtma elemanlarının, buzdolabı ve çamaşır makinesi motorlarının vb. kontrolü.  
- **Telekomünikasyon:** Sinyal yönlendirme, devre anahtarlama.  
- **Güvenlik sistemleri:** Alarmların tetiklenmesi, kapıların kilitlenmesi.  
- **Güç kaynakları:** Devre anahtarlama, aşırı yük koruması.  
- **Güç arayüzleri:** Düşük güçlü lojik devrelerin (mikrodenetleyiciler vb.) yüksek güçlü cihazları kontrol etmesini sağlama.  
- **Elektriksel koruma:** Elektrik şebekelerindeki arızaların algılanması ve yalıtılması.  

### **Rölelerin Avantajları**  
- **Galvanik izolasyon:** Kontrol devresi ile kontrol edilen devre arasındaki elektriksel ayrım, gerilim sıçramalarına ve toprak sorunlarına karşı korur.  
- **Yüksek anahtarlama kapasitesi:** Elektromekanik röleler büyük akım ve gerilimleri anahtarlayabilir.  
- **Kullanım kolaylığı:** Anlaşılması ve devrelere eklenmesi nispeten basittir.  
- **Kontak yapısı esnekliği:** Çeşitli ihtiyaçlara uygun farklı kontak yapılarında bulunur.  
- **Nispeten düşük maliyet (basit elektromekanik rölelerde).**  

### **Rölelerin Dezavantajları**  
- **Sınırlı anahtarlama hızı (elektromekanik rölelerde):** Hareketli parçaların mekanik ataleti vardır.  
- **Mekanik aşınma (elektromekanik rölelerde):** Kontaklar zamanla aşınarak ömrü sınırlayabilir.  
- **Duyulabilir ses (elektromekanik rölelerde):** Armatürün hareketi bir “tık” sesi çıkarır.  
- **Elektrik arkı (endüktif yükleri anahtarlayan elektromekanik rölelerde):** Ark bastırma devreleri gerektirir.  
- **Bobinin güç tüketimi:** Rölenin çekili kalması için bobinin sürekli akım çekmesi gerekir.  

### **Sonuç**  
Röle, düşük güçlü kontrol sinyalleriyle yüksek güçlü devreleri kontrol etmenin güvenilir ve çok yönlü bir yolunu sunan, birçok elektrik ve elektronik sistemde vazgeçilmez bir bileşendir. Röle türünün seçimi; uygulamanın akım, gerilim, hız, ömür ve çalışma ortamı bakımından özel gereksinimlerine bağlıdır.  

---  
### *Diğer bileşenlere de bakın:*
- [Direnç.](/component/resistance)
- [Kondansatör.](/component/capacitor)
- [Transistör.](/component/transistor)
- [Tristör.](/component/thyristor)
- [Bobin.](/component/inductor)
- [Optokuplör.](/component/optoCoupler)
- [Regülatör.](/component/regulator)
- [Diyot.](/component/diode)
- [Transformatör.](/component/transformer)
- [Seramik rezonatör.](/component/ceramic-resonator)
- [Sigorta.](/component/fuse)
- [Elektret mikrofon.](/component/electret-micro)
- [Kuvars kristal.](/component/quartz)
- [NE555 (zamanlayıcı entegresi).](/component/NE555)
- [TL494 (PWM entegresi).](/component/tl494)
- [TDA2822 (ses entegresi).](/component/tda2822)
- [LM386 (ses entegresi).](/component/lm386)
- [TDA3886 (ses entegresi).](/component/tda3886)
- [74HCxx (lojik entegreleri).](/component/serie74hcxx)

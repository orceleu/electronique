title: Kondansatör Nedir? Çeşitleri, Görevi ve Sembolleri
description: Kondansatörün elektrik enerjisini elektrik alanında nasıl depoladığını öğrenin. Kondansatör çeşitlerini, dielektrik malzemeleri ve şema sembollerini keşfedin.
image: /component_all_capacitor.png

# Kondansatör

Kondansatör, elektrik enerjisini bir elektrik alanında depolamak için kullanılan pasif bir elektronik bileşendir. Bir elektrik deposu gibi davranır ve yalıtkan bir malzemeyle (dielektrik) birbirinden ayrılmış iki iletken levhadan (elektrot) oluşur. İki levha arasına gerilim uygulandığında, levhalarda zıt elektrik yükleri birikir ve bir elektrik alanı oluşur.  

Yapısı ve çalışması farklı olan çeşitli kondansatör türleri vardır. Farklı türleri ve bunlara karşılık gelen sembolleri inceleyin.  
![Yapısı ve çalışması farklı çeşitli kondansatör türleri.](/componentOpen/types_of_capacitors.png)

**Çalışması:**  
*Şarj:* Gerilim uygulandığında elektronlar bir levhada birikerek negatif yük oluşturur; diğer levha ise elektron kaybederek pozitif yüklenir.  
*Deşarj:* Gerilim kaldırıldığında kondansatör, depoladığı enerjiyi geri verebilir.  

## Temel Özellikler:
*Sığa (C):* Farad (F) ile ölçülür ve kondansatörün belirli bir gerilimde depolayabildiği yük miktarını gösterir. Sığa; levhaların yüzey alanına, aralarındaki mesafeye ve dielektriğin türüne bağlıdır.  
*Anma gerilimi:* Kondansatörün delinme (dielektriğin bozulması) riski olmadan dayanabileceği en yüksek gerilimdir.  

**Kullanım alanları:**  
- **Filtreleme:** Güç kaynaklarında gerilimi düzleştirmek için.  
- **Enerji depolama:** Elektronik devrelerde anlık güç sağlamak için.  
- **Kuplaj ve dekuplaj:** Doğru akımı (DC) engelleyip alternatif akımın (AC) geçmesine izin vermek için.  
- **Zamanlama:** Zamanlama devrelerinde (osilatörler gibi).  

## Çeşitleri

## Kutuplu:

### **Elektrolitik Kondansatör**
![Elektrolitik kondansatör, elektrolit kullanan kutuplu bir kondansatör türüdür](/componentOpen/electrolytic_cap.png)

Elektrolitik kondansatör, küçük bir hacimde yüksek sığa elde etmek için elektrotlarından biri olarak elektrolit (sıvı veya katı) kullanan kutuplu bir kondansatör türüdür. Özellikle yüksek sığa gerektiren devrelerde, elektronikte en çok kullanılan kondansatörlerden biridir. Yüksek sığa sunar (mikrofaraddan (µF) farada (F) kadar), ancak anma gerilimi sınırlıdır.  

*Kullanım alanları:*  
 *Güç kaynağı filtreleme:* Doğrultmadan sonra DC gerilimi düzleştirmek için (örneğin C1).
 ![Güç kaynağı filtreleme şeması: doğrultmadan sonra DC gerilimin düzleştirilmesi](/componentOpen/diodebridge.png)
 *AC kuplaj:* Ses devrelerinde DC’yi engelleyip AC sinyallerin geçmesine izin vermek için.  
 *Enerji depolama:* Yüksek sığa gerektiren devrelerde.  

**Dikkat:**  
*Ters kutuplama:* Kutupların ters bağlanması kondansatöre ciddi zarar verebilir, elektrolit sızıntısına, hatta patlamaya yol açabilir.  
*Ömür:* Elektrolitik kondansatörlerin ömrü, özellikle yüksek sıcaklıklara maruz kaldıklarında sınırlıdır.  

---  

## Kutupsuz:  

### **1. Seramik Kondansatör**


  - Dielektrik, iletken olmayan bir malzeme olan seramikten yapılır.  
  - Genellikle küçük ve ucuzdur.
  
**Özellikleri:**

  - *Kutupsuz:* Her iki yönde de bağlanabilir.  
  - *Düşük sığa:* Genellikle pikofarad (pF) ile mikrofarad (µF) aralığında.  
  - *Yüksek frekans performansı:* Düşük endüktansı sayesinde yüksek frekanslarda mükemmeldir.  
  - *Sıcaklık kararlılığı:* Dielektriğe bağlıdır; C0G/NP0 tiplerinde çok iyi, X7R veya Y5V gibi tiplerde daha zayıftır.
  
 **Kullanım alanları:**  
  - Dijital devrelerde dekuplaj.  
  - Yüksek frekans filtreleme.  
  - RF (radyo frekansı) devreleri.  
*Dezavantajları:*
  - Elektrolitik kondansatörlere göre düşük sığa.  
  - Gerilime duyarlılık (yüksek sığalı tiplerde DC gerilim altında sığa düşer) ve piezoelektrik etki.  

---  

### **2. Film Kondansatör**

*Açıklama:*
   Dielektrik, plastik bir filmdir (polyester, polipropilen, polikarbonat vb.).  
   Elektrotlar genellikle film üzerine kaplanmış metaldir.  
*Özellikleri:*  
  - Kutupsuz: AC veya DC devrelerde kullanılabilir.  
  - Orta düzeyde sığa: Nanofaraddan (nF) mikrofarada (µF) kadar.  
  - Düşük kayıp: Mükemmel kararlılık ve düşük enerji kaybı.  
  - Uzun ömür: Son derece güvenilir ve dayanıklıdır.  
 **Kullanım alanları:**  
  - Ses filtreleme (yüksek ses kalitesi).  
  - Analog devrelerde kuplaj ve dekuplaj.  
  - Güç devreleri (yüksek gerilim için polipropilen).  
 **Dezavantajları:**  
  - Benzer sığa değerlerinde seramik kondansatörlerden daha büyüktür.  
  - Seramik kondansatörlerden daha pahalıdır.  

---  

### **3. Ayarlı (Değişken) Kondansatör**  
- **Açıklama:**  
  - Bu kondansatörlerin sığası elle veya elektronik olarak ayarlanabilir.  
  - Çoğunlukla bir dielektrikle (hava, seramik vb.) ayrılmış hareketli metal levhalardan (rotor) ve sabit levhalardan (stator) oluşur.  
- **Özellikleri:**  
  - Ayarlanabilir sığa: Levhaların konumuna göre değişir.  
  - Sığa aralığı: Genellikle birkaç pikofaraddan (pF) birkaç yüz pF’ye kadar.  
  - Kutupsuz: AC veya DC devrelerde kullanılabilir.  
- **Kullanım alanları:**  
  - Radyolarda frekans ayarı (eski kristalli veya transistörlü radyolar).  
  - Elektronikte RF ayar devreleri.  
- **Dezavantajları:**  
  - Mekanik olarak hassastır (elle ayarlanan modeller).  
  - Diğer türlere göre sınırlı sığa.  

---  

### **Değerin Okunması**

**Seramik kondansatörler:**
 ![Seramik kondansatör değerinin okunması](/componentOpen/capacitor_decodage.png)
Değeri okumak için → bir **hesaplayıcı** kullanın.
### *Diğer bileşenlere de bakın:*
- [Direnç.](/component/resistance)
- [Transistör.](/component/transistor)
- [Diyot.](/component/diode)
- [Tristör.](/component/thyristor)
- [Bobin.](/component/inductor)
- [Optokuplör.](/component/optoCoupler)
- [Regülatör.](/component/regulator)
- [Hall etkisi sensörü.](/component/hallSensor)
- [Diyak-Triyak.](/component/diac)
- [Transformatör.](/component/transformer)
- [Seramik rezonatör.](/component/ceramic-resonator)
- [Röle.](/component/relay)
- [Sigorta.](/component/fuse)
- [Elektret mikrofon.](/component/electret-micro)
- [Kuvars kristal.](/component/quartz)
- [NE555 (zamanlayıcı entegresi).](/component/NE555)
- [TL494 (PWM entegresi).](/component/tl494)
- [TDA2822 (ses entegresi).](/component/tda2822)
- [LM386 (ses entegresi).](/component/lm386)
- [TDA3886 (ses entegresi).](/component/tda3886)
- [74HCxx (lojik entegreleri).](/component/serie74hcxx)

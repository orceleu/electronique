title: Direnç Nedir? Çeşitleri, Renk Kodları ve Ohm Kanunu
description: Elektriksel direnç kavramını, akımı nasıl sınırladığını ve elektronik devrelerde Ohm Kanunu’yla ilişkisini örneklerle öğrenin.
image: /component_all_resistance.png

# Direnç Kavramı
Direnç, bir devrenin elektrik akımının geçişine gösterdiği zorluktur. Akımı sınırlar: direnç ne kadar yüksekse akımın (amper, A ile ölçülür) dolaşması o kadar zorlaşır. Bu ilke, Ohm Kanunu ile çok güzel açıklanır (V = R × I). Kavram şöyle anlaşılabilir: direnç (R) ne kadar büyükse, belirli bir akımın (I) geçmesi için gereken gerilim (V) o kadar yüksektir.
  ![Volt, amper ve ohm ilişkisini gösteren basit çizim](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
Basitçe söylemek gerekirse direnç, elektrik akımını sınırlayan elektronik bir bileşendir.
Aşağıdaki devrede, direnç yükseldikçe akımın geçmesinin zorlaştığı ve parlaklığın azaldığı görülebilir. Direnç olmasaydı LED yanıp bozulurdu.

 ![Direnç, bir devrenin elektrik akımının geçişine gösterdiği zorluktur.](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Not: Dirençlerin kutbu yoktur.**
Şekil ve işlev bakımından birbirinden farklı çeşitli dirençler vardır. Farklı türleri ve bunlara karşılık gelen sembolleri inceleyin:
 ![Çeşitli direnç türleri](/componentOpen/resistance_type_img.png)
## Sabit Direnç.
Sabit direnç, elektriksel direnç değeri sabit olan ve değiştirilemeyen pasif bir elektronik bileşendir. Bir devrede elektrik akımına belirli bir zorluk göstermek ve böylece Ohm Kanunu’na (V = R × I) göre elektron akışını sınırlamak için tasarlanmıştır. Sabit dirençler genellikle akımı kontrol etmek, gerilimi bölmek veya diğer elektronik bileşenleri korumak için kullanılır.
Temel özellikleri:
- *1. Sabit değer:* Direnç değeri üretim sırasında belirlenir ve değişmez.  
- *2. Hassasiyet:* Çoğunlukla, ohm (Ω) cinsinden direncini gösteren bir renk kodu veya sayısal değer taşır.  

- *3. Kullanım alanları:* Ev aletlerinden endüstriyel sistemlere kadar neredeyse tüm elektronik devrelerde kullanılır.  
Sabit dirençlerin, her biri belirli uygulamalara uygun özelliklere sahip birkaç türü vardır.
**Başlıca türleri şunlardır:**  
- *3, 4, 5, 6 bantlı*  
- *Seramik*  
- *SMD (yüzey montaj elemanı) vb.*  

E6, E12, E24, E48, E96 ve E192 direnç serileri, IEC 60063 standardının tanımladığı standart değer serileridir. Bu seriler, belirli bir hassasiyetle bir değer aralığını kapsayacak şekilde logaritmik olarak dağıtılmış standart direnç değerlerine karşılık gelir. Her serinin ayrıntılı açıklaması şöyledir:  
### E6 Serisi.  
- *Hassasiyet:* ±20%  
- *Dekat başına değer sayısı:* 6  
- *Değerler:* 1.0, 1.5, 2.2, 3.3, 4.7, 6.8  
- *Kullanım:* Yüksek hassasiyet gerekmeyen genel uygulamalar.  

### E12 Serisi.  
- *Hassasiyet:* ±10%  
- *Dekat başına değer sayısı:* 12  
- *Değerler:* 1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2  
- *Kullanım:* Orta düzeyde hassasiyetin yeterli olduğu yaygın devreler.  

### E24 Serisi.  
- *Hassasiyet:* ±5%.  
- *Dekat başına değer sayısı:* 24  
### E48 Serisi.  
- *Hassasiyet:* ±2%.  
### E96 Serisi  
- *Hassasiyet:* ±1%.  
### E192 Serisi  
- *Hassasiyet:* ±0.5%, ±0.25% veya daha iyi  

 **4. Direnç Renk Kodu Tablosu:**  
*Değerleri hesaplayıcımızla kolayca bulabilirsiniz.*

 [Renk kodu hesaplayıcıya git (renk kodunu bul).](/calc/resistance-to-color)

 veya

 [Renk kodu hesaplayıcıya git (değeri bul).](/calc/resistor-code)
  ![4 bantlı direnç renk kodu tablosu](/Resistor_4_band_Table.png)

 ![4, 5 ve 6 bantlı direnç renk kodu tablosu](/resistor_4_5_6_bands.png)

### Seramik ve Telli Dirençler:
Seramik ve telli (tel sargılı) dirençler daha fazla ısı yayabilir. Değerlerini okumak için kod çözmek gerekmez; direnç değeri genellikle doğrudan üzerlerinde yazılıdır.



### SMD Dirençler:
SMD (yüzey montaj elemanı) direnç, delik gerektirmeden doğrudan baskılı devre kartının (PCB) yüzeyine monte edilmek üzere tasarlanmış elektronik bir bileşendir. SMD dirençler; küçük boyutları, otomatik montaj kolaylığı ve performansları sayesinde modern elektronikte yaygın olarak kullanılır.  



### *Seri ve Paralel Bağlantı Formülleri:*
- **Seri bağlantı:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Paralel bağlantı:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...





## Değişken Dirençler:

Bunlar şunlardır:  

**Potansiyometreler:**
Potansiyometre, elektriksel direnci değişken biçimde ayarlamak için kullanılan elektronik bir bileşendir. Çoğunlukla ses seviyesi, ekran parlaklığı veya motor hızı gibi parametreleri kontrol etmek için kullanılır.  

**Termistörler:**
Termistörler, direnci sıcaklıkla değişen elektronik bileşenlerdir. Çeşitli sistemlerde sıcaklığı ölçmek, kontrol etmek veya sıcaklık değişimlerini telafi etmek için kullanılırlar.  

**Fotodirençler (LDR):**
LDR (Light Dependent Resistor, ışığa bağlı direnç) veya fotoiletken hücre olarak da adlandırılan fotodirençler, direnci ışık şiddetiyle değişen elektronik bileşenlerdir. Genellikle ışığı algılamak için kullanılırlar ve çoğunlukla otomatik aydınlatma kontrol sistemlerinde yer alırlar.  


**MOV (metal oksit varistörler):**
MOV’lar (metal oksit varistörler), devreleri geçici aşırı gerilimlere karşı korumak için kullanılan elektronik bileşenlerdir. Elektronik cihazlar için bir “paratoner” gibi davranır, gerilim sıçramalarını soğurur ve hassas bileşenlerin zarar görmesini önlerler. Çalışmaları, özellikleri ve kullanımları aşağıda ayrıntılı olarak açıklanmıştır.  

*Çalışması:*
MOV, direnci uygulanan gerilime göre değişen, doğrusal olmayan bir bileşendir:  
- *Normal koşullarda:* MOV’un direnci çok yüksektir ve yalnızca ihmal edilebilir bir akım geçirir.  
- *Aşırı gerilim sırasında:* Gerilim belirli bir eşiği (varistör gerilimi) aştığında MOV’un direnci hızla düşer; akımın geçmesine izin vererek aşırı gerilimin enerjisini harcar.  

Aşırı gerilim sona erdiğinde, kapasite sınırları aşılmamışsa MOV başlangıç durumuna döner.

### *Diğer bileşenlere de bakın:*
- [Kondansatör.](/component/capacitor)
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

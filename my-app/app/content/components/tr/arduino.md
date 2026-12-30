title: Arduino Nedir? Yeni Başlayanlar İçin Mikrodenetleyici Rehberi
description: Arduino kartlarıyla tanışın. Elektroniği programlamanın ne kadar kolay olduğunu görün, kod yazın ve ilk mikrodenetleyici projelerinizi yapın.
image: /arduino/components/board.png

# Arduino Nedir ve Nasıl Başlanır?

Arduino, elektroniği programlamayı gerçekten kolaylaştıran bir mikrodenetleyici kartıdır. Doğrudan kod yazmaya başlamanızı ve ilk andan itibaren bir şeyler yapmanızı sağladığı için, mikrodenetleyicilere başlamanın kolay ve şiddetle tavsiye ettiğim bir yoludur.

Onu hem yanıp sönen bir LED gibi basit işler için hem de internete bağlı bir robot gibi ileri düzey projeler için kullanabilirsiniz. Arduino ile, yığınla teori öğrenmeden çok güzel elektronik projeleri yapmak kolaydır. Üstelik eğlencelidir!

Kartın, bilgisayarınızda yazdığınız programdaki basit komutlarla kontrol edilen çok sayıda girişi ve çıkışı vardır.

![Arduino kartı](/arduino/components/board.png)

## Arduino Ne İşe Yarar?

Arduino, Arduino IDE üzerinden kolayca programlanabilen, mikrodenetleyicili bir karttır.

Mikrodenetleyici, birçok giriş ve çıkış pini olan küçük bir çiptir. Örneğin bir çıkışı HIGH veya LOW yapan bir kod yazabilirsiniz. Bu çıkışa bir ışık yayan diyot (LED) bağlarsanız LED, çıkışın HIGH veya LOW olmasına göre yanar ve söner.

Bu gerçekten harika, çünkü gerçek dünyadaki şeyleri kodla kontrol edebileceğiniz anlamına gelir!

Üstelik yalnızca LED yakıp söndürmekle sınırlı değilsiniz. Kendi uzaktan kumandanızı yapabilir, nefesinizi algılamak için bir radar bağlayabilir veya aklınıza gelen hemen her şeyi gerçekleştirebilirsiniz.

Arduino ile tek başına bir mikrodenetleyici arasındaki fark, Arduino kartında bilgisayarınızın USB portuna doğrudan takabilmeniz için eklenmiş bileşenlerin bulunmasıdır. Ayrıca kod yazıp yüklemeyi son derece kolaylaştıran bir yazılımla birlikte gelir.

Örneğin yalnızca 7 satır kodla bir osiloskop yapabilirsiniz.

Teknik bilgisi olmayanlar için bile çok kolay kullanılacak şekilde tasarlanmıştır. Ancak Arduino ile çalışan bir prototipin bu kadar hızlı ve kolay hazırlanabilmesi, onu profesyoneller için de son derece yararlı bir araç yapar.

## Arduino’nun Temelleri

Arduino’nuzu programlamak için Arduino IDE’de C++ kodu yazmanız, ardından bu kodu derleyip Arduino kartına yüklemeniz gerekir.

Yazıp Arduino’nuza yüklediğiniz kodun temel yapısı şöyledir:

![Arduino kodunun temel yapısı](/arduino/components/codesimple.png)


setup() fonksiyonu, Arduino’nuza her enerji verdiğinizde bir kez çalışır. Hangi pinlerin giriş, hangilerinin çıkış olacağı gibi, programınız için gereken tüm ayarları burada yaparsınız.

loop() fonksiyonu, setup() fonksiyonu bittikten sonra başlar ve Arduino’nuzun enerjisini kesene kadar tekrar tekrar çalışır.

![Arduino IDE’de kod](/arduino/components/ide.png)

## *Girişler ve Çıkışlar*

Girişler ve çıkışlar, Arduino’ya bilgi almak (giriş) veya Arduino’nun dışında bir şeyler yaptırmak (çıkış) için kullanabileceğiniz pinlerdir.

Örneğin bir çıkışa LED bağlarsanız, program kodunuzda digitalWrite() komutunu kullanarak ışığı yakıp söndürebilirsiniz:

![digitalWrite() ile Arduino kodu](/arduino/components/initializeide.png)

![LED bağlı Arduino kartı](/arduino/components/board2.png)

Başka şeyler de bağlayabilirsiniz: ses çıkarmak için bir buzzer veya bir şeyi hareket ettirmek için bir motor. Yani Arduino gerçek dünyada “bir şeyler yapabilir”.

Girişler, gerçek dünyada neler olup bittiği hakkında bilgi almak için kullanılır. Örneğin digitalRead() komutuyla bir butona basılıp basılmadığını kontrol edebilirsiniz. Ya da bir sıcaklık sensörü bağlayıp analogRead() komutuyla odanın sıcaklığını ölçebilirsiniz.

Giriş ve çıkışları bazı temel mantık komutlarıyla birleştirerek işlerin otomatik olarak yapılmasını sağlayabilirsiniz. Örneğin bir lazer bariyeriyle kapıdan birinin geçtiğini algılayıp, mağaza görevlisine yeni bir müşterinin girdiğini haber veren bir “ding dong” sesi çaldırabilirsiniz.

## Arduino Kartlarına Genel Bakış

![Yaygın Arduino kartı türleri](/arduino/components/component_type_arduino.png)

Çok sayıda farklı Arduino kartı vardır. Bu yazı yazıldığı sırada Arduino’nun resmî mağazasında 52 farklı kart bulunuyordu. Arduino öğrenmeye genellikle UNO veya Leonardo kartıyla başlamanızı öneririm. Bu ikisi aşağı yukarı eşdeğerdir, ancak Leonardo’nun birkaç ek USB özelliği vardır.

Çok sayıda giriş/çıkış, WiFi, daha fazla işlem gücü veya küçük bir kart gibi özel ihtiyaçlarınız varsa, başlıca Arduino kartı türlerine buradan göz atabilirsiniz:

### **Arduino UNO**

Çoğu kişinin başladığı “klasik” Arduino kartıdır. Boyutları ve biçimi çalışmayı kolaylaştırır; bileşenleri bağlamak için jumper kablolarla breadboard’a kolayca bağlantı yapabilirsiniz.

14 dijital giriş/çıkış pini (bunların 6’sı PWM çıkışı olarak kullanılabilir), 6 analog girişi, bir USB bağlantısı ve bir güç girişi vardır.

Dahili USB haberleşmesi bulunmayan ATmega328P mikrodenetleyicisini temel alır. Bunun yerine, mikrodenetleyiciyi bilgisayarın USB portuna bağlayan USB-seri haberleşme için ikinci bir işlemci kullanır.


![Arduino UNO kartı](/arduino/components/board.png)

### **Arduino Leonardo**

Arduino Leonardo, UNO’ya benzer ve birçok yönden onunla aynıdır. Ancak ATmega32u4’ü temel aldığı için dahili USB haberleşmesi avantajına sahiptir. Bu sayede fare ve klavye gibi bilgisayar çevre birimlerini taklit edebilir; bu da onu bilgisayarla doğrudan etkileşim gerektiren projelerde özellikle kullanışlı kılar.

### **Arduino Micro**

Micro kartı, temelde Leonardo kartının daha küçük bir sürümüdür. USB işlevi olan ve fazla yer kaplamayan bir karta ihtiyacınız varsa bu kart tam size göre. Küçük boyutu, onu az yer kaplaması gereken projeler için ideal yapar.

### **Arduino Nano**

*Nano kartı, temelde UNO kartının daha küçük bir sürümüdür.*

Micro gibi o da breadboard’a oturacak şekilde tasarlanmıştır ve standart breadboard’un delik aralığıyla uyumlu iki sıra pine sahiptir. Böylece lehim yapmadan veya kablo bağlamadan kolayca prototip oluşturabilirsiniz.

### **Arduino Mega**

Daha fazla giriş ve çıkış pini istiyorsanız Arduino Mega kartını almalısınız. ATmega2560 mikrodenetleyicisini temel alır ve daha fazla G/Ç hattı, daha fazla program belleği ve daha fazla RAM gerektiren projeler için tasarlanmıştır.

54 dijital giriş/çıkış pini (bunların 15’i PWM çıkışı olarak kullanılabilir), 16 analog girişi, 4 UART’ı (donanımsal seri port), bir USB bağlantısı ve bir güç girişi vardır.

Mega; çok sayıda sensör, büyük miktarda veri veya her ikisini birden gerektiren karmaşık projeler için harikadır. Robotik, büyük LED kurulumları veya ayrıntılı veri kaydı buna örnektir.

### **Arduino Due**

Arduino Due, 32 bitlik bir ARM işlemcisini temel alır. Arduino Mega ile aynı sayıda dijital giriş/çıkış pinine sahiptir, ancak çok daha güçlüdür.

54 dijital giriş/çıkış pini (bunların 12’si PWM çıkışı olarak kullanılabilir), 12 analog girişi, 4 UART’ı (donanımsal seri port), 84 MHz saat frekansı, USB OTG destekli bir bağlantısı, 2 DAC’si (dijital-analog dönüştürücü), 2 TWI’si, bir güç girişi, bir SPI konnektörü ve bir JTAG konnektörü vardır.

Due; yüksek hızlı işlem, karmaşık hesaplamalar veya yüksek hassasiyetli analog ölçümler gerektiren daha zorlu uygulamalar için idealdir.

### **Arduino Giga**

Arduino GIGA R1 WiFi, Mega ve Due ile yaklaşık aynı boyutta olan, ancak bazı ek özellikler sunan yeni bir karttır.

Hem Wi-Fi hem de Bluetooth’u vardır; böylece onu diğer cihazlara veya internete kolayca bağlayabilirsiniz.

Üstelik bir yerine iki mikrodenetleyici çekirdeği vardır. Biri 480 MHz’de, diğeri 240 MHz’de çalışır ve birbirleriyle haberleşebilirler. Yani aynı anda iki programlama dili (Arduino ve MicroPython) kullanabilirsiniz.

Projenizi kurmayı kolaylaştıran birkaç ek konnektör türü de vardır: bir USB-A konnektörü, 3.5 mm’lik bir jak (kulaklık girişi gibi), bir USB-C konnektörü, bir JTAG konnektörü ve bir kamera konnektörü.


### **Arduino Mkr**

MKR ailesi, ek kablolama gerektirmeden güzel projeler yapmak için birbiriyle birleştirilebilen bir dizi kart ve parçadan oluşur. Her kart (MKR Zero hariç); Wi-Fi, Bluetooth, LoRa, Sigfox veya NB-IoT ile bağlanmasını sağlayan özel bir radyo modülüyle gelir.

### **Arduino Portenta**

Arduino Portenta, ağır işler için tasarlanmış bir karttır.

Endüstriyel işler, karmaşık hesaplamalar ve robotların çalıştırılması gibi görevler için idealdir. Ana kart olan Portenta H7, zorlu görevlerin üstesinden çok iyi gelen çift çekirdekli bir işlemciye sahiptir.

Wi-Fi ve Bluetooth’u vardır; bazı sürümleri mobil ağlara bile bağlanabilir.

### Diğer Arduino Dersleri

- [Arduino Programlamanın Temelleri](/component/arduino)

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
- [Röle.](/component/relay)
- [Sigorta.](/component/fuse)
- [Elektret mikrofon.](/component/electret-micro)
- [Kuvars kristal.](/component/quartz)
- [NE555 (zamanlayıcı entegresi).](/component/NE555)
- [TL494 (PWM entegresi).](/component/tl494)
- [TDA2822 (ses entegresi).](/component/tda2822)
- [TDA3886 (ses entegresi).](/component/tda3886)
- [LM386 (ses entegresi).](/component/lm386)

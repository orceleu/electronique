title: 74HCxx Serisi: Lojik Kapı Entegreleri ve İşlevleri
description: Yüksek hızlı CMOS 74HCxx ailesi rehberi. Dijital devreler için lojik işlevleri, NAND kapılarını, eviricileri ve kaydırmalı kaydedicileri öğrenin.
image: /74hcxx.png

# 74HCXX

“74HCxx serisi”, High-speed CMOS (tamamlayıcı metal-oksit-yarı iletken) teknolojisini kullanan popüler bir dijital lojik entegre devre ailesidir. Çeşitli lojik teknolojilerini (TTL, LS, HCT vb.) içeren daha geniş 7400 serisi lojik entegrelerin bir parçasıdır. “xx” gösterimi, entegrenin lojik işlevini belirten numaradır (örneğin 74HC00 dörtlü 2 girişli NAND kapısı, 74HC04 altılı evirici, 74HC32 dörtlü 2 girişli OR kapısıdır).

### Yaygın 74HCxx Entegreleri

| Entegre No | İşlev |
|-----------|----------|
| 74HC00 | Dörtlü 2 girişli NAND (VE DEĞİL) kapısı |
| 74HC02 | Dörtlü 2 girişli NOR (VEYA DEĞİL) kapısı |
| 74HC04 | Altılı evirici (NOT, DEĞİL kapısı) |
| 74HC08 | Dörtlü 2 girişli AND (VE) kapısı |
| 74HC32 | Dörtlü 2 girişli OR (VEYA) kapısı |
| 74HC74 | Preset ve clear girişli ikili D tipi flip-flop |
| 74HC138 | 3’ten 8’e kod çözücü/demultiplexer |
| 74HC139 | İkili 2’den 4’e kod çözücü/demultiplexer |
| 74HC151 | 8’den 1’e multiplexer |
| 74HC153 | İkili 4’ten 1’e multiplexer |
| 74HC164 | 8 bit seri giriş/paralel çıkış kaydırmalı kaydedici |
| 74HC165 | 8 bit paralel giriş/seri çıkış kaydırmalı kaydedici |
| 74HC573 | Sekizli D tipi saydam latch (3 durumlu) |
| 74HC574 | Sekizli D tipi flip-flop (3 durumlu) |
| 74HC595 | Çıkış saklama kaydedicili 8 bit kaydırmalı kaydedici (3 durumlu) |

Bu tablo, 74HCxx serisinde en sık karşılaşılan entegrelerin bazılarını gösterir. Bu ailede, farklı dijital elektronik ihtiyaçları için çok çeşitli lojik işlevler sunan daha birçok entegre vardır.

### 74HCxx Serisinin Ayrıntılı Özellikleri

## 1. Yüksek Hızlı CMOS (HCMOS) Teknolojisi

| Özellik | Açıklama |
|---------------|-------------|
| Düşük güç tüketimi | Statik akım tüketiminin çok düşük olması (girişler durum değiştirmezken), onları pille çalışan uygulamalar için ideal kılar |
| Yüksek anahtarlama hızı | “HC”, High-speed CMOS (yüksek hızlı CMOS) anlamına gelir; CMOS’un güç avantajlarını korurken 74LS TTL’ye yakın hızlar sunar |
| Geniş besleme gerilimi aralığı | Genellikle 2V ila 6V; TTL’ye göre daha fazla tasarım esnekliği sunar |
| Yüksek gürültü bağışıklığı | Giriş eşikleri besleme gerilimiyle orantılı olduğundan TTL’den daha iyi gürültü bağışıklığı |
| Yüksek giriş empedansı | Çok yüksek giriş empedansı, tek bir çıkışa daha fazla giriş bağlanmasını sağlar (yüksek fan-out) |
| ESD duyarlılığı | Elektrostatik boşalmaya TTL’den daha duyarlıdır; uygun taşıma ve kullanım önlemleri gerektirir |

## 2. Uyumluluk ve Lojik İşlevler

| Özellik | Açıklama |
|---------|-------------|
| Standart lojik işlevler | Temel kapılar (AND, NAND, OR, NOR, XOR, NOT), flip-flop’lar, sayıcılar, kaydırmalı kaydediciler, multiplexer’lar, kod çözücüler, buffer’lar ve veri yolu alıcı-vericileri |
| Pin uyumluluğu | Birçok 74LS TTL serisi entegreyle pin uyumlu olacak şekilde tasarlanmıştır (ancak gerilim seviyesi farkları dikkate alınmalıdır) |
| HCT türevleri | 74HCTxx serisi, CMOS çıkış seviyelerini korurken TTL uyumlu giriş eşiklerine sahiptir |

## 3. Tipik Elektriksel Özellikler

| Parametre | Değer |
|-----------|-------|
| Besleme gerilimi (VCC) | 2V ila 6V (performans 2V, 4.5V ve 6V’ta belirtilir) |
| Statik besleme akımı (ICC) | Çok düşük, genellikle birkaç mikroamper (µA) |
| Giriş gerilim seviyeleri (VIL max) | VCC’ye göre değişir: 2V’ta 0.5V, 4.5V’ta 1.35V, 6V’ta 1.8V |
| Giriş gerilim seviyeleri (VIH min) | VCC’ye göre değişir: 2V’ta 1.5V, 4.5V’ta 3.15V, 6V’ta 4.2V |
| Çıkış gerilim seviyeleri (VOL max) | Düşük çıkış akımında 0V’a çok yakın |
| Çıkış gerilim seviyeleri (VOH min) | Düşük çıkış akımında VCC’ye çok yakın |
| Çıkış akımı (IOH/IOL) | Orta düzeyde akım verme/çekme kapasitesi (birkaç mA) |
| Yayılma gecikmesi (tpd) | Genellikle birkaç nanosaniye (ns) |

### 4. Yaygın Kullanım Alanları
74HCxx entegreleri, aşağıdakiler dahil çok geniş bir dijital elektronik alanında kullanılır:
- Kontrol ve arayüz lojiği
- Mikrodenetleyici tabanlı dijital sistemler
- Otomasyon ve robotik
- Elektronik ölçü aletleri
- Gömülü sistemler
- Hobi ve eğitim amaçlı elektronik projeleri
- Dijital sistem bileşenlerini birbirine bağlayan “glue logic” (yapıştırıcı lojik)

### Özet
74HCxx serisi; düşük güç tüketimi, iyi anahtarlama hızı, geniş çalışma gerilimi aralığı ve birçok TTL lojik işleviyle uyumluluk sunan yüksek hızlı bir CMOS lojik entegre ailesidir. Çeşitli dijital uygulamalar için çok yönlü bir çözüm sağlar.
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

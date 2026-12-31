title: Elektret Mikrofon Nedir? Yapısı ve Çalışma Prensibi
description: Elektret kondansatör mikrofonları keşfedin. Kalıcı elektrostatik yüklerinin onları telefonlar ve taşınabilir cihazlar için neden ideal kıldığını öğrenin.
image: /component_micro.png

# Elektret Mikrofon

Elektret mikrofon, kalıcı elektrostatik yüke sahip bir elektret malzeme kullanan bir kondansatör (kapasitif) mikrofon türüdür. Harici bir polarma gerilimi gerektiren geleneksel kondansatör mikrofonların aksine, elektret mikrofonlarda bu yük yapının içinde bulunur; bu da onları daha basit, daha küçük ve çoğu zaman daha ucuz yapar. Cep telefonlarından profesyonel kayıt sistemlerine kadar çok geniş bir alanda son derece yaygındır.

*Elektret mikrofonların ayrıntılı açıklaması:*

## 1. **Çalışma Prensibi**
Elektret mikrofon, ses dalgalarının bir kondansatörün sığasını değiştirmesi prensibiyle çalışır. Bir kondansatör oluşturan iki ana parçası vardır:

- **Diyafram:** İletken bir malzemeyle (genellikle ince bir altın veya alüminyum tabakası) kaplanmış ince bir zardır (genellikle Mylar veya Teflon plastikten yapılır). Bu diyafram, kondansatörün levhalarından biridir ve gelen ses dalgalarına göre titreşir.
- **Arka plaka:** Kondansatörün diğer levhasını oluşturan sabit metal plakadır. Bu iki levhadan biri (genellikle arka plaka, bazen de diyafram) elektret malzeme taşır.

## **Elektret nedir?**  
Elektret, kalıcı olarak elektriksel polarize edilmiş dielektrik (elektriksel olarak yalıtkan) bir malzemedir. Bu polarizasyon, bir mıknatısın kalıcı mıknatıslanmasına benzer. Elektret bir kez yüklendikten sonra, harici bir güç kaynağına gerek duymadan iç elektrik yükünü çok uzun süre (onlarca, hatta yüzlerce yıl) korur. Yaygın elektret malzemeler arasında Teflon FEP, polikarbonat ve polipropilen gibi bazı polimerler bulunur; bunlar üretim sırasında güçlü bir elektrik alanı uygulanarak veya elektron bombardımanıyla yüklenir.

**Ses elektrik sinyaline nasıl dönüşür?**
1. **Ses dalgaları:** Ses dalgalarının yol açtığı hava basıncı değişimleri mikrofonun diyaframını titreştirir.
2. **Sığa değişimi:** Titreşen diyafram ile sabit arka plaka (elektret) arasındaki mesafe bu titreşimlerle değişir. Bir kondansatörün sığası levhaları arasındaki mesafeyle ters orantılı olduğundan (C = εA/d; burada C sığa, ε levhalar arasındaki malzemenin geçirgenliği, A levha alanı, d ise levhalar arasındaki mesafedir), diyafram ile arka plakanın oluşturduğu kondansatörün sığası ses dalgalarıyla birlikte değişir.
3. **Gerilim (potansiyel) değişimi:** Kalıcı elektrik yüküne sahip olan elektret, kondansatördeki yükü sabit tutar. Diyaframın hareketiyle sığa değiştiğinde, kondansatör levhaları arasındaki gerilim (potansiyel) de değişmek zorundadır (Q = CV; burada Q yük, C sığa, V gerilimdir). Q sabit olduğundan (elektret sayesinde), C’deki bir değişim V’de değişime neden olur.
4. **Dahili FET ile yükseltme:** Elektret kondansatörün ürettiği gerilim değişimi çok küçüktür ve çıkış empedansı çok yüksektir. Bu sinyali kullanılabilir hâle getirmek için çoğu elektret mikrofonda, doğrudan mikrofon gövdesine yerleştirilmiş bir alan etkili transistör (FET) bulunur. Bu FET bir empedans dönüştürücü (buffer) görevi görür: kondansatörün yüksek empedansını çok daha düşük bir çıkış empedansına çevirerek sinyalin önemli bir kayıp olmadan daha uzun mesafelere iletilmesini sağlar. FET’in çalışması için küçük bir harici besleme (genellikle 1.5 V ile 10 V arası) gerekir. Bu besleme, elektretin kendisini polarmak için kullanılmasa da çoğu zaman “polarma gerilimi” (bias) olarak adlandırılır.
5. **Çıkış sinyali:** FET’in çıkışı, diyaframın algıladığı ses basıncı değişimlerini temsil eden bir alternatif gerilim sinyalidir.

## 2. **Elektret Mikrofonun Temel Parçaları**
- **Elektret kapsül:** Mikrofonun kalbidir; diyaframı, (elektretli) arka plakayı ve çoğu zaman empedans uyumlandırma FET’ini içerir. Genellikle küçüktür (birkaç milimetre çapında).
- **Diyafram:** İletken bir malzemeyle kaplı, titreşen zar.
- **Arka plaka (elektret):** Elektret malzemeden yapılmış sabit plaka veya üzerine elektret malzeme tutturulmuş metal plaka.
- **FET (alan etkili transistör):** Kapsülün içine veya çok yakınına yerleştirilmiş empedans yükselteci. Çalışması için harici besleme gerekir.
- **Gövde:** İç parçaları korur ve montaj için mekanik arayüz sağlar.
- **Çıkış konnektörü:** Mikrofonun bir ön yükseltece veya başka bir kayıt cihazına bağlanmasını sağlar. Yaygın konnektörler arasında TRS (jak), XLR ve bazı cihazlara özgü konnektörler bulunur.

## 3. **Elektret Mikrofon Çeşitleri**
Elektret mikrofonlar çeşitli ölçütlere göre sınıflandırılabilir:

### **Diyafram türü:**
  - *Folyo (foil) elektret mikrofonlar:* Diyaframın kendisi elektret malzemeden yapılmış ince bir filmdir.
  - *Arka (back) elektret mikrofonlar:* Elektret, arka plakaya yerleştirilmiştir. En yaygın türdür.
  - *Ön (front) elektret mikrofonlar:* Elektret, diyaframın karşısındaki ön kapağın iç yüzeyine yerleştirilmiştir.

### **Yönlülük (kutupsal desen):** Tüm mikrofonlar gibi elektret mikrofonların da farklı yönlerden gelen seslere duyarlılığını belirleyen farklı yönlülük türleri vardır:
  - *Çok yönlü (omnidirectional):* Her yönden gelen sese duyarlıdır.
  - *Kardioid:* Önden gelen sese daha duyarlıdır ve arkadan gelen sesi bastırır.
  - *Süperkardioid ve hiperkardioid:* Kardioidden daha dar yönlülüğe sahiptir, arkada bir miktar duyarlılık gösterir.
  - *Çift yönlü (8 şekli):* Önden ve arkadan gelen sese duyarlıdır, yanlardan gelen sesi bastırır.

### **Çıkış türü:**
  - *İki telli mikrofonlar:* İki bağlantı teli vardır: biri çıkış sinyali ve FET beslemesi, diğeri toprak için.
  - *Üç telli mikrofonlar:* Üç teli vardır: biri çıkış sinyali, biri FET beslemesi, biri de ayrı toprak için.

## **Kullanım Alanları:**
  - *Cep telefonu ve taşınabilir cihaz mikrofonları:* Küçük, hafif ve düşük güçlü.
  - *Kulaklık seti ve kulak içi kulaklık mikrofonları:* Sesi ortam gürültüsünden ayırmak için çoğunlukla küçültülmüş ve kardioid yönlülükte.
  - *Yaka mikrofonları:* Röportaj ve sunumlarda kullanılan küçük çok yönlü veya kardioid mikrofonlar.
  - *Kayıt mikrofonları (amatör ve profesyonel):* Çeşitli yönlülük ve ses kalitelerinde bulunur.
  - *Gözetleme ve güvenlik sistemi mikrofonları.*

### 4. **Elektret Mikrofonların Avantajları**
- **Basitlik ve küçük boyut:** Karmaşık bir harici polarma gerilimine gerek olmaması çok küçük tasarımlara olanak tanır.
- **Daha düşük maliyet:** Üretimleri genellikle harici polarmalı kondansatör mikrofonlardan daha ucuzdur.
- **Düşük güç tüketimi:** Dahili FET yükselteç çok az akım çeker; bu da onları pille çalışan taşınabilir cihazlar için ideal kılar.
- **İyi duyarlılık ve frekans tepkisi:** Birçok uygulamada geleneksel kondansatör mikrofonlarla karşılaştırılabilir duyarlılık ve frekans tepkisi sunabilirler.
- **Göreli dayanıklılık:** Şiddetli mekanik darbelere duyarlı olsalar da genellikle bazı diğer mikrofon türlerinden daha dayanıklıdırlar.

### 5. **Elektret Mikrofonların Dezavantajları**
- **Elektretin ömrü:** Elektret yükü çok uzun süre dayanacak şekilde tasarlansa da, özellikle aşırı sıcaklık ve nem koşullarında zamanla yavaşça azalabilir ve bu da duyarlılığın düşmesine yol açabilir.
- **Değişken ses kalitesi:** Ses kalitesi, tasarıma ve bileşen kalitesine göre önemli ölçüde değişebilir. Ucuz modeller, yüksek kaliteli stüdyo kondansatör mikrofonlarına göre daha fazla gürültüye ve daha az doğrusal bir frekans tepkisine sahip olabilir.
- **Besleme gereksinimi (FET için):** Kapsülün kendisi için polarma gerekmese de dahili FET için küçük bir besleme gerekir.
- **Elektromanyetik girişime (EMI) duyarlılık:** Mikrofon doğru şekilde ekranlanmamışsa dahili yükselteç devresi girişimden etkilenebilir.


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
- [Kuvars kristal.](/component/quartz)
- [NE555 (zamanlayıcı entegresi).](/component/NE555)
- [TL494 (PWM entegresi).](/component/tl494)
- [TDA2822 (ses entegresi).](/component/tda2822)
- [LM386 (ses entegresi).](/component/lm386)
- [TDA3886 (ses entegresi).](/component/tda3886)
- [74HCxx (lojik entegreleri).](/component/serie74hcxx)

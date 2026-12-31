title: Transistör Nedir? Nasıl Çalışır? BJT ve FET
description: Transistörlerin temellerini keşfedin. BJT, FET, NPN ve PNP farklarını ve transistörlerin elektrik sinyallerini nasıl yükselttiğini veya anahtarladığını öğrenin.
image: /component_all_transistor.png

# Transistör  

Transistör, elektrik sinyallerinin yükseltilmesinde ve anahtarlanmasında kilit rol oynayan temel bir elektronik bileşendir. Bilgisayarlar, televizyonlar, cep telefonları, radyolar vb. çok sayıda elektronik cihazda yaygın olarak kullanılır (bir işlemci, nanometre ölçeğinde milyarlarca transistör içerebilir). Bipolar transistör üç yarı iletken katmandan oluşur: N tipi (negatif), P tipi (pozitif) ve yine N tipi (negatif) veya bunun tersi; böylece iki PN eklemi meydana gelir. Transistörler iki ana türe ayrılabilir: **bipolar jonksiyonlu transistör (BJT)** ve **alan etkili transistör (FET)**.  

Aşağıdaki ilgili resimlere ve sembollere bakın:  

---
   ![Transistör çeşitleri ve sembolleri.](/componentOpen/transistors_types.png)

## **Bipolar (BJT - Bipolar Jonksiyonlu Transistör)**  
Bipolar transistör, katkılanmış üç yarı iletken katmandan (NPN veya PNP) oluşan üç uçlu (emiter, beyz, kolektör) elektronik bir bileşendir. Anahtar veya akım yükselteci olarak çalışır; **beyze** uygulanan küçük bir akım, **emiter** ile **kolektör** arasındaki daha büyük bir akımı kontrol eder. Gerilim kutupları ve akım yönü bakımından farklı olan iki ana türü vardır: **NPN** ve **PNP**.  

### **Kazanç Kavramı**  
Transistörün bir elektrik sinyalini akım, gerilim veya güç olarak yükseltme yeteneğini ifade eder. Transistörün bir sinyalin genliğini (yüksekliğini/gerilimini) artırmadaki etkinliğini ölçen temel bir parametredir.  

Bipolar transistörde, yükseltme için en yaygın bağlantı olan **ortak emiterli bağlantıda** sık kullanılan başlıca iki kazanç türü vardır:  

1. **Akım kazancı (β veya hFE)**  
   - Çıkış akımı olan **kolektör akımının (Ic)**, giriş akımı olan **beyz akımına (Ib)** oranıdır.  
   - Transistörün, kolektörde daha büyük bir akım oluşturmak için beyze verilen akımı kaç kat yükselttiğini gösterir.  
   - Küçük sinyal transistörlerinde tipik β değeri **50 ile 300** arasındadır, ancak güç transistörlerinde veya Darlington çiftleri gibi özel yapılandırmalarda farklı olabilir.  
   - **Formül:** β = Ic / Ib  

2. **Gerilim kazancı (Av)**  
   - Bipolar transistörlü bir yükselteç devresinde gerilim kazancı, **çıkış geriliminin (kolektörde)** **giriş gerilimine (beyzde)** oranıdır.  
   - Bu kazancın değeri, devrenin yapısına (kullanılan dirençler vb.) ve transistörün özelliklerine bağlıdır.  

Özetle bipolar transistörün **kazancı**, çıkış sinyalini elde etmek için giriş sinyalinin kaç katına çıkarıldığını gösteren bir çarpandır. Yüksek kazanç, daha fazla yükseltme demektir. Bu parametre, bipolar transistörlü bir yükselteç devresinin performansını belirlemek için çok önemlidir. Transistör kazancının sabit olmadığını; kolektör akımına, kolektör-emiter gerilimine, sıcaklığa ve sinyal frekansına göre değişebileceğini unutmamak gerekir.  

---  
![FET ve BJT transistörlerin karşılaştırması](/componentOpen/fet_vs_bjt.png)

## **Alan Etkili (FET - Field-Effect Transistor)**  
Alan etkili transistör, kaynak (source) ile savak (drain) arasındaki akımın kapıya (gate) uygulanan bir **elektrik alanıyla** kontrol edildiği, üç uçlu (**source, drain, gate**) elektronik bir bileşendir. Akımla kontrol edilen bipolar transistörlerin aksine FET’ler **gerilimle kontrol edilir**; bu da onlara çok yüksek giriş empedansı kazandırır. İki ana türü vardır: **JFET (jonksiyonlu FET)** ve **MOSFET (metal-oksit-yarı iletken FET)**; her birinin alt grupları vardır (N kanallı veya P kanallı; MOSFET’lerde zenginleştirmeli veya fakirleştirmeli mod). Kısacası, gerilimle kontrol edilen bir anahtar veya yükselteçtir.  

### **1. JFET (Jonksiyonlu Alan Etkili Transistör)**  
JFET, source ile drain arasındaki iletimin gate’e uygulanan gerilimle kontrol edildiği bir alan etkili transistör türüdür.  

**Temel noktalar:**  
- **Elektrik alanıyla çalışma:** Akımla kontrol edilen bipolar transistörlerin aksine JFET, source ile drain arasındaki iletken kanalın genişliğini değiştirmek için elektrik alanı kullanır.  
- **PN eklemi:** Gate, iletken kanalla birlikte bir PN eklemi oluşturur. Bu ekleme ters gerilim uygulamak, kanalı daraltan bir fakirleşme bölgesi oluşturur ve source ile drain arasındaki akımı azaltır.  
- **Gerilimle kontrol:** Gate gerilimindeki küçük bir değişim, drain-source akımında büyük bir değişime yol açabilir.  
- **Yüksek giriş empedansı:** Ters polarmalı PN eklemi sayesinde JFET, gate’te çok yüksek giriş empedansı gösterir; yani kontrol devresinden çok az akım çeker.  
- **İki tür:** İletken kanalda kullanılan yarı iletkenin türüne göre N kanallı ve P kanallı JFET’ler.  
- **Kullanım alanları:** Yükselteçlerde, anahtarlarda ve yüksek giriş empedanslı devrelerde kullanılır.  

### **2. MOSFET (Metal-Oksit-Yarı İletken FET)**  
MOSFET de bir alan etkili transistör türüdür, ancak gate’in akımı kontrol etme biçimi JFET’ten farklıdır.  

**Temel noktalar:**  
- **Yalıtılmış gate:** MOSFET’in belirleyici özelliği, gate’inin iletken kanaldan ince bir oksit tabakasıyla (genellikle silisyum dioksit, SiO₂) yalıtılmış olmasıdır. “Metal-oksit-yarı iletken” adı bu yapıdan gelir.  
- **Elektrik alanıyla kontrol (gate akımı yok):** Gate’e gerilim uygulamak, oksit boyunca bir elektrik alanı oluşturur. Bu alan, alttaki kanala yük taşıyıcıları (elektronlar veya delikler) çeker ya da onları iter; kanalın iletkenliğini ve dolayısıyla source ile drain arasındaki akımı değiştirir. Gate yalıtımı sayesinde gate akımı pratikte sıfırdır.  
- **İki çalışma modu:**  
  - **Zenginleştirmeli (enhancement) mod:** Gate gerilimi sıfırken kanal yoktur. Uygun bir gate gerilimi uygulandığında iletken bir kanal oluşur. Anahtar olarak kullanılan en yaygın türdür.  
  - **Fakirleştirmeli (depletion) mod:** Gate gerilimi sıfırken kanal zaten vardır. Uygun (ters kutuplu) bir gate gerilimi uygulandığında yük taşıyıcıları itilerek kanalın iletkenliği azalır.  
- **İki kanal türü:** JFET’ler gibi MOSFET’lerin de kanaldaki yük taşıyıcılarının türüne göre **N kanallı (NMOS)** ve **P kanallı (PMOS)** çeşitleri vardır.  
- **Son derece yüksek giriş empedansı:** Gate’in oksit yalıtımı, MOSFET’lere JFET’lerden bile daha yüksek giriş empedansı kazandırır; genellikle birkaç gigaohm düzeyindedir.  
- **Kullanım alanları:** MOSFET’ler dijital elektronikte (mikroişlemciler, bellekler), güç kaynaklarında, yükseltmede ve güç anahtarlamada her yerde bulunur.  

### **RF Güç FET’i (LDMOS - Yanal Difüzyonlu MOSFET)**  
LDMOS, daha iyi gerilim dayanımı için **yanal yapıya** sahip özel bir **yüksek güçlü RF MOSFET’tir**.  

**Temel noktalar:**  
- **Yanal yapı:** Dikey yapılı klasik güç MOSFET’lerinin aksine LDMOS transistörler düzlemsel (yanal) bir tasarıma sahiptir. Bu yapı, elektrik alanı dağılımını optimize eder ve gerilim dayanımını artırır.  
- **Çift difüzyon:** Kanal, iki katkı difüzyonu adımıyla oluşturulur; bu, uzunluğunun ve katkılamasının hassas kontrolünü sağlayarak RF performansını ve delinme gerilimini optimize eder.  
- **Başlıca kullanım alanları:** Hücresel baz istasyonları için RF güç yükselteçleri, radar, radyo/TV yayıncılığı, endüstriyel RF/mikrodalga ısıtma ve bazı yüksek güçlü ses uygulamaları.  

## **Hibrit (IGBT - Yalıtılmış Kapılı Bipolar Transistör)**  
IGBT, bir **MOSFET’i (giriş)** ve bir **bipolar transistörü (çıkış)** birleştiren hibrit bir transistördür. Gate-emiter gerilimiyle kontrol edilir (MOSFET gibi), ancak (kolektör ile emiter arasında) bipolar transistörün iletim özelliklerine sahiptir.  

**Avantajları:**  
- Düşük gate sürme gücü (MOSFET gibi).  
- Yüksek gerilimlerde (aynı çip boyutu için) MOSFET’lerden daha düşük iletim kayıpları.  
- MOSFET’lerden çok daha yüksek gerilimlere dayanabilir.  

**Kullanım alanları:**  
- Güç elektroniği (inverterler, motor sürücüleri, elektrikli araçlar).  

---  

### **Özet Tablo**  

| **Tür**        | **Kontrol yöntemi** | **Temel özellikler**               | **Kullanım alanları**                |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Akım (beyz)     | Yüksek akım kazancı, hızlı anahtarlama | Yükselteçler, analog devreler      |  
| **JFET**       | Gerilim (gate)    | Yüksek giriş empedansı, basit tasarım | Düşük gürültülü yükselteçler, analog anahtarlar |  
| **MOSFET**     | Gerilim (gate)    | Çok yüksek giriş empedansı, ölçeklenebilir | Dijital lojik, güç elektroniği |  
| **LDMOS**      | Gerilim (gate)    | RF/yüksek güç için optimize edilmiş  | Hücresel baz istasyonları, radar     |  
| **IGBT**       | Gerilim (gate)    | Yüksek güç verimi                    | Motor sürücüleri, inverterler, elektrikli araçlar |  

### *Diğer bileşenlere de bakın:*
- [Direnç.](/component/resistance)
- [Kondansatör.](/component/capacitor)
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

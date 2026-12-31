title: Tristör (SCR) Nedir? Çalışma Prensibi ve Devresi
description: Tristörün elektronik kontrollü bir anahtar olarak nasıl çalıştığını öğrenin. Kapı tetiklemesini, anottan katoda akımı ve SCR elektroniğini keşfedin.
image: /component_thyristor.png

# Tristör  
![Tristör](/component_thyristor.png)
İletime geçmek ve büyük bir akımın geçmesine izin vermek için küçük bir “itmeye” (kısa süreli bir akıma) ihtiyaç duyan özel bir elektrik anahtarıdır. Bir kez iletime geçince, ilk “itme” ortadan kalksa bile akım iletmeye devam eder ve ancak üzerinden geçen akım kesildiğinde (sıfıra indirildiğinde) kesime geçer.  

## **Tanım:**  
Tristör, kapısına (gate) uygulanan kısa süreli bir akımla tetiklenen, elektronik kontrollü bir anahtar gibi davranan, üç uçlu (anot, katot, kapı) ve tek yönlü bir yarı iletken bileşendir. Bu akımla tetiklendikten sonra anottan katoda büyük bir akım iletir ve ana akım kesilene veya tersine dönene kadar, kapı akımı kaldırılsa bile iletimde kalır.  

### **Daha ayrıntılı inceleyelim:**  

### **Yapısı:**  
Sırayla katkılanmış dört P ve N tipi yarı iletken katmandan (PNPN) oluşur ve bunlar üç eklem meydana getirir.  

 ### **Uçları:**  
*Üç ana ucu vardır:*  
- **Anot (A):** Akımın girdiği pozitif uç.  
- **Katot (K):** Akımın çıktığı negatif uç.  
- **Kapı (G):** İletimi başlatan kontrol elektrodu.  

 ## **Çalışması:**  
- **Kesim durumu (OFF):** Kapıya akım uygulanmadığı sürece (veya anot-katot gerilimi çok düşükse) tristör akım iletmez. Açık bir anahtar gibi davranır.  
- **Tetikleme (iletime geçme):** Kapıya, katoda göre pozitif kısa süreli bir akım uygulanarak tristör “tetiklenir”. İç eklemler, anottan katoda büyük bir akımın geçmesine izin verecek şekilde polarlanır.  
- **İletim durumu (ON):** Tetiklendikten sonra tristör, kapı akımı kaldırılsa bile iletimde kalır. Kapalı bir anahtar gibi davranır. Anot ile katot arasında pozitif gerilim korunduğu ve akım kesilmediği sürece akım geçmeye devam eder.  
- **Kesime geçme (sönme):** Tristörü kesime geçirip engelleme durumuna döndürmek için anot-katot akımı belirli bir değerin (tutma akımı) altına düşürülmeli veya anot-katot gerilimi ters çevrilmelidir.  

### **Akılda Tutulması Gereken Noktalar:**  
- **Tek yönlü:** Akım yalnızca tek yönde, anottan katoda geçebilir.  
- **Akım kontrollü:** İletime geçişi bir kapı akımı başlatır.  
- **Kendini tutan:** İletime geçtikten sonra, ana akım kesilmediği sürece iletimde kalır.  

**Özetle,** küçük bir itme alana kadar kapalı duran bir kapı düşünün. Açıldıktan sonra itme ortadan kalksa bile açık kalır ve ancak içinden geçen insan akışı tamamen durursa kapanır.  

*Tristörler, aşağıdakiler gibi güç kontrolü uygulamalarında yaygın olarak kullanılır:*  
- Işık dimmerleri  
- Motor kontrolleri  
- Güç kaynakları  
- AC doğrultma sistemleri  

---
### *Diğer bileşenlere de bakın:*
- [Direnç.](/component/resistance)
- [Kondansatör.](/component/capacitor)
- [Transistör.](/component/transistor)
- [Diyot.](/component/diode)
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

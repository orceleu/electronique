title: Lineer Gerilim Regülatörleri: 78XX, LM317 ve LDO
description: Lineer gerilim regülatörleri hakkında her şey. Giriş gerilimi veya yük akımı değişse bile çıkış gerilimini nasıl sabit tuttuklarını öğrenin.
image: /component_all_regulator.png

# Lineer Regülatör  

Lineer regülatör; giriş gerilimi, yük akımı veya sıcaklık değişse bile çıkış gerilimini sabit tutan bir elektronik devredir. Fazla gerilimi ısıya dönüştürerek çalışır; “lineer” adı ise geçiş transistörünün anahtar gibi değil, doğrusal bölgesinde çalışmasından gelir.  

Kısacası, değişken bir giriş gerilimini alıp kararlı ve önceden belirlenmiş bir çıkış gerilimi üreten bir bileşendir.  
![Lineer regülatör çeşitleri](/componentOpen/types_of_regulators.png)

## **LM317 ile Ayarlı Gerilim Regülatörü Şeması:**  

![Lineer regülatör şeması](/componentOpen/schematics_regulator.png)
![7805 regülatör şeması](/componentOpen/7805_schematic.png)

### **Temel Noktalar:**  

- **Sabit çıkış gerilimi:** Temel işlevi budur. Beslenen cihazın doğru çalışması için gereken kararlı gerilimi almasını sağlar.  
- **Isı kaybı:** Fazla gerilim (giriş ile çıkış gerilimi arasındaki fark) ile yük akımının çarpımı ısı olarak harcanır. Lineer regülatörlerin başlıca sınırlaması budur; çünkü verimi düşürür ve çoğu zaman soğutucu gerektirir.  
- **Sadelik ve düşük gürültü:** Lineer regülatörlerin uygulanması genellikle kolaydır ve çok az elektronik gürültülü bir çıkış gerilimi üretirler.  

### **Yaygın Lineer Regülatör Örnekleri:**  

1. **LDO (düşük düşümlü regülatör):**  
   - Giriş ile çıkış arasında küçük bir gerilim farkıyla (“dropout gerilimi”) çalışacak şekilde optimize edilmiş bir lineer regülatör türüdür.  
   - Giriş gerilimi istenen çıkış geriliminden yalnızca biraz yüksek olduğunda standart lineer regülatörlerden daha verimlidir.  
   - Pille çalışan uygulamalarda yaygın olarak kullanılır.  

2. **LM317:**  
   - Ayarlanabilir bir lineer gerilim regülatörüdür.  
   - Çıkış gerilimi iki harici dirençle ayarlanabilir.  
   - Geniş bir çıkış gerilimi aralığı ve makul bir çıkış akımı sağlayabilir.  

3. **78xx serisi:**  
   - Sabit pozitif lineer gerilim regülatörleridir.  
   - “xx”, sabit çıkış gerilimini gösterir (örneğin 7805 +5V, 7812 +12V verir).  
   - Regüleli pozitif gerilim elde etmek için kullanımı basittir ve kolayca bulunur.  
   - Tamamlayıcısı olan **79xx serisi** regüleli negatif gerilim sağlar (örneğin -5V için 7905).  

---
### *Diğer bileşenlere de bakın:*
- [Direnç.](/component/resistance)
- [Kondansatör.](/component/capacitor)
- [Transistör.](/component/transistor)
- [Tristör.](/component/thyristor)
- [Bobin.](/component/inductor)
- [Optokuplör.](/component/optoCoupler)
- [Diyot.](/component/diode)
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

title: Diyak ve Triyak Nedir? Çift Yönlü Tristörler
description: Diyak (DIAC) ve triyak (TRIAC) bileşenlerinin, alternatif akım (AC) devrelerinde gücü verimli biçimde kontrol eden çift yönlü anahtarlar olarak çalışmasını keşfedin.
image: /component_all_diac.png

# DIAC/TRIAC (Diyak/Triyak)

**Diyak** (DIAC, alternatif akım diyodu) ve **triyak** (TRIAC, alternatif akım triyodu), elektrikli cihazlarda gücü kontrol etmek için alternatif akım (AC) devrelerinde kullanılan iki çift yönlü tristör türüdür. Her birinin açıklaması şöyledir:  

---

## **DIAC (Diyak)**  
### **Tanım:**  
Diyak, yalnızca **devrilme gerilimine (VBO)** anlık olarak ulaşıldıktan sonra akım ileten **iki uçlu, çift yönlü bir diyottur**. Tristör ailesindendir, ancak **kapı (gate) ucu yoktur**.  

### **Çalışması:**  
- Uçları arasındaki gerilim devrilme geriliminin altında kaldığı sürece diyak **kesimde** kalır.  
- Gerilim **her iki yönden herhangi birinde** bu değeri aştığında diyak aniden iletime geçer.  
- Üzerinden geçen akım, **tutma akımı (IH)** denen belirli bir değerin altına düşene kadar iletimde kalır; o noktada yeniden kesime geçer.  

### **Temel Özellikler:**  
✔ **Çift yönlü** – Akımı her iki yönde iletir.  
✔ **Kapı ucu yok** – İletime geçmesi yalnızca uçlarındaki gerilime bağlıdır.  
✔ **Simetrik devrilme gerilimi** – Tetikleme gerilimi genellikle her iki yönde aynıdır.  
✔ Başta triyaklar olmak üzere **diğer tristörler için öncelikle tetikleme elemanı** olarak kullanılır.  

### **Başlıca Kullanım Alanları:**  
- **Triyak tetikleme devreleri** (örneğin ışık dimmerlerinde ve motor hız kontrollerinde).  
- **Aşırı gerilim koruma devreleri.**  
- **Neon lambaların tetiklenmesi.**  

---

## **TRIAC (Triyak)**  
### **Tanım:**  
Triyak, **AC güç kontrolü** için kullanılan **üç uçlu, çift yönlü bir tristördür** (iki ana uç ve bir kapı). **Kapıları birbirine bağlanmış, ters paralel bağlı iki SCR (tek yönlü tristör)** gibi düşünülebilir.  

### **Çalışması:**  
- Uygun bir **kapı akımı** uygulandığında triyak, iki ana ucu arasında **her iki yönde** akım iletebilir.  
- Tetiklendikten sonra, ana akım **tutma akımının** altına düşmediği sürece kapı sinyali kaldırılsa bile **iletimde kalır**.  
- AC gerilimin her yarım periyodunun sonunda ana akım sıfıra yaklaştığında kesime geçer.  

### **Temel Özellikler:**  
✔ **Çift yönlü** – AC gerilimin her iki yönünde akımı kontrol edebilir.  
✔ **Kapı ucu** – İletime geçmesi, kapıya uygulanan bir sinyalle kontrol edilir.  
✔ Ana uçlardaki gerilimin kutbundan bağımsız olarak **pozitif veya negatif kapı sinyalleriyle tetiklenebilir**.  
✔ Diyaklardan **daha yüksek güçlere dayanır**.  

### **Başlıca Kullanım Alanları:**  
- **Işık dimmerleri.**  
- **AC motor hız kontrolü** (vantilatörler, küçük motorlar).  
- **Isıtma kontrolleri.**  
- **AC katı hal röleleri.**  
- **AC anahtarlama devreleri.**  

---

### **Karşılaştırma Özeti**  
| Özellik       | DIAC | TRIAC |
|--------------|------|-------|
| **Uçlar** | 2 (A1, A2) | 3 (MT1, MT2, Kapı) |
| **Tetikleme** | Gerilimle (VBO) | Kapı akımıyla kontrol edilir |
| **İletim** | Çift yönlü | Çift yönlü |
| **Kapı ucu var mı?** | Hayır | Evet |
| **Tipik kullanım** | Triyak tetikleme | AC devrelerde güç kontrolü |

### **Kısaca:**  
- **DIAC** = **Tetikleme elemanı** (kapısız, gerilim kontrollü anahtarlama).  
- **TRIAC** = **Güç kontrol elemanı** (kapı kontrollü, dimmerlerde ve motor kontrollerinde kullanılır).  

Her ikisi de **AC güç ayarı** için vazgeçilmezdir; birçok devrede diyak, triyakın **başlatıcısı** görevini görür.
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
- [LM386 (ses entegresi).](/component/lm386)
- [TDA3886 (ses entegresi).](/component/tda3886)
- [74HCxx (lojik entegreleri).](/component/serie74hcxx)

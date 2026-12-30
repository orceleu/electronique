title: Condensador (capacitor): qué es, tipos, función y símbolos
description: Entiende cómo un condensador almacena energía en un campo eléctrico. Conoce sus tipos, los materiales dieléctricos y sus símbolos en los esquemas.
image: /component_all_capacitor.png

# Condensador

Un condensador (o capacitor) es un componente electrónico pasivo que almacena energía eléctrica en un campo eléctrico. Actúa como un depósito de electricidad y consta de dos placas conductoras (llamadas electrodos) separadas por un material aislante (llamado dieléctrico). Cuando se aplica una tensión entre las dos placas, se acumulan cargas eléctricas opuestas en cada una y se crea un campo eléctrico.  

Hay varios tipos de condensadores, que se diferencian por su composición y su funcionamiento. Observa los distintos tipos con sus símbolos.  
![Tipos de condensadores según su composición y funcionamiento](/componentOpen/types_of_capacitors.png)

**Funcionamiento:**  
*Carga:* cuando se aplica una tensión, los electrones se acumulan en una placa, que queda con carga negativa, mientras que la otra pierde electrones y queda con carga positiva.  
*Descarga:* cuando se retira la tensión, el condensador puede liberar la energía almacenada.  

## Características principales:
*Capacitancia (C):* se mide en faradios (F) e indica la cantidad de carga que el condensador puede almacenar para una tensión dada. Depende de la superficie de las placas, de la distancia entre ellas y de la naturaleza del dieléctrico.  
*Tensión nominal:* tensión máxima que el condensador puede soportar sin riesgo de ruptura (fallo del dieléctrico).  

**Aplicaciones:**  
- **Filtrado:** en fuentes de alimentación, para suavizar la tensión.  
- **Almacenamiento de energía:** en circuitos electrónicos, para suministrar potencia instantánea.  
- **Acoplamiento y desacoplamiento:** para bloquear la corriente continua (DC) y dejar pasar la corriente alterna (AC).  
- **Temporización:** en circuitos de temporización (como los osciladores).  

## Tipos

## Polarizados:

### **Condensador electrolítico**
![Condensador electrolítico, un condensador polarizado que utiliza un electrolito](/componentOpen/electrolytic_cap.png)

Un condensador electrolítico es un condensador polarizado que usa un electrolito (líquido o sólido) como uno de sus electrodos para lograr una alta capacitancia en un tamaño reducido. Es uno de los condensadores más usados en electrónica, sobre todo en circuitos que requieren valores grandes. Ofrece una capacitancia alta (desde microfaradios (µF) hasta faradios (F)), pero su tensión nominal es limitada.  

*Aplicaciones:*  
 *Filtrado de fuentes de alimentación:* para suavizar la tensión continua después de la rectificación (por ejemplo, C1).
 ![Esquema de filtrado de una fuente: suaviza la tensión continua después de la rectificación](/componentOpen/diodebridge.png)
 *Acoplamiento AC:* en circuitos de audio, para bloquear la componente continua y dejar pasar las señales alternas.  
 *Almacenamiento de energía:* en circuitos que requieren una capacitancia alta.  

**Precaución:**  
*Inversión de polaridad:* invertir la polaridad puede dañar gravemente el condensador, provocar una fuga de electrolito o incluso una explosión.  
*Vida útil:* los condensadores electrolíticos tienen una vida útil limitada, sobre todo a temperaturas altas.  

---  

## No polarizados:  

### **1. Condensador cerámico**

  - El dieléctrico es de cerámica, un material no conductor.  
  - Suele ser pequeño y barato.

**Características:**

  - *No polarizado:* se puede conectar en cualquier sentido.  
  - *Baja capacitancia:* normalmente de picofaradios (pF) a microfaradios (µF).  
  - *Buen rendimiento en alta frecuencia:* excelente gracias a su baja inductancia.  
  - *Estabilidad térmica:* muy buena en la clase 1 (C0G/NP0) y menor en la clase 2 (X7R, Y5V).

**Aplicaciones:**  
  - Desacoplamiento en circuitos digitales.  
  - Filtrado de alta frecuencia.  
  - Circuitos de RF (radiofrecuencia).  

*Desventajas:*
  - Baja capacitancia en comparación con los condensadores electrolíticos.  
  - En la clase 2, la capacitancia baja con la tensión continua aplicada, y el efecto piezoeléctrico puede generar ruido.  

---  

### **2. Condensador de película**

*Descripción:*
   El dieléctrico es una película plástica (poliéster, polipropileno, policarbonato, etc.).  
   Los electrodos suelen ser metal depositado sobre la película.  

*Características:*  
  - No polarizado: se puede usar en circuitos de AC o DC.  
  - Capacitancia media: de nanofaradios (nF) a microfaradios (µF).  
  - Bajas pérdidas: excelente estabilidad y poca disipación de energía.  
  - Larga vida útil: muy fiable y duradero.  

**Aplicaciones:**  
  - Filtrado de audio (alta calidad de sonido).  
  - Acoplamiento y desacoplamiento en circuitos analógicos.  
  - Circuitos de potencia (polipropileno para alta tensión).  

**Desventajas:**  
  - Más voluminoso que un condensador cerámico de capacitancia similar.  
  - Más caro que un condensador cerámico.  

---  

### **3. Condensador variable**  
- **Descripción:**  
  - Su capacitancia se puede ajustar de forma manual o electrónica.  
  - Suele constar de placas metálicas móviles (rotor) y placas fijas (estator) separadas por un dieléctrico (aire, cerámica, etc.).  
- **Características:**  
  - Capacitancia ajustable: varía según la posición de las placas.  
  - Rango de capacitancia: normalmente de unos pocos picofaradios (pF) a unos cientos de pF.  
  - No polarizado: se puede usar en circuitos de AC o DC.  
- **Aplicaciones:**  
  - Sintonía de frecuencia en radios (antiguas radios de galena o de transistores).  
  - Circuitos de sintonía de RF en electrónica.  
- **Desventajas:**  
  - Mecánicamente frágil (modelos manuales).  
  - Capacitancia limitada en comparación con otros tipos.  

---  

### **Cómo leer el valor**

**Condensadores cerámicos:**
 ![Cómo leer el valor de un condensador cerámico](/componentOpen/capacitor_decodage.png)
Para descifrar el valor → usa una **calculadora**.

### *Consulta otros componentes:*
- [Resistencia.](/component/resistance)
- [Transistor.](/component/transistor)
- [Diodo.](/component/diode)
- [Tiristor.](/component/thyristor)
- [Inductor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Regulador.](/component/regulator)
- [Sensor de efecto Hall.](/component/hallSensor)
- [Diac-Triac.](/component/diac)
- [Transformador.](/component/transformer)
- [Resonador cerámico.](/component/ceramic-resonator)
- [Relé.](/component/relay)
- [Fusible.](/component/fuse)
- [Micrófono electret.](/component/electret-micro)
- [Cristal de cuarzo.](/component/quartz)
- [NE555 (temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de audio).](/component/tda2822)
- [LM386 (CI de audio).](/component/lm386)
- [TDA3886 (CI de audio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)

title: ¿Qué es un transistor y cómo funciona? BJT, FET y MOSFET
description: Descubre los fundamentos del transistor: BJT, FET, diferencias entre NPN y PNP, y cómo amplifica o conmuta señales eléctricas.
image: /component_all_transistor.png

# Transistor  

Un transistor es un componente electrónico fundamental que cumple un papel clave en la amplificación y la conmutación de señales eléctricas. Se usa en numerosos dispositivos electrónicos, como computadoras, televisores, teléfonos móviles, radios, etc. (un procesador puede contener miles de millones, con dimensiones nanométricas). En su forma bipolar, el transistor se compone de tres capas de material semiconductor: tipo N (negativo), tipo P (positivo) y de nuevo tipo N (negativo), o al revés, que forman dos uniones PN. Los transistores se dividen en dos tipos principales: el **transistor de unión bipolar (BJT)** y el **transistor de efecto de campo (FET)**.  

Observa las imágenes y los símbolos correspondientes:  

---
   ![Tipos de transistores y sus símbolos](/componentOpen/transistors_types.png)

## **Bipolar (BJT - Bipolar Junction Transistor)**  
Un transistor bipolar es un componente electrónico de tres terminales (emisor, base y colector) formado por tres capas semiconductoras dopadas (NPN o PNP). Funciona como interruptor o amplificador de corriente: una pequeña corriente aplicada a la **base** controla una corriente mayor entre el **emisor** y el **colector**. Hay dos tipos principales, **NPN** y **PNP**, que se diferencian por la polaridad de las tensiones y el sentido de la corriente.  

### **El concepto de ganancia**  
Es la capacidad del transistor de amplificar una señal eléctrica, ya sea en corriente, tensión o potencia. Es un parámetro fundamental que cuantifica la eficacia del transistor para aumentar la amplitud (altura/tensión) de una señal.  

En un transistor bipolar hay principalmente dos tipos de ganancia, que se usan sobre todo en la **configuración de emisor común**, el montaje más típico para amplificar:  

1. **Ganancia de corriente (β o hFE)**  
   - Es la relación entre la **corriente de colector (Ic)**, la corriente de salida, y la **corriente de base (Ib)**, la corriente de entrada.  
   - Indica cuántas veces amplifica el transistor la corriente inyectada en su base para producir una corriente mayor en el colector.  
   - Un valor típico de β está entre **50 y 300** en transistores de pequeña señal, pero puede ser distinto en transistores de potencia o en configuraciones específicas como los pares Darlington.  
   - **Fórmula:** β = Ic / Ib  

2. **Ganancia de tensión (Av)**  
   - En un circuito amplificador con transistor bipolar, la ganancia de tensión es la relación entre la **tensión de salida (en el colector)** y la **tensión de entrada (en la base)**.  
   - El valor de esta ganancia depende de la configuración del circuito (resistencias utilizadas, etc.) y de las características del transistor.  

En resumen, la **ganancia** de un transistor bipolar es un factor que indica por cuánto se multiplica la señal de entrada para obtener la señal de salida. Una ganancia alta significa una mayor amplificación. Este parámetro es crucial para determinar el rendimiento de un circuito amplificador basado en un transistor bipolar. Es importante señalar que la ganancia de un transistor no es constante: puede variar según la corriente de colector, la tensión colector-emisor, la temperatura y la frecuencia de la señal.  

---  
![Comparación entre transistores FET y BJT](/componentOpen/fet_vs_bjt.png)

## **De efecto de campo (FET - Field-Effect Transistor)**  
Un transistor de efecto de campo es un componente electrónico de tres terminales (**fuente, drenador y puerta**: source, drain, gate) en el que la corriente entre la fuente y el drenador se controla mediante un **campo eléctrico** aplicado a la puerta. A diferencia de los transistores bipolares, que se controlan por corriente, los FET se **controlan por tensión**, lo que les da una impedancia de entrada muy alta. Hay dos tipos principales: **JFET (FET de unión)** y **MOSFET (FET metal-óxido-semiconductor)**, cada uno con subcategorías (canal N o canal P, y enriquecimiento o empobrecimiento en los MOSFET). En pocas palabras, es un interruptor o amplificador controlado por tensión.  

### **1. JFET (transistor de efecto de campo de unión)**  
Un JFET es un tipo de transistor de efecto de campo en el que la conducción entre la fuente y el drenador se controla con una tensión aplicada a la puerta.  

**Puntos clave:**  
- **Funcionamiento por campo eléctrico:** a diferencia de los transistores bipolares, controlados por corriente, el JFET usa un campo eléctrico para modular el ancho de un canal conductor entre la fuente y el drenador.  
- **Unión PN:** la puerta forma una unión PN con el canal conductor. Al aplicar una tensión inversa a esta unión, se crea una zona de agotamiento que estrecha el canal y reduce la corriente entre la fuente y el drenador.  
- **Control por tensión:** una pequeña variación de la tensión de puerta puede causar una gran variación de la corriente drenador-fuente.  
- **Alta impedancia de entrada:** gracias a la unión PN polarizada en inversa, el JFET presenta una impedancia de entrada muy alta en la puerta, es decir, toma muy poca corriente del circuito de control.  
- **Dos tipos:** JFET de canal N y de canal P, según el tipo de semiconductor del canal conductor.  
- **Aplicaciones:** amplificadores, interruptores y circuitos de alta impedancia de entrada.  

### **2. MOSFET (FET metal-óxido-semiconductor)**  
Un MOSFET es otro tipo de transistor de efecto de campo, pero se diferencia del JFET en la forma en que la puerta controla la corriente.  

**Puntos clave:**  
- **Puerta aislada:** lo que define a un MOSFET es que su puerta está aislada del canal conductor por una fina capa de óxido (normalmente dióxido de silicio, SiO₂). De esta estructura viene el nombre «metal-óxido-semiconductor».  
- **Control por campo eléctrico (sin corriente de puerta):** al aplicar una tensión a la puerta, se crea un campo eléctrico a través del óxido. Este campo atrae (o repele) portadores de carga (electrones o huecos) en el canal situado debajo, modula su conductividad y, con ella, la corriente entre la fuente y el drenador. Gracias al aislamiento de la puerta, la corriente de puerta es prácticamente nula en régimen estático.  
- **Dos modos de funcionamiento:**  
  - **Modo de enriquecimiento:** no hay canal con tensión de puerta nula. Al aplicar una tensión de puerta adecuada se crea un canal conductor. Es el tipo más común como interruptor.  
  - **Modo de empobrecimiento:** ya existe un canal con tensión de puerta nula. Al aplicar una tensión de puerta adecuada (de polaridad opuesta), se reduce la conductividad del canal al repeler los portadores de carga.  
- **Dos tipos de canal:** como los JFET, los MOSFET existen en **canal N (NMOS)** y **canal P (PMOS)**, según los portadores de carga mayoritarios del canal.  
- **Impedancia de entrada extremadamente alta:** el aislamiento de óxido de la puerta da a los MOSFET una impedancia de entrada aún mayor que la de los JFET, normalmente del orden de varios gigaohmios.  
- **Aplicaciones:** los MOSFET están en todas partes en la electrónica digital (microprocesadores, memorias), las fuentes de alimentación, la amplificación y la conmutación de potencia.  

### **FET de potencia para RF (LDMOS - Laterally Diffused MOSFET)**  
Un LDMOS es un **MOSFET de RF de alta potencia** especializado, con una **estructura lateral** que soporta mejor la tensión.  

**Puntos clave:**  
- **Estructura lateral:** a diferencia de los MOSFET de potencia convencionales, de estructura vertical, los transistores LDMOS tienen un diseño planar (lateral). Esta configuración optimiza la distribución del campo eléctrico y mejora la tensión que soportan.  
- **Doble difusión:** el canal se forma con dos etapas de difusión de impurezas, lo que permite controlar con precisión su longitud y su dopado, y optimizar el rendimiento en RF y la tensión de ruptura.  
- **Aplicaciones principales:** amplificadores de potencia de RF para estaciones base de telefonía móvil, radares, emisoras de radio y TV, calentamiento industrial por RF/microondas y algunas aplicaciones de audio de alta potencia.  

## **Híbrido (IGBT - Insulated Gate Bipolar Transistor)**  
El IGBT es un transistor híbrido que combina un **MOSFET (entrada)** y un **transistor bipolar (salida)**. Se controla con la tensión puerta-emisor (como un MOSFET), pero tiene las características de conducción (entre colector y emisor) de un transistor bipolar.  

**Ventajas:**  
- Baja potencia de control de la puerta (como un MOSFET).  
- Menores pérdidas de conducción (para un tamaño de chip dado) que un MOSFET de alta tensión.  
- Puede manejar tensiones mucho más altas que los MOSFET.  

**Aplicaciones:**  
- Electrónica de potencia (inversores, control de motores, vehículos eléctricos).  

---  

### **Tabla resumen**  

| **Tipo**       | **Control**       | **Características principales**      | **Aplicaciones**                     |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Corriente (base) | Alta ganancia de corriente, conmutación rápida | Amplificadores, circuitos analógicos |  
| **JFET**       | Tensión (puerta)  | Alta impedancia de entrada, diseño sencillo | Amplificadores de bajo ruido, interruptores analógicos |  
| **MOSFET**     | Tensión (puerta)  | Impedancia de entrada altísima, muy miniaturizable | Lógica digital, electrónica de potencia |  
| **LDMOS**      | Tensión (puerta)  | Optimizado para RF y alta potencia   | Estaciones base de telefonía, radares |  
| **IGBT**       | Tensión (puerta)  | Alta eficiencia en potencia          | Control de motores, inversores, vehículos eléctricos |

### *Consulta otros componentes:*
- [Resistencia.](/component/resistance)
- [Condensador.](/component/capacitor)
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

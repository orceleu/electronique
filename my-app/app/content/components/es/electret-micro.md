title: Micrófono electret: qué es, cómo funciona y tipos
description: Conoce los micrófonos electret: su carga electrostática permanente los hace perfectos para teléfonos y dispositivos electrónicos portátiles.
image: /component_micro.png

# Micrófono electret

Un micrófono electret es un tipo de micrófono de condensador (o capacitivo) que usa un material electret con una carga electrostática permanente. A diferencia de los micrófonos de condensador tradicionales, que necesitan una tensión de polarización externa, los electret llevan esa carga incorporada, por lo que son más simples, más pequeños y a menudo más baratos. Están muy extendidos en una enorme variedad de aplicaciones, desde teléfonos móviles hasta sistemas de grabación profesionales.

*Aquí tienes una explicación detallada de los micrófonos electret:*

## 1. **Principio de funcionamiento**
El micrófono electret se basa en la variación de la capacitancia de un condensador causada por las ondas sonoras. Consta de dos partes principales que forman un condensador:

- **Diafragma:** membrana delgada (normalmente de plástico Mylar o Teflón) recubierta de un material conductor (a menudo una capa fina de oro o aluminio). Este diafragma es una de las placas del condensador y vibra con las ondas sonoras que recibe.
- **Placa posterior:** placa metálica fija que constituye la otra placa del condensador. Una de estas dos placas (normalmente la posterior y a veces el diafragma) lleva el material electret.

## **¿Qué es un electret?**  
Un electret es un material dieléctrico (aislante eléctrico) que ha recibido una polarización eléctrica permanente. Esta polarización es análoga a la magnetización permanente de un imán. Una vez cargado, un electret conserva una carga eléctrica interna durante muchísimo tiempo (décadas o incluso siglos) sin necesitar una fuente de alimentación externa. Entre los materiales electret comunes están ciertos polímeros como el Teflón FEP, el policarbonato y el polipropileno, que se cargan aplicando un campo eléctrico intenso durante la fabricación o mediante bombardeo de electrones.

**Cómo se convierte el sonido en una señal eléctrica:**
1. **Ondas sonoras:** las variaciones de presión del aire causadas por las ondas sonoras hacen vibrar el diafragma del micrófono.
2. **Variación de la capacitancia:** la distancia entre el diafragma que vibra y la placa posterior fija (el electret) cambia con estas vibraciones. Como la capacitancia de un condensador es inversamente proporcional a la distancia entre sus placas (C = εA/d, donde C es la capacitancia, ε la permitividad del material entre las placas, A el área de las placas y d la distancia entre ellas), la capacitancia del condensador formado por el diafragma y la placa posterior varía con las ondas sonoras.
3. **Variación de carga (o de potencial):** el electret, gracias a su carga eléctrica permanente, mantiene una carga constante en el condensador. Cuando la capacitancia cambia por el movimiento del diafragma, la tensión (o potencial) entre las placas tiene que variar (Q = CV, donde Q es la carga, C la capacitancia y V la tensión). Como Q es constante (gracias al electret), un cambio en C provoca un cambio en V.
4. **Amplificación con un FET integrado:** la variación de tensión que produce el condensador electret es muy pequeña y su impedancia de salida es muy alta. Para que esta señal sea utilizable, la mayoría de los micrófonos electret integran un transistor de efecto de campo (FET) dentro de la propia cápsula. Este FET actúa como convertidor de impedancia (o buffer): transforma la alta impedancia del condensador en una impedancia de salida mucho más baja, lo que permite transmitir la señal a mayor distancia sin pérdidas importantes. El FET necesita una pequeña alimentación externa (normalmente entre 1.5 V y 10 V) para funcionar. Esta alimentación suele llamarse «tensión de polarización», aunque no se usa para polarizar el electret.
5. **Señal de salida:** la salida del FET es una señal de tensión alterna que representa las variaciones de presión sonora captadas por el diafragma.

## 2. **Componentes principales de un micrófono electret**
- **Cápsula electret:** es el corazón del micrófono y contiene el diafragma, la placa posterior (con el electret) y a menudo el FET de adaptación de impedancia. Suele ser pequeña (unos pocos milímetros de diámetro).
- **Diafragma:** membrana vibrante recubierta de un material conductor.
- **Placa posterior (electret):** placa fija de material electret, o placa metálica con material electret adherido.
- **FET (transistor de efecto de campo):** etapa adaptadora de impedancia integrada en la cápsula o situada muy cerca de ella. Necesita una alimentación externa para funcionar.
- **Carcasa:** protege los componentes internos y permite el montaje mecánico.
- **Conector de salida:** permite conectar el micrófono a un preamplificador u otro equipo de grabación. Los conectores comunes son TRS (jack), XLR y conectores propietarios de ciertos dispositivos.

## 3. **Tipos de micrófonos electret**
Los micrófonos electret se pueden clasificar según varios criterios:

### **Tipo de diafragma:**
  - *Micrófonos de lámina electret (foil electret):* la propia lámina de electret, metalizada, sirve de diafragma.
  - *Micrófonos de electret posterior (back electret):* la película de electret está aplicada sobre la placa posterior. Es el tipo más común.
  - *Micrófonos de electret frontal (front electret):* no hay placa posterior; el electret está aplicado en el interior de la tapa frontal de la cápsula, que forma el condensador con el diafragma.

### **Directividad (patrón polar):** como todos los micrófonos, los electret existen con distintas directividades, que determinan su sensibilidad a los sonidos según la dirección de donde vienen:
  - *Omnidireccional:* sensible al sonido que llega de todas las direcciones.
  - *Cardioide:* más sensible al sonido que llega de frente; rechaza el que llega por detrás.
  - *Supercardioide e hipercardioide:* directividad más estrecha que la cardioide, con cierta sensibilidad por detrás.
  - *Bidireccional (en forma de 8):* sensible al sonido que llega por delante y por detrás; rechaza el de los lados.

### **Tipo de salida:**
  - *Micrófonos de dos hilos:* un hilo para la señal de salida y la alimentación del FET, y otro para tierra.
  - *Micrófonos de tres hilos:* un hilo para la señal de salida, otro para la alimentación del FET y una tierra separada.

## **Aplicaciones:**
  - *Micrófonos de teléfonos móviles y dispositivos portátiles:* pequeños, ligeros y de bajo consumo.
  - *Micrófonos de auriculares y cascos:* a menudo miniaturizados y con directividad cardioide para aislar la voz del ruido ambiente.
  - *Micrófonos de solapa (lavalier):* pequeños micrófonos omnidireccionales o cardioides para entrevistas y presentaciones.
  - *Micrófonos de grabación (aficionados y profesionales):* disponibles con distintas directividades y calidades de audio.
  - *Micrófonos para sistemas de vigilancia y seguridad.*

### 4. **Ventajas de los micrófonos electret**
- **Simplicidad y tamaño compacto:** al no necesitar una tensión de polarización externa compleja, permiten diseños muy compactos.
- **Menor costo:** en general son más baratos de fabricar que los micrófonos de condensador con polarización externa.
- **Bajo consumo:** el amplificador FET integrado consume muy poca corriente, lo que los hace ideales para dispositivos portátiles con pilas o batería.
- **Buena sensibilidad y respuesta en frecuencia:** en muchas aplicaciones son comparables a las de los micrófonos de condensador tradicionales.
- **Robustez relativa:** aunque son sensibles a los golpes fuertes, en general son más robustos que otros tipos de micrófonos.

### 5. **Desventajas de los micrófonos electret**
- **Vida útil del electret:** aunque la carga del electret está pensada para durar muchísimo tiempo, puede degradarse lentamente, sobre todo en condiciones extremas de temperatura y humedad, lo que puede reducir la sensibilidad.
- **Calidad de audio variable:** puede variar mucho según el diseño y la calidad de los componentes. Los modelos de gama baja pueden tener más ruido y una respuesta en frecuencia menos lineal que los micrófonos de condensador de estudio de alta calidad.
- **Necesidad de alimentación (para el FET):** aunque la cápsula en sí no necesita polarización, el FET integrado requiere una pequeña alimentación.
- **Sensibilidad a las interferencias electromagnéticas (EMI):** el circuito amplificador integrado puede captar interferencias si el micrófono no está bien blindado.

### *Consulta otros componentes:*
- [Resistencia.](/component/resistance)
- [Condensador.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Inductor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Regulador.](/component/regulator)
- [Diodo.](/component/diode)
- [Transformador.](/component/transformer)
- [Resonador cerámico.](/component/ceramic-resonator)
- [Relé.](/component/relay)
- [Fusible.](/component/fuse)
- [Cristal de cuarzo.](/component/quartz)
- [NE555 (temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de audio).](/component/tda2822)
- [LM386 (CI de audio).](/component/lm386)
- [TDA3886 (CI de audio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)

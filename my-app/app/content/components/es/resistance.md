title: Resistencia eléctrica: qué es, tipos y código de colores
description: Aprende qué es la resistencia eléctrica, cómo limita el paso de la corriente y cómo se aplica la ley de Ohm en los circuitos electrónicos.
image: /component_all_resistance.png

# Concepto de resistencia
La resistencia es la oposición de un circuito al paso de la corriente eléctrica. Limita la corriente: cuanto mayor es la resistencia, más difícil le resulta circular a la corriente (medida en amperios, A). La ley de Ohm (V = R × I) ilustra perfectamente este principio. Se puede entender así: cuanto mayor es la resistencia (R), mayor es la tensión (V) necesaria para que circule una corriente (I) dada.
  ![Ilustración de la ley de Ohm: voltio, amperio y ohmio](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
En términos sencillos, una resistencia (o resistor) es un componente electrónico que limita el paso de la corriente eléctrica.
En el circuito siguiente se observa que, cuanto mayor es la resistencia, más le cuesta pasar a la corriente y menos brilla el LED. Sin la resistencia, el LED simplemente se quemaría.

 ![LED amarillos con distintos valores de resistencia: a mayor resistencia, menos brillo](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Nota: las resistencias no tienen polaridad.**
Hay varios tipos de resistencias, que se diferencian por su forma y su función. Observa los distintos tipos con sus símbolos:
 ![Distintos tipos de resistencias](/componentOpen/resistance_type_img.png)
## Resistencia fija.
Una resistencia fija es un componente electrónico pasivo cuyo valor de resistencia eléctrica es constante y no se puede modificar. Está diseñada para ofrecer una oposición precisa al paso de la corriente en un circuito, y limita así el flujo de electrones según la ley de Ohm (V = R × I). Las resistencias fijas se usan habitualmente para controlar la corriente, dividir tensiones o proteger otros componentes electrónicos.
Características principales:
- *1. Valor fijo:* la resistencia se determina durante la fabricación y no cambia.  
- *2. Precisión:* suele llevar un código de colores o un valor numérico que indica su resistencia en ohmios (Ω).  

- *3. Aplicaciones:* se usa en casi todos los circuitos electrónicos, desde los electrodomésticos hasta los sistemas industriales.  

Hay varios tipos de resistencias fijas, cada uno con características específicas adaptadas a ciertas aplicaciones.
**Estos son los tipos principales:**  
- *De 3, 4, 5 y 6 bandas*  
- *Cerámicas*  
- *SMD (de montaje superficial), etc.*  

Las series de resistencias E6, E12, E24, E48, E96 y E192 forman parte de las series de valores normalizados definidas por la norma IEC 60063. Corresponden a valores de resistencia normalizados, distribuidos de forma logarítmica para cubrir un rango de valores con una precisión dada. Aquí tienes una explicación detallada de cada serie:  
### Serie E6.  
- *Precisión:* ±20%  
- *Número de valores por década:* 6  
- *Valores:* 1.0, 1.5, 2.2, 3.3, 4.7, 6.8  
- *Uso:* aplicaciones generales que no requieren alta precisión.  

### Serie E12.  
- *Precisión:* ±10%  
- *Número de valores por década:* 12  
- *Valores:* 1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2  
- *Uso:* circuitos comunes donde basta una precisión moderada.  

### Serie E24.  
- *Precisión:* ±5%.  
- *Número de valores por década:* 24  
### Serie E48.  
- *Precisión:* ±2%.  
### Serie E96  
- *Precisión:* ±1%.  
### Serie E192  
- *Precisión:* ±0.5%, ±0.25% o mejor  

 **4. Tabla del código de colores de resistencias:**  
*puedes calcular los valores fácilmente con nuestra calculadora.*

 [Ir a la calculadora de código de colores (encontrar los colores).](/calc/resistance-to-color)

 o

 [Ir a la calculadora de código de colores (encontrar el valor).](/calc/resistor-code)
  ![Tabla del código de colores de resistencias de 4 bandas](/Resistor_4_band_Table.png)

 ![Tabla del código de colores de resistencias de 4, 5 y 6 bandas](/resistor_4_5_6_bands.png)

### Resistencias cerámicas y bobinadas:
Las resistencias cerámicas y bobinadas pueden disipar más calor. Para conocer su valor, la resistencia suele estar impresa directamente en el cuerpo.

### Resistencias SMD:
Una resistencia SMD (Surface Mount Device) es un componente electrónico diseñado para montarse directamente en la superficie de un circuito impreso (PCB), sin necesidad de agujeros pasantes. Las resistencias SMD se usan mucho en la electrónica moderna por su tamaño reducido, su facilidad de montaje automatizado y su rendimiento.  

### *Fórmulas para conexiones en serie y en paralelo:*
- **Conexión en serie:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Conexión en paralelo:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...

## Resistencias variables:

Entre ellas están:  

**Potenciómetros:**
Un potenciómetro es un componente electrónico que permite ajustar la resistencia eléctrica de forma variable. Se usa a menudo para controlar parámetros como el volumen del audio, el brillo de una pantalla o la velocidad de un motor.  

**Termistores:**
Los termistores son componentes electrónicos cuya resistencia varía con la temperatura. Se usan para medir, controlar o compensar las variaciones de temperatura en distintos sistemas.  

**Fotorresistencias (LDR):**
Las fotorresistencias, también llamadas LDR (Light Dependent Resistors) o células fotoconductoras, son componentes electrónicos cuya resistencia varía con la intensidad de la luz. Se usan habitualmente para detectar la luz y suelen integrarse en sistemas de control automático de iluminación.  

**MOV (varistores de óxido metálico):**
Los MOV (Metal Oxide Varistors) son componentes electrónicos que protegen los circuitos contra sobretensiones transitorias. Actúan como «pararrayos» de los equipos electrónicos: absorben los picos de tensión y evitan daños en los componentes sensibles. A continuación tienes una explicación detallada de su funcionamiento, sus características y sus aplicaciones.  

*Funcionamiento:*
Un MOV es un componente no lineal cuya resistencia varía según la tensión aplicada:  
- *En condiciones normales:* el MOV tiene una resistencia muy alta y solo deja pasar una corriente insignificante.  
- *Durante una sobretensión:* cuando la tensión supera cierto umbral (llamado tensión de ruptura), la resistencia del MOV cae bruscamente, lo que deja pasar la corriente y disipa la energía de la sobretensión.  

Una vez disipada la sobretensión, el MOV vuelve a su estado inicial, siempre que no se hayan superado sus límites de capacidad.

### *Consulta otros componentes:*
- [Condensador.](/component/capacitor)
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

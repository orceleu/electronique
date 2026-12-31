title: Optoacoplador: qué es, cómo funciona y para qué sirve
description: Aprende cómo un optoacoplador usa la luz para transferir señales con seguridad entre dos circuitos aislados y proteger tus microcontroladores.
image: /component_all_optocoupler.png

# Optoacoplador

Un optoacoplador, también llamado optoaislador o acoplador óptico, es un componente electrónico que permite transferir una señal eléctrica entre dos circuitos totalmente aislados entre sí, usando la luz como medio de transmisión.  
![Tipos de optoacopladores](/componentOpen/types_of_opto.png)
Combina una fuente de luz (normalmente un LED infrarrojo) y un detector de luz (como un fototransistor o un fotodiodo) en un mismo encapsulado.  

## **Cómo funciona:**  

- **Lado de entrada (circuito de control):** una corriente eléctrica aplicada al LED hace que emita luz infrarroja.  
- **Aislamiento:** no hay conexión eléctrica directa entre el LED y el detector. El aislamiento se logra con una separación física (a menudo rellena de un material aislante transparente).  
- **Lado de salida (circuito controlado):** la luz emitida por el LED llega al detector y lo activa, lo que modifica la corriente o la tensión en el circuito de salida.  

### **Ventajas principales de los optoacopladores:**  
La ventaja principal de un optoacoplador es el **aislamiento galvánico** que proporciona. No hay ningún camino conductor directo entre los dos circuitos, lo que permite:  

- Proteger circuitos sensibles contra picos de tensión o corrientes altas que vengan del otro circuito.  
- Eliminar los bucles de tierra, que pueden causar ruido e interferencias.  
- Adaptar niveles de tensión distintos entre los dos circuitos.  

### **En resumen:**  
Un optoacoplador es un **«puente de luz»** que transmite una señal eléctrica mediante la luz y garantiza un aislamiento eléctrico completo entre la entrada y la salida.  

## **Aplicaciones:**  
**Los optoacopladores se usan mucho en distintas aplicaciones, entre ellas:**  
- Aislamiento de control de potencia  
- Interfaz entre sistemas digitales y analógicos  
- Aislamiento de sensores  
- Fuentes de alimentación conmutadas  
- Control de motores

### *Consulta otros componentes:*
- [Resistencia.](/component/resistance)
- [Condensador.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Inductor.](/component/inductor)
- [Diodo.](/component/diode)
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

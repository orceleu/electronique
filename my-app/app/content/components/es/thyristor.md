title: ¿Qué es un tiristor (SCR)? Funcionamiento y disparo
description: Aprende cómo un tiristor actúa como interruptor electrónico: disparo por la puerta (gate), corriente de ánodo a cátodo y usos del SCR.
image: /component_thyristor.png

# Tiristor  
![Tiristor](/component_thyristor.png)
Es un interruptor eléctrico especial que necesita un pequeño «empujón» (una corriente breve) para encenderse y dejar pasar una corriente grande. Una vez encendido, sigue conduciendo aunque el «empujón» inicial desaparezca, y solo se apaga cuando se interrumpe la corriente que lo atraviesa (cuando se fuerza a cero).  

## **Definición:**  
Un tiristor es un componente semiconductor unidireccional de tres terminales (ánodo, cátodo y puerta) que actúa como un interruptor controlado electrónicamente y se dispara con una corriente breve aplicada a su puerta. Una vez disparado, conduce una corriente grande del ánodo al cátodo y sigue conduciendo aunque se retire la corriente de puerta, hasta que la corriente principal se interrumpe o se invierte.  

### **Veámoslo con más detalle:**  

### **Estructura:**  
Consta de cuatro capas de material semiconductor dopadas alternativamente de tipo P y N (PNPN), que forman tres uniones.  

 ### **Terminales:**  
*Tiene tres terminales principales:*  
- **Ánodo (A):** entrada positiva de la corriente.  
- **Cátodo (K):** salida negativa de la corriente.  
- **Puerta (G, gate):** electrodo de control que inicia la conducción.  

 ## **Funcionamiento:**  
- **Estado de bloqueo (OFF):** mientras no se aplique corriente a la puerta (o si la tensión ánodo-cátodo es demasiado baja), el tiristor no conduce. Se comporta como un interruptor abierto.  
- **Disparo (encendido):** al aplicar una breve corriente positiva a la puerta respecto al cátodo, el tiristor se «dispara». Las uniones internas se polarizan de manera que una corriente grande puede circular del ánodo al cátodo.  
- **Estado de conducción (ON):** una vez disparado, el tiristor sigue conduciendo aunque se retire la corriente de puerta. Se comporta como un interruptor cerrado. La corriente sigue circulando mientras se mantenga una tensión positiva entre ánodo y cátodo y no se interrumpa la corriente.  
- **Apagado (extinción):** para apagar el tiristor y devolverlo al estado de bloqueo, hay que reducir la corriente ánodo-cátodo por debajo de cierto valor (llamado corriente de mantenimiento) o invertir la tensión ánodo-cátodo.  

### **Puntos clave que debes recordar:**  
- **Unidireccional:** la corriente solo puede circular en un sentido, del ánodo al cátodo.  
- **Controlado por corriente:** el encendido se inicia con una corriente de puerta.  
- **Autosostenido:** una vez encendido, permanece así mientras no se interrumpa la corriente principal.  

**En resumen,** imagina una barrera que permanece cerrada hasta que recibe un pequeño impulso para abrirse. Una vez abierta, sigue abierta aunque el impulso desaparezca, y solo se cierra si el flujo de personas que la atraviesa se detiene por completo.  

*Los tiristores se usan mucho en aplicaciones de control de potencia, como:*  
- Reguladores de luz (dimmers)  
- Controles de motores  
- Fuentes de alimentación  
- Sistemas de rectificación de corriente alterna  

---

### *Consulta otros componentes:*
- [Resistencia.](/component/resistance)
- [Condensador.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Diodo.](/component/diode)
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

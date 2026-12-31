title: ¿Qué es un diodo? Función, polaridad y tipos
description: Guía completa del diodo: aprende cómo este componente clave actúa como una válvula y deja pasar la corriente eléctrica en un solo sentido.
image: /component_all_diode.png

# Diodo

Un diodo es un componente electrónico que deja pasar la corriente en un solo sentido. Actúa como una válvula: deja pasar la electricidad en un sentido y la bloquea en el otro. Tiene dos terminales: el **ánodo** (lado positivo) y el **cátodo** (lado negativo).

![Un diodo deja pasar la corriente en un solo sentido](/componentOpen/diode_junctionpn.png)

Dicho esto, hay varios tipos de diodos. Observa los distintos tipos con sus símbolos:  

![Distintos tipos de diodos con sus símbolos](/componentOpen/types_of_diodes.png)

## *Tipos de diodos:*

### **1)- Diodo estándar (de silicio).**  
   - Se usa para **rectificar la corriente** (por ejemplo, en fuentes de alimentación).
   ![Puente de diodos que convierte AC en DC](/componentOpen/diodebridge.png)

   - Ejemplo: **puente de diodos** (convierte AC en DC).  

 ### **2)- Diodo Zener.**  
   - Deja pasar la corriente en inversa cuando se supera cierta tensión → se usa para **regular la tensión**.  
    **Ejemplo:** *circuito regulador de tensión sencillo con Zener*.  
  ![Circuito regulador de tensión sencillo con Zener](/componentOpen/zener_reg_schema.png)

 ### **3)- LED (diodo emisor de luz).**  
   - Emite luz cuando lo atraviesa una corriente.  

 ### **4)- Diodo Schottky.**  
   - Caída de tensión directa muy baja (~0.15 V a 0.4 V).  
   - Conmutación extremadamente rápida → ideal para circuitos de alta velocidad.  

 ### **5)- Varicap (diodo varactor).**  
   - Diodo cuya capacitancia cambia según la tensión inversa aplicada.  
   - **Funcionamiento:**  
- Actúa como un **condensador variable**.  
- La tensión inversa ajusta el ancho de la zona de agotamiento y modifica así la capacitancia.  

*Usos principales:*  
- Circuitos de sintonía en radios y televisores.  
- Osciladores controlados por tensión (VCO).  
- Ha reemplazado en gran medida a los condensadores variables mecánicos.  

 ### **6)- Fotodiodo.**  
   - Componente semiconductor que convierte la **luz en corriente eléctrica**.  

 ### **7)- Diodo túnel (diodo Esaki)**  
   - Dispositivo semiconductor singular que usa el **efecto túnel cuántico** para presentar **resistencia negativa**.  

*Características principales:*

- **Resistencia negativa** → útil en osciladores y amplificadores.  
- **Conmutación extremadamente rápida** → adecuado para aplicaciones de alta frecuencia.  
- **Bajo consumo**.

### *Consulta otros componentes:*
- [Resistencia.](/component/resistance)
- [Condensador.](/component/capacitor)
- [Transistor.](/component/transistor)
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

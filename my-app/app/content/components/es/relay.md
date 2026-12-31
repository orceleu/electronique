title: Relé (relay): qué es, cómo funciona, tipos y contactos SPDT
description: Descubre los relés electromecánicos y de estado sólido: cómo un circuito de control de baja tensión conmuta con seguridad cargas de alta potencia.
image: /component_relais.png

# Relé  
Un relé (o relay) es un interruptor electromecánico o electrónico que permite controlar un circuito de alta potencia (o alta tensión) con un circuito de control de baja potencia (o baja tensión). En otras palabras, actúa como intermediario: una corriente pequeña controla otra mucho mayor.  

Para entender el relé en detalle, veamos sus aspectos fundamentales, sus tipos, su funcionamiento, sus características principales y sus aplicaciones:  

## 1. **Principio básico de funcionamiento (relé electromecánico)**  
La mayoría de los relés son electromecánicos y se basan en el electromagnetismo. Constan de las siguientes partes:  
- **Bobina (o electroimán):** hilo conductor enrollado alrededor de un núcleo ferromagnético. Cuando una corriente eléctrica atraviesa la bobina, genera un campo magnético.  
- **Armadura (o contacto móvil):** pieza móvil (normalmente de metal ferromagnético) atraída por el campo magnético que genera la bobina.  
- **Resorte de retorno:** resorte que mantiene la armadura en su posición de reposo cuando la bobina no está energizada.  
- **Contactos eléctricos:** son los puntos donde se conecta el circuito controlado. En general hay dos tipos de contactos, más un terminal común:  
  - **Normalmente abierto (NO):** estos contactos están abiertos (circuito interrumpido) cuando la bobina no está energizada y se cierran (circuito completo) cuando la bobina se energiza y atrae la armadura.  
  - **Normalmente cerrado (NC):** estos contactos están cerrados (circuito completo) cuando la bobina no está energizada y se abren (circuito interrumpido) cuando la bobina se energiza y atrae la armadura.  
  - **Contacto común (COM):** terminal que se conecta al contacto NO o al NC, según el estado de la bobina.  

**Funcionamiento paso a paso:**  
1. **Circuito de control (baja potencia):** se aplica una corriente eléctrica de baja intensidad a la bobina del relé.  
2. **Generación del campo magnético:** la corriente que atraviesa la bobina crea un campo magnético alrededor del núcleo.  
3. **Atracción de la armadura:** el campo magnético atrae la armadura y vence la fuerza del resorte de retorno.  
4. **Cambio de estado de los contactos:** el movimiento de la armadura hace que los contactos eléctricos cambien de estado:  
   - Los contactos normalmente abiertos (NO) se cierran y dejan pasar la corriente en el circuito controlado.  
   - Los contactos normalmente cerrados (NC) se abren e interrumpen la corriente en el circuito controlado.  
5. **Vuelta al estado inicial:** cuando se corta la corriente de la bobina, el campo magnético desaparece. La fuerza del resorte devuelve la armadura a su posición original y los contactos vuelven a su estado de reposo (NO abierto, NC cerrado).  

## 2. **Tipos de relés**  
Hay una gran variedad de relés, adaptados a distintas aplicaciones:  
- **Relés electromecánicos (EMR):** el tipo descrito arriba, que usa un electroimán para accionar contactos mecánicos. Son robustos y pueden conmutar corrientes altas.  
- **Relés Reed:** usan contactos herméticamente sellados en un tubo de vidrio, al vacío o lleno de gas inerte. Los acciona un electroimán externo. Son rápidos, tienen una larga vida útil y una baja resistencia de contacto, pero son más sensibles a los golpes y las vibraciones.  
- **Relés de estado sólido (SSR):** no tienen partes móviles. Usan componentes semiconductores (como tiristores, TRIAC o MOSFET) para conmutar la corriente. Son más rápidos, silenciosos, duran más y no producen arcos eléctricos, pero pueden tener una caída de tensión mayor y generar calor.  
- **Relés temporizados:** incorporan un mecanismo (electrónico, neumático o térmico) que introduce un retardo antes de que los contactos cambien de estado, después de aplicar o retirar la corriente de control.  
- **Relés de potencia:** diseñados para conmutar corrientes y tensiones altas. Se usan en la industria, los automóviles y los electrodomésticos.  
- **Relés miniatura:** pequeños y ligeros, se usan en circuitos impresos para conmutar señales de baja a media potencia.  
- **Relés de protección:** se usan en redes eléctricas para detectar fallas (sobrecorriente, subtensión, etc.) y disparar los interruptores automáticos que protegen los equipos.  
- **Relés para automóvil:** diseñados específicamente para las duras condiciones del automóvil (vibraciones, temperaturas extremas, etc.).  

### 3. **Características principales de un relé**  
- **Tensión de la bobina:** tensión necesaria para alimentar la bobina y activar el relé. Las tensiones comunes son 5 V, 12 V y 24 V en DC, y 24 V, 110 V y 230 V en AC.  
- **Corriente de la bobina:** corriente que consume la bobina a la tensión de control especificada.  
- **Resistencia de la bobina:** resistencia eléctrica del bobinado.  
- **Capacidad de los contactos (tensión):** tensión máxima que los contactos pueden conmutar con seguridad.  
- **Capacidad de los contactos (corriente):** corriente máxima que los contactos pueden conmutar con seguridad. Ten en cuenta que la capacidad de conmutación puede variar según el tipo de carga (resistiva, inductiva, capacitiva).  
- **Configuración de los contactos:** indica el número y el tipo de contactos (NO, NC, COM). Las notaciones comunes son:  
  - **SPST (un polo, una vía):** un solo juego de contactos, normalmente abierto (SPST-NO) o normalmente cerrado (SPST-NC).  
  - **SPDT (un polo, dos vías):** un contacto común que se puede conectar a uno de otros dos contactos (uno NO y otro NC).  
  - **DPST (dos polos, una vía):** dos juegos de contactos que funcionan a la vez, cada uno NO o NC.  
  - **DPDT (dos polos, dos vías):** dos juegos de contactos SPDT que funcionan a la vez.  
- **Tiempo de activación:** tiempo que tardan los contactos en cambiar de estado después de energizar la bobina.  
- **Tiempo de liberación:** tiempo que tardan los contactos en volver a su estado de reposo después de cortar la corriente de la bobina.  
- **Vida útil (mecánica y eléctrica):** número de ciclos de conmutación que el relé puede realizar mecánicamente (sin carga) y eléctricamente (con una carga especificada) antes de fallar.  
- **Rigidez dieléctrica:** tensión máxima que el relé puede soportar entre sus distintos circuitos (bobina y contactos) sin ruptura eléctrica.  
- **Resistencia de contacto:** resistencia eléctrica entre los contactos cerrados, que debe ser lo más baja posible para reducir las pérdidas de potencia.  

### 4. **Aplicaciones de los relés**  
Los relés se usan en una gran variedad de aplicaciones, entre ellas:  
- **Automatización industrial:** control de motores, válvulas, cintas transportadoras y otros equipos industriales.  
- **Automóvil:** conmutación de faros, motores de arranque, bocinas, etc.  
- **Electrodomésticos:** control de resistencias calefactoras, motores de refrigeradores, lavadoras, etc.  
- **Telecomunicaciones:** encaminamiento de señales, conmutación de circuitos.  
- **Sistemas de seguridad:** activación de alarmas, bloqueo de puertas.  
- **Fuentes de alimentación:** conmutación de circuitos, protección contra sobrecargas.  
- **Interfaces de potencia:** permiten que circuitos lógicos de baja potencia (microcontroladores, etc.) controlen dispositivos de alta potencia.  
- **Protección eléctrica:** detección y aislamiento de fallas en las redes eléctricas.  

### **Ventajas de los relés**  
- **Aislamiento galvánico:** separación eléctrica entre el circuito de control y el controlado, que protege contra picos de tensión y problemas de tierra.  
- **Alta capacidad de conmutación:** los relés electromecánicos pueden conmutar corrientes y tensiones grandes.  
- **Facilidad de uso:** relativamente fáciles de entender e integrar en los circuitos.  
- **Flexibilidad en la configuración de contactos:** disponibles con distintas configuraciones de contactos para cada necesidad.  
- **Costo relativamente bajo (en los relés electromecánicos básicos).**  

### **Desventajas de los relés**  
- **Velocidad de conmutación limitada (relés electromecánicos):** las partes móviles tienen inercia mecánica.  
- **Desgaste mecánico (relés electromecánicos):** los contactos se pueden desgastar con el tiempo, lo que limita la vida útil.  
- **Ruido audible (relés electromecánicos):** el movimiento de la armadura produce un clic.  
- **Arcos eléctricos (relés electromecánicos que conmutan cargas inductivas):** requieren circuitos de supresión de arco.  
- **Consumo de la bobina:** la bobina necesita una corriente constante para mantener el relé activado.  

### **Conclusión**  
El relé es un componente esencial en muchos sistemas eléctricos y electrónicos: ofrece una forma fiable y versátil de controlar circuitos de alta potencia con señales de control de baja potencia. La elección del tipo de relé depende de los requisitos de cada aplicación: corriente, tensión, velocidad, vida útil y entorno de funcionamiento.  

---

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
- [Fusible.](/component/fuse)
- [Micrófono electret.](/component/electret-micro)
- [Cristal de cuarzo.](/component/quartz)
- [NE555 (temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de audio).](/component/tda2822)
- [LM386 (CI de audio).](/component/lm386)
- [TDA3886 (CI de audio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)

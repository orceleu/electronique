title: O que é um relé e como funciona? NA, NF e SPDT
description: Conheça os relés eletromecânicos e eletrônicos. Aprenda como um circuito de baixa tensão aciona com segurança aparelhos de alta potência.
image: /component_relais.png

# Relé  
O relé é uma chave eletromecânica ou eletrônica que permite controlar um circuito de alta potência (ou alta tensão) por meio de um circuito de controle de baixa potência (ou baixa tensão). Em outras palavras, ele atua como intermediário e permite que uma corrente pequena controle uma muito maior.  

Para entender o relé em detalhes, vamos ver seus aspectos fundamentais, tipos, funcionamento, características principais e aplicações:  

## 1. **Princípio básico de funcionamento (relé eletromecânico)**  
A maioria dos relés é eletromecânica e funciona com base no eletromagnetismo. Eles são formados pelas seguintes partes:  
- **Bobina (ou eletroímã):** um enrolamento de fio condutor em torno de um núcleo ferromagnético. Quando uma corrente elétrica percorre a bobina, ela gera um campo magnético.  
- **Armadura (ou contato móvel):** uma peça móvel (normalmente de metal ferromagnético) que é atraída pelo campo magnético gerado pela bobina.  
- **Mola de retorno:** uma mola que mantém a armadura na posição de repouso quando a bobina não está energizada.  
- **Contatos elétricos:** são os pontos em que o circuito controlado é ligado. Em geral, há dois tipos de contato:  
  - **Normalmente aberto (NA ou NO):** esses contatos ficam abertos (o circuito é interrompido) quando a bobina não está energizada e fecham (o circuito é completado) quando a bobina é energizada e atrai a armadura.  
  - **Normalmente fechado (NF ou NC):** esses contatos ficam fechados (o circuito é completado) quando a bobina não está energizada e abrem (o circuito é interrompido) quando a bobina é energizada e atrai a armadura.  
  - **Contato comum (COM):** terminal que se liga ao contato NO ou ao NC, conforme o estado da bobina.  

**Sequência de funcionamento:**  
1. **Circuito de controle (baixa potência):** uma corrente elétrica de baixa intensidade é aplicada à bobina do relé.  
2. **Geração do campo magnético:** a corrente que percorre a bobina cria um campo magnético em torno do núcleo.  
3. **Atração da armadura:** o campo magnético atrai a armadura, vencendo a força da mola de retorno.  
4. **Mudança de estado dos contatos:** o movimento da armadura faz os contatos elétricos mudarem de estado:  
   - Os contatos normalmente abertos (NO) fecham e deixam a corrente passar no circuito controlado.  
   - Os contatos normalmente fechados (NC) abrem e interrompem a corrente no circuito controlado.  
5. **Retorno ao estado inicial:** quando a corrente da bobina é cortada, o campo magnético desaparece. A força da mola de retorno leva a armadura de volta à posição original, e os contatos retornam ao estado de repouso (NO aberto, NC fechado).  

## 2. **Tipos de relés**  
Existe uma grande variedade de relés, adequados a diferentes aplicações:  
- **Relés eletromecânicos (EMR):** o tipo descrito acima, que usa um eletroímã para acionar contatos mecânicos. São robustos e podem comutar correntes altas.  
- **Relés reed:** usam contatos hermeticamente fechados em um tubo de vidro, a vácuo ou cheio de gás inerte. O acionamento é feito por um eletroímã externo. São rápidos, têm longa vida útil e baixa resistência de contato, mas são mais sensíveis a choques e vibrações.  
- **Relés de estado sólido (SSR):** não têm partes móveis. Usam componentes semicondutores (como tiristores, TRIACs ou MOSFETs) para comutar a corrente. São mais rápidos, silenciosos, têm vida útil mais longa e não geram arco elétrico, mas podem ter uma queda de tensão maior e gerar calor.  
- **Relés temporizados:** incorporam um mecanismo (eletrônico, pneumático ou térmico) que introduz um atraso antes que os contatos mudem de estado depois que a corrente de controle é aplicada ou retirada.  
- **Relés de potência:** projetados para comutar correntes e tensões altas. Usados em aplicações industriais, automotivas e em eletrodomésticos.  
- **Relés miniatura:** pequenos e leves, usados em PCBs para comutar sinais de baixa a média potência.  
- **Relés de proteção:** usados em sistemas elétricos de potência para detectar falhas (sobrecorrente, subtensão etc.) e acionar disjuntores para proteger os equipamentos.  
- **Relés automotivos:** projetados especificamente para o ambiente severo dos veículos (vibrações, temperaturas extremas etc.).  

### 3. **Principais características dos relés**  
- **Tensão da bobina:** a tensão necessária para alimentar a bobina e acionar o relé. As tensões comuns incluem 5 V, 12 V e 24 V CC, e 24 V, 110 V e 230 V CA.  
- **Corrente da bobina:** a corrente consumida pela bobina na tensão de controle especificada.  
- **Resistência da bobina:** a resistência elétrica do enrolamento da bobina.  
- **Capacidade dos contatos (tensão):** a tensão máxima que os contatos podem comutar com segurança.  
- **Capacidade dos contatos (corrente):** a corrente máxima que os contatos podem comutar com segurança. Observe que a capacidade de comutação pode variar conforme o tipo de carga (resistiva, indutiva, capacitiva).  
- **Configuração dos contatos:** indica o número e o tipo de contatos (NO, NC, COM). As notações comuns incluem:  
  - **SPST (um polo, uma posição):** um único conjunto de contatos, normalmente aberto (SPST-NO) ou normalmente fechado (SPST-NC).  
  - **SPDT (um polo, duas posições):** um contato comum que pode se ligar a um de dois outros contatos (um NO e um NC).  
  - **DPST (dois polos, uma posição):** dois conjuntos de contatos que atuam simultaneamente, cada um NO ou NC.  
  - **DPDT (dois polos, duas posições):** dois conjuntos de contatos SPDT que atuam simultaneamente.  
- **Tempo de atuação:** o tempo necessário para os contatos mudarem de estado depois que a bobina é energizada.  
- **Tempo de desoperação:** o tempo necessário para os contatos voltarem ao estado de repouso depois que a corrente da bobina é retirada.  
- **Vida útil (mecânica e elétrica):** o número de ciclos de comutação que o relé pode realizar mecanicamente (sem carga) e eletricamente (com a carga especificada) antes de falhar.  
- **Rigidez dielétrica:** a tensão máxima que o relé suporta entre seus diferentes circuitos (bobina e contatos) sem ruptura elétrica.  
- **Resistência de contato:** a resistência elétrica entre os contatos fechados, que deve ser a menor possível para minimizar a perda de potência.  

### 4. **Aplicações dos relés**  
Os relés são usados em uma ampla variedade de aplicações, entre elas:  
- **Automação industrial:** controle de motores, válvulas, esteiras transportadoras e outros equipamentos industriais.  
- **Automotivo:** comutação de faróis, motores de partida, buzinas etc.  
- **Eletrodomésticos:** controle de resistências de aquecimento, motores de geladeiras, máquinas de lavar etc.  
- **Telecomunicações:** roteamento de sinais, comutação de circuitos.  
- **Sistemas de segurança:** acionamento de alarmes, travamento de portas.  
- **Fontes de alimentação:** comutação de circuitos, proteção contra sobrecarga.  
- **Interfaces de potência:** permitem que circuitos lógicos de baixa potência (microcontroladores etc.) controlem dispositivos de alta potência.  
- **Proteção elétrica:** detecção e isolamento de falhas em redes elétricas.  

### **Vantagens dos relés**  
- **Isolação galvânica:** separação elétrica entre o circuito de controle e o controlado, que protege contra picos de tensão e problemas de terra.  
- **Alta capacidade de comutação:** os relés eletromecânicos podem comutar correntes e tensões altas.  
- **Facilidade de uso:** relativamente simples de entender e de integrar em circuitos.  
- **Flexibilidade na configuração dos contatos:** disponíveis em diferentes configurações de contatos para atender a várias necessidades.  
- **Custo relativamente baixo (nos relés eletromecânicos básicos).**  

### **Desvantagens dos relés**  
- **Velocidade de comutação limitada (nos relés eletromecânicos):** as partes móveis têm inércia mecânica.  
- **Desgaste mecânico (nos relés eletromecânicos):** os contatos podem se desgastar com o tempo, o que limita a vida útil.  
- **Ruído audível (nos relés eletromecânicos):** o movimento da armadura produz um clique.  
- **Arco elétrico (nos relés eletromecânicos que comutam cargas indutivas):** exige circuitos de supressão de arco.  
- **Consumo da bobina:** a bobina precisa de corrente constante para manter o relé acionado.  

### **Conclusão**  
O relé é um componente essencial em muitos sistemas elétricos e eletrônicos: oferece uma forma confiável e versátil de controlar circuitos de alta potência com sinais de controle de baixa potência. A escolha do tipo de relé depende dos requisitos específicos da aplicação em termos de corrente, tensão, velocidade, vida útil e ambiente de operação.  

---  
### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Indutor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Regulador.](/component/regulator)
- [Diodo.](/component/diode)
- [Transformador.](/component/transformer)
- [Ressonador cerâmico.](/component/ceramic-resonator)
- [Fusível.](/component/fuse)
- [Microfone de eletreto.](/component/electret-micro)
- [Cristal de quartzo.](/component/quartz)
- [NE555 (CI temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de áudio).](/component/tda2822)
- [LM386 (CI de áudio).](/component/lm386)
- [TDA3886 (CI de áudio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)

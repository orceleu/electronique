title: 다이오드란? 역할, 극성, 종류 쉽게 이해하기
description: 다이오드 완벽 가이드. 밸브처럼 전류를 한 방향으로만 흐르게 하는 핵심 부품의 원리와 극성, 정류·제너·LED·쇼트키 다이오드 등 종류를 알아보세요.
image: /component_all_diode.png

# 다이오드

다이오드는 전류를 한 방향으로만 흐르게 하는 전자 부품입니다. 밸브처럼 한쪽 방향으로는 전기를 통과시키고 반대 방향으로는 차단합니다. **애노드**(양극)와 **캐소드**(음극)라는 두 개의 단자가 있습니다.

![전류를 한 방향으로만 흐르게 하는 전자 부품인 다이오드의 PN 접합](/componentOpen/diode_junctionpn.png)

다이오드에는 여러 종류가 있습니다. 다양한 종류와 각각의 회로 기호를 살펴보세요.  

![여러 종류의 다이오드와 각각의 회로 기호](/componentOpen/types_of_diodes.png)

## *다이오드의 종류:*

### **1) 일반(실리콘) 다이오드**  
   - **전류를 정류하는** 데 사용합니다(예: 전원 회로).
   ![AC를 DC로 변환하는 다이오드 브리지 회로](/componentOpen/diodebridge.png)

   - 예: **다이오드 브리지 회로**(AC를 DC로 변환).  

 ### **2) 제너 다이오드**  
   - 일정 전압을 넘으면 역방향으로도 전류를 흘립니다 → **정전압 회로**에 사용합니다.  
    **예:** *제너 다이오드를 이용한 간단한 정전압 회로*.  
  ![제너 다이오드를 이용한 간단한 정전압 회로](/componentOpen/zener_reg_schema.png)
 ### **3) LED(발광 다이오드)**  
   - 전류가 흐르면 빛을 냅니다.  

 ### **4) 쇼트키 다이오드**  
   - 순방향 전압 강하가 매우 낮습니다(약 0.15V~0.4V).  
   - 스위칭이 매우 빠릅니다 → 고속 회로에 이상적입니다.  

 ### **5) 바리캡(버랙터 다이오드)**  
   - 가해진 역방향 전압에 따라 정전 용량이 변하는 다이오드입니다.  
   - **동작:**  
- **가변 커패시터**처럼 동작합니다.  
- 역방향 전압이 공핍층의 폭을 조절하여 정전 용량을 바꿉니다.  

*주요 용도:*  
- 라디오와 TV의 동조 회로.  
- 전압 제어 발진기(VCO).  
- 기계식 가변 커패시터를 대부분 대체했습니다.  

 ### **6) 포토다이오드**  
   - **빛을 전류로** 변환하는 반도체 부품입니다.  

 ### **7) 터널 다이오드(에사키 다이오드)**  
   - **양자 터널링**을 이용해 **부성 저항**을 나타내는 독특한 반도체 소자입니다.  

*주요 특징:*

- **부성 저항** → 발진기와 증폭기에 유용합니다.  
- **매우 빠른 스위칭** → 고주파 용도에 적합합니다.  
- **낮은 소비 전력**.

### *다른 부품 보기:*
- [저항](/component/resistance)
- [커패시터](/component/capacitor)
- [트랜지스터](/component/transistor)
- [사이리스터](/component/thyristor)
- [인덕터](/component/inductor)
- [포토커플러](/component/optoCoupler)
- [레귤레이터](/component/regulator)
- [홀 효과 센서](/component/hallSensor)
- [다이액·트라이액](/component/diac)
- [변압기](/component/transformer)
- [세라믹 레조네이터](/component/ceramic-resonator)
- [릴레이](/component/relay)
- [퓨즈](/component/fuse)
- [일렉트릿 마이크](/component/electret-micro)
- [수정 진동자](/component/quartz)
- [NE555 (타이머 IC)](/component/NE555)
- [TL494 (PWM IC)](/component/tl494)
- [TDA2822 (오디오 IC)](/component/tda2822)
- [LM386 (오디오 IC)](/component/lm386)
- [TDA3886 (오디오 IC)](/component/tda3886)
- [74HCxx (로직 IC)](/component/serie74hcxx)

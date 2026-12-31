title: Opto cách ly quang (optocoupler) là gì? Nguyên lý
description: Tìm hiểu cách opto dùng ánh sáng để truyền tín hiệu điện an toàn giữa hai mạch cách ly và bảo vệ vi điều khiển khỏi hư hỏng.
image: /component_all_optocoupler.png

# Opto (cách ly quang)

Opto, còn gọi là optocoupler, opto-isolator hay bộ ghép quang, là linh kiện điện tử cho phép truyền tín hiệu điện giữa hai mạch hoàn toàn cách ly về điện, dùng ánh sáng làm phương tiện truyền dẫn.  
![Các loại opto cách ly quang](/componentOpen/types_of_opto.png)
Nó kết hợp một nguồn sáng (thường là LED hồng ngoại) và một bộ thu quang (như phototransistor hoặc photodiode) trong cùng một vỏ.  

## **Cách hoạt động:**  

- **Phía ngõ vào (mạch điều khiển):** Dòng điện đưa vào LED làm nó phát ra ánh sáng hồng ngoại.  
- **Cách ly:** Không có kết nối điện trực tiếp nào giữa LED và bộ thu. Sự cách ly được đảm bảo bằng một khoảng cách vật lý (thường được lấp bằng vật liệu cách điện trong suốt).  
- **Phía ngõ ra (mạch được điều khiển):** Ánh sáng từ LED chiếu tới bộ thu quang. Ánh sáng này kích hoạt bộ thu, làm thay đổi dòng điện hoặc điện áp trong mạch ngõ ra.  

### **Ưu điểm chính của opto:**  
Ưu điểm lớn nhất của opto là khả năng **cách ly galvanic**. Nghĩa là không có đường dẫn điện trực tiếp nào giữa hai mạch, nhờ đó nó có thể:  

- Bảo vệ mạch nhạy cảm khỏi xung điện áp hoặc dòng lớn đến từ mạch kia.  
- Loại bỏ vòng lặp mass (ground loop) có thể gây nhiễu.  
- Phối hợp các mức điện áp khác nhau giữa hai mạch.  

### **Tóm lại:**  
Opto là một **"cây cầu ánh sáng"** truyền tín hiệu điện bằng ánh sáng, đảm bảo cách ly điện hoàn toàn giữa ngõ vào và ngõ ra.  

## **Ứng dụng:**  
**Opto được dùng rộng rãi trong nhiều ứng dụng, gồm:**  
- Cách ly mạch điều khiển công suất  
- Ghép nối giữa hệ thống số và hệ thống analog  
- Cách ly cảm biến  
- Nguồn xung  
- Điều khiển động cơ

### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Tụ điện.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Cuộn cảm.](/component/inductor)
- [Diode.](/component/diode)
- [IC ổn áp.](/component/regulator)
- [Cảm biến Hall.](/component/hallSensor)
- [Diac-Triac.](/component/diac)
- [Máy biến áp.](/component/transformer)
- [Bộ cộng hưởng gốm.](/component/ceramic-resonator)
- [Rơ le.](/component/relay)
- [Cầu chì.](/component/fuse)
- [Micro electret.](/component/electret-micro)
- [Thạch anh.](/component/quartz)
- [NE555 (IC định thời).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC âm thanh).](/component/tda2822)
- [LM386 (IC âm thanh).](/component/lm386)
- [TDA3886 (IC âm thanh).](/component/tda3886)
- [74HCxx (IC logic).](/component/serie74hcxx)

title: Diode là gì? Chức năng, phân cực và các loại diode
description: Hướng dẫn đầy đủ về diode: linh kiện hoạt động như một van, chỉ cho dòng điện chạy qua theo một chiều. Các loại và ký hiệu.
image: /component_all_diode.png

# Diode

Diode là linh kiện điện tử chỉ cho dòng điện chạy qua theo một chiều. Nó hoạt động như một chiếc van: cho điện đi qua theo một chiều nhưng chặn lại ở chiều kia. Diode có hai cực: **anode** (cực dương) và **cathode** (cực âm).

![Diode là linh kiện điện tử chỉ cho dòng điện chạy qua theo một chiều.](/componentOpen/diode_junctionpn.png)

Tuy vậy, có nhiều loại diode khác nhau. Hãy quan sát các loại diode cùng ký hiệu tương ứng:  

![Các loại diode khác nhau cùng ký hiệu tương ứng](/componentOpen/types_of_diodes.png)

## *Các loại diode:*

### **1)- Diode thường (silicon).**  
   - Dùng để **chỉnh lưu dòng điện** (ví dụ trong bộ nguồn).
   ![Mạch cầu diode chuyển AC thành DC](/componentOpen/diodebridge.png)

   - Ví dụ: **Mạch cầu diode** (chuyển AC thành DC).  

 ### **2)- Diode Zener.**  
   - Cho dòng điện chạy ngược khi điện áp vượt quá một giá trị nhất định → dùng để **ổn áp**.  
    **Ví dụ:** *Mạch ổn áp đơn giản dùng diode Zener*.  
  ![Mạch ổn áp đơn giản dùng diode Zener](/componentOpen/zener_reg_schema.png)
 ### **3)- LED (diode phát quang).**  
   - Phát sáng khi có dòng điện chạy qua.  

 ### **4)- Diode Schottky.**  
   - Sụt áp thuận rất thấp (~0.15V đến 0.4V).  
   - Chuyển mạch cực nhanh → lý tưởng cho mạch tốc độ cao.  

 ### **5)- Varicap (diode biến dung, varactor).**  
   - Diode có điện dung thay đổi theo điện áp ngược đặt vào.  
   - **Hoạt động:**  
- Hoạt động như một **tụ điện biến đổi**.  
- Điện áp ngược điều chỉnh độ rộng vùng nghèo, làm thay đổi điện dung.  
*Ứng dụng chính:*  
- Mạch dò đài, dò kênh trong radio và TV.  
- Mạch dao động điều khiển bằng điện áp (VCO).  
- Đã thay thế phần lớn tụ xoay cơ khí.  

 ### **6)- Photodiode.**  
   - Linh kiện bán dẫn chuyển đổi **ánh sáng thành dòng điện**.  

 ### **7)- Diode tunnel (diode Esaki)**  
   - Linh kiện bán dẫn đặc biệt, dùng **hiệu ứng đường hầm lượng tử** để tạo ra **điện trở âm**.  
*Đặc điểm chính:*

- **Điện trở âm** → Hữu ích trong mạch dao động và khuếch đại.  
- **Chuyển mạch cực nhanh** → Phù hợp với ứng dụng tần số cao.  
- **Tiêu thụ ít điện năng**.
  
### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Tụ điện.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Cuộn cảm.](/component/inductor)
- [Opto (cách ly quang).](/component/optoCoupler)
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

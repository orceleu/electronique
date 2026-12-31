title: Điện trở là gì? Các loại, mã màu và định luật Ohm
description: Tìm hiểu khái niệm điện trở, cách nó hạn chế dòng điện và cách áp dụng định luật Ohm trong mạch điện tử. Các loại điện trở và mã màu.
image: /component_all_resistance.png

# Khái niệm điện trở
Điện trở là sự cản trở của mạch đối với dòng điện. Nó hạn chế dòng điện: điện trở càng lớn thì dòng điện (đo bằng ampe, A) càng khó chạy qua. Nguyên lý này được thể hiện rất rõ qua định luật Ohm (V = R × I). Có thể hiểu như sau: điện trở (R) càng lớn thì cần điện áp (V) càng cao để có một dòng điện (I) nhất định chạy qua.
  ![Hình minh họa đơn giản về volt, ampe và ohm](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
Nói đơn giản, điện trở (linh kiện) là linh kiện điện tử hạn chế dòng điện.
Trong mạch dưới đây, ta thấy điện trở càng lớn thì dòng điện càng khó đi qua, nên LED sáng yếu hơn. Nếu không có điện trở, LED sẽ cháy ngay.

 ![Điện trở là sự cản trở của mạch đối với dòng điện.](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Lưu ý: Điện trở không phân cực.**
Có nhiều loại điện trở, khác nhau về hình dạng và chức năng. Hãy quan sát các loại điện trở cùng ký hiệu tương ứng:
 ![Các loại điện trở khác nhau](/componentOpen/resistance_type_img.png)
## Điện trở cố định.
Điện trở cố định là linh kiện điện tử thụ động có giá trị điện trở không đổi và không thể điều chỉnh. Nó được thiết kế để tạo ra sự cản trở chính xác đối với dòng điện trong mạch, nhờ đó hạn chế dòng electron theo định luật Ohm (V = R × I). Điện trở cố định thường dùng để kiểm soát dòng điện, chia điện áp hoặc bảo vệ các linh kiện điện tử khác.
Đặc tính chính:
- *1. Giá trị cố định:* Giá trị điện trở được xác định khi sản xuất và không thay đổi.  
- *2. Độ chính xác:* Thường được ghi bằng mã màu hoặc bằng số cho biết giá trị điện trở tính bằng ohm (Ω).  

- *3. Ứng dụng:* Có trong hầu hết mọi mạch điện tử, từ thiết bị gia dụng đến hệ thống công nghiệp.  
Điện trở cố định có nhiều loại, mỗi loại có đặc tính riêng phù hợp với từng ứng dụng.
**Dưới đây là các loại chính:**  
- *3, 4, 5, 6 vạch màu*  
- *Điện trở sứ*  
- *SMD (điện trở dán), v.v.*  

Các dãy điện trở E6, E12, E24, E48, E96 và E192 thuộc các dãy giá trị chuẩn hóa theo tiêu chuẩn IEC 60063. Các dãy này tương ứng với những giá trị điện trở chuẩn, phân bố theo thang logarit để phủ một dải giá trị với độ chính xác nhất định. Dưới đây là phần giải thích chi tiết từng dãy:  
### Dãy E6.  
- *Độ chính xác:* ±20%  
- *Số giá trị mỗi decade:* 6  
- *Giá trị:* 1.0, 1.5, 2.2, 3.3, 4.7, 6.8  
- *Ứng dụng:* Ứng dụng phổ thông không đòi hỏi độ chính xác cao.  

### Dãy E12.  
- *Độ chính xác:* ±10%  
- *Số giá trị mỗi decade:* 12  
- *Giá trị:* 1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2  
- *Ứng dụng:* Mạch thông dụng chỉ cần độ chính xác vừa phải.  

### Dãy E24.  
- *Độ chính xác:* ±5%.  
- *Số giá trị mỗi decade:* 24  
### Dãy E48.  
- *Độ chính xác:* ±2%.  
### Dãy E96  
- *Độ chính xác:* ±1%.  
### Dãy E192  
- *Độ chính xác:* ±0.5%, ±0.25% hoặc tốt hơn  

 **4. Bảng mã màu điện trở:**  
*bạn có thể dễ dàng tính giá trị bằng công cụ tính của chúng tôi.*

 [Mở công cụ mã màu (tìm mã màu).](/calc/resistance-to-color)

 hoặc

 [Mở công cụ mã màu (tìm giá trị).](/calc/resistor-code)
  ![Bảng mã màu điện trở 4 vạch](/Resistor_4_band_Table.png)

 ![Bảng mã màu điện trở 4, 5 và 6 vạch](/resistor_4_5_6_bands.png)

### Điện trở sứ và điện trở dây quấn:
Điện trở sứ và điện trở dây quấn có khả năng tản nhiệt nhiều hơn. Giá trị điện trở thường được in trực tiếp trên thân nên đọc rất dễ.



### Điện trở SMD:
Điện trở SMD (Surface Mount Device, linh kiện dán) là linh kiện điện tử được thiết kế để gắn trực tiếp lên bề mặt mạch in (PCB) mà không cần khoan lỗ. Điện trở SMD được dùng rộng rãi trong điện tử hiện đại nhờ kích thước nhỏ, dễ lắp ráp tự động và hiệu năng tốt.  



### *Công thức mắc nối tiếp và song song:*
- **Mắc nối tiếp:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Mắc song song:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...





## Điện trở thay đổi:

Gồm có:  

**Biến trở (chiết áp, potentiometer):**
Biến trở là linh kiện điện tử dùng để điều chỉnh giá trị điện trở. Nó thường dùng để điều khiển các thông số như âm lượng, độ sáng màn hình hoặc tốc độ động cơ.  

**Nhiệt điện trở (thermistor):**
Nhiệt điện trở là linh kiện điện tử có điện trở thay đổi theo nhiệt độ. Chúng dùng để đo, điều khiển hoặc bù thay đổi nhiệt độ trong nhiều hệ thống.  

**Quang trở (LDR):**
Quang trở, còn gọi là LDR (Light Dependent Resistor) hay tế bào quang dẫn, là linh kiện điện tử có điện trở thay đổi theo cường độ ánh sáng. Chúng thường dùng để phát hiện ánh sáng và hay được tích hợp vào hệ thống điều khiển chiếu sáng tự động.  


**MOV (varistor oxit kim loại):**
MOV (Metal Oxide Varistor) là linh kiện điện tử dùng để bảo vệ mạch khỏi quá áp quá độ. Chúng hoạt động như "cột thu lôi" cho thiết bị điện tử, hấp thụ các xung điện áp và ngăn hư hỏng linh kiện nhạy cảm. Dưới đây là phần giải thích chi tiết về cách hoạt động, đặc tính và ứng dụng của chúng.  

*Hoạt động:*
MOV là linh kiện phi tuyến, có điện trở thay đổi theo điện áp đặt vào:  
- *Trong điều kiện bình thường:* MOV có điện trở rất cao và chỉ cho dòng điện không đáng kể đi qua.  
- *Khi có quá áp:* Khi điện áp vượt quá một ngưỡng nhất định (gọi là điện áp đánh thủng), điện trở của MOV giảm mạnh, cho dòng điện đi qua và tiêu tán năng lượng của xung.  

Khi xung quá áp đã tiêu tan, MOV trở về trạng thái ban đầu, miễn là xung không vượt quá giới hạn chịu đựng của nó.

### *Xem các linh kiện khác:*
- [Tụ điện.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Diode.](/component/diode)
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

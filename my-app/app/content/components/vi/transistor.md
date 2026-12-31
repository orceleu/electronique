title: Transistor là gì? Nguyên lý hoạt động của BJT và FET
description: Kiến thức cơ bản về transistor: BJT, FET, khác biệt giữa NPN và PNP, cách transistor khuếch đại hoặc đóng cắt tín hiệu điện.
image: /component_all_transistor.png

# Transistor  

Transistor là linh kiện điện tử nền tảng, đóng vai trò then chốt trong việc khuếch đại và đóng cắt tín hiệu điện. Nó có mặt trong vô số thiết bị điện tử như máy tính, TV, điện thoại di động, radio, v.v. (một bộ xử lý có thể chứa hàng tỷ transistor kích thước cỡ nanomet). Transistor lưỡng cực gồm ba lớp vật liệu bán dẫn: loại N (âm), loại P (dương) rồi lại loại N (âm), hoặc ngược lại, tạo thành hai tiếp giáp PN. Transistor được chia thành hai loại chính: **transistor lưỡng cực (BJT)** và **transistor hiệu ứng trường (FET)**.  

Hãy xem các hình ảnh và ký hiệu tương ứng dưới đây:  

---
   ![Ký hiệu các loại transistor.](/componentOpen/transistors_types.png)

## **Lưỡng cực (BJT - Bipolar Junction Transistor)**  
Transistor lưỡng cực là linh kiện điện tử có ba cực (cực phát E, cực nền B, cực thu C), gồm ba lớp bán dẫn pha tạp (NPN hoặc PNP). Nó hoạt động như công tắc hoặc bộ khuếch đại dòng, trong đó một dòng điện nhỏ đưa vào **cực nền** điều khiển dòng điện lớn hơn giữa **cực phát** và **cực thu**. Có hai loại chính: **NPN** và **PNP**, khác nhau về cực tính điện áp và chiều dòng điện.  

### **Khái niệm độ lợi**  
Độ lợi (hệ số khuếch đại) chỉ khả năng khuếch đại tín hiệu điện của transistor, về dòng điện, điện áp hoặc công suất. Đây là thông số cơ bản cho biết transistor làm tăng biên độ (độ cao/điện áp) của tín hiệu hiệu quả đến mức nào.  

Transistor lưỡng cực chủ yếu có hai loại độ lợi, thường dùng trong **cấu hình cực phát chung (E chung)**, cấu hình điển hình nhất để khuếch đại:  

1. **Độ lợi dòng điện (β hoặc hFE)**  
   - Đây là tỷ số giữa **dòng cực thu (Ic)**, tức dòng ra, và **dòng cực nền (Ib)**, tức dòng vào.  
   - Nó cho biết transistor khuếch đại dòng đưa vào cực nền lên bao nhiêu lần để tạo ra dòng lớn hơn ở cực thu.  
   - Giá trị β điển hình nằm trong khoảng **50 đến 300** với transistor tín hiệu nhỏ, nhưng có thể khác với transistor công suất hoặc các cấu hình đặc biệt như cặp Darlington.  
   - **Công thức:** β = Ic / Ib  

2. **Độ lợi điện áp (Av)**  
   - Trong mạch khuếch đại dùng transistor lưỡng cực, độ lợi điện áp là tỷ số giữa **điện áp ra (ở cực thu)** và **điện áp vào (ở cực nền)**.  
   - Giá trị độ lợi này phụ thuộc vào cấu hình mạch (các điện trở được dùng, v.v.) và đặc tính của transistor.  

Tóm lại, **độ lợi** của transistor lưỡng cực là hệ số cho biết tín hiệu vào được nhân lên bao nhiêu lần để có tín hiệu ra. Độ lợi cao nghĩa là khuếch đại nhiều hơn. Thông số này rất quan trọng để xác định hiệu năng của mạch khuếch đại dùng transistor lưỡng cực. Cần lưu ý rằng độ lợi của transistor không cố định mà có thể thay đổi theo dòng cực thu, điện áp cực thu-cực phát, nhiệt độ và tần số tín hiệu.  

---  
![So sánh transistor FET và BJT](/componentOpen/fet_vs_bjt.png)

## **Hiệu ứng trường (FET - Field-Effect Transistor)**  
Transistor hiệu ứng trường là linh kiện điện tử có ba cực (**cực nguồn S, cực máng D, cực cổng G**), trong đó dòng điện giữa cực nguồn và cực máng được điều khiển bằng **điện trường** đặt vào cực cổng. Khác với transistor lưỡng cực điều khiển bằng dòng, FET được **điều khiển bằng điện áp**, nên có trở kháng vào rất cao. Có hai loại chính: **JFET (FET tiếp giáp)** và **MOSFET (FET kim loại-oxit-bán dẫn)**, mỗi loại lại có các loại con (kênh N hoặc kênh P, kiểu tăng cường hoặc kiểu nghèo với MOSFET). Nói ngắn gọn, đó là công tắc hoặc bộ khuếch đại điều khiển bằng điện áp.  

### **1. JFET (transistor hiệu ứng trường tiếp giáp)**  
JFET là loại transistor hiệu ứng trường mà sự dẫn điện giữa cực nguồn và cực máng được điều khiển bằng điện áp đặt vào cực cổng.  

**Những điểm chính:**  
- **Hoạt động bằng điện trường:** Khác với transistor lưỡng cực điều khiển bằng dòng, JFET dùng điện trường để thay đổi độ rộng của kênh dẫn giữa cực nguồn và cực máng.  
- **Tiếp giáp PN:** Cực cổng tạo thành một tiếp giáp PN với kênh dẫn. Đặt điện áp ngược vào tiếp giáp này tạo ra vùng nghèo làm hẹp kênh, giảm dòng điện giữa cực nguồn và cực máng.  
- **Điều khiển bằng điện áp:** Một thay đổi nhỏ của điện áp cổng có thể gây ra thay đổi lớn của dòng máng-nguồn.  
- **Trở kháng vào cao:** Nhờ tiếp giáp PN phân cực ngược, JFET có trở kháng vào rất cao ở cực cổng, nghĩa là nó lấy rất ít dòng từ mạch điều khiển.  
- **Hai loại:** JFET kênh N và kênh P, tùy loại bán dẫn dùng cho kênh dẫn.  
- **Ứng dụng:** Dùng trong mạch khuếch đại, công tắc và các mạch có trở kháng vào cao.  

### **2. MOSFET (FET kim loại-oxit-bán dẫn)**  
MOSFET là một loại transistor hiệu ứng trường khác, nhưng khác JFET ở cách cực cổng điều khiển dòng điện.  

**Những điểm chính:**  
- **Cực cổng cách điện:** Đặc trưng của MOSFET là cực cổng được cách điện với kênh dẫn bằng một lớp oxit mỏng (thường là silic dioxit, SiO₂). Cấu trúc này là nguồn gốc tên gọi "kim loại-oxit-bán dẫn".  
- **Điều khiển bằng điện trường (không có dòng cổng):** Đặt điện áp vào cực cổng tạo ra điện trường xuyên qua lớp oxit. Điện trường này hút (hoặc đẩy) các hạt mang điện (electron hoặc lỗ trống) trong kênh bên dưới, làm thay đổi độ dẫn điện của kênh và do đó thay đổi dòng điện giữa cực nguồn và cực máng. Nhờ cực cổng được cách điện, dòng cổng gần như bằng 0.  
- **Hai kiểu hoạt động:**  
  - **Kiểu tăng cường (enhancement):** Khi điện áp cổng bằng 0 thì chưa có kênh. Đặt điện áp cổng thích hợp sẽ tạo ra kênh dẫn. Đây là loại được dùng phổ biến nhất làm công tắc.  
  - **Kiểu nghèo (depletion):** Kênh đã có sẵn khi điện áp cổng bằng 0. Đặt điện áp cổng thích hợp (ngược cực tính) sẽ đẩy các hạt mang điện và làm giảm độ dẫn của kênh.  
- **Hai loại kênh:** Giống JFET, MOSFET có loại **kênh N (NMOS)** và **kênh P (PMOS)**, tùy hạt mang điện đa số trong kênh.  
- **Trở kháng vào cực cao:** Lớp oxit cách điện ở cực cổng khiến MOSFET có trở kháng vào còn cao hơn JFET, thường cỡ vài gigaohm.  
- **Ứng dụng:** MOSFET có mặt khắp nơi trong điện tử số (vi xử lý, bộ nhớ), bộ nguồn, khuếch đại và đóng cắt công suất.  

### **FET công suất RF (LDMOS - MOSFET khuếch tán ngang)**  
LDMOS là **MOSFET RF công suất cao** chuyên dụng, có **cấu trúc ngang** để chịu điện áp tốt hơn.  

**Những điểm chính:**  
- **Cấu trúc ngang:** Khác với MOSFET công suất thông thường có cấu trúc dọc, transistor LDMOS có thiết kế phẳng (ngang). Cấu hình này tối ưu sự phân bố điện trường và cải thiện khả năng chịu điện áp.  
- **Khuếch tán kép:** Kênh được tạo qua hai bước khuếch tán tạp chất, cho phép kiểm soát chính xác chiều dài và nồng độ pha tạp, tối ưu hiệu năng RF và điện áp đánh thủng.  
- **Ứng dụng chính:** Khuếch đại công suất RF cho trạm gốc di động, radar, phát thanh/truyền hình, gia nhiệt RF/vi ba công nghiệp và một số ứng dụng âm thanh công suất lớn.  

## **Lai (IGBT - Insulated Gate Bipolar Transistor)**  
IGBT là transistor lai, kết hợp **MOSFET (ngõ vào)** và **transistor lưỡng cực (ngõ ra)**. Nó được điều khiển bằng điện áp cổng-cực phát (như MOSFET) nhưng có đặc tính dẫn (giữa cực thu và cực phát) của transistor lưỡng cực.  

**Ưu điểm:**  
- Công suất điều khiển cổng thấp (giống MOSFET).  
- Tổn hao dẫn thấp hơn MOSFET ở điện áp cao (với cùng kích thước chip).  
- Chịu được điện áp cao hơn nhiều so với MOSFET.  

**Ứng dụng:**  
- Điện tử công suất (inverter, bộ điều khiển động cơ, xe điện).  

---  

### **Bảng tóm tắt**  

| **Loại**       | **Cách điều khiển** | **Đặc điểm chính**                     | **Ứng dụng**                     |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Dòng điện (cực nền)   | Độ lợi dòng cao, chuyển mạch nhanh    | Mạch khuếch đại, mạch analog          |  
| **JFET**       | Điện áp (cực cổng)    | Trở kháng vào cao, thiết kế đơn giản  | Khuếch đại nhiễu thấp, công tắc analog      |  
| **MOSFET**     | Điện áp (cực cổng)    | Trở kháng vào cực cao, dễ thu nhỏ | Logic số, điện tử công suất     |  
| **LDMOS**      | Điện áp (cực cổng)    | Tối ưu cho RF/công suất cao          | Trạm gốc di động, radar        |  
| **IGBT**       | Điện áp (cực cổng)    | Hiệu suất cao ở công suất lớn                | Điều khiển động cơ, inverter, xe điện         |  

### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Tụ điện.](/component/capacitor)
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

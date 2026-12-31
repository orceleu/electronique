title: Thyristor (SCR) là gì? Nguyên lý hoạt động và mạch
description: Tìm hiểu cách thyristor hoạt động như công tắc điều khiển bằng điện tử: kích cực cổng, dòng từ anode sang cathode và mạch SCR.
image: /component_thyristor.png

# Thyristor  
![Hình ảnh thyristor](/component_thyristor.png)
Một công tắc điện đặc biệt, chỉ cần một "cú hích" nhỏ (một dòng điện ngắn) để bật lên và cho dòng điện lớn chạy qua. Khi đã bật, nó tiếp tục dẫn điện ngay cả khi "cú hích" ban đầu không còn, và chỉ tắt khi dòng điện chạy qua nó bị ngắt (buộc về 0).  

## **Định nghĩa:**  
Thyristor là linh kiện bán dẫn một chiều có ba cực (anode, cathode, cực cổng), hoạt động như một công tắc điều khiển bằng điện tử, được kích bởi một dòng điện ngắn đưa vào cực cổng. Khi đã được kích, nó dẫn dòng điện lớn từ anode sang cathode và vẫn dẫn cả khi dòng cổng đã ngắt, cho đến khi dòng điện chính bị ngắt hoặc đảo chiều.  

### **Hãy phân tích kỹ hơn:**  

### **Cấu tạo:**  
Nó gồm bốn lớp vật liệu bán dẫn pha tạp xen kẽ loại P và loại N (PNPN), tạo thành ba lớp tiếp giáp.  

 ### **Các cực:**  
*Nó có ba cực chính:*  
- **Anode (A):** Nơi dòng điện đi vào, phía dương.  
- **Cathode (K):** Nơi dòng điện đi ra, phía âm.  
- **Cực cổng (G):** Điện cực điều khiển, khởi động sự dẫn điện.  

 ## **Hoạt động:**  
- **Trạng thái khóa (OFF):** Chừng nào chưa có dòng điện đưa vào cực cổng (hoặc điện áp anode-cathode quá thấp), thyristor không dẫn điện. Nó giống như một công tắc mở.  
- **Kích dẫn (bật):** Khi đưa một dòng điện dương ngắn vào cực cổng so với cathode, thyristor được "kích". Các lớp tiếp giáp bên trong được phân cực theo cách cho phép dòng điện lớn chạy từ anode sang cathode.  
- **Trạng thái dẫn (ON):** Khi đã được kích, thyristor vẫn dẫn cả khi ngắt dòng cổng. Nó giống như một công tắc đóng. Dòng điện tiếp tục chạy chừng nào điện áp giữa anode và cathode còn dương và dòng điện không bị ngắt.  
- **Tắt (khóa lại):** Để tắt thyristor và đưa nó về trạng thái khóa, phải giảm dòng anode-cathode xuống dưới một giá trị nhất định (gọi là dòng duy trì) hoặc đảo chiều điện áp anode-cathode.  

### **Những điểm cần nhớ:**  
- **Một chiều:** Dòng điện chỉ chạy theo một chiều, từ anode sang cathode.  
- **Điều khiển bằng dòng:** Việc bật được khởi động bằng dòng cổng.  
- **Tự duy trì:** Khi đã bật, nó vẫn dẫn chừng nào dòng điện chính không bị ngắt.  

**Tóm lại,** hãy tưởng tượng một cánh cổng luôn đóng cho đến khi nhận được một cú đẩy nhẹ để mở ra. Khi đã mở, nó vẫn mở dù cú đẩy không còn, và chỉ đóng lại khi dòng người đi qua dừng hẳn.  

*Thyristor được dùng rộng rãi trong các ứng dụng điều khiển công suất như:*  
- Mạch chỉnh độ sáng đèn (dimmer)  
- Điều khiển động cơ  
- Bộ nguồn  
- Hệ thống chỉnh lưu AC  

---
### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Tụ điện.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Diode.](/component/diode)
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

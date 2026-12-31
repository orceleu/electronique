title: Máy biến áp hoạt động thế nào? Tăng áp và hạ áp AC
description: Kiến thức cơ bản về máy biến áp, cảm ứng điện từ và cách thay đổi điện áp xoay chiều (AC) an toàn, hiệu quả. Các loại và tổn hao.
image: /component_transfo.png

# Máy biến áp  

Máy biến áp (biến thế) là thiết bị điện thụ động truyền năng lượng điện từ một mạch điện xoay chiều (AC) sang một hoặc nhiều mạch khác, đồng thời tăng (**tăng áp**) hoặc giảm (**hạ áp**) điện áp. Nó hoạt động theo nguyên lý **cảm ứng điện từ**.  

---

## **Những điểm chính về máy biến áp**  

### **Hoạt động cơ bản:**  
1. **Cuộn sơ cấp:** Khi dòng điện xoay chiều chạy qua cuộn sơ cấp (cuộn dây nối với nguồn điện), nó tạo ra từ trường xoay chiều quanh lõi biến áp.  
2. **Lõi:** Lõi, thường làm từ các lá sắt non ghép lại, tập trung và dẫn hướng từ trường này.  
3. **Cuộn thứ cấp:** Từ trường xoay chiều đi qua lõi cảm ứng ra điện áp xoay chiều trong cuộn thứ cấp (cuộn dây nối với tải).  
4. **Biến đổi điện áp:** Tỷ số giữa số vòng dây của cuộn sơ cấp (**N₁**) và cuộn thứ cấp (**N₂**) quyết định sự thay đổi điện áp:  
   - **Biến áp tăng áp:** Nếu cuộn thứ cấp có **nhiều vòng hơn** cuộn sơ cấp, điện áp ra **cao hơn** điện áp vào.  
   - **Biến áp hạ áp:** Nếu cuộn thứ cấp có **ít vòng hơn** cuộn sơ cấp, điện áp ra **thấp hơn** điện áp vào.  

### **Đặc tính chính:**  
✔ **Chỉ hoạt động với AC:** Cần có **từ trường biến thiên** mới có cảm ứng. Dòng điện một chiều (DC) tạo ra từ trường không đổi nên **không thể cảm ứng điện áp** trong cuộn thứ cấp.  
✔ **Thiết bị thụ động:** Nó **không tạo ra** điện năng mà chỉ **truyền và biến đổi** điện năng.  
✔ **Không tiếp xúc điện trực tiếp:** Năng lượng được truyền qua từ trường, tạo **cách ly galvanic** giữa mạch sơ cấp và mạch thứ cấp.  
✔ **Bảo toàn công suất (lý tưởng):** Công suất vào (điện áp × dòng điện) bằng công suất ra (bỏ qua tổn hao). Vì vậy, điện áp tăng thì dòng điện giảm và ngược lại.  

### **Ứng dụng phổ biến:**  
- **Phân phối điện:** Thiết yếu để truyền tải điện đi xa ở **điện áp cao** (nhằm giảm tổn hao) rồi hạ xuống mức an toàn cho gia đình và công nghiệp.  
- **Cấp nguồn cho thiết bị điện tử:** Nhiều thiết bị dùng biến áp để hạ điện áp lưới (ví dụ 230V hoặc 120V) xuống điện áp mà mạch bên trong cần (ví dụ 12V, 5V).  
- **Cách ly galvanic:** Dùng để tách biệt hai mạch về điện, tránh điện giật hoặc vòng lặp mass.  
- **Phối hợp trở kháng:** Trong mạch âm thanh và truyền thông, biến áp phối hợp trở kháng giữa các tầng để **truyền tín hiệu tối đa**.  

---

### **Các loại máy biến áp**  
| Loại | Chức năng | Ví dụ ứng dụng |  
|------|----------|------------|  
| **Tăng áp** | Tăng điện áp | Nhà máy điện → Đường dây truyền tải cao áp |  
| **Hạ áp** | Giảm điện áp | Trạm biến áp → Hộ gia đình (230V/120V) |  
| **Cách ly** | Tách biệt về điện | Thiết bị y tế, thiết bị phòng thí nghiệm |  
| **Tự ngẫu** | Một cuộn dây có các đầu ra trung gian | Điều chỉnh điện áp trong thiết bị công nghiệp |  

### **Hiệu suất & tổn hao**  
Máy biến áp có hiệu suất rất cao (thường **95–99%**), nhưng vẫn có tổn hao do:  
- **Tổn hao đồng** (nhiệt I²R trong các cuộn dây)  
- **Tổn hao sắt** (dòng điện xoáy & từ trễ trong lõi)  
- **Từ thông rò** (phần từ trường không móc vòng qua cả hai cuộn dây)  

### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Tụ điện.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Cuộn cảm.](/component/inductor)
- [Opto (cách ly quang).](/component/optoCoupler)
- [IC ổn áp.](/component/regulator)
- [Diode.](/component/diode)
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

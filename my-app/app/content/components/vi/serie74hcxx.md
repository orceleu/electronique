title: IC số 74HCxx: cổng logic và chức năng từng IC
description: Hướng dẫn về họ IC CMOS tốc độ cao 74HCxx: các chức năng logic, cổng NAND, cổng đảo, thanh ghi dịch cho mạch số.
image: /74hcxx.png

# 74HCXX

"Dòng 74HCxx" là họ mạch tích hợp logic số phổ biến, dùng công nghệ CMOS (Complementary Metal-Oxide-Semiconductor) tốc độ cao. Chúng thuộc dòng IC logic 7400 rộng hơn, gồm nhiều công nghệ logic khác nhau (TTL, LS, HCT, v.v.). Ký hiệu "xx" là con số xác định chức năng logic của IC (ví dụ 74HC00 gồm 4 cổng NAND 2 ngõ vào, 74HC04 gồm 6 cổng đảo, 74HC32 gồm 4 cổng OR 2 ngõ vào, v.v.).

### Các IC 74HCxx thông dụng

| Mã IC | Chức năng |
|-----------|----------|
| 74HC00 | 4 cổng NAND 2 ngõ vào |
| 74HC02 | 4 cổng NOR 2 ngõ vào |
| 74HC04 | 6 cổng đảo (cổng NOT) |
| 74HC08 | 4 cổng AND 2 ngõ vào |
| 74HC32 | 4 cổng OR 2 ngõ vào |
| 74HC74 | 2 flip-flop D có preset và clear |
| 74HC138 | Bộ giải mã/phân kênh 3 sang 8 |
| 74HC139 | 2 bộ giải mã/phân kênh 2 sang 4 |
| 74HC151 | Bộ dồn kênh 8 sang 1 |
| 74HC153 | 2 bộ dồn kênh 4 sang 1 |
| 74HC164 | Thanh ghi dịch 8 bit vào nối tiếp/ra song song |
| 74HC165 | Thanh ghi dịch 8 bit vào song song/ra nối tiếp |
| 74HC573 | 8 chốt D trong suốt (3 trạng thái) |
| 74HC574 | 8 flip-flop D (3 trạng thái) |
| 74HC595 | Thanh ghi dịch 8 bit có thanh ghi lưu ngõ ra (3 trạng thái) |

Bảng này liệt kê một số IC hay gặp nhất trong dòng 74HCxx. Họ này còn nhiều IC khác với rất nhiều chức năng logic, đáp ứng các nhu cầu khác nhau của điện tử số.

### Đặc tính chi tiết của dòng 74HCxx

## 1. Công nghệ CMOS tốc độ cao (HCMOS)

| Đặc tính | Mô tả |
|---------------|-------------|
| Tiêu thụ điện thấp | Dòng tĩnh rất nhỏ (khi các ngõ vào không đổi trạng thái), lý tưởng cho ứng dụng chạy pin |
| Tốc độ chuyển mạch cao | "HC" là viết tắt của High-speed CMOS, đạt tốc độ tương đương TTL 74LS mà vẫn giữ ưu điểm tiết kiệm điện của CMOS |
| Dải điện áp nguồn rộng | Thường từ 2V đến 6V, thiết kế linh hoạt hơn TTL |
| Chống nhiễu tốt | Chống nhiễu tốt hơn TTL nhờ ngưỡng ngõ vào tỷ lệ với điện áp nguồn |
| Trở kháng vào cao | Trở kháng vào rất cao cho phép một ngõ ra lái nhiều ngõ vào (fan-out cao) |
| Nhạy với ESD | Nhạy với phóng tĩnh điện hơn TTL, cần cẩn thận khi thao tác |

## 2. Khả năng tương thích và chức năng logic

| Đặc điểm | Mô tả |
|---------|-------------|
| Chức năng logic chuẩn | Gồm các cổng cơ bản (AND, NAND, OR, NOR, XOR, NOT), flip-flop, bộ đếm, thanh ghi dịch, bộ dồn kênh, bộ giải mã, bộ đệm và bộ thu phát bus |
| Tương thích chân | Thiết kế để tương thích chân với nhiều IC TTL dòng 74LS (nhưng phải lưu ý khác biệt về mức điện áp) |
| Phiên bản HCT | Dòng 74HCTxx có ngưỡng ngõ vào tương thích TTL nhưng vẫn giữ mức ngõ ra CMOS |

## 3. Đặc tính điện điển hình

| Thông số | Giá trị |
|-----------|-------|
| Điện áp nguồn (VCC) | 2V đến 6V (đặc tính được quy định ở 2V, 4.5V và 6V) |
| Dòng nguồn tĩnh (ICC) | Rất thấp, thường vài microampe (µA) |
| Mức điện áp vào (VIL max) | Khoảng 0.5V đến 1.8V (với VCC từ 2V đến 6V) |
| Mức điện áp vào (VIH min) | Khoảng 1.5V đến 4.2V (với VCC từ 2V đến 6V) |
| Mức điện áp ra (VOL max) | Rất gần 0V khi dòng ra nhỏ |
| Mức điện áp ra (VOH min) | Rất gần VCC khi dòng ra nhỏ |
| Dòng ra (IOH/IOL) | Khả năng cấp/hút dòng vừa phải (vài mA) |
| Trễ lan truyền (tpd) | Thường vài nano giây (ns) |

### 4. Ứng dụng phổ biến
IC 74HCxx được dùng trong rất nhiều ứng dụng điện tử số, gồm:
- Logic điều khiển và giao tiếp
- Hệ thống số dùng vi điều khiển
- Tự động hóa và robot
- Thiết bị đo điện tử
- Hệ thống nhúng
- Dự án điện tử cho người chơi và cho giáo dục
- "Glue logic" để kết nối các thành phần của hệ thống số

### Tóm tắt
Dòng 74HCxx là họ IC logic CMOS tốc độ cao, tiêu thụ ít điện, chuyển mạch nhanh, dải điện áp làm việc rộng và tương thích với nhiều chức năng logic TTL. Chúng là giải pháp linh hoạt cho nhiều ứng dụng số khác nhau.
### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Tụ điện.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Cuộn cảm.](/component/inductor)
- [Opto (cách ly quang).](/component/optoCoupler)
- [IC ổn áp.](/component/regulator)
- [Diode.](/component/diode)
- [Máy biến áp.](/component/transformer)
- [Bộ cộng hưởng gốm.](/component/ceramic-resonator)
- [Rơ le.](/component/relay)
- [Cầu chì.](/component/fuse)
- [Micro electret.](/component/electret-micro)
- [Thạch anh.](/component/quartz)
- [NE555 (IC định thời).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC âm thanh).](/component/tda2822)
- [TDA3886 (IC âm thanh).](/component/tda3886)
- [LM386 (IC âm thanh).](/component/lm386)

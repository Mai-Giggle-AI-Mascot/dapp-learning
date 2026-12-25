<div align="center">

<img src="assets/mai-180.png" width="120" alt="MAI, chú thỏ vàng nhỏ">

# MAI — Người bạn Giggle của bạn

**AI × Giáo dục × BNB Chain** · Built on BNB Chain · #BNB

[English](README.md) · [简体中文](README.zh-CN.md) · **Tiếng Việt**

[Website](https://maimascot.online/) · [X @maimascotbsc](https://x.com/maimascotbsc) · [Flap](https://flap.sh/bnb/0x46d67deb8333ece606b57eb2b68b0576b2db7777) · [BscScan](https://bscscan.com/token/0x46d67deb8333ece606b57eb2b68b0576b2db7777)

</div>

> MAI là dự án cộng đồng **do người hâm mộ thực hiện**, không liên kết, không được phát hành hay bảo trợ bởi Giggle Academy, Binance hoặc BNB Chain.

![Trang chủ MAI](docs/screenshots/hero.png)

## Tầm nhìn

Học phải vui như chơi, và việc tốt phải nhìn thấy được.

- **Học thật vui.** Một linh vật thân thiện biến những từ đầu tiên và những ý tưởng lớn thành trò chơi nhỏ để trẻ em và người lớn cùng chơi.
- **Luôn tò mò.** MAI đại diện cho bốn thói quen: tò mò, khám phá, sáng tạo và chia sẻ.
- **Cho đi công khai.** Một phần thuế giao dịch $MAI được gửi vào ví Giggle, ai cũng kiểm tra được trên BNB Chain.
- **Giải thích Web3 thật dễ hiểu.** Biến chủ đề khó thành bài học ngắn, rõ ràng bằng ba ngôn ngữ.

Đây là các mục tiêu của dự án. Repo này là bước đầu tiên: dapp landing page của MAI.

## Trong dapp có gì

| Tính năng | Mô tả |
| --- | --- |
| Gặp MAI | Linh vật chuyển động, chạm để tương tác |
| Đoán từ | Trò chơi nhìn hình đoán từ tiếng Anh, thu thập 5 ngôi sao |
| Hành trình | Chuyến phiêu lưu học tập của MAI |
| $MAI | Địa chỉ hợp đồng có nút sao chép, tỷ lệ thuế và **bộ đếm quyên góp realtime** |
| Bài viết | Bài đăng của [@maimascotbsc](https://x.com/maimascotbsc), nhúng từ X |
| Ngôn ngữ | English, Tiếng Việt, 简体中文 |
| Ưu tiên di động | Giao diện responsive, thanh tab ở dưới |

## Ảnh demo

### Vừa chơi vừa học
![Đoán từ cùng MAI](docs/screenshots/play.png)

### $MAI và bộ đếm quyên góp realtime
![Mục token $MAI](docs/screenshots/token.png)

*Số liệu trong ảnh là tại thời điểm chụp. Xem số hiện tại trên website.*

### Trên điện thoại
<img src="docs/screenshots/mobile.png" width="300" alt="MAI trên điện thoại">

## $MAI trên BNB Chain

**Địa chỉ hợp đồng (CA)**

```
0x46d67deb8333ece606b57eb2b68b0576b2db7777
```

| Mục | Chi tiết |
| --- | --- |
| Chain | BNB Smart Chain (chain ID 56) |
| Phát hành | Fair launch trên bonding curve của Flap |
| Thuế | 3% mỗi lệnh mua và bán |
| 70% tiền thuế | Thưởng bằng BNB cho ví giữ hơn 10.000 $MAI |
| 30% tiền thuế | Gửi vào ví quyên góp, tự động khi đạt khoảng $4 |
| Ví quyên góp | [`0xC7f501D25Ea088aeFCa8B4b3ebD936aAe12bF4A4`](https://bscscan.com/address/0xC7f501D25Ea088aeFCa8B4b3ebD936aAe12bF4A4) (Flap gắn nhãn “giggle fund”) |
| Contract xử lý thuế | [`0xd7d575c749a6bd9a42146e57fd9555d808b61adb`](https://bscscan.com/address/0xd7d575c749a6bd9a42146e57fd9555d808b61adb) |

Luôn đối chiếu từng ký tự của địa chỉ hợp đồng trước khi thao tác.

### Bộ đếm realtime hoạt động thế nào

Trang web đọc trực tiếp BNB Chain từ trình duyệt qua các node RPC công khai. Không có backend, không cần API key.

- Đọc tổng số BNB mà contract xử lý thuế của $MAI đã gửi đến ví quyên góp (trùng với số Flap hiển thị ở [trang vault](https://flap.sh/bnb/0x46d67deb8333ece606b57eb2b68b0576b2db7777/taxinfo)).
- Không dùng số dư ví, vì ví đó còn nhận tiền từ nguồn khác.
- Giá trị USD là ước tính theo giá USDT/WBNB hiện tại trên PancakeSwap.
- Tự cập nhật mỗi 30 giây khi trang đang mở.

## Công nghệ

HTML, CSS và JavaScript thuần. Không framework, không cần build. Chạy bằng Caddy trong Docker, triển khai trên Railway.

```
index.html   nội dung trang
style.css    giao diện và hiệu ứng
script.js    đa ngôn ngữ, mini game, bộ đếm, bài X
assets/      hình linh vật
Dockerfile   image Caddy
Caddyfile    cấu hình server và cache
```

## Chạy trên máy

```bash
python3 -m http.server 4173
```

Sau đó mở http://localhost:4173.

Dùng Docker:

```bash
docker build -t mai-dapp . && docker run --rm -p 8080:8080 mai-dapp
```

## Cảnh báo rủi ro

Chỉ dành cho người từ 18 tuổi. Token crypto biến động rất mạnh và bạn có thể mất toàn bộ số tiền đã bỏ vào. Nội dung ở đây không phải lời khuyên đầu tư.

---

<div align="center">

**Built on BNB Chain** 💛 #BNB #BNBChain #BuiltOnBNBChain

</div>

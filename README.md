# Website Xin Lỗi Tương Tác 4 Bước

Ứng dụng web React (Vite) tối ưu Mobile-first (`max-w-md`, `100dvh`) với Tailwind CSS, Framer Motion và Lucide Icons. Toàn bộ nội dung và thông báo được quản lý tập trung tại `src/data/config.js`.

## Chạy dự án cục bộ

```bash
npm install
npm run dev -- --host
```

## Tùy chỉnh nội dung

Mở file `src/data/config.js` để sửa:
- Tên người yêu, tên của bạn, tên món đồ ăn/nước uống (`treatText`)
- Link nhạc nền (`audio.bgMusicUrl`)
- Nội dung 3 thẻ xin lỗi (`apologyCards`) và danh sách phiếu phạt (`punishmentVouchers`)
- Cấu hình nhận thông báo thời gian thực (`webhookUrl` hoặc `telegram`)

---

## Hướng dẫn cấu hình thông báo thời gian thực

Hệ thống sẽ tự động gửi tin nhắn ngầm về điện thoại của bạn ở 3 thời điểm:
1. **Màn hình 1:** Khi cô ấy bấm nút mở đầu (`"👀 Cô ấy đã mở link rồi!"`)
2. **Màn hình 2:** Khi cô ấy rời Góc xả giận (kèm độ giận `1–100` và số lần bấm nút xả stress)
3. **Màn hình 4:** Khi cô ấy bấm nút chốt (kèm lựa chọn `"Xuống ngay"` hay `"Để đồ ở cổng"`, danh sách phiếu phạt và tổng thời gian chờ)

> Nếu bạn chưa điền thông tin Webhook / Telegram, web vẫn hoạt động bình thường và **không hiện bất kỳ lỗi nào** trên màn hình. Bạn chỉ cần cấu hình **1 trong 2 cách** dưới đây (hoặc cả 2).

### Cách 1: Dùng Discord Webhook (Nhanh nhất — ~1 phút)

1. Mở ứng dụng **Discord** trên điện thoại hoặc máy tính và tạo một server riêng cho cá nhân bạn (nếu chưa có).
2. Vào một kênh text bất kỳ (ví dụ `#thong-bao`) → bấm biểu tượng **Cài đặt kênh (⚙️ Edit Channel)**.
3. Chọn mục **Integrations (Tích hợp)** → **Webhooks** → bấm **New Webhook**.
4. Bấm **Copy Webhook URL** (link có dạng `https://discord.com/api/webhooks/...`).
5. Dán link vừa copy vào trường `webhookUrl` trong `src/data/config.js`:

```js
webhookUrl: 'https://discord.com/api/webhooks/1234567890/abcdef...',
```

6. Nhớ bật thông báo (Notifications → All Messages) cho kênh đó trên điện thoại Discord để nhận tin nhắn tức thì.

### Cách 2: Dùng Telegram Bot API

1. **Tạo Bot và lấy `botToken`:**
   - Mở Telegram, tìm tài khoản chính chủ **`@BotFather`** (có tích xanh).
   - Nhắn lệnh `/newbot`, đặt tên bot và username kết thúc bằng `bot` (ví dụ `xinloi_notify_bot`).
   - `@BotFather` sẽ trả về một đoạn **HTTP API Token** (dạng `123456789:AAH...`). Copy đoạn này.
   - Bấm vào link bot bạn vừa tạo và nhấn nút **Start** (bắt buộc phải Start ít nhất 1 lần thì bot mới nhắn tin cho bạn được).

2. **Lấy `chatId` của bạn:**
   - Tìm bot **`@userinfobot`** (hoặc **`@RawDataBot`**) trên Telegram và bấm **Start**.
   - Bot sẽ trả về dòng `Id: 987654321` — đó chính là `chatId` của bạn.

3. **Dán vào `src/data/config.js`:**

```js
telegram: {
  botToken: '123456789:AAHxxxxxxxxxxxxxx',
  chatId: '987654321',
},
```

> **Lưu ý bảo mật:** Không chia sẻ công khai link Discord Webhook hoặc Telegram Bot Token lên kho GitHub public để tránh người lạ gửi tin nhắn spam vào bot/kênh của bạn.

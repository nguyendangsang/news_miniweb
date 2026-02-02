# Hướng dẫn Deploy lên Vercel
Đây là cách nhanh nhất và dễ nhất để đưa website NewsWeb của bạn lên Internet.

## Bước 1: Chuẩn bị
1. Đảm bảo code của bạn đã được đẩy lên **GitHub**.
2. Tạo tài khoản tại [Vercel.com](https://vercel.com) (đăng nhập bằng GitHub).

## Bước 2: Deploy
1. Tại trang chủ Vercel, bấm nút **"Add New..."** -> **"Project"**.
2. Chọn repository (kho chứa code) **news-web** của bạn từ danh sách.
3. Bấm **Import**.
4. Ở màn hình cấu hình:
   - **Framework Preset:** Next.js (Vercel tự nhận diện).
   - **Root Directory:** `./` (Mặc định).
   - **Build Command:** `next build` (Mặc định).
   - **Output Directory:** `.next` (Mặc định).
5. Bấm **Deploy**.

## Bước 3: Hoàn tất
- Vercel sẽ tự động cài đặt, build và chạy website của bạn.
- Sau khoảng 1-2 phút, bạn sẽ nhận được một đường link (ví dụ: `news-web.vercel.app`).
- **Xong!** Gửi link này cho bạn bè xem.

## Lưu ý về RSS
- Vì Next.js trên Vercel chạy ở chế độ Serverless, việc lấy tin RSS sẽ diễn ra mỗi khi server được gọi hoặc theo thời gian `revalidate` (đã set là 3600 giây = 1 tiếng).
- Web của bạn sẽ luôn có tin mới mà không cần deploy lại!

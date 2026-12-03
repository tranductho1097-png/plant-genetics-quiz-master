# PLANT GENETICS – QUIZ MASTER
**Hệ thống ôn thi trắc nghiệm Di truyền thực vật**

Ứng dụng web ôn thi trắc nghiệm môn **Di truyền thực vật**, xây dựng bằng **React + TypeScript + Vite + Tailwind CSS + Lucide Icons**, lưu trữ tiến độ học tập trực tiếp trên trình duyệt (`localStorage`).

## Tính năng chính
1. **Trang chủ – Dashboard**: Thống kê tổng số câu hỏi, số câu đã làm, đúng/sai, tỷ lệ chính xác, câu chưa làm, câu đánh dấu, câu cần ôn tập, tiến độ theo từng chủ đề và lịch sử làm bài gần nhất.
2. **Chế độ luyện tập từng câu**: Chọn chủ đề, số lượng câu (10, 20, 30, 50, toàn bộ), làm lần lượt hoặc ngẫu nhiên, trộn phương án A/B/C/D, xem đáp án và giải thích chi tiết ngay sau khi chọn.
3. **Chế độ câu hỏi ngẫu nhiên**: Trộn ngẫu nhiên câu hỏi không lặp lại trong cùng một lượt và trộn thứ tự phương án nhưng vẫn giữ chính xác khóa đáp án.
4. **Chế độ thi thử**: Đồng hồ đếm ngược, bảng điều hướng câu hỏi, đánh dấu câu cần xem lại, ẩn đáp án trong lúc thi, tự động nộp bài khi hết giờ và xem lại toàn bộ lời giải sau khi nộp.
5. **Ôn tập câu sai**: Tự động lưu các câu trả lời sai, thống kê số lần sai / số lần làm đúng lại, cho phép luyện tập riêng danh sách câu sai và đánh dấu "Đã thuộc".
6. **Câu hỏi đã đánh dấu**: Lưu lại các câu hỏi khó để ôn tập riêng.
7. **Thống kê & Sao lưu**: Biểu đồ tỷ lệ chính xác, bảng lịch sử chi tiết, hỗ trợ xuất file JSON sao lưu dữ liệu học tập.
8. **Giao diện Sáng / Tối**: Thích ứng tốt trên máy tính, máy tính bảng và điện thoại.

## Hướng dẫn khởi chạy dự án

### Yêu cầu
- Cài đặt [Node.js](https://nodejs.org/) (phiên bản 18 trở lên).

### Các bước chạy
Mở Terminal / PowerShell tại thư mục dự án và chạy:

```bash
npm install
npm run dev
```

Sau đó mở trình duyệt và truy cập địa chỉ hiển thị trên màn hình (thường là `http://localhost:5173`).

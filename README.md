# Smilefiz Movie App

A Next.js + Tailwind starter for a streaming-style site (UI giống web phim).  
Đã có:
- Trang chủ (Hero + lưới phim)
- Trang chi tiết phim `/phim/[slug]`
- Trang xem `/xem/[slug]?ep=1`
- Tìm kiếm đơn giản `/tim-kiem?q=`
- Player HLS với hls.js, hỗ trợ MP4
- Dữ liệu mẫu trong `src/data/movies.json`

## Chạy local
```bash
npm i
npm run dev
```
Mở http://localhost:3000

## Build
```bash
npm run build
npm start
```

## Deploy
- **Vercel**: import repo, chọn framework Next.js.
- **Netlify**: Build command `npm run build`, Publish directory `.next` (dùng Next adapter mặc định của Netlify hoặc plugin @netlify/plugin-nextjs).

## Cấu trúc
- `src/app`: App Router pages
- `src/components`: UI components
- `src/lib`: types + dữ liệu
- `src/data/movies.json`: seed phim mẫu (HLS test URL)
- `public/subs`: phụ đề .vtt mẫu

> Lưu ý: Dùng link stream test (Mux dev). Thay bằng nguồn hợp pháp của bạn khi deploy thực tế.

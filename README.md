# Frontend (CodeSandbox)

## Chạy local (cần backend riêng)

Terminal backend (`backend-sandbox`): `npm install` → `npm start` (port 3001).

Ở thư mục này tạo file `.env`:

```env
REACT_APP_API_URL=http://localhost:3001
```

Sau đó:

```bash
npm install
npm start
```

## CodeSandbox

1. Tạo sandbox **Create React App** hoặc import từ GitHub / upload folder này.
2. Backend hiện tại (ví dụ): `https://xvhm4r-3001.csb.app` — trong **Environment variables** của sandbox frontend đặt `REACT_APP_API_URL` bằng URL đó (file `.env` trong repo cũng đã gán sẵn).
3. **Không** thêm `/` ở cuối URL.
4. Restart / rebuild sandbox sau khi đổi biến môi trường.

Ảnh vẫn bundle trong `src/images` — không cần backend phục vụ file ảnh.

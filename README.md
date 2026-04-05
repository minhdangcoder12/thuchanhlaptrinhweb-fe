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
2. Trong **Environment variables** của sandbox frontend, thêm:
   - `REACT_APP_API_URL` = URL preview của sandbox **backend** (ví dụ `https://xxxx.csb.app` hoặc port backend CSB chỉ định).
3. **Không** thêm `/` ở cuối URL.
4. Restart / rebuild sandbox sau khi đổi biến môi trường.

Ảnh vẫn bundle trong `src/images` — không cần backend phục vụ file ảnh.

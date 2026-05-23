# Work Journal — Deploy บน Render

## วิธี Deploy บน Render (ทีละขั้น)

### ขั้นตอนที่ 1 — Push โค้ดขึ้น GitHub

```bash
cd workjournal
git init
git add .
git commit -m "first commit"
```

สร้าง repo ใหม่บน GitHub แล้ว:
```bash
git remote add origin https://github.com/YOUR_USERNAME/workjournal.git
git push -u origin main
```

---

### ขั้นตอนที่ 2 — สร้าง PostgreSQL Database บน Render

1. ไปที่ Render Dashboard → Project **TNS Work**
2. กด **+ Create new service** → เลือก **PostgreSQL**
3. ตั้งค่า:
   - Name: `workjournal-db`
   - Plan: **Free**
4. กด **Create Database**
5. รอสักครู่ แล้ว **copy ค่า "Internal Database URL"** ไว้

---

### ขั้นตอนที่ 3 — สร้าง Web Service บน Render

1. กลับไปที่ Project **TNS Work**
2. กด **+ Create new service** → เลือก **Web Service**
3. เชื่อม GitHub repo ที่เพิ่ง push ขึ้นไป
4. ตั้งค่า:
   - Name: `workjournal`
   - Runtime: **Node**
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Plan: **Free**
5. ไปที่ **Environment** → เพิ่ม:
   ```
   DATABASE_URL = [Internal Database URL ที่ copy ไว้]
   NODE_ENV = production
   ```
6. กด **Create Web Service**

---

### ขั้นตอนที่ 4 — รอ Deploy เสร็จ

Render จะ build และ deploy ให้อัตโนมัติ ใช้เวลา ~3-5 นาที
เมื่อเสร็จจะได้ URL เช่น: `https://workjournal.onrender.com`

---

## 📱 ติดตั้งบนมือถือ (PWA)

### iPhone / iPad
1. เปิด URL ใน **Safari**
2. กด Share → **Add to Home Screen**

### Android
1. เปิด URL ใน **Chrome**
2. กดเมนู 3 จุด → **Install app**

---

## 💻 รันในเครื่องสำหรับทดสอบ

```bash
npm install
# แก้ .env ให้ใส่ DATABASE_URL ของ PostgreSQL ที่ได้จาก Render
npx prisma migrate deploy
npm run dev
```

---

## ⚙️ ฟีเจอร์

- ✅ บันทึกงานพร้อมชื่อ หมวดหมู่ วันที่ เวลา รายละเอียด ความคืบหน้า
- ✅ แก้ไข / ลบรายการ
- ✅ กรองตามหมวดหมู่ สถานะ วันที่
- ✅ สรุปภาพรวม — จำนวนงาน งานที่เสร็จ คืบหน้าเฉลี่ย กราฟหมวดหมู่
- ✅ Dark mode
- ✅ ติดตั้งบนมือถือได้ (PWA)
- ✅ ข้อมูลเก็บใน PostgreSQL บน Render ไม่หายเมื่อปิดแอป

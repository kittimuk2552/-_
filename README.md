# ตลาดของเหลือใช้ชุมชน (Community Surplus Marketplace)

แพลตฟอร์มกลางระดับท้องถิ่นที่ทำหน้าที่เป็นสะพานเชื่อมต่อระหว่าง **ร้านอาหาร เกษตรกร/ฟาร์ม ร้านค้าในอำเภอ และประชาชนทั่วไป** ในการนำของเหลือใช้ อุปกรณ์ไม่จำเป็น วัสดุค้างสต็อก หรือปุ๋ยส่วนเกิน มาส่งต่อในรูปแบบของ **การขายต่อราคาประหยัด แจกฟรีเพื่อรักษ์โลก หรือ การแลกเปลี่ยนสิ่งของ** เพื่อเป้าหมายในการลดขยะชุมชน เพิ่มรายได้หมุนเวียน และลดการปล่อยก๊าซเรือนกระจก (Carbon Footprint) ในพื้นที่อำเภอโพธาราม จังหวัดราชบุรี

---

## 📂 โครงสร้างโปรเจกต์ (Project Directory Structure)

โปรเจกต์ได้รับการสร้างแยกออกเป็น 2 ส่วนหลัก เพื่อรองรับการเปิดใช้งานจำลองทันทีและการพัฒนาต่อยอดระบบเซิร์ฟเวอร์จริง:

```text
├── assets/                     # โฟลเดอร์เก็บไฟล์สื่อและภาพประกอบ (พร้อมใช้งาน)
├── index.html                  # ไฟล์จำลองหน้าเว็บแอปพลิเคชันรูปแบบ Single Page Application (SPA)
├── styles.css                  # สไตล์ชีท Vanilla CSS (สไตล์ Modern Community, สีเขียว-ส้มอ่อน)
├── app.js                      # ตัวประมวลผลตรรกะฝั่งไคลเอนต์, ฐานข้อมูลในตัว (LocalStorage), ระบบแชทบอท & AI จำลอง
├── README.md                   # เอกสารประกอบการใช้งานและการติดตั้งระบบ (ไฟล์นี้)
└── production-code/            # โค้ดต้นฉบับสำหรับการนำไปใช้งานจริง (Production Deploy)
    ├── database/
    │   ├── schema.sql          # ไฟล์สร้างโครงสร้างฐานข้อมูล PostgreSQL (Tables, Indexes, DDL)
    │   └── seed.sql            # ไฟล์นำเข้าข้อมูลจำลองเริ่มต้นสำหรับ PostgreSQL (DML)
    ├── backend/
    │   └── server.js           # เซิร์ฟเวอร์ Express.js REST API รองรับ JWT Auth, การจองสินค้า และ AI Route
    └── frontend/
        └── components/
            └── ProductCard.tsx # คอมโพเนนต์ React + TypeScript + TailwindCSS ตัวอย่างสำหรับ Next.js
```

---

## 🚀 1. การใช้งานเว็บแอปพลิเคชันทันที (Interactive Demo Client)

คุณสามารถเปิดใช้งานระบบจำลองทั้งหมดได้ทันทีโดย**ไม่ต้องติดตั้งระบบฐานข้อมูลหรือ Node.js** เนื่องจากมีตัวจัดการสถานะและจำลองฟีเจอร์ AI และแผนที่แบบ Real-time อยู่บนฝั่งเบราว์เซอร์:

### วิธีเข้าใช้งาน:
1. ดับเบิลคลิกเปิดไฟล์ `index.html` บนเว็บบราวเซอร์ของคุณ (เช่น Google Chrome, Safari, Microsoft Edge)
2. แถบสีส้มด้านบนสุด **"สลับบัญชีทดสอบสิทธิ์ต่างๆ"** จะช่วยให้คุณจำลองการทำงานของผู้ใช้ทุกบทบาทในชุมชน:
   * **ประชาชนทั่วไป (คุณวันดี):** ค้นหาสินค้าใกล้ตัว บันทึกรายการโปรด ส่งข้อความแชทไปเจรจาซื้อของหรือขอแลกของ
   * **ร้านอาหาร (ป้าดี):** ร้านอาหารที่ต้องการระบายโต๊ะหรือจานชามค้างร้าน
   * **เกษตรกร (คุณสมชาย):** ชาวสวนที่โพสต์ขายปุ๋ยคอกชีวภาพ หรือโพสต์แจกเมล็ดพันธุ์ผักสวนครัว
   * **ผู้ดูแลระบบ (คุณสมศักดิ์):** เข้าควบคุมแผง **Admin Dashboard** เพื่อกดยอมรับ/ปฏิเสธประกาศที่ส่งเข้ามาใหม่, ระงับ/ปลดระงับผู้ใช้งาน และเข้าดูรายงานปริมาณขยะและก๊าซคาร์บอนที่ลดลงได้จากระบบคำนวณ AI

### ฟีเจอร์จำลองเด่น (Simulated Core Features):
* **AI Image Analyzer:** เมื่อคุณเข้าหน้า "ลงประกาศ" และทำการกดจำลองการถ่ายรูปอัปโหลดสินค้า ระบบ AI จำลองจะทำงานทันทีโดยการจำแนกประเภทสิ่งของ (เช่น ถังน้ำแข็ง, เตา, ปุ๋ย), ประเมินราคาขายต่อที่เหมาะสมตามสภาพ, คำนวณน้ำหนักขยะที่ลดลง และประเมินค่า Carbon Footprint ที่ลดลงได้โดยอัตโนมัติก่อนบันทึกประกาศ
* **Interactive Map:** หน้าจอแผนที่จำลองของอำเภอโพธาราม คำนวณระยะทางจากพิกัดละติจูด/ลองจิจูดของผู้ใช้งานแบบเรียลไทม์ พร้อมปักหมุดแสดงตำแหน่งนัดรับสิ่งของแต่ละชิ้น
* **Real-time Chat with Bot Response:** คุณสามารถกดแชทคุยเพื่อติดต่อตกลงนัดรับสินค้าได้ โดยระบบจะมีการตอบกลับจากเจ้าของร้านโดยอัตโนมัติตามหัวข้อคำถามที่คุณทักไป (เช่น ถามเรื่องราคาสินค้า, นัดรับของ หรือคำขอแลกของ)

---

## 🛠️ 2. การติดตั้งโค้ดสำหรับนำไปใช้งานจริง (Production Deployment Guide)

เมื่อระบบมีเครื่องคอมพิวเตอร์ที่พร้อมรัน Node.js และฐานข้อมูล PostgreSQL คุณสามารถติดตั้งแอปพลิเคชันตัวเต็มได้ตามขั้นตอนดังนี้:

### ขั้นตอนที่ 2.1: การติดตั้งฐานข้อมูล (PostgreSQL Database)
1. เชื่อมต่อเซิร์ฟเวอร์ PostgreSQL ของคุณ
2. สร้างฐานข้อมูลใหม่:
   ```sql
   CREATE DATABASE community_surplus_db;
   ```
3. รันสคริปต์โครงสร้างตารางข้อมูลจาก [production-code/database/schema.sql](file:///c:/Users/Acer/.gemini/antigravity-ide/scratch/photharam-food/production-code/database/schema.sql):
   ```bash
   psql -U username -d community_surplus_db -f production-code/database/schema.sql
   ```
4. รันสคริปต์ข้อมูลตัวอย่างจาก [production-code/database/seed.sql](file:///c:/Users/Acer/.gemini/antigravity-ide/scratch/photharam-food/production-code/database/seed.sql):
   ```bash
   psql -U username -d community_surplus_db -f production-code/database/seed.sql
   ```

### ขั้นตอนที่ 2.2: การติดตั้งและรัน Backend API (Express.js)
1. ย้ายเข้าไปที่โฟลเดอร์รันไทม์และทำการสร้างไฟล์ `.env` ที่โฟลเดอร์หลัก:
   ```env
   PORT=5000
   JWT_SECRET=your_super_secure_jwt_token_key_here
   # หากเชื่อมต่อดาตาเบสจริงในอนาคต:
   DATABASE_URL=postgresql://username:password@localhost:5432/community_surplus_db
   # OpenAI API & Cloudinary keys:
   OPENAI_API_KEY=sk-proj-xxxx
   CLOUDINARY_URL=cloudinary://key:secret@cloudname
   ```
2. ติดตั้งโมดูลเสริมสำหรับ Node.js:
   ```bash
   cd production-code/backend
   npm init -y
   npm install express cors jsonwebtoken bcryptjs dotenv pg
   # สำหรับนักพัฒนา (แนะนำ):
   npm install --save-dev nodemon
   ```
3. เริ่มต้นการรันระบบเซิร์ฟเวอร์ Backend:
   ```bash
   node server.js
   # หรือรันในโหมดพัฒนา:
   npx nodemon server.js
   ```
   *ระบบ REST API จะออนไลน์อยู่ที่พิกัด: `http://localhost:5000`*

### ขั้นตอนที่ 2.3: การรัน Frontend (Next.js + TypeScript + TailwindCSS)
1. ติดตั้ง Next.js ในสภาพแวดล้อมของคุณ:
   ```bash
   npx create-next-app@latest frontend --typescript --tailwind --eslint
   ```
2. นำคอมโพเนนต์การ์ดอย่างเช่น [ProductCard.tsx](file:///c:/Users/Acer/.gemini/antigravity-ide/scratch/photharam-food/production-code/frontend/components/ProductCard.tsx) ไปวางลงในไดเรกทอรีโปรเจกต์ `components/` ของคุณ
3. เรียกใช้งาน REST API โดยการส่ง HTTP Request ไปที่เซิร์ฟเวอร์ backend พอร์ต `5000` พร้อมแนบ JWT token ใน HTTP headers สำหรับยืนยันตัวตนในเส้นทางที่มีระบบป้องกัน

---

## 📡 3. เอกสารสรุป REST API Endpoints (REST API Reference)

ด้านล่างนี้คือรายการเส้นทาง API ที่พร้อมใช้งานบนเซิร์ฟเวอร์ [production-code/backend/server.js](file:///c:/Users/Acer/.gemini/antigravity-ide/scratch/photharam-food/production-code/backend/server.js):

### ระบบยืนยันตัวตน (Authentication)
* `POST /api/auth/register` - ลงทะเบียนสมาชิกใหม่ (ส่งค่าบทบาท: restaurant, farmer, merchant, citizen)
* `POST /api/auth/login` - เข้าสู่ระบบ (รับ JWT token)
* `GET /api/auth/me` - ตรวจสอบข้อมูลส่วนตัวของผู้ใช้ปัจจุบัน (ต้องมี Auth Header)

### ระบบประกาศสินค้า (Products & Marketplace)
* `GET /api/products` - เรียกดูรายการประกาศทั้งหมด (รองรับการกรองตาม หมวดหมู่, ชนิดดีล, คำค้นหา และพิกัดระยะทาง)
* `GET /api/products/:id` - ดูรายละเอียดสินค้าชิ้นที่ระบุ (พร้อมข้อมูลผู้ขายและยอดวิว)
* `POST /api/products` - ลงประกาศสินค้าของเหลือใช้ตัวใหม่ (ต้องการสิทธิ์การลงทะเบียน)
* `PUT /api/products/:id` - แก้ไขรายละเอียดสินค้า (จำกัดเฉพาะเจ้าของประกาศหรือผู้ดูแลระบบ)
* `DELETE /api/products/:id` - ลบประกาศสินค้าออกจากตลาด

### ระบบเจรจาพูดคุย (Chats & Messages)
* `GET /api/chats` - เรียกดูห้องแชททั้งหมดของผู้ใช้งานคนปัจจุบัน
* `GET /api/chats/:id/messages` - โหลดรายการบทสนทนาย้อนหลังภายในห้องแชท
* `POST /api/chats/message` - ส่งข้อความแชทใหม่หรือรูปถ่ายประกอบเจรจาสินค้า

### ระบบโปรดและแจ้งเตือน (Favorites & Notifications)
* `POST /api/favorites/toggle` - กดบันทึก/ยกเลิก บันทึกสินค้าลงในรายการโปรด
* `GET /api/favorites` - รายการสิ่งของที่เราชื่นชอบทั้งหมด
* `GET /api/notifications` - ดึงข้อมูลแจ้งเตือน (แชทใหม่, คำขอแลกของ, สินค้าได้รับการอนุมัติ)
* `PUT /api/notifications/:id/read` - ปรับสถานะการแจ้งเตือนเป็นอ่านแล้ว

### ฟีเจอร์วิเคราะห์ด้วยปัญญาประดิษฐ์ (AI Integration)
* `POST /api/ai/analyze-image` - ส่งชื่อไฟล์ภาพถ่ายเพื่อจำลองการจำแนกแท็ก, แนะนำราคาตั้งต้น, ตรวจสอบสินค้าซ้ำซ้อน และประเมินน้ำหนักคาร์บอนที่กู้คืนได้

### สิทธิ์แอดมิน (Admin Management & Dashboard Stats)
* `GET /api/admin/dashboard` - เรียกดูตัวเลขรวมข้อมูลสมาชิก, ยอดรวมธุรกรรม, สถิติการลดปริมาณขยะ และสัดส่วนการช่วยประหยัดคาร์บอน
* `GET /api/admin/users` - แสดงรายชื่อผู้ลงทะเบียนใช้งานทั้งหมด
* `PUT /api/admin/users/:id/status` - ระงับการใช้งาน (Suspend) หรือเปิดสิทธิ์บัญชีผู้ใช้
* `GET /api/admin/products/pending` - ดึงประกาศที่รอกระบวนการยืนยันอนุมัติ
* `PUT /api/admin/products/:id/approve` - อนุมัติประกาศขึ้นสู่ตลาดทั่วไป
* `PUT /api/admin/products/:id/reject` - ปฏิเสธประกาศที่ไม่ผ่านเกณฑ์ความเหมาะสมของชุมชน

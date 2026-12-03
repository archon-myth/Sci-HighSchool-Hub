# 01 — แผนปรับปรุงหน้าเว็บ (Web, UX/UI, Performance & Build)

เอกสารนี้สรุปรายละเอียดการปรับปรุงเชิงเทคนิคและประสบการณ์ผู้ใช้สำหรับ `Sci-HighSchool-Hub`

---

## 1. การแก้ปัญหาการเปิดแบบไฟล์เดี่ยว (Offline & Assets)
- **ฟอนต์ KaTeX (`assets/css/styles.css`):**
  - ปัจจุบันมีการอ้างอิง `url(fonts/KaTeX_...)` จำนวน 61 จุดแบบ relative path ซึ่งจะโหลดไม่ขึ้นเมื่อเปิดไฟล์เดี่ยวโดยไม่มีโฟลเดอร์ `fonts/`
  - **แนวทาง:** นำไฟล์ `.woff2` ของ KaTeX มาวางใน `assets/css/fonts/` สำหรับโหมด multi-file และฝังเป็น Base64 `data:font/woff2;base64,...` ตอน build เป็นไฟล์เดี่ยว
- **Google Fonts Fallback:**
  - กำหนด font stack สำรองภาษาไทยที่อ่านง่าย (เช่น `'Noto Sans Thai'`, `'Sarabun'`, `system-ui`, `sans-serif`) เมื่อใช้งานแบบไม่มีอินเทอร์เน็ต
- **บีบอัดรูปภาพ (`assets/js/images.js`):**
  - ปัจจุบันรูป Base64 รวมกัน ~1.19 MB ควรแปลงเป็น WebP และปรับขนาดให้เหมาะสมกับหน้าจอจริง

---

## 2. ประสิทธิภาพและ Build Pipeline
- **เปลี่ยนจาก Tailwind Runtime เป็น Static CSS:**
  - ปัจจุบันใช้ `assets/vendor/tailwind.js` ประมวลผลคลาสในเบราว์เซอร์ตอนโหลดหน้า
  - **แนวทาง:** ใช้ Tailwind CLI หรือ Vite build ออกมาเป็น CSS ขนาดเล็กเฉพาะคลาสที่ใช้งานจริง
- **Single-File Distribution:**
  - พัฒนาแยกไฟล์ในโฟลเดอร์โครงการ แล้วใช้ `vite-plugin-singlefile` สำหรับ export เป็น `dist/index.html` เมื่อต้องการแจกจ่ายแบบไฟล์เดียว

---

## 3. ปรับปรุง UI/UX และ Accessibility
- **ตัวกรองระดับชั้นและประเภทวิชา (`SubjectFilter.js` & `App.js`):**
  - เพิ่มตัวกรอง `ระดับชั้น`: `ทั้งหมด` | `ม.4` | `ม.5` | `ม.6`
  - เพิ่มตัวกรอง `ประเภทวิชา`: `ทั้งหมด` | `รายวิชาหลัก (พื้นฐาน)` | `รายวิชาเพิ่มเติม`
- **Modal & Keyboard Accessibility (`LessonModal.js`, `QuizActiveModal.js`):**
  - รองรับการกดปุ่ม `Esc` เพื่อปิด modal
  - ล็อก scroll ของ `<body>` ขณะเปิด modal และคืนค่าเมื่อปิด
  - เพิ่มสารบัญย่อ (Floating TOC) ด้านข้างใน `LessonModal` เพื่อข้ามไปมาระหว่างหัวข้อได้เร็วขึ้น
- **ความเสถียรและข้อมูลผู้เรียน (`ProgressDashboard.js`, `App.js`):**
  - เพิ่ม React `ErrorBoundary` กันหน้าจอขาวหากข้อมูลบทเรียนหรือสมการผิดพลาด
  - เพิ่มปุ่ม **Export / Import Progress (JSON)** จาก `localStorage` เพื่อย้ายเครื่องได้
  - เก็บประวัติการทำข้อสอบหลายรอบ (คะแนนสูงสุด, คะแนนล่าสุด, สถิติข้อที่ตอบผิดบ่อย)
  - เพิ่มระบบ **Bookmark** บทเรียน/สูตรที่ต้องการทบทวนซ้ำ

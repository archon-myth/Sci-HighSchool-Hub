# 01 — แผนปรับปรุงหน้าเว็บ (Web, UX/UI, Performance & Build)

เอกสารนี้สรุปรายละเอียดการปรับปรุงเชิงเทคนิคและประสบการณ์ผู้ใช้สำหรับ `Sci-HighSchool-Hub`

---

## 1. การแก้ปัญหาการเปิดแบบไฟล์เดี่ยว (Offline & Assets) — ✅ Done
- **ฟอนต์ KaTeX (`assets/css/styles.css`):** ✅ คัดลอกฟอนต์ 60 ไฟล์ลง `assets/css/fonts/` และฝัง Base64 `.woff2` ใน `dist/index.html` ผ่าน `scripts/build-singlefile.py`
- **Google Fonts Fallback:** ✅ เพิ่ม `'Noto Sans Thai'`, `'system-ui'` ใน `tailwind.config.cjs`
- **บีบอัดรูปภาพ (`assets/js/images.js`):** ✅ แปลงเป็น WebP ลดจาก `621.8 KB` เหลือ `105.0 KB`

---

## 2. ประสิทธิภาพและ Build Pipeline — ✅ Done
- **Static CSS:** ✅ เปลี่ยนจาก `tailwind.js` runtime เป็น `assets/css/tailwind.built.css` (`tailwindcss@3`)
- **Single-File Distribution:** ✅ ใช้ `npm run build` สร้าง `dist/index.html` ขนาด `2,433.7 KB`

---

## 3. ปรับปรุง UI/UX และ Accessibility — ✅ Done
- **ตัวกรองระดับชั้นและประเภทวิชา (`SubjectFilter.js` & `app.js`):** ✅ เพิ่มตัวกรอง ม.4/ม.5/ม.6, วิชาหลัก/เพิ่มเติม, บุ๊กมาร์ก พร้อมยุบตัวกรองเพิ่มเติมบนมือถือ และตัดตัวกรองซ้ำใน `Navbar.js`
- **หน้าอ่านบทเรียน (`LessonModal.js`):** ✅ เปลี่ยนเป็น 2-Column Reader บนคอม + Full-screen บนมือถือ, แถบสารบัญถาวร, Reading Progress Bar, ปุ่มปรับขนาดอักษร (`ก`/`ก+`), กด `Esc` ปิด, ล็อก scroll พื้นหลัง, และตัดปุ่ม `ปิดหน้าต่าง` ซ้ำซ้อนออก
- **ความสะดวกในการใช้งาน:** ✅ เพิ่ม Mobile Bottom Navigation Bar, คีย์ลัด `/` โฟกัสช่องค้นหา, คลิกทั้งใบของ `LessonCard`, และซ่อนเอฟเฟกต์พื้นหลังขณะอ่าน/ทำควิซ
- **ความเสถียรและข้อมูลผู้เรียน (`ProgressDashboard.js`, `app.js`):** ✅ เพิ่ม React `ErrorBoundary`, ปุ่ม **Export / Import JSON**, ประวัติควิซหลายรอบ และ **Bookmark**

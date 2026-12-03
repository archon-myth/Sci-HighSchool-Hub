# Sci-HighSchool-Hub | คลังความรู้วิทยาศาสตร์ ม.ปลาย (ม.4–ม.6)

เว็บแอปพลิเคชันสรุปเนื้อหา สูตร และแบบทดสอบวิทยาศาสตร์ระดับมัธยมศึกษาตอนปลาย (รายวิชาหลัก/พื้นฐาน และรายวิชาเพิ่มเติม) อ้างอิงหลักสูตร สสวท. ([Project 14](https://proj14.ipst.ac.th/) และคลังความรู้ [SciMath สสวท.](https://www.scimath.org/))

---

## โครงสร้างโฟลเดอร์โครงการ

```text
A:\Sci-HighSchool-Hub\
├── index.html                  # หน้า Entry หลักของแอป (Modular SPA)
├── README.md                   # ภาพรวมโครงการและวิธีใช้งาน
├── ROADMAP.md                  # ลำดับขั้นตอนการพัฒนาแบบ Phase 0–4
├── docs/                       # เอกสารประกอบการพัฒนา
│   ├── 01-WEB-IMPROVEMENTS.md      # แผนปรับปรุงหน้าเว็บ, UX/UI, Performance & Build
│   ├── 02-CURRICULUM-PROJ14.md     # เทียบเนื้อหา ม.ปลาย (พื้นฐาน + เพิ่มเติม) กับ Project 14
│   ├── 03-SUMMARY-AND-FORMULAS.md  # แนวทางปรับปรุงการสรุปเนื้อหาและคลังสูตร
│   └── 04-IMPLEMENTATION-PLAN.md   # แผนลงมือทำโดยละเอียด Phase 2–4 (ระดับไฟล์/สคีมา/เกณฑ์ตรวจรับ)
├── assets/
│   ├── css/styles.css          # KaTeX + Custom CSS
│   ├── js/images.js            # รูปภาพ Base64 (โลโก้และทีมผู้จัดทำ)
│   └── vendor/                 # ไลบรารี (Tailwind runtime, React, ReactDOM, KaTeX, Confetti)
└── js/
    ├── app.js                  # Main React App & State Management
    ├── tailwind-config.js      # การตั้งค่า Tailwind
    ├── data/                   # ข้อมูลบทเรียนและแบบทดสอบแยกตามสาขาวิชา
    └── components/             # React Components (ใช้ React.createElement)
```

---

## วิธีเปิดใช้งานในเครื่อง

1. เปิดไฟล์ `index.html` ผ่าน Local Web Server (แนะนำ) เพื่อหลีกเลี่ยงข้อจำกัดของ `file://` เช่น:
   - VS Code Live Server หรือ
   - รันคำสั่งในโฟลเดอร์โปรเจกต์:
     ```powershell
     npx serve .
     ```
2. หรือเปิด `index.html` ในเบราว์เซอร์โดยตรง (ฟีเจอร์ส่วนใหญ่ทำงานได้ ยกเว้นการแชร์ลิงก์ออนไลน์)

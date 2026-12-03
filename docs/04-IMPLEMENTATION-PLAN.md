# 04 — แผนลงมือทำโดยละเอียด (Implementation Plan: Phase 2–4)

เอกสารนี้แตกขั้นตอนการลงมือทำระดับไฟล์ สคีมา รหัสบทเรียน และเกณฑ์ตรวจรับ (Acceptance Criteria) สำหรับ **Phase 2, Phase 3 และ Phase 4** ของ `Sci-HighSchool-Hub` โดยอ้างอิงหลักสูตร สสวท. ([Project 14](https://proj14.ipst.ac.th/) และคลังความรู้ [SciMath สสวท.](https://www.scimath.org/))

---

## Phase 2: ขยายเนื้อหาครบ ม.ปลาย (ม.4–ม.6 รายวิชาหลัก + เพิ่มเติม)

### 2.1 มาตรฐาน Schema ใหม่ของบทเรียน (`js/data/*Lessons.js`)
เพิ่มฟิลด์บังคับในทุก object บทเรียน:
```js
{
  id: 'bio-m4-t1-01',          // รูปแบบ: <subject>-<grade>-t<term>-<nn> (คงของเดิมไว้เพื่อ backward-compat)
  grade: 'm4',                 // 'm4' | 'm5' | 'm6'
  track: 'elective',           // 'core' (รายวิชาหลัก/พื้นฐาน) | 'elective' (รายวิชาเพิ่มเติม)
  bookNumber: 1,               // เล่มที่ตามหนังสือเรียน สสวท.
  subject: 'biology',          // 'biology' | 'chemistry' | 'physics' | 'earth-space'
  subjectName: 'ชีววิทยา',
  semester: 1,                 // 1 | 2
  chapterNumber: 1,
  // ...ฟิลด์เดิมทั้งหมด: title, titleEn, readTime, shortDesc, tags, bannerGradient,
  // overview, objectives, keyContent, vocabulary, formulas, variables, applications, examTips, references
}
```

### 2.2 ลำดับการสร้าง/ย้ายไฟล์ข้อมูล
1. **อัปเดตข้อมูล ม.5 เดิม (27 บท):**
   - เติม `grade: 'm5'`, `track: 'elective'` ลงใน `biologyLessons.js`, `chemistryLessons.js`, `physicsLessons.js`
   - จัดหมวด `earthSpaceLessons.js`:
     - คง `earth-t1-01`, `earth-t1-02` ไว้ที่ `grade: 'm5'`, `track: 'elective'` (เล่ม 3)
     - เพิ่ม **ม.5 เล่ม 4 (3 บทที่ขาด):** `เมฆและการเกิดเมฆ`, `การเปลี่ยนแปลงภูมิอากาศ`, `ข้อมูลสารสนเทศทางอุตุนิยมวิทยากับการใช้ประโยชน์`
     - ย้าย `earth-t2-01`..`04` (เอกภพ, ดาวฤกษ์, ระบบสุริยะ, เทคโนโลยีอวกาศ) ไปติดแท็ก `grade: 'm6'` (หรือ `track: 'core'` วิทยาศาสตร์โลกและอวกาศ)
2. **สร้างไฟล์บทเรียนและข้อสอบชุดใหม่ (แยกไฟล์ไม่ให้ไฟล์เดียวใหญ่เกินไป):**
   - `js/data/coreScienceLessons.js` + `js/data/coreScienceQuizzes.js` — **รายวิชาหลัก (พื้นฐาน ม.4–ม.6):**
     - วิทยาศาสตร์ชีวภาพ (ม.4)
     - วิทยาศาสตร์กายภาพ เล่ม 1 เคมี (ม.5) และ เล่ม 2 ฟิสิกส์ (ม.5)
     - วิทยาศาสตร์โลกและอวกาศ (ม.6)
   - `js/data/m4ElectiveLessons.js` + `js/data/m4ElectiveQuizzes.js` — **รายวิชาเพิ่มเติม ม.4** (ชีวะ, เคมี, ฟิสิกส์, โลกและอวกาศ)
   - `js/data/m6ElectiveLessons.js` + `js/data/m6ElectiveQuizzes.js` — **รายวิชาเพิ่มเติม ม.6** (ชีวะ, เคมี, ฟิสิกส์, โลกและอวกาศ)
3. **รวมข้อมูลและอัปเดตตัวนับ:**
   - เชื่อมไฟล์ใหม่ใน `index.html`, `js/data/lessonsData.js`, `js/data/quizzesData.js`
   - อัปเดต `getHubStats()` และ `SubjectFilter.js` ให้คำนวณจำนวนบทเรียนแบบไดนามิกจาก `allLessons` แทนตัวเลข hardcode (`27`)
   - อัปเดต `Hero.js` และ `AboutSection.js` ให้แสดงจำนวนบทเรียน/ข้อสอบตามจริง

### 2.3 เกณฑ์ตรวจรับ Phase 2 (Acceptance Criteria)
- ทุกบทเรียนใหม่มีครบ **9 หัวข้อ** + **แบบทดสอบอย่างน้อย 5 ข้อต่อบท** พร้อมคำอธิบายเฉลยละเอียด
- ตัวกรอง `ม.4` / `ม.5` / `ม.6` และ `วิชาหลัก` / `วิชาเพิ่มเติม` กรองได้ถูกต้องทุกหมวด
- `node --check` ผ่านทุกไฟล์ และ `npm run build` สำเร็จ

---

## Phase 3: ปรับปรุงการสรุปเนื้อหา (Summary & Active Recall)

### 3.1 งานที่ต้องทำ
1. **รองรับ Markdown Table ใน `js/components/RichText.js`:**
   - ตรวจจับบล็อกตาราง (`| col1 | col2 |` + `|---|---|`) และแปลงเป็น `<table class="...">` ที่ scroll แนวนอนได้บนมือถือ (`overflow-x-auto`)
2. **เพิ่มการ์ด "สรุป 1 นาที (TL;DR)" และ "จุดที่มักออกสอบผิด (Common Pitfalls)" ใน `LessonModal.js`:**
   - รองรับฟิลด์เสริม `tldr: string[]` (แสดงบนสุดก่อนหัวข้อ 1) และ `commonMistakes: string[]` (แสดงในหัวข้อ 8 คู่กับ `examTips`)
3. **สร้างโหมดทบทวนคำศัพท์และสูตร (`js/components/FlashcardsModal.js`):**
   - ดึง `vocabulary` และ `formulas` จากบทเรียนมาแสดงเป็นการ์ดพลิกหน้า-หลัง (กดคลิกหรือกด `Space` เพื่อพลิก, ลูกศรซ้าย/ขวาเพื่อเปลี่ยนใบ)
   - เพิ่มปุ่ม **"ทบทวน Flashcards"** ใน `LessonModal.js` และ `LessonCard.js`

### 3.2 เกณฑ์ตรวจรับ Phase 3
- ตารางเปรียบเทียบในบทเรียนแสดงผลสวยงามทั้ง Light/Dark mode และไม่ล้นจอมือถือ
- Flashcards ใช้งานได้ทั้งเมาส์/สัมผัสและคีย์บอร์ด (`Space`, `←`, `→`, `Esc`)

---

## Phase 4: ปรับปรุงคลังสูตรและเครื่องมือคำนวณ (Formulas & Math UX)

### 4.1 งานที่ต้องทำ
1. **ขยายการแสดงผลสูตรใน `LessonModal.js`:**
   - แสดงฟิลด์เสริมในแต่ละสูตร (ถ้ามี): `conditions` (เงื่อนไขการใช้สูตร), `commonUnits` (จุดแปลงหน่วยที่มักผิด), และ `workedExample` (ตัวอย่างโจทย์ Step-by-Step แบบพับเปิด-ปิดได้)
   - เพิ่มปุ่ม **Copy LaTeX** ที่มุมการ์ดสูตรทุกใบ
2. **สร้างหน้า "คลังสูตรรวม ม.ปลาย (`js/components/FormulaHub.js`)":**
   - รวบรวมสูตรจาก `allLessons` ทั้งหมดไว้ในแท็บหรือมุมมองเดียว
   - กรองตาม **ระดับชั้น / สาขาวิชา** และค้นหาด้วย **ชื่อสูตร / สัญลักษณ์ตัวแปร**
   - แสดงสมการ KaTeX + ตารางตัวแปร + หน่วย SI ครบถ้วน
3. **เชื่อมเข้า Navigation (`Navbar.js` & `app.js`):**
   - เพิ่มทางลัดเข้าคลังสูตร (เช่น ปุ่มใน Hero หรือเมนูหลัก)

### 4.2 เกณฑ์ตรวจรับ Phase 4
- สูตรทั้งหมด render ด้วย KaTeX ถูกต้องทั้งโหมด dev และ `dist/index.html` (offline)
- ค้นหาสูตรด้วยตัวแปร (เช่น `PV`, `pH`, `λ`, `F=ma`) ได้ผลลัพธ์ทันที

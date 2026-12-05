// ==========================================
// รายวิชาเพิ่มเติม ม.6 (เล่ม 5–6) ครบ 4 สาขาวิชา
// อ้างอิงหลักสูตร สสวท. (Project 14 & SciMath)
// ==========================================

const m6ElectiveLessons = [
  // ---------- ชีววิทยา ม.6 (เพิ่มเติม) ----------
  {
    id: 'bio-m6-01', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'biology', subjectName: 'ชีววิทยา', semester: 1, chapterNumber: 1,
    title: 'ระบบประสาทและอวัยวะรับความรู้สึก',
    titleEn: 'Nervous System and Sensory Organs',
    readTime: '15 นาที',
    shortDesc: 'เซลล์ประสาท ศักย์ไฟฟ้าเยื่อหุ้มเซลล์ (Action Potential) ไซแนปส์ สมอง และตา-หู',
    tags: ['เซลล์ประสาท', 'Action Potential', 'ไซแนปส์', 'สมอง', 'ม.6'],
    bannerGradient: 'from-emerald-600 via-teal-600 to-cyan-700',
    overview: 'ศึกษากลไกการส่งกระแสประสาทผ่านการเปลี่ยนแปลงศักย์ไฟฟ้าบนเยื่อหุ้มแอกซอน การถ่ายทอดสัญญาณข้ามไซแนปส์ด้วยสารสื่อประสาท โครงสร้างหน้าที่ของสมอง-ไขสันหลัง และอวัยวะรับความรู้สึก',
    objectives: [
      'อธิบายระยะ Resting Potential, Depolarization และ Repolarization ของแอกซอน',
      'ระบุหน้าที่ของส่วนต่างๆ ของสมองและระบบประสาทอัตโนวัติ (ซิมพาเทติก vs พาราซิมพาเทติก)',
      'อธิบายกลไกการมองเห็นและการได้ยินในตาและหู'
    ],
    keyContent: `
### 1. การส่งกระแสประสาท (Action Potential)
- **ระยะพัก (-70 mV):** ปั๊ม $\\text{Na}^+/\\text{K}^+$ รักษา $\\text{Na}^+$ สูงนอกเซลล์ และ $\\text{K}^+$ สูงในเซลล์
- **Depolarization:** ประตู $\\text{Na}^+$ เปิด $\\rightarrow \\text{Na}^+$ ไหลเข้าเซลล์ ศักย์ไฟฟ้าพุ่งเป็นบวก (~+30 mV)
- **Repolarization:** ประตู $\\text{Na}^+$ ปิด, ประตู $\\text{K}^+$ เปิด $\\rightarrow \\text{K}^+$ ไหลออกนอกเซลล์ ศักย์ไฟฟ้าลดลงกลับสู่ระยะพัก

### 2. สมองและระบบประสาทอัตโนวัติ
- **Cerebrum:** ความคิด ความจำ สติปัญญา การรับรู้
- **Cerebellum:** การทรงตัวและการประสานงานกล้ามเนื้อ
- **Medulla Oblongata:** ควบคุมการหายใจ อัตราการเต้นของหัวใจ (ศูนย์ชีพ)
- **Sympathetic (สู้หรือหนี):** หัวใจเต้นเร็ว ม่านตาขยาย ยับยั้งการย่อยอาหาร vs **Parasympathetic (พักและย่อย):** ตรงข้าม
    `,
    vocabulary: [
      { term: 'Synapse', english: 'ไซแนปส์', definition: 'บริเวณรอยต่อระหว่างปลายแอกซอนของเซลล์ประสาทหนึ่งกับเซลล์ถัดไป อาศัยสารสื่อประสาท' },
      { term: 'Myelin Sheath', english: 'เยื่อไมอีลิน', definition: 'ฉนวนไขมันหุ้มแอกซอน ช่วยให้กระแสประสาทกระโดดข้าม Node of Ranvier ได้เร็วขึ้นมาก' }
    ],
    formulas: [],
    variables: [],
    applications: [{ title: 'ยาชาและสารสื่อประสาท', description: 'ยาชาเฉพาะที่ยับยั้งช่องโซเดียมบนแอกซอนไม่ให้เกิด Depolarization จึงไม่ส่งสัญญาณความเจ็บปวดไปยังสมอง' }],
    examTips: ['**Depolarization = $\\text{Na}^+$ เข้า**, **Repolarization = $\\text{K}^+$ ออก** และถ้าสมองส่วน **Medulla Oblongata** เสียหายจะเสียชีวิตทันทีเพราะคุมการหายใจและหัวใจ'],
    references: [
      { title: 'Project 14 สสวท. ชีววิทยา ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'bio-m6-02', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'biology', subjectName: 'ชีววิทยา', semester: 1, chapterNumber: 2,
    title: 'การเคลื่อนที่ของสิ่งมีชีวิต',
    titleEn: 'Locomotion in Living Organisms',
    readTime: '13 นาที',
    shortDesc: 'การเคลื่อนที่ของสิ่งมีชีวิตเซลล์เดียว สัตว์ไม่มีกระดูกสันหลัง โครงกระดูก และกล้ามเนื้อลาย',
    tags: ['กล้ามเนื้อลาย', 'ซาร์โคเมียร์', 'แอกทิน', 'ไมโอซิน', 'ม.6'],
    bannerGradient: 'from-green-600 via-emerald-600 to-teal-700',
    overview: 'ทำความเข้าใจกลไกการเคลื่อนที่ตั้งแต่แฟลเจลลัม ซีเลีย กล้ามเนื้อแอนทาโกนิซึมในสัตว์ไม่มีกระดูกสันหลังและสัตว์มีกระดูกสันหลัง จนถึงการหดตัวของซาร์โคเมียร์ด้วยทฤษฎี Sliding Filament',
    objectives: [
      'เปรียบเทียบโครงสร้างและกลไกการเคลื่อนที่ของอะมีบา พารามีเซียม ไส้เดือน และแมลง',
      'อธิบายการทำงานคู่ตรงข้าม (Antagonism) ของกล้ามเนื้อ Biceps และ Triceps',
      'อธิบายบทบาทของ $\\text{Ca}^{2+}$, ATP, Actin และ Myosin ในการหดตัวของกล้ามเนื้อลาย'
    ],
    keyContent: `
### 1. การทำงานแบบแอนทาโกนิซึม (Antagonism)
- **งอแขน:** Biceps หดตัว, Triceps คลายตัว
- **เหยียดแขน:** Triceps หดตัว, Biceps คลายตัว
- **ไส้เดือนดิน:** ใช้กล้ามเนื้อวง (Circular) และกล้ามเนื้อตามยาว (Longitudinal) ทำงานตรงข้ามกันร่วมกับของเหลวในลำตัว (Hydrostatic Skeleton)

### 2. ทฤษฎีการเลื่อนของเส้นใย (Sliding Filament Theory)
หน่วยย่อยของกล้ามเนื้อลายคือ **ซาร์โคเมียร์ (Sarcomere)** เมื่อมี $\\text{Ca}^{2+}$ และ **ATP** หัวของ **Myosin** จะดึงเส้นใย **Actin** เลื่อนเข้าหากัน ทำให้ Z-line ขยับชิดกัน (ความยาวแถบ A คงที่ แต่แถบ I และโซน H สั้นลง)
    `,
    vocabulary: [
      { term: 'Sarcomere', english: 'ซาร์โคเมียร์', definition: 'หน่วยการทำงานที่เล็กที่สุดของการหดตัวของกล้ามเนื้อลาย อยู่ระหว่าง Z-line สองเส้น' }
    ],
    formulas: [],
    variables: [],
    applications: [{ title: 'การเกิดอาการแข็งทื่อหลังตาย (Rigor Mortis)', description: 'หลังเสียชีวิตไม่มี ATP มาปลดหัว Myosin ออกจาก Actin ทำให้กล้ามเนื้อแข็งเกร็งชั่วคราว' }],
    examTips: ['ขณะกล้ามเนื้อหดตัว: **A-band ยาวเท่าเดิม**, **I-band และ H-zone สั้นลง**'],
    references: [
      { title: 'Project 14 สสวท. ชีววิทยา ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'bio-m6-03', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'biology', subjectName: 'ชีววิทยา', semester: 1, chapterNumber: 3,
    title: 'ระบบต่อมไร้ท่อและฮอร์โมน',
    titleEn: 'Endocrine System and Hormones',
    readTime: '15 นาที',
    shortDesc: 'ต่อมไร้ท่อหลัก ฮอร์โมนจากไฮโพทาลามัส-ต่อมใต้สมอง ไทรอยด์ ตับอ่อน และกลไกป้อนกลับ',
    tags: ['ฮอร์โมน', 'ต่อมไร้ท่อ', 'อินซูลิน', 'ต่อมใต้สมอง', 'ม.6'],
    bannerGradient: 'from-teal-600 via-cyan-600 to-blue-700',
    overview: 'สรุปแหล่งสร้าง หน้าที่ และความผิดปกติของฮอร์โมนสำคัญในร่างกายมนุษย์ รวมถึงการทำงานร่วมกันระหว่างระบบประสาท (ไฮโพทาลามัส) กับต่อมใต้สมอง และการควบคุมแบบ Negative Feedback',
    objectives: [
      'จำแนกฮอร์โมนที่สร้างจากต่อมใต้สมองส่วนหน้าและส่วนหลัง',
      'อธิบายการทำงานร่วมกันของอินซูลินและกลูคากอนในการคุมระดับน้ำตาลในเลือด',
      'ระบุโรคหรือความผิดปกติที่เกิดจากฮอร์โมนมากหรือน้อยเกินไป'
    ],
    keyContent: `
### 1. ต่อมใต้สมอง (Pituitary Gland)
- **ส่วนหน้า (สร้างเอง):** GH (การเจริญเติบโต — มากไปวัยเด็ก=Gigantism, วัยผู้ใหญ่=Acromegaly), TSH, ACTH, FSH, LH, Prolactin
- **ส่วนหลัง (เก็บและหลั่งของไฮโพทาลามัส):** ADH (ดูดน้ำกลับที่ไต), Oxytocin (บีบมดลูกและหลั่งน้ำนม)

### 2. ตับอ่อน (Islets of Langerhans)
- **อินซูลิน (จากเบตาเซลล์):** **ลด** น้ำตาลในเลือด (เก็บเป็นไกลโคเจนในตับ)
- **กลูคากอน (จากแอลฟาเซลล์):** **เพิ่ม** น้ำตาลในเลือด (สลายไกลโคเจน)
    `,
    vocabulary: [
      { term: 'Negative Feedback', english: 'การควบคุมแบบป้อนกลับเชิงลบ', definition: 'กลไกที่ระดับฮอร์โมนปลายทางที่สูงขึ้นไปยับยั้งการหลั่งฮอร์โมนกระตุ้นจากต่อมต้นทาง' }
    ],
    formulas: [],
    variables: [],
    applications: [{ title: 'โรคเบาหวาน (Diabetes Mellitus)', description: 'ชนิดที่ 1 ขาดอินซูลิน, ชนิดที่ 2 เซลล์ดื้อต่ออินซูลิน ทำให้น้ำตาลในเลือดสูง' }],
    examTips: ['**ต่อมใต้สมองส่วนหลังไม่ได้สร้าง ADH และ Oxytocin เอง** แต่ **ไฮโพทาลามัส** เป็นผู้สร้างแล้วส่งมาเก็บไว้'],
    references: [
      { title: 'Project 14 สสวท. ชีววิทยา ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'bio-m6-04', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'biology', subjectName: 'ชีววิทยา', semester: 1, chapterNumber: 4,
    title: 'พฤติกรรมของสัตว์',
    titleEn: 'Animal Behavior',
    readTime: '12 นาที',
    shortDesc: 'พฤติกรรมที่มีมาแต่กำเนิด (แทกซิส รีเฟลกซ์ FAP) และพฤติกรรมเรียนรู้ (แฮบบิชูเอชัน ฝังใจ มีเงื่อนไข)',
    tags: ['พฤติกรรมสัตว์', 'Imprinting', 'Conditioning', 'ฟีโรโมน', 'ม.6'],
    bannerGradient: 'from-emerald-500 via-lime-600 to-green-700',
    overview: 'จำแนกพฤติกรรมของสัตว์ออกเป็นพฤติกรรมที่มีมาแต่กำเนิดและพฤติกรรมที่เกิดจากการเรียนรู้ รวมถึงรูปแบบการสื่อสารของสัตว์ด้วยเสียง ท่าทาง และฟีโรโมน',
    objectives: [
      'แยกแยะพฤติกรรมที่มีมาแต่กำเนิดกับพฤติกรรมที่เกิดจากการเรียนรู้',
      'ยกตัวอย่าง Habituation, Imprinting, Classical Conditioning และ Trial-and-Error'
    ],
    keyContent: `
### 1. พฤติกรรมที่มีมาแต่กำเนิด (Innate Behavior)
- **Kinesis:** เคลื่อนที่แบบไม่มีทิศทางแน่นอน / **Taxis:** เคลื่อนที่เข้าหาหรือหนีสิ่งเร้าอย่างมีทิศทาง (เช่น แมลงบินเข้าหาแสง)
- **Reflex:** ตอบสนองอัตโนมัติรวดเร็ว (เช่น กระตุกขา)
- **FAP (Fixed Action Pattern):** พฤติกรรมซับซ้อนที่ทำจนจบชุดเมื่อถูกกระตุ้นด้วย Sign Stimulus

### 2. พฤติกรรมการเรียนรู้ (Learned Behavior)
- **Habituation:** เลิกตอบสนองต่อสิ่งเร้าที่เกิดซ้ำๆ โดยไม่มีอันตราย (เช่น อีกาเลิกกลัวหุ่นไล่กา)
- **Imprinting:** การฝังใจในช่วงเวลาวิกฤตหลังเกิด (เช่น ลูกเป็ดเดินตามแม่ที่เห็นตัวแรก)
- **Conditioning:** การเรียนรู้แบบมีเงื่อนไข (สุนัขน้ำลายไหลเมื่อได้ยินเสียงกระดิ่งของพาฟลอฟ)
    `,
    vocabulary: [
      { term: 'Imprinting', english: 'การฝังใจ', definition: 'การเรียนรู้ที่เกิดขึ้นอย่างถาวรในช่วงเวลาสั้นๆ หลังฟักหรือเกิดใหม่' },
      { term: 'Pheromone', english: 'ฟีโรโมน', definition: 'สารเคมีที่สัตว์ปล่อยออกมาเพื่อสื่อสารกับสัตว์ชนิดเดียวกัน เช่น ดึงดูดเพศตรงข้ามหรือบอกทาง' }
    ],
    formulas: [],
    variables: [],
    applications: [{ title: 'การใช้ฟีโรโมนล่อแมลงศัตรูพืช', description: 'ลดการใช้สารเคมีกำจัดแมลงโดยใช้กับดักฟีโรโมนเฉพาะชนิด' }],
    examTips: ['การเต้นส่ายท้อง (Waggle Dance) ของผึ้งเป็นการสื่อสารบอก **ทิศทางและระยะทาง** ของแหล่งอาหารเทียบกับตำแหน่งดวงอาทิตย์'],
    references: [
      { title: 'Project 14 สสวท. ชีววิทยา ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'bio-m6-05', grade: 'm6', track: 'elective', bookNumber: 6,
    subject: 'biology', subjectName: 'ชีววิทยา', semester: 2, chapterNumber: 5,
    title: 'ความหลากหลายทางชีวภาพและอนุกรมวิธาน',
    titleEn: 'Biodiversity and Taxonomy',
    readTime: '14 นาที',
    shortDesc: 'การตั้งชื่อทวินาม 3 โดเมน 5 อาณาจักร ไดโคโตมัสคีย์ และสายวิวัฒนาการ',
    tags: ['อนุกรมวิธาน', 'ทวินาม', 'ไดโคโตมัสคีย์', 'โดเมน', 'ม.6'],
    bannerGradient: 'from-green-600 via-teal-600 to-emerald-800',
    overview: 'เรียนรู้หลักการจัดจำแนกสิ่งมีชีวิตเป็นลำดับขั้น (Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species) การเขียนชื่อวิทยาศาสตร์ระบบทวินาม และการใช้ Dichotomous Key',
    objectives: [
      'เขียนชื่อวิทยาศาสตร์ตามระบบทวินาม (Binomial Nomenclature) ได้ถูกต้อง',
      'เปรียบเทียบลักษณะสำคัญของ 3 โดเมน (Bacteria, Archaea, Eukarya) และอาณาจักรหลัก'
    ],
    keyContent: `
### 1. ระบบทวินาม (Binomial Nomenclature)
คิดค้นโดย **Carolus Linnaeus** ประกอบด้วย 2 คำ: **Genus (ขึ้นต้นตัวพิมพ์ใหญ่)** + **Specific Epithet (ตัวพิมพ์เล็กทั้งหมด)** เขียนเป็น *ตัวเอียง* หรือขีดเส้นใต้แยก 2 คำ เช่น *Homo sapiens*

### 2. ลำดับขั้นทางอนุกรมวิธาน (ใหญ่ → เล็ก)
Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species *(จำ: **D**ear **K**ing **P**hilip **C**ame **O**ver **F**or **G**ood **S**oup)*
    `,
    vocabulary: [
      { term: 'Dichotomous Key', english: 'ไดโคโตมัสคีย์', definition: 'เครื่องมือจำแนกสิ่งมีชีวิตโดยแบ่งลักษณะออกเป็น 2 ทางเลือกตรงข้ามกันเป็นคู่ๆ' }
    ],
    formulas: [],
    variables: [],
    applications: [{ title: 'การใช้ DNA Barcoding จำแนกชนิดพันธุ์', description: 'ช่วยระบุสายพันธุ์สัตว์ป่าคุ้มครองและสมุนไพรที่ดูภายนอกคล้ายกัน' }],
    examTips: ['สิ่งมีชีวิต 2 ชนิดที่อยู่ **Genus เดียวกัน** จะใกล้ชิดกันมากกว่าชนิดที่อยู่เพียง Family หรือ Order เดียวกัน'],
    references: [
      { title: 'Project 14 สสวท. ชีววิทยา ม.6 เล่ม 6', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'bio-m6-06', grade: 'm6', track: 'elective', bookNumber: 6,
    subject: 'biology', subjectName: 'ชีววิทยา', semester: 2, chapterNumber: 6,
    title: 'ระบบนิเวศ ประชากร และทรัพยากรธรรมชาติ',
    titleEn: 'Ecosystems, Populations and Natural Resources',
    readTime: '14 นาที',
    shortDesc: 'การเติบโตแบบ Exponential vs Logistic ตัวต้านทานสิ่งแวดล้อม กราฟการรอดชีวิต และความสัมพันธ์สิ่งมีชีวิต',
    tags: ['ประชากร', 'Carrying Capacity', 'Logistic Growth', 'ระบบนิเวศ', 'ม.6'],
    bannerGradient: 'from-teal-700 via-green-700 to-lime-700',
    overview: 'วิเคราะห์พลวัตของประชากร (การเติบโตแบบ J-curve และ S-curve, Carrying Capacity), รูปแบบกราฟการรอดชีวิต 3 แบบ, ความสัมพันธ์ระหว่างสิ่งมีชีวิต และแนวทางอนุรักษ์ทรัพยากรอย่างยั่งยืน',
    objectives: [
      'เปรียบเทียบกราฟการเติบโตแบบ Exponential (J-curve) และ Logistic (S-curve)',
      'คำนวณความหนาแน่นประชากรด้วยวิธี Mark-Recapture',
      'จำแนกรูปแบบความสัมพันธ์ของสิ่งมีชีวิต (+/+, +/0, +/-, -/-)'
    ],
    keyContent: `
### 1. การเติบโตของประชากร
- **Exponential Growth (J-curve):** ทรัพยากรไม่จำกัด $\\frac{dN}{dt} = rN$
- **Logistic Growth (S-curve):** มีตัวต้านทานสิ่งแวดล้อมและขีดความสามารถในการรองรับ (**Carrying Capacity, $K$**) $\\frac{dN}{dt} = rN\\left(\\frac{K-N}{K}\\right)$

### 2. การประมาณขนาดประชากร (Mark-Recapture)
$$N = \\frac{M \\times C}{R}$$
*(M = จำนวนที่จับมาทำเครื่องหมายครั้งแรก, C = จำนวนที่จับได้ครั้งที่ 2, R = จำนวนตัวที่มีเครื่องหมายในครั้งที่ 2)*
    `,
    vocabulary: [
      { term: 'Carrying Capacity (K)', english: 'ขีดความสามารถในการรองรับ', definition: 'จำนวนประชากรสูงสุดที่สิ่งแวดล้อมหนึ่งๆ สามารถรองรับได้อย่างยั่งยืน' }
    ],
    formulas: [
      { name: 'สูตร Mark-Recapture', latex: 'N = \\frac{M \\times C}{R}', note: 'ใช้ประมาณประชากรสัตว์ที่เคลื่อนที่ได้อย่างอิสระ' }
    ],
    variables: [],
    applications: [{ title: 'การประเมินปริมาณสัตว์น้ำเพื่อกำหนดโควตาการจับปลาอย่างยั่งยืน', description: 'คงขนาดประชากรไว้ในช่วงเติบโตสูงสุด (ประมาณ K/2) เพื่อไม่ให้สูญพันธุ์' }],
    examTips: ['ความสัมพันธ์แบบ **Mutualism (+/+)** เช่น ไลเคน (รา+สาหร่าย) แยกกันอยู่ไม่ได้, **Protocooperation (+/+)** เช่น นกเอี้ยงกับควาย แยกกันอยู่ได้'],
    references: [
      { title: 'Project 14 สสวท. ชีววิทยา ม.6 เล่ม 6', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },

  // ---------- เคมี ม.6 (เพิ่มเติม) ----------
  {
    id: 'chem-m6-01', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'chemistry', subjectName: 'เคมี', semester: 1, chapterNumber: 1,
    title: 'เคมีอินทรีย์ (หมู่ฟังก์ชัน ไอโซเมอร์ และปฏิกิริยา)',
    titleEn: 'Organic Chemistry',
    readTime: '16 นาที',
    shortDesc: 'การเรียกชื่อ IUPAC สารประกอบไฮโดรคาร์บอน หมู่ฟังก์ชัน ไอโซเมอร์ และปฏิกิริยาเอสเทอริฟิเคชัน',
    tags: ['IUPAC', 'ไอโซเมอร์', 'เอสเทอริฟิเคชัน', 'เคมีอินทรีย์', 'ม.6'],
    bannerGradient: 'from-purple-600 via-fuchsia-600 to-pink-700',
    overview: 'เจาะลึกโครงสร้าง การเรียกชื่อระบบ IUPAC ไอโซเมอร์โครงสร้าง สมบัติทางกายภาพ (จุดเดือดและการละลายน้ำ) และปฏิกิริยาสำคัญของสารประกอบอินทรีย์ทั้งไฮโดรคาร์บอนและอนุพันธ์ที่มีออกซิเจน-ไนโตรเจน',
    objectives: [
      'เรียกชื่อและเขียนสูตรโครงสร้างสารอินทรีย์ตามระบบ IUPAC',
      'เขียนและนับจำนวนไอโซเมอร์โครงสร้างของสารประกอบอินทรีย์',
      'ทำนายผลิตภัณฑ์จากปฏิกิริยาการเผาไหม้ การเติม การแทนที่ เอสเทอริฟิเคชัน และสะปอนนิฟิเคชัน'
    ],
    keyContent: `
### 1. สารประกอบไฮโดรคาร์บอน
- **แอลเคน ($C_nH_{2n+2}$):** พันธะเดี่ยวทั้งหมด (อิ่มตัว) เกิดปฏิกิริยา **แทนที่** กับ $\\text{Br}_2$ ในที่มีแสง
- **แอลคีน ($C_nH_{2n}$):** มีพันธะคู่ $\\text{C=C}$ ฟอกจางสี $\\text{Br}_2$ ในที่มืดและ $\\text{KMnO}_4$ ได้ทันที (ปฏิกิริยา **เติม**)
- **แอลไคน์ ($C_nH_{2n-2}$):** มีพันธะสาม $\\text{C}\\equiv\\text{C}$

### 2. ปฏิกิริยาเอสเทอริฟิเคชันและไฮโดรลิซิส
- **Esterification:** กรดคาร์บอกซิลิก + แอลกอฮอล์ $\\xrightarrow{\\text{H}_2\\text{SO}_4, \\Delta}$ เอสเทอร์ + น้ำ
- **Saponification:** ไขมัน/เอสเทอร์ + เบส ($\\text{NaOH}$) $\\rightarrow$ สบู่ (เกลือกรดไขมัน) + กลีเซอรอล
    `,
    vocabulary: [
      { term: 'Structural Isomer', english: 'ไอโซเมอร์โครงสร้าง', definition: 'สารที่มีสูตรโมเลกุลเหมือนกัน แต่สูตรโครงสร้างและการจัดเรียงอะตอมต่างกัน' }
    ],
    formulas: [
      { name: 'สูตรทั่วไปไฮโดรคาร์บอนโซ่เปิด', latex: '\\text{Alkane: } C_nH_{2n+2}, \\quad \\text{Alkene: } C_nH_{2n}, \\quad \\text{Alkyne: } C_nH_{2n-2}', note: 'แอลเคนอิ่มตัว ส่วนแอลคีนและแอลไคน์ไม่อิ่มตัว' }
    ],
    variables: [],
    applications: [{ title: 'การผลิตสบู่ ไบโอดีเซล และสารแต่งกลิ่นสังเคราะห์', description: 'ใช้ปฏิกิริยา Transesterification และ Saponification กับน้ำมันพืช' }],
    examTips: ['เรียงจุดเดือด (มวลโมเลกุลใกล้เคียงกัน): **Amide > Carboxylic Acid > Alcohol > Ketone/Aldehyde > Ester > Alkane**'],
    references: [
      { title: 'Project 14 สสวท. เคมี ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'chem-m6-02', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'chemistry', subjectName: 'เคมี', semester: 1, chapterNumber: 2,
    title: 'พอลิเมอร์ (การสังเคราะห์ โครงสร้าง และพลาสติก)',
    titleEn: 'Polymers: Synthesis and Applications',
    readTime: '14 นาที',
    shortDesc: 'พอลิเมอไรเซชันแบบเติม vs แบบควบแน่น โคพอลิเมอร์ การปรับปรุงสมบัติพอลิเมอร์ และไบโอพลาสติก',
    tags: ['พอลิเมอไรเซชัน', 'แบบเติม', 'แบบควบแน่น', 'ไนลอน', 'ม.6'],
    bannerGradient: 'from-violet-600 via-purple-600 to-indigo-700',
    overview: 'ศึกษาปฏิกิริยาการสังเคราะห์พอลิเมอร์ 2 แบบหลัก (Addition vs Condensation Polymerization) ความสัมพันธ์ระหว่างโครงสร้างโซ่พอลิเมอร์กับสมบัติเชิงกล และการจัดการขยะพลาสติกอย่างยั่งยืน',
    objectives: [
      'แยกแยะปฏิกิริยาพอลิเมอไรเซชันแบบเติมและแบบควบแน่น',
      'ระบุมอนอเมอร์จากโครงสร้างพอลิเมอร์และทำนายสมบัติจากโครงสร้างแบบเส้น กิ่ง ร่างแห'
    ],
    keyContent: `
### ปฏิกิริยาการเกิดพอลิเมอร์ 2 แบบ
1. **แบบเติม (Addition Polymerization):** เกิดจากมอนอเมอร์ที่มี **พันธะคู่ $\\text{C=C}$** ต่อกันโดย **ไม่มีโมเลกุลเล็กหลุดออก** เช่น PE, PP, PVC, PS, Teflon
2. **แบบควบแน่น (Condensation Polymerization):** เกิดจากมอนอเมอร์ที่มี **หมู่ฟังก์ชัน 2 หมู่ขึ้นไป** ทำปฏิกิริยากันและ **มีโมเลกุลเล็ก (เช่น $\\text{H}_2\\text{O}$ หรือ HCl) หลุดออก** เช่น ไนลอน-6,6, PET, พอลิเอสเทอร์
    `,
    vocabulary: [
      { term: 'Vulcanization', english: 'วัลคาไนเซชัน', definition: 'การเติมกำมะถันลงในยางธรรมชาติเพื่อสร้างพันธะเชื่อมขวาง ทำให้ยางแข็งแรงและยืดหยุ่นดีขึ้น' }
    ],
    formulas: [],
    variables: [],
    applications: [{ title: 'การผลิตยางรถยนต์ด้วยกระบวนการวัลคาไนเซชัน', description: 'เชื่อมสายโซ่พอลิไอโซพรีนด้วยสะพานกำมะถัน ทำให้ทนความร้อนและการสึกหรอ' }],
    examTips: ['ถ้าพอลิเมอร์มี **ไนโตรเจน (พันธะเอไมด์) หรือ ออกซิเจน (พันธะเอสเทอร์)** ในสายโซ่หลัก มักเกิดจาก **แบบควบแน่น**'],
    references: [
      { title: 'Project 14 สสวท. เคมี ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'chem-m6-03', grade: 'm6', track: 'elective', bookNumber: 6,
    subject: 'chemistry', subjectName: 'เคมี', semester: 2, chapterNumber: 3,
    title: 'เคมีกับการแก้ปัญหา',
    titleEn: 'Chemistry and Problem Solving',
    readTime: '12 นาที',
    shortDesc: 'เคมีสีเขียว (Green Chemistry) การออกแบบการทดลองเชิงบูรณาการ และนวัตกรรมวัสดุเพื่อความยั่งยืน',
    tags: ['Green Chemistry', 'โครงงานเคมี', 'ความยั่งยืน', 'ม.6'],
    bannerGradient: 'from-emerald-600 via-teal-600 to-purple-700',
    overview: 'บูรณาการความรู้เคมีทั้งหมดเพื่อออกแบบวิธีแก้ปัญหาสิ่งแวดล้อม พลังงาน และวัสดุศาสตร์ โดยยึดหลักการเคมีสีเขียว (Green Chemistry) 12 ประการ',
    objectives: [
      'ประยุกต์หลักการ Green Chemistry ในการเลือกตัวทำละลายและออกแบบกระบวนการที่ลดของเสีย',
      'วางแผนการทดลองทางเคมีโดยกำหนดตัวแปรต้น ตัวแปรตาม และตัวแปรควบคุมได้ถูกต้อง'
    ],
    keyContent: `
### หลักการสำคัญของ Green Chemistry (เคมีสีเขียว)
- **ป้องกันของเสียตั้งแต่ต้น** ดีกว่ามาบำบัดทีหลัง
- **Atom Economy:** ออกแบบปฏิกิริยาให้อะตอมของสารตั้งต้นเข้าไปอยู่ในผลิตภัณฑ์มากที่สุด
- ใช้ตัวเร่งปฏิกิริยาที่จำเพาะและสารตั้งต้นที่หมุนเวียนได้ (Renewable Feedstocks) แทนสารพิษหรือตัวทำละลายระเหยง่ายที่เป็นอันตราย
    `,
    vocabulary: [
      { term: 'Atom Economy', english: 'ความประหยัดอะตอม', definition: 'อัตราส่วนมวลโมเลกุลของผลิตภัณฑ์ที่ต้องการเทียบกับมวลรวมของสารตั้งต้นทั้งหมด' }
    ],
    formulas: [
      { name: 'ร้อยละความประหยัดอะตอม', latex: '\\%\\text{Atom Economy} = \\frac{\\text{MW ของผลิตภัณฑ์ที่ต้องการ}}{\\sum \\text{MW ของสารตั้งต้น}} \\times 100\\%', note: 'ปฏิกิริยาการรวมตัวมี Atom Economy สูงถึง 100%' }
    ],
    variables: [],
    applications: [{ title: 'ตัวเร่งปฏิกิริยาชีวภาพและตัวทำละลาย CO2 ยิ่งยวด', description: 'ใช้สกัดคาเฟอีนจากเมล็ดกาแฟโดยไม่ทิ้งสารเคมีตกค้าง' }],
    examTips: ['ในการออกแบบการทดลอง ต้องระบุ **ตัวแปรต้น (สิ่งที่จัดให้ต่างกัน)**, **ตัวแปรตาม (สิ่งที่วัดผล)** และ **ตัวแปรควบคุม (สิ่งที่ต้องคุมให้เหมือนกัน)** ให้ชัดเจน'],
    references: [
      { title: 'Project 14 สสวท. เคมี ม.6 เล่ม 6', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },

  // ---------- ฟิสิกส์ ม.6 (เพิ่มเติม) ----------
  {
    id: 'phys-m6-01', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'physics', subjectName: 'ฟิสิกส์', semester: 1, chapterNumber: 1,
    title: 'แม่เหล็กและไฟฟ้า',
    titleEn: 'Magnetism and Electromagnetism',
    readTime: '15 นาที',
    shortDesc: 'แรงแม่เหล็กต่อประจุและลวดตัวนำ กฎฟาราเดย์ กฎเลนซ์ ไฟฟ้ากระแสสลับ และหม้อแปลงไฟฟ้า',
    tags: ['แม่เหล็กไฟฟ้า', 'กฎฟาราเดย์', 'หม้อแปลง', 'แรงลอเรนตซ์', 'ม.6'],
    bannerGradient: 'from-blue-600 via-indigo-700 to-violet-800',
    overview: 'ศึกษาปฏิสัมพันธ์ระหว่างสนามแม่เหล็กกับประจุเคลื่อนที่และกระแสไฟฟ้า การเหนี่ยวนำแม่เหล็กไฟฟ้าตามกฎของฟาราเดย์และกฎของเลนซ์ รวมถึงวงจรไฟฟ้ากระแสสลับ (AC) และหม้อแปลงไฟฟ้า',
    objectives: [
      'คำนวณแรงแม่เหล็กที่กระทำต่อประจุและลวดตัวนำด้วยกฎมือขวา',
      'ประยุกต์กฎการเหนี่ยวนำของฟาราเดย์และกฎของเลนซ์หาทิศกระแสเหนี่ยวนำ',
      'คำนวณแรงดัน กระแส และประสิทธิภาพของหม้อแปลงไฟฟ้า'
    ],
    keyContent: `
### 1. แรงแม่เหล็ก (Lorentz Force)
- **ต่อประจุ $q$ เคลื่อนที่ด้วยความเร็ว $v$:** $F = qvB\\sin\\theta$ (หากตั้งฉาก ประจุจะโคจรเป็นวงกลมรัศมี $R = \\frac{mv}{qB}$)
- **ต่อลวดตัวนำยาว $L$:** $F = ILB\\sin\\theta$

### 2. การเหนี่ยวนำแม่เหล็กไฟฟ้าและหม้อแปลง
- **กฎฟาราเดย์:** $\\varepsilon = -N\\frac{\\Delta \\Phi_B}{\\Delta t}$ (เครื่องหมายลบตาม **กฎเลนซ์** คือกระแสเหนี่ยวนำสร้างสนามต้านการเปลี่ยนแปลงฟลักซ์)
- **หม้อแปลงอุดมคติ:** $\\frac{V_p}{V_s} = \\frac{N_p}{N_s} = \\frac{I_s}{I_p}$
    `,
    vocabulary: [
      { term: 'Magnetic Flux', english: 'ฟลักซ์แม่เหล็ก (Φ_B)', definition: 'จำนวนเส้นแรงแม่เหล็กที่พุ่งผ่านพื้นที่หน้าตัดตั้งฉาก หน่วยเป็นเวเบอร์ (Wb)' }
    ],
    formulas: [
      { name: 'รัศมีวงโคจรประจุในสนามแม่เหล็ก', latex: 'R = \\frac{mv}{qB}', note: 'แรงแม่เหล็กทำหน้าที่เป็นแรงสู่ศูนย์กลาง' },
      { name: 'สมการหม้อแปลงไฟฟ้า', latex: '\\frac{V_1}{V_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}', note: 'ใช้ได้กับไฟฟ้ากระแสสลับ (AC) เท่านั้น' }
    ],
    variables: [],
    applications: [{ title: 'การส่งไฟฟ้าแรงสูงระยะไกลด้วยหม้อแปลง', description: 'เพิ่มแรงดัน (Step-up) เพื่อลดกระแส $I$ ทำให้ความสูญเสียความร้อน $I^2R$ ในสายไฟลดลงมหาศาล' }],
    examTips: ['**หม้อแปลงใช้กับไฟกระแสตรง (DC) ที่คงที่ไม่ได้** เพราะไม่มีการเปลี่ยนแปลงฟลักซ์แม่เหล็ก'],
    references: [
      { title: 'Project 14 สสวท. ฟิสิกส์ ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'phys-m6-02', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'physics', subjectName: 'ฟิสิกส์', semester: 1, chapterNumber: 2,
    title: 'ความร้อนและทฤษฎีจลน์ของแก๊ส',
    titleEn: 'Heat and Kinetic Theory of Gases',
    readTime: '15 นาที',
    shortDesc: 'ความจุความร้อน ความร้อนแฝง แก๊สอุดมคติ พลังงานจลน์เฉลี่ย และกฎข้อที่ 1 ของเทอร์โมไดนามิกส์',
    tags: ['ความร้อน', 'ทฤษฎีจลน์แก๊ส', 'เทอร์โมไดนามิกส์', 'PV=nRT', 'ม.6'],
    bannerGradient: 'from-orange-500 via-red-600 to-rose-700',
    overview: 'เชื่อมโยงความร้อนในระดับมหภาค (การเปลี่ยนอุณหภูมิและสถานะ) เข้ากับพฤติกรรมโมเลกุลแก๊สในระดับจุลภาค (พลังงานจลน์เฉลี่ย, $v_{rms}$) และกฎข้อที่ 1 ของอุณหพลศาสตร์',
    objectives: [
      'คำนวณความร้อนจากการเปลี่ยนอุณหภูมิ ($mc\\Delta T$) และการเปลี่ยนสถานะ ($mL$)',
      'คำนวณพลังงานจลน์เฉลี่ย พลังงานภายในแก๊สอะตอมเดี่ยว และ $v_{rms}$',
      'ใช้กฎข้อที่ 1 ของเทอร์โมไดนามิกส์ ($\\Delta U = Q - W$) วิเคราะห์กระบวนการแก๊ส'
    ],
    keyContent: `
### 1. ความร้อนและสมดุลความร้อน
- เปลี่ยนอุณหภูมิ: $Q = mc\\Delta T$ | เปลี่ยนสถานะ: $Q = mL$
- สมดุลความร้อน: $\\sum Q_{\\text{ลด}} = \\sum Q_{\\text{เพิ่ม}}$

### 2. ทฤษฎีจลน์ของแก๊สและเทอร์โมไดนามิกส์
- พลังงานภายในแก๊สอุดมคติอะตอมเดี่ยว: $U = \\frac{3}{2}nRT = \\frac{3}{2}PV$
- อัตราเร็วรากที่สองกำลังสองเฉลี่ย: $v_{rms} = \\sqrt{\\frac{3RT}{M}}$
- **กฎข้อที่ 1 เทอร์โมไดนามิกส์:** $Q = \\Delta U + W$ (โดย $W = P\\Delta V$ เมื่อความดันคงที่)
    `,
    vocabulary: [
      { term: 'Internal Energy (U)', english: 'พลังงานภายในระบบ', definition: 'ผลรวมพลังงานจลน์และพลังงานศักย์ของโมเลกุลทั้งหมดในระบบ สำหรับแก๊สอุดมคติขึ้นกับอุณหภูมิเท่านั้น' }
    ],
    formulas: [
      { name: 'พลังงานภายในแก๊สอะตอมเดี่ยว', latex: 'U = \\frac{3}{2}nRT = \\frac{3}{2}PV', note: 'อุณหภูมิ T ใช้หน่วยเคลวิน (K)' },
      { name: 'กฎข้อที่ 1 อุณหพลศาสตร์', latex: '\\Delta Q = \\Delta U + \\Delta W', note: 'ขยายตัว W > 0, อัดตัว W < 0' }
    ],
    variables: [],
    applications: [{ title: 'เครื่องยนต์ความร้อนและตู้เย็น', description: 'เปลี่ยนพลังงานความร้อนเป็นงานกลตามวัฏจักรเทอร์โมไดนามิกส์' }],
    examTips: ['ถ้ากระบวนการมี **อุณหภูมิคงที่ (Isothermal)** สำหรับแก๊สอุดมคติจะได้ $\\Delta U = 0$ ดังนั้น $Q = W$'],
    references: [
      { title: 'Project 14 สสวท. ฟิสิกส์ ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'phys-m6-03', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'physics', subjectName: 'ฟิสิกส์', semester: 1, chapterNumber: 3,
    title: 'ของแข็งและของไหล',
    titleEn: 'Solids and Fluids',
    readTime: '15 นาที',
    shortDesc: 'ความเค้น ความเครียด มอดุลัสยัง ความดันในของเหลว กฎพาสคัล แรงลอยตัว และสมการแบร์นูลลี',
    tags: ['มอดุลัสยัง', 'ความดัน', 'แรงลอยตัว', 'แบร์นูลลี', 'ม.6'],
    bannerGradient: 'from-cyan-600 via-sky-700 to-blue-800',
    overview: 'ศึกษาสมบัติความยืดหยุ่นของของแข็ง (Stress, Strain, Young’s Modulus) ร่วมกับสถิตศาสตร์และพลศาสตร์ของของไหล ทั้งความดัน กฎพาสคัล หลักอาร์คิมิดีส สมการความต่อเนื่อง และสมการแบร์นูลลี',
    objectives: [
      'คำนวณความเค้น ความเครียด และมอดุลัสของยังของวัสดุ',
      'คำนวณความดันเกจ ความดันสัมบูรณ์ และแรงลอยตัวตามหลักอาร์คิมิดีส',
      'ใช้สมการความต่อเนื่องและสมการแบร์นูลลีวิเคราะห์การไหลของของไหล'
    ],
    keyContent: `
### 1. ของแข็ง: มอดุลัสของยัง ($Y$)
$$Y = \\frac{\\text{Stress}}{\\text{Strain}} = \\frac{F/A}{\\Delta L/L_0}$$

### 2. ของไหลนิ่งและของไหลเคลื่อนที่
- **ความดันเกจ:** $P_g = \\rho g h$ (ความดันสัมบูรณ์ $P = P_0 + \\rho g h$)
- **แรงลอยตัว (อาร์คิมิดีส):** $F_B = \\rho_{\\text{เหลว}} V_{\\text{จม}} g$
- **สมการความต่อเนื่อง:** $A_1 v_1 = A_2 v_2$ (ท่อแคบ น้ำไหลเร็ว)
- **สมการแบร์นูลลี:** $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{คงที่}$ (บริเวณที่ไหลเร็ว ความดันจะต่ำ)
    `,
    vocabulary: [
      { term: 'Buoyant Force', english: 'แรงลอยตัว', definition: 'แรงพยุงที่ของไหลกระทำต่อวัตถุ มีขนาดเท่ากับน้ำหนักของของไหลส่วนที่ถูกวัตถุแทนที่' }
    ],
    formulas: [
      { name: 'ความดันในของเหลว', latex: 'P = P_0 + \\rho g h', note: 'P0 ≈ 1.01 × 10^5 Pa' },
      { name: 'แรงลอยตัวของอาร์คิมิดีส', latex: 'F_B = \\rho_{\\text{fluid}} V_{\\text{sub}} g', note: 'วัตถุลอยนิ่งเมื่อ F_B = mg' }
    ],
    variables: [],
    applications: [{ title: 'แม่แรงไฮดรอลิกและปีกเครื่องบิน', description: 'แม่แรงใช้กฎพาสคัล ส่วนปีกเครื่องบินใช้หลักแบร์นูลลีสร้างแรงยกจากความต่างความเร็วอากาศบน-ล่าง' }],
    examTips: ['จำหลักแบร์นูลลีง่ายๆ: **ความเร็วมาก → ความดันน้อย** (จึงเกิดแรงดูดเข้าหากันเมื่อเรือวิ่งขนานใกล้กัน)'],
    references: [
      { title: 'Project 14 สสวท. ฟิสิกส์ ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'phys-m6-04', grade: 'm6', track: 'elective', bookNumber: 6,
    subject: 'physics', subjectName: 'ฟิสิกส์', semester: 2, chapterNumber: 4,
    title: 'คลื่นแม่เหล็กไฟฟ้า',
    titleEn: 'Electromagnetic Waves',
    readTime: '13 นาที',
    shortDesc: 'ทฤษฎีของแมกซ์เวลล์ การแผ่คลื่นจากสายอากาศ สเปกตรัม และโพลาไรเซชันของแสง',
    tags: ['แมกซ์เวลล์', 'คลื่นแม่เหล็กไฟฟ้า', 'โพลาไรเซชัน', 'สเปกตรัม', 'ม.6'],
    bannerGradient: 'from-indigo-600 via-blue-700 to-purple-800',
    overview: 'ศึกษาการกำเนิดคลื่นแม่เหล็กไฟฟ้าตามสมการแมกซ์เวลล์ ความสัมพันธ์ระหว่างสนามไฟฟ้า $\\vec{E}$ และสนามแม่เหล็ก $\\vec{B}$ โพลาไรเซชันของแสง และการสื่อสารโทรคมนาคม',
    objectives: [
      'อธิบายทิศทางสัมพัทธ์ของสนามไฟฟ้า สนามแม่เหล็ก และทิศการเคลื่อนที่ของคลื่น',
      'คำนวณความเข้มแสงที่ผ่านแผ่นโพลาไรเซอร์ตามกฎของมาลัส'
    ],
    keyContent: `
### 1. สมบัติคลื่นแม่เหล็กไฟฟ้า (ทฤษฎีแมกซ์เวลล์)
- เกิดจากประจุไฟฟ้าเคลื่อนที่แบบ **มีความเร่ง** (เช่น สั่นกลับไปมาในสายอากาศ)
- $\\vec{E} \\perp \\vec{B}$ และทั้งคู่ตั้งฉากกับทิศความเร็ว $\\vec{v}$ (เป็นคลื่นตามขวาง) โดยมี $E = cB$

### 2. โพลาไรเซชัน (Polarization)
พิสูจน์ว่าแสงเป็น **คลื่นตามขวาง** เมื่อแสงไม่โพลาไรซ์ผ่านแผ่นโพลาไรเซอร์แรก ความเข้มลดลงครึ่งหนึ่ง ($I_1 = I_0/2$) และผ่านแผ่นที่ 2 ทำมุม $\\theta$ ตามกฎมาลัส: $I_2 = I_1 \\cos^2\\theta$
    `,
    vocabulary: [
      { term: 'Polarization', english: 'โพลาไรเซชัน', definition: 'การจำกัดระนาบการสั่นของสนามไฟฟ้าในคลื่นแสงให้เหลือเพียงระนาบเดียว' }
    ],
    formulas: [
      { name: 'กฎของมาลัส (Malus’s Law)', latex: 'I = I_0 \\cos^2\\theta', note: 'ใช้เมื่อแสงโพลาไรซ์ผ่านแผ่นวิเคราะห์ที่ทำมุม θ' }
    ],
    variables: [],
    applications: [{ title: 'แว่นกันแดดโพลาไรซ์และหน้าจอ LCD', description: 'ลดแสงสะท้อนจ้าจากผิวน้ำหรือถนนที่เป็นแสงโพลาไรซ์แนวนอน' }],
    examTips: ['คลื่นเสียง **ไม่สามารถเกิดโพลาไรเซชันได้** เพราะเสียงในอากาศเป็นคลื่นตามยาว'],
    references: [
      { title: 'Project 14 สสวท. ฟิสิกส์ ม.6 เล่ม 6', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'phys-m6-05', grade: 'm6', track: 'elective', bookNumber: 6,
    subject: 'physics', subjectName: 'ฟิสิกส์', semester: 2, chapterNumber: 5,
    title: 'ฟิสิกส์อะตอม',
    titleEn: 'Atomic Physics',
    readTime: '15 นาที',
    shortDesc: 'ทวิภาวะคลื่น-อนุภาค โฟโตอิเล็กทริก แบบจำลองอะตอมโบร์ สเปกตรัมไฮโดรเจน และรังสีเอกซ์',
    tags: ['โฟโตอิเล็กทริก', 'พลังค์', 'โบร์', 'เดอบรอยล์', 'ม.6'],
    bannerGradient: 'from-violet-600 via-purple-700 to-fuchsia-800',
    overview: 'ก้าวเข้าสู่ฟิสิกส์ควอนตัมยุคแรก: สมมติฐานควอนตัมของพลังค์ ปรากฏการณ์โฟโตอิเล็กทริกของไอน์สไตน์ แบบจำลองอะตอมไฮโดรเจนของโบร์ และความยาวคลื่นสสารของเดอ บรอยล์',
    objectives: [
      'คำนวณพลังงานโฟตอน ($E = hf = hc/\\lambda$) และพลังงานจลน์สูงสุดในโฟโตอิเล็กทริก',
      'คำนวณระดับพลังงานและการเปลี่ยนระดับชั้นของอิเล็กตรอนในอะตอมไฮโดรเจน',
      'คำนวณความยาวคลื่นเดอ บรอยล์ ของอนุภาคเคลื่อนที่'
    ],
    keyContent: `
### 1. ปรากฏการณ์โฟโตอิเล็กทริก (Photoelectric Effect)
แสงประพฤติตัวเป็นก้อนพลังงาน (โฟตอน) $E = hf$:
$$E_{k,\\max} = hf - W = eV_s$$
*(เมื่อ $W = hf_0$ คือฟังก์ชันงานของโลหะ และ $V_s$ คือความต่างศักย์หยุดยั้ง)*

### 2. อะตอมไฮโดรเจนของโบร์
ระดับพลังงานชั้นที่ $n$: $E_n = -\\frac{13.6}{n^2}\\text{ eV}$ เมื่ออิเล็กตรอนตกลงจากชั้นสูง $n_i$ มาชั้นต่ำ $n_f$ จะคายโฟตอนพลังงาน $\\Delta E = E_i - E_f$
    `,
    vocabulary: [
      { term: 'Work Function (W)', english: 'ฟังก์ชันงาน', definition: 'พลังงานน้อยที่สุดที่ต้องใช้เพื่อทำให้อิเล็กตรอนหลุดจากผิวโลหะ' }
    ],
    formulas: [
      { name: 'พลังงานโฟตอน', latex: 'E = hf = \\frac{hc}{\\lambda}', note: 'hc ≈ 1240 eV·nm' },
      { name: 'สมการโฟโตอิเล็กทริกของไอน์สไตน์', latex: 'E_{k,\\max} = hf - W = eV_s', note: 'ความถี่ต้องมากกว่าความถี่ขีดเริ่ม (f ≥ f0) จึงจะเกิดอิเล็กตรอนหลุด' }
    ],
    variables: [],
    applications: [{ title: 'โซลาร์เซลล์และกล้องจุลทรรศน์อิเล็กตรอน', description: 'กล้องจุลทรรศน์อิเล็กตรอนใช้คลื่นสสารเดอ บรอยล์ที่มีความยาวคลื่นสั้นกว่าแสงมาก จึงขยายได้ละเอียดสุดๆ' }],
    examTips: ['ในโฟโตอิเล็กทริก: **ความถี่แสง** เป็นตัวกำหนดว่าอิเล็กตรอนหลุดหรือไม่และมี $E_{k,\\max}$ เท่าใด ส่วน **ความเข้มแสง** เพิ่มเฉพาะจำนวนอิเล็กตรอน (กระแส)'],
    references: [
      { title: 'Project 14 สสวท. ฟิสิกส์ ม.6 เล่ม 6', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },
  {
    id: 'phys-m6-06', grade: 'm6', track: 'elective', bookNumber: 6,
    subject: 'physics', subjectName: 'ฟิสิกส์', semester: 2, chapterNumber: 6,
    title: 'ฟิสิกส์นิวเคลียร์และฟิสิกส์อนุภาค',
    titleEn: 'Nuclear and Particle Physics',
    readTime: '15 นาที',
    shortDesc: 'พลังงานยึดเหนี่ยว การสลายตัวกัมมันตรังสี ปฏิกิริยานิวเคลียร์ และแบบจำลองมาตรฐาน (ควาร์ก/เลปตอน)',
    tags: ['นิวเคลียร์', 'พลังงานยึดเหนี่ยว', 'ครึ่งชีวิต', 'ควาร์ก', 'ม.6'],
    bannerGradient: 'from-rose-600 via-red-700 to-amber-700',
    overview: 'เจาะลึกโครงสร้างนิวเคลียส มวลพร่องและพลังงานยึดเหนี่ยว กฎการสลายตัวของกัมมันตรังสี ปฏิกิริยาฟิชชัน-ฟิวชัน และองค์ประกอบมูลฐานของสสารตามแบบจำลองมาตรฐาน (Standard Model)',
    objectives: [
      'คำนวณมวลพร่อง (Mass Defect) และพลังงานยึดเหนี่ยวต่อนิวคลีออน',
      'ดุลสมการนิวเคลียร์และคำนวณกัมมันตภาพ/ปริมาณสารจากครึ่งชีวิต',
      'จำแนกอนุภาคมูลฐานในแบบจำลองมาตรฐาน (ควาร์ก เลปตอน โบซอน)'
    ],
    keyContent: `
### 1. เสถียรภาพนิวเคลียสและพลังงานยึดเหนี่ยว
- **มวลพร่อง ($\\Delta m$):** มวลรวมของโปรตอน+นิวตรอนอิสระ มากกว่า มวลนิวเคลียสจริง ส่วนต่างเปลี่ยนเป็น **พลังงานยึดเหนี่ยว** $E_B = \\Delta m c^2$ (1 u $\\approx 931.5\\text{ MeV}$)

### 2. กฎการสลายตัวกัมมันตรังสี
$N = N_0 e^{-\\lambda t} = N_0 \\left(\\frac{1}{2}\\right)^{t/T_{1/2}}$ โดย $\\lambda = \\frac{\\ln 2}{T_{1/2}} \\approx \\frac{0.693}{T_{1/2}}$ และกัมมันตภาพ $A = \\lambda N$

### 3. แบบจำลองมาตรฐาน (Standard Model)
- **ควาร์ก (Quarks):** 6 ชนิด (u, d, c, s, t, b) — โปรตอน = $uud$, นิวตรอน = $udd$
- **เลปตอน (Leptons):** อิเล็กตรอน, มิวออน, ทาว และนิวทริโน
- **โบซอนสื่อแรง:** โฟตอน (แม่เหล็กไฟฟ้า), กลูออน (นิวเคลียร์เข้ม), W/Z (นิวเคลียร์อ่อน), ฮิกส์โบซอน (ให้มวล)
    `,
    vocabulary: [
      { term: 'Binding Energy', english: 'พลังงานยึดเหนี่ยว', definition: 'พลังงานที่ต้องใช้เพื่อแยกนิวเคลียสออกเป็นโปรตอนและนิวตรอนอิสระ' }
    ],
    formulas: [
      { name: 'สมมูลมวล-พลังงานระดับอะตอม', latex: 'E = \\Delta m \\times 931.5\\text{ MeV}', note: 'เมื่อ Δm มีหน่วยเป็น u (atomic mass unit)' },
      { name: 'ค่าคงตัวการสลายตัวและครึ่งชีวิต', latex: '\\lambda = \\frac{0.693}{T_{1/2}}, \\quad A = \\lambda N', note: 'หน่วยกัมมันตภาพ A คือ เบ็กเคอเรล (Bq)' }
    ],
    variables: [],
    applications: [{ title: 'เครื่องเร่งอนุภาค LHC (CERN) และเวชศาสตร์นิวเคลียร์ (PET Scan)', description: 'ใช้ปฏิอนุภาคโพซิตรอนในการตรวจวินิจฉัยมะเร็งและสมอง' }],
    examTips: ['จำองค์ประกอบควาร์ก: **โปรตอน = uud** ($+2/3 + 2/3 - 1/3 = +1$), **นิวตรอน = udd** ($+2/3 - 1/3 - 1/3 = 0$)'],
    references: [
      { title: 'Project 14 สสวท. ฟิสิกส์ ม.6 เล่ม 6', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  },

  // ---------- โลก ดาราศาสตร์ และอวกาศ ม.6 (เพิ่มเติม) ----------
  {
    id: 'earth-m6-01', grade: 'm6', track: 'elective', bookNumber: 5,
    subject: 'earth-space', subjectName: 'โลก ดาราศาสตร์ และอวกาศ', semester: 1, chapterNumber: 1,
    title: 'ทรงกลมฟ้าและตำแหน่งดาว',
    titleEn: 'Celestial Sphere and Star Positions',
    readTime: '14 นาที',
    shortDesc: 'ระบบพิกัดขอบฟ้า (มุมทิศ-มุมเงย) ระบบพิกัดศูนย์สูตร (RA-Dec) และเส้นทางการขึ้นตกของดวงอาทิตย์',
    tags: ['ทรงกลมฟ้า', 'มุมทิศ', 'มุมเงย', 'RA-Dec', 'ม.6'],
    bannerGradient: 'from-indigo-700 via-slate-800 to-blue-900',
    overview: 'เรียนรู้วิธีระบุตำแหน่งวัตถุท้องฟ้าด้วยระบบพิกัดขอบฟ้า (Azimuth-Altitude) และระบบพิกัดศูนย์สูตรฟ้า (Right Ascension-Declination) รวมถึงการสังเกตดาวเหนือและเส้นทางการขึ้น-ตกของดวงอาทิตย์ตามฤดูกาล',
    objectives: [
      'ระบุตำแหน่งดาวด้วยมุมทิศ (Azimuth) และมุมเงย (Altitude)',
      'เชื่อมโยงมุมเงยของดาวเหนือกับละติจูดของผู้สังเกตในซีกโลกเหนือ',
      'อธิบายจุดวิษุวัตและอายันที่กำหนดฤดูกาลบนโลก'
    ],
    keyContent: `
### 1. ระบบพิกัดขอบฟ้า (Horizon System)
- **มุมทิศ (Azimuth, $A$):** วัดตามแนวขอบฟ้าจาก **ทิศเหนือ ($0^\\circ$) → ตะวันออก ($90^\\circ$) → ใต้ ($180^\\circ$) → ตะวันตก ($270^\\circ$)**
- **มุมเงย (Altitude, $h$):** วัดจากเส้นขอบฟ้าขึ้นไปหาดาว ($0^\\circ$ ถึง $90^\\circ$ ที่จุดเหนือศีรษะ Zenith)

### 2. ดาวเหนือ (Polaris) กับละติจูด
ในซีกโลกเหนือ **มุมเงยของดาวเหนือ $\\approx$ ละติจูดของผู้สังเกต** (เช่น กรุงเทพฯ ละติจูด ~13.7° N จะเห็นดาวเหนือสูงจากขอบฟ้าทิศเหนือ ~13.7°)
    `,
    vocabulary: [
      { term: 'Zenith', english: 'จุดเหนือศีรษะ', definition: 'จุดบนทรงกลมฟ้าที่อยู่ตรงศีรษะของผู้สังเกตพอดี มีมุมเงย 90°' },
      { term: 'Ecliptic', english: 'สุริยวิถี', definition: 'เส้นทางปรากฏของดวงอาทิตย์บนทรงกลมฟ้าตลอด 1 ปี เอียงทำมุม 23.5° กับเส้นศูนย์สูตรฟ้า' }
    ],
    formulas: [
      { name: 'ความสัมพันธ์ดาวเหนือกับละติจูด', latex: 'h_{\\text{Polaris}} \\approx \\phi', note: 'φ คือละติจูดในซีกโลกเหนือ' }
    ],
    variables: [],
    applications: [{ title: 'การตั้งกล้องโทรทรรศน์ระบบศูนย์สูตร (Equatorial Mount)', description: 'ปรับแกนหมุนให้ชี้ไปที่ขั้วฟ้าเหนือตามละติจูดเพื่อติดตามดาวได้ด้วยแกนเดียว' }],
    examTips: ['จำมุมทิศง่ายๆ: **N = 0°**, **E = 90°**, **S = 180°**, **W = 270°** (เวียนขวาตามเข็มนาฬิกา)'],
    references: [
      { title: 'Project 14 สสวท. โลก ดาราศาสตร์ฯ ม.6 เล่ม 5', url: 'https://proj14.ipst.ac.th/', organization: 'สสวท.' },
      { title: 'คลังความรู้ SciMath สสวท.', url: 'https://www.scimath.org/', organization: 'สสวท.' }
    ]
  }
];

if (typeof window !== 'undefined') {
  window.M6_ELECTIVE_LESSONS = m6ElectiveLessons;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = m6ElectiveLessons;
}

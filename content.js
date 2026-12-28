/* =========================================================
   YOUR CONTENT: edit the text between the quotes '...'
   Keep the commas and brackets. Save, then refresh the page.

   3 LANGUAGES: write each text 3 times:
     { en: 'English', th: 'ภาษาไทย', zh: '中文' }
   If th or zh is empty ('') the English text is shown instead.
   Links, pictures and true/false stay plain (one value only).

   An empty value ('') or an empty list hides that part of the page.
   Fill it in and it shows up again by itself.
   ========================================================= */
window.PORTFOLIO = {
  defaultLang: 'en',                    // Language shown first: 'en', 'th' or 'zh'
  languages: ['en', 'zh'],               // Languages in the dropdown. Add 'th' to bring Thai back (its text stays below).

  // ---------- Words used by the page itself (menus, buttons, headings) ----------
  // {p} and {s} are replaced by the number of projects and skills.
  ui: {
    en: {
      pageTitle: 'Portfolio', subtitle: 'Software Engineer',
      home: 'Home', projects: 'Projects', skills: 'Skills', experience: 'Experience', contact: 'Contact',
      contactMe: 'Contact me', resume: 'Download Resume',
      counts: '{p} Projects · {s} Skills', countsSkillsOnly: '{s} Skills',
      pinned: 'Pinned', demo: 'Demo', code: 'Code', details: 'Details',
      searchPlaceholder: 'Search projects', emptySearch: 'No matching projects.',
      latestUpdates: 'Latest updates', updateWord: 'Update', topSkills: 'Top skills', findMeOn: 'Find me on',
      prevPicture: 'Previous picture', nextPicture: 'Next picture', pictureViewer: 'Pictures',
      copy: 'Copy', copied: 'Copied', wechatQr: 'WeChat QR code',
      education: 'Education', countsA: '{a} Activities', countsAOne: '{a} Activity',
      coverPlaceholder: 'COVER PLACEHOLDER', avatarPlaceholder: 'AVATAR', imagePlaceholder: 'PROJECT IMAGE PLACEHOLDER',
      footer: '',                       // Line at the bottom of the page ('' = no line)
      github: 'GitHub', email: 'Email', linkedin: 'LinkedIn', wechat: 'WeChat', facebook: 'Facebook',
    },
    th: {
      pageTitle: 'พอร์ตโฟลิโอ', subtitle: 'Software Engineer',
      home: 'หน้าแรก', projects: 'ผลงาน', skills: 'ทักษะ', experience: 'ประสบการณ์', contact: 'ติดต่อ',
      contactMe: 'ติดต่อฉัน', resume: 'ดาวน์โหลดเรซูเม่',
      counts: '{p} ผลงาน · {s} ทักษะ', countsSkillsOnly: '{s} ทักษะ',
      pinned: 'ปักหมุด', demo: 'ทดลองใช้', code: 'โค้ด', details: 'รายละเอียด',
      searchPlaceholder: 'ค้นหาผลงาน', emptySearch: 'ไม่พบผลงานที่ตรงกัน',
      latestUpdates: 'อัปเดตล่าสุด', updateWord: 'อัปเดต', topSkills: 'ทักษะเด่น', findMeOn: 'ติดตามฉันได้ที่',
      prevPicture: 'รูปก่อนหน้า', nextPicture: 'รูปถัดไป', pictureViewer: 'ดูรูปภาพ',
      copy: 'คัดลอก', copied: 'คัดลอกแล้ว', wechatQr: 'คิวอาร์โค้ด WeChat',
      education: 'การศึกษา', countsA: '{a} กิจกรรม', countsAOne: '{a} กิจกรรม',
      coverPlaceholder: 'ภาพปกตัวอย่าง', avatarPlaceholder: 'รูปโปรไฟล์', imagePlaceholder: 'ภาพผลงานตัวอย่าง',
      footer: '',
      github: 'GitHub', email: 'อีเมล', linkedin: 'LinkedIn', wechat: 'WeChat', facebook: 'Facebook',
    },
    zh: {
      pageTitle: '作品集', subtitle: '软件工程师',
      home: '首页', projects: '项目', skills: '技能', experience: '经历', contact: '联系',
      contactMe: '联系我', resume: '下载简历',
      counts: '{p} 个项目 · {s} 项技能', countsSkillsOnly: '{s} 项技能',
      pinned: '置顶', demo: '演示', code: '代码', details: '详情',
      searchPlaceholder: '搜索项目', emptySearch: '没有匹配的项目。',
      latestUpdates: '最新动态', updateWord: '动态', topSkills: '主要技能', findMeOn: '在这里找到我',
      prevPicture: '上一张', nextPicture: '下一张', pictureViewer: '图片浏览',
      copy: '复制', copied: '已复制', wechatQr: '微信二维码',
      education: '教育背景', countsA: '{a} 项活动', countsAOne: '{a} 项活动',
      coverPlaceholder: '封面占位图', avatarPlaceholder: '头像', imagePlaceholder: '项目图片占位',
      footer: '',
      github: 'GitHub', email: '邮箱', linkedin: 'LinkedIn', wechat: '微信', facebook: 'Facebook',
    },
  },

  // ---------- About you ----------
  name: { en: 'CHITTAPON SRIJAMPA' },   // Your name, shown everywhere (add th/zh to show it differently per language)
  handle: '@ShinlaDev',               // Short username shown under your name
  initials: '',                         // Letters in the top-left logo (empty = made from the English name)
  bio: {                                // One or two sentences about you
    en: 'B.Sc. graduate in Learning Innovation and Information Technology. I build apps, games and VR media, and automate work with AI.',
    th: 'วิทยาศาสตรบัณฑิต สาขานวัตกรรมการเรียนรู้และเทคโนโลยีสารสนเทศ สร้างแอป เกม และสื่อ VR และใช้ AI ทำงานอัตโนมัติ',
    zh: '学习创新与信息技术专业理学学士。开发应用、游戏和 VR 内容，并用 AI 实现工作自动化。',
  },
  location: { en: 'Ramintra, Bangkok, Thailand', th: 'รามอินทรา กรุงเทพฯ', zh: '泰国曼谷 Ramintra' }, // City or country
  link: {                               // A link under your bio (url '#contact' opens the Contact tab). Empty label = hidden
    label: { en: '', th: '', zh: '' },  // e.g. { en: 'My blog', th: 'บล็อกของฉัน', zh: '我的博客' }
    url: '',                            // e.g. 'https://example.com'
  },
  joined: { en: '', th: '', zh: '' },   // Small "joined" text, e.g. { en: 'Joined Jan 2027' }. Empty = hidden
  avatar: 'images/avatar.webp',          // Your photo, e.g. 'images/avatar.webp' (empty = grey circle)
  banner: 'images/cover-8bit-1.webp',    // Wide cover picture, about 3:1 (empty = coloured box)
  resumeUrl: '',                        // Link of the "Download Resume" button, e.g. 'images/resume.pdf' (empty = no button)

  // ---------- Status card ("Open to full-time work") ----------
  openTo: {
    show: true,                         // false = hide this card
    title: { en: 'Open to full-time work', th: 'พร้อมรับงานประจำ', zh: '寻求全职工作' }, // Card heading
    text: {                             // One line under the heading
      en: 'Looking for a Software Engineer role. Also interested in 3D/VR, game development and cyber security.',
      th: 'มองหางานตำแหน่ง Software Engineer และสนใจงาน 3D/VR การสร้างเกม และความปลอดภัยไซเบอร์',
      zh: '寻找软件工程师职位，也对 3D/VR、游戏开发和网络安全感兴趣。',
    },
  },

  // ---------- Skills (Skills tab + "Top skills" card) ----------
  skills: [
    // The first ones (topSkillsCount) also appear in the "Top skills" card
    { en: 'Python' },
    { en: 'C#' },
    { en: 'JavaScript' },
    { en: 'Unity', th: 'Unity' },
    { en: 'AI automation', th: 'ระบบอัตโนมัติด้วย AI', zh: 'AI 自动化' },
    { en: 'C++' },
    { en: 'HTML' },
    { en: 'CSS' },
    { en: 'SQL' },
    { en: 'Game development', th: 'การสร้างเกม', zh: '游戏开发' },
    { en: 'VR media', th: 'สื่อ VR', zh: 'VR 内容制作' },
    { en: 'GitHub' },
    { en: 'VS Code' },
    { en: 'AI tools (ChatGPT, Claude)', th: 'เครื่องมือ AI (ChatGPT, Claude)', zh: 'AI 工具（ChatGPT、Claude）' },
    { en: 'Programming logic', th: 'ตรรกะการเขียนโปรแกรม', zh: '编程逻辑' },
    { en: 'Problem solving', th: 'การแก้ปัญหา', zh: '解决问题' },
  ],
  topSkillsCount: 5,                    // How many skills the "Top skills" card shows
  skillsIntro: { en: 'Languages, tools and strengths I use.', th: 'ภาษาโปรแกรม เครื่องมือ และจุดแข็งที่ใช้ทำงาน', zh: '我使用的编程语言、工具和能力。' }, // Text at the top of the Skills tab

  // ---------- Projects, newest first. Copy one { ... }, block to add another ----------
  // A project with an empty title is hidden. With no projects, the Projects tab is hidden too.
  projects: [
    {
      title: { en: 'CCT Mate: campus life guide for international students', th: 'CCT Mate คู่มือชีวิตในรั้วมหาวิทยาลัยสำหรับนักศึกษาต่างชาติ', zh: 'CCT Mate：国际学生校园生活助手小程序' },
      text: {
        en: 'A WeChat Mini Program that helps international students who cannot read Chinese with daily campus life: step-by-step photo guides (canteen and Alipay, food delivery, parcels, DiDi, laundry, bank account, health insurance), a campus map with 36 places, Chinese phrases with pinyin, and emergency numbers. Works in 6 languages. Built with WeChat Mini Program (WXML, WXSS, JavaScript), WeChat DevTools, Git/GitHub and Claude. I am the project lead and developer in a team of 3.',
        th: 'มินิโปรแกรมบน WeChat ที่ช่วยให้นักศึกษาต่างชาติที่อ่านภาษาจีนไม่ออกใช้ชีวิตในมหาวิทยาลัยได้สะดวกขึ้น\nมีคู่มือแบบภาพทีละขั้นตอน เช่น สั่งอาหารโรงอาหารและจ่ายผ่าน Alipay, สั่งอาหารเดลิเวอรี, รับพัสดุ, เรียก DiDi, ซักผ้า, เปิดบัญชีธนาคาร และประกันสุขภาพ\nมีแผนที่มหาวิทยาลัย 36 จุด วลีภาษาจีนพร้อมพินอิน และเบอร์ฉุกเฉิน รองรับ 6 ภาษา\nสร้างด้วย WeChat Mini Program (WXML, WXSS, JavaScript), WeChat DevTools, Git/GitHub และ Claude รับบทหัวหน้าโปรเจกต์และนักพัฒนาในทีม 3 คน',
        zh: '微信小程序，帮助看不懂中文的国际学生解决校园日常生活问题：图文分步指南（食堂点餐与支付宝付款、外卖、取快递、滴滴打车、洗衣、开银行账户、医疗保险）、含 36 个地点的校园地图、带拼音的中文常用语和紧急电话。支持 6 种语言。使用微信小程序（WXML、WXSS、JavaScript）、微信开发者工具、Git/GitHub 和 Claude 开发。我是 3 人团队的项目负责人兼开发者。',
      },
      date: { en: 'In development · private repo', th: 'อยู่ระหว่างพัฒนา · โค้ดไม่เปิดสาธารณะ', zh: '开发中 · 代码未公开' },
      image: 'images/cct-mate-1.webp',
      pinned: true,
      demo: '',                         // Link to try it ('' = hide the Demo link)
      code: '',                         // Private repo, so no link ('' = hide the Code link)
      details: '',                      // Link to more details ('' = hide the Details link)
    },
    {
      title: { en: 'Virtual Reality Technology Innovation for Learning Thai Traditional Architecture', th: 'นวัตกรรมเทคโนโลยีความเป็นจริงเสมือนการเรียนรู้สถาปัตยกรรมบ้านเรือนไทย', zh: '泰式传统民居建筑虚拟现实学习创新' },
      text: {
        en: 'A VR app for Meta Quest that teaches the architecture of traditional Thai houses. Learners take a model house apart and put it back together, practise four woodworking steps with a saw, chisel and hammer, work a traditional window latch, and point at parts of the house to see their names. A Hanuman guide explains with an AI voice, in Thai and English. Built with Unity, C#, Meta XR SDK and Blender. In a team of 3, I made the 3D models and did the Unity work. Silver medal, RMUTT Innovation and Invention Awards 2026.',
        th: 'สื่อ VR บน Meta Quest สำหรับเรียนรู้สถาปัตยกรรมบ้านเรือนไทย\nผู้เรียนถอดและประกอบแบบจำลองบ้าน ฝึกงานไม้ 4 ขั้นด้วยเลื่อย สิ่ว และค้อน ลองใช้กลอนหน้าต่างแบบไทย และชี้ชิ้นส่วนเพื่อดูชื่อ\nมีหนุมานนำชมด้วยเสียง AI ใช้ได้ทั้งภาษาไทยและอังกฤษ\nสร้างด้วย Unity, C#, Meta XR SDK และ Blender ทำโมเดล 3 มิติและทำ Unity ในทีม 3 คน\nได้เหรียญเงิน RMUTT Innovation and Invention Awards 2026',
        zh: '一款运行于 Meta Quest 的虚拟现实应用，用于学习泰式传统民居建筑。学习者可以拆解并组装房屋模型，使用锯子、凿子和锤子练习四个木工步骤，操作传统窗闩，并指向房屋构件查看名称。哈努曼向导以 AI 语音讲解，支持泰语和英语。使用 Unity、C#、Meta XR SDK 和 Blender 开发。团队共 3 人，我负责 3D 模型制作和 Unity 开发。荣获 RMUTT 创新发明奖 2026 银奖。',
      },
      date: { en: 'Completed · Graduation project', th: 'เสร็จแล้ว · โปรเจกต์จบการศึกษา', zh: '已完成 · 毕业设计' },
      images: ['images/thaihouse-vr-1.webp', 'images/thaihouse-vr-2.webp', 'images/thaihouse-vr-3.webp', 'images/thaihouse-vr-4.webp', 'images/thaihouse-vr-5.webp'],   // Picture grid, as on activities
      pinned: false,
      demo: '',
      code: '',
      details: '#award-rmutt-2026',     // Opens the Experience tab at the activity with this id
    },
    {
      title: { en: 'Hanzi lookup: Chinese character dictionary', th: 'Hanzi lookup เว็บค้นวิธีเขียนตัวอักษรจีน', zh: 'Hanzi lookup：汉字查询网站' },
      text: {
        en: 'A website for looking up how to write Chinese characters: type pinyin (even whole sentences), then see stroke-order animation and writing practice, readings, meanings and example sentences. The interface is in Thai, English, Russian and French. A static site with no server and no framework, built by me.',
        th: 'เว็บค้นวิธีเขียนตัวอักษรจีน พิมพ์พินอินแล้วดูลำดับขีดแบบเคลื่อนไหวและฝึกเขียนได้\nมีคำอ่าน ความหมาย และประโยคตัวอย่าง\nหน้าเว็บมี 4 ภาษา คือ ไทย อังกฤษ รัสเซีย ฝรั่งเศส สร้างเองทั้งหมด ไม่ใช้เซิร์ฟเวอร์และเฟรมเวิร์ก',
        zh: '汉字书写查询网站：输入拼音（也可输入整句），即可查看笔顺动画、书写练习、读音、释义和例句。界面支持泰语、英语、俄语和法语。纯静态网站，无服务器、无框架，由我独立开发。',
      },
      date: { en: 'Live · open source', th: 'เปิดใช้งานแล้ว · โค้ดเปิดสาธารณะ', zh: '已上线 · 代码公开' },
      image: 'images/hanzi-lookup-1.webp',
      pinned: false,
      demo: 'https://chittapon4work.github.io/hanzi-lookup/',
      code: 'https://github.com/chittapon4work/hanzi-lookup',
      details: '',
    },
    {
      title: { en: '', th: '', zh: '' },  // Empty template: copy this block to add another project
      text: { en: '', th: '', zh: '' },
      date: { en: '', th: '', zh: '' },
      image: '',
      pinned: false,
      demo: '',
      code: '',
      details: '',
    },
  ],
  // ---------- Education card at the top of the Experience tab. Copy one { ... }, block to add another ----------
  experienceIntro: { en: 'Education and experience.', th: 'การศึกษาและประสบการณ์', zh: '教育背景与经历。' },
  experience: [
    {
      role: {                           // Job title or degree
        en: 'B.Sc. in Learning Innovation and Information Technology',
        th: 'วิทยาศาสตรบัณฑิต สาขานวัตกรรมการเรียนรู้และเทคโนโลยีสารสนเทศ',
        zh: '理学学士 · 学习创新与信息技术',
      },
      place: { en: 'Rajamangala University of Technology Thanyaburi (RMUTT)', th: 'มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี', zh: 'Rajamangala University of Technology Thanyaburi（泰国）' },
      dates: { en: 'Jul 2023 – Present', th: 'ก.ค. 2566 – ปัจจุบัน', zh: '2023年7月 – 至今' },  // Years, e.g. { en: '2021 – 2025' } (empty = hidden)
      text: {                           // What you learned or did
        en: 'Foundation in programming logic, Python, C#, C++, HTML, CSS, JavaScript and SQL, plus game making, VR media and AI automation.',
        th: 'พื้นฐานตรรกะการเขียนโปรแกรม Python, C#, C++, HTML, CSS, JavaScript และ SQL รวมถึงการสร้างเกม สื่อ VR และระบบอัตโนมัติด้วย AI',
        zh: '掌握编程逻辑及 Python、C#、C++、HTML、CSS、JavaScript、SQL 基础，并具备游戏制作、VR 内容和 AI 自动化经验。',
      },
    },
  ],

  // ---------- Activities during my studies, newest first (shown in the Experience tab) ----------
  // Copy one { ... }, block to add another. An activity with an empty title is hidden.
  // Pictures: put the files in images/activities/ and list them in `images` (any number; with 5 or more the card
  // shows the first 5, and a "+N" on the fifth counts the rest).
  activities: [
    {
      title: {"en": "Bronze Medal and Second Prize, 2026 BRICS Skills Competition (International Final)", "th": "เหรียญทองแดงและรางวัล Second Prize การแข่งขัน 2026 BRICS Skills Competition (รอบชิงชนะเลิศนานาชาติ)", "zh": "2026金砖国家职业技能大赛国际总决赛 铜牌、二等奖"},
      date: {"en": "26–28 Dec 2026", "th": "26–28 ธ.ค. 2569", "zh": "2026年12月26–28日"},
      sortDate: "2026-12",
      place: {"en": "Beijing Polytechnic University, Beijing", "th": "Beijing Polytechnic University กรุงปักกิ่ง", "zh": "北京科技职业大学（北京）"},
      role: {"en": "Module 1 (IT and AI test) and Module 3 (data annotation)", "th": "ทำ Module 1 (ข้อสอบไอทีและ AI) และ Module 3 (การกำกับป้ายข้อมูล)", "zh": "负责模块一（信息技术与AI理论）和模块三（数据标注）"},
      text: {"en": "Competed in a team of three for Caofeidian College of Technology in BRICS-FS-67, IT Application Innovation & AI Cross-Border Multilingual Cultural Applications. The six-hour contest covered an IT and AI test, Chinese paper-cut images with descriptions, Chinese and English image captions with data annotation for AI training, and AI image generation.", "th": "แข่งเป็นทีม 3 คนในนาม Caofeidian College of Technology รายการ BRICS-FS-67 IT Application Innovation & AI Cross-Border Multilingual Cultural Applications ใช้เวลาแข่ง 6 ชั่วโมง มีข้อสอบไอทีและ AI ภาพตัดกระดาษจีนพร้อมคำอธิบาย การเขียนบรรยายภาพภาษาจีนและอังกฤษพร้อมกำกับป้ายข้อมูลเพื่อสอน AI และการสร้างภาพด้วย AI", "zh": "以三人团队代表曹妃甸职业技术学院参加 BRICS-FS-67 信创与AI跨境多语种文化应用赛项。比赛时长六小时，内容包括信息技术与AI知识测试、中国剪纸图像及描述、中英文图像描述与AI训练数据标注，以及AI图像生成。"},
      images: ["images/activities/brics-2026-1.webp", "images/activities/brics-2026-2.webp", "images/activities/brics-2026-stage.webp", "images/activities/brics-2026-team.webp", "images/activities/brics-2026-group.webp"],
      links: [],
      tags: [{"en": "Award", "th": "รางวัล", "zh": "获奖"}, {"en": "AI", "th": "AI", "zh": "人工智能"}, {"en": "Teamwork", "th": "ทำงานเป็นทีม", "zh": "团队合作"}],
    },
    {
      title: {"en": "Internship in China: Caofeidian College of Technology", "th": "ฝึกประสบการณ์วิชาชีพที่จีน Caofeidian College of Technology", "zh": "赴中国实习：曹妃甸职业技术学院"},
      date: {"en": "9 Nov 2026 – 8 Jan 2027", "th": "9 พ.ย. 2569 – 8 ม.ค. 2570", "zh": "2026年11月9日 – 2027年1月8日"},
      sortDate: "2026-11",
      place: {"en": "China", "th": "ประเทศจีน", "zh": "中国"},
      role: {"en": "Intern student", "th": "นักศึกษาฝึกงาน", "zh": "实习生"},
      text: {"en": "Selected as one of 5 students for an overseas professional internship, funded by the Faculty of Technical Education and RMUTT.", "th": "ได้รับคัดเลือกเป็น 1 ใน 5 นักศึกษาไปฝึกประสบการณ์วิชาชีพต่างประเทศ โดยได้รับทุนจากคณะครุศาสตร์อุตสาหกรรมและ มทร.ธัญบุรี", "zh": "入选赴海外专业实习的5名学生之一，由技术教育学院和 RMUTT 资助。"},
      images: ["images/activities/china-internship-1.webp", "images/activities/china-internship-2.webp"],
      links: [{"label": {"en": "View original post", "th": "ดูโพสต์ต้นฉบับ", "zh": "查看原帖"}, "url": "https://www.facebook.com/share/1A7LNtZxum/"}],
      tags: [{"en": "Internship", "th": "ฝึกงาน", "zh": "实习"}, {"en": "Study abroad", "th": "ต่างประเทศ", "zh": "海外交流"}],
    },
    {
      title: {"en": "Programme roadshow at Wat Khian Khet School", "th": "Roadshow แนะนำหลักสูตร ณ โรงเรียนวัดเขียนเขต", "zh": "专业宣讲活动：Wat Khian Khet 学校"},
      date: {"en": "9–10 Sep 2026", "th": "9–10 ก.ย. 2569", "zh": "2026年9月9–10日"},
      sortDate: "2026-09",
      place: {"en": "Wat Khian Khet School", "th": "โรงเรียนวัดเขียนเขต", "zh": "Wat Khian Khet 学校（泰国）"},
      role: {"en": "Staff, assisting lecturers", "th": "สตาฟช่วยอาจารย์", "zh": "工作人员（协助老师）"},
      text: {"en": "A two-day roadshow introducing our Learning Innovation and IT programme to school students.", "th": "กิจกรรมแนะนำหลักสูตรนวัตกรรมการเรียนรู้และเทคโนโลยีสารสนเทศให้นักเรียน เป็นเวลา 2 วัน", "zh": "为期两天的宣讲活动，向中学生介绍学习创新与信息技术专业。"},
      images: ["images/activities/roadshow-1.webp", "images/activities/roadshow-2.webp", "images/activities/roadshow-3.webp"],
      links: [{"label": {"en": "View original post", "th": "ดูโพสต์ต้นฉบับ", "zh": "查看原帖"}, "url": "https://www.facebook.com/share/p/18xhsgpU1B/"}],
      tags: [{"en": "Outreach", "th": "ประชาสัมพันธ์", "zh": "招生宣传"}, {"en": "VR", "th": "VR", "zh": "虚拟现实"}],
    },
    {
      id: "award-rmutt-2026",
      title: {"en": "Silver Medal, RMUTT Innovation and Invention Awards 2026", "th": "เหรียญเงิน RMUTT Innovation and Invention Awards 2026", "zh": "RMUTT 创新发明奖 2026 银奖"},
      date: {"en": "9–10 Jul 2026", "th": "9–10 ก.ค. 2569", "zh": "2026年7月9–10日"},
      sortDate: "2026-07",
      place: {"en": "RMUTT", "th": "มทร.ธัญบุรี", "zh": "RMUTT（泰国）"},
      role: {"en": "Development team lead (team of 3)", "th": "หัวหน้าทีมพัฒนา (ทีม 3 คน)", "zh": "开发组长（3人团队）"},
      text: {"en": "Won a silver medal for “Virtual Reality Technology Innovation for Learning Thai Traditional Architecture”.", "th": "ได้รับรางวัลระดับเหรียญเงินจากผลงาน “นวัตกรรมเทคโนโลยีความเป็นจริงเสมือนการเรียนรู้สถาปัตยกรรมบ้านเรือนไทย”", "zh": "作品《泰式传统民居建筑虚拟现实学习创新》荣获银奖。"},
      images: ["images/activities/innovation-awards-1.webp"],
      links: [{"label": {"en": "View original post", "th": "ดูโพสต์ต้นฉบับ", "zh": "查看原帖"}, "url": "https://www.facebook.com/share/1NMHudwGWH/"}],
      tags: [{"en": "Award", "th": "รางวัล", "zh": "获奖"}, {"en": "VR", "th": "VR", "zh": "虚拟现实"}, {"en": "Teamwork", "th": "ทำงานเป็นทีม", "zh": "团队合作"}],
    },
    {
      title: {"en": "Game Dev Bootcamp: making learning games", "th": "อบรม Game Dev Bootcamp พัฒนาแอปพลิเคชันเกมเพื่อการเรียนรู้", "zh": "游戏开发训练营：教育游戏应用开发"},
      date: {"en": "25–26 Mar 2026", "th": "25–26 มี.ค. 2569", "zh": "2026年3月25–26日"},
      sortDate: "2026-03",
      place: {"en": "RMUTT", "th": "มทร.ธัญบุรี", "zh": "RMUTT（泰国）"},
      role: {"en": "Trainee / participant", "th": "ผู้เข้ารับการอบรม", "zh": "学员"},
      text: {"en": "A two-day hands-on workshop on developing game applications for learning, held to prepare students for professional internships.", "th": "อบรมเชิงปฏิบัติการ 2 วัน เรื่องการพัฒนาแอปพลิเคชันเกมเพื่อการเรียนรู้ เพื่อเตรียมความพร้อมก่อนฝึกประสบการณ์วิชาชีพ", "zh": "为期两天的实践工作坊，学习开发教育类游戏应用，为专业实习做准备。"},
      images: ["images/activities/gamedev-bootcamp-1.webp", "images/activities/gamedev-bootcamp-2.webp", "images/activities/gamedev-bootcamp-3.webp"],
      links: [{"label": {"en": "View original post", "th": "ดูโพสต์ต้นฉบับ", "zh": "查看原帖"}, "url": "https://www.facebook.com/share/p/1FjhsJUxHW/"}],
      tags: [{"en": "Workshop", "th": "อบรมเชิงปฏิบัติการ", "zh": "工作坊"}, {"en": "Game development", "th": "พัฒนาเกม", "zh": "游戏开发"}, {"en": "Unity", "th": "Unity", "zh": "Unity"}],
    },
    {
      title: {"en": "NextGen VR Fun Zone on National Children’s Day", "th": "โซน NextGen VR Fun Zone งานวันเด็กแห่งชาติ", "zh": "儿童节 NextGen VR 体验区"},
      date: {"en": "10 Jan 2026", "th": "10 ม.ค. 2569", "zh": "2026年1月10日"},
      sortDate: "2026-01",
      place: {"en": "NC Regen Sports & Wellness, Lam Luk Ka", "th": "NC Regen Sports & Wellness ลำลูกกา", "zh": "NC Regen Sports & Wellness（泰国 Lam Luk Ka）"},
      role: {"en": "Staff, assisting lecturers", "th": "สตาฟช่วยอาจารย์", "zh": "工作人员（协助老师）"},
      text: {"en": "Joined lecturers and students running a VR zone where children could try virtual-reality learning, at an event organised by N.C. Housing.", "th": "ร่วมกับคณาจารย์และนักศึกษาจัดโซน VR ให้เด็กๆ ได้ลองการเรียนรู้ในโลกเสมือนจริง ในงานที่จัดโดย บมจ. เอ็น.ซี.เฮ้าส์ซิ่ง", "zh": "与师生一起运营 VR 体验区，让孩子们体验虚拟现实学习。活动由 N.C. Housing 公司主办。"},
      images: ["images/activities/childrens-day-vr-1.webp", "images/activities/childrens-day-vr-2.webp", "images/activities/childrens-day-vr-3.webp"],
      links: [{"label": {"en": "View original post", "th": "ดูโพสต์ต้นฉบับ", "zh": "查看原帖"}, "url": "https://www.facebook.com/share/p/1ERunmRAyp/"}],
      tags: [{"en": "Community activity", "th": "กิจกรรมเพื่อชุมชน", "zh": "社区活动"}, {"en": "VR", "th": "VR", "zh": "虚拟现实"}],
    },
    {
      title: {"en": "VR booth at Thailand Inventors’ Day 2026", "th": "บูธ VR งานวันนักประดิษฐ์ 2569", "zh": "2026 泰国发明家日 VR 展位"},
      date: {"en": "5–9 Jan 2026", "th": "5–9 ม.ค. 2569", "zh": "2026年1月5–9日"},
      sortDate: "2026-01",
      place: {"en": "BITEC Bang Na, Bangkok", "th": "ไบเทค บางนา", "zh": "曼谷 BITEC Bang Na 会展中心"},
      role: {"en": "Staff, assisting lecturers with running the booth", "th": "สตาฟช่วยอาจารย์ดูแลบูธ", "zh": "工作人员（协助老师运营展位）"},
      text: {"en": "Our department was invited by the National Research Council of Thailand to exhibit the “Next Gen VR Fun Zone” at booth 012.", "th": "สาขาวิชาได้รับเชิญจากสำนักงานการวิจัยแห่งชาติ (วช.) ให้จัดแสดง “Next Gen VR Fun Zone” ที่บูธ 012", "zh": "本专业应泰国国家研究委员会邀请，在 012 号展位展出 “Next Gen VR Fun Zone”。"},
      images: ["images/activities/inventors-day-1.webp", "images/activities/inventors-day-2.webp", "images/activities/inventors-day-3.webp"],
      links: [{"label": {"en": "View original post", "th": "ดูโพสต์ต้นฉบับ", "zh": "查看原帖"}, "url": "https://www.facebook.com/share/p/1FMkKhDkAW/"}],
      tags: [{"en": "Exhibition", "th": "นิทรรศการ", "zh": "展览"}, {"en": "VR", "th": "VR", "zh": "虚拟现实"}],
    },
    {
      title: {"en": "Top 30, Thailand Design Creator Competition 2024", "th": "Top 30 Thailand Design Creator Competition 2024", "zh": "2024 泰国设计创作者大赛 Top 30"},
      date: {"en": "16–17 Mar 2024", "th": "16–17 มี.ค. 2567", "zh": "2024年3月16–17日"},
      sortDate: "2024-03",
      place: {"en": "Sripatum University, Bangkok", "th": "มหาวิทยาลัยศรีปทุม กรุงเทพฯ", "zh": "曼谷 Sripatum 大学"},
      role: {"en": "Competitor", "th": "ผู้เข้าแข่งขัน", "zh": "参赛者"},
      text: {"en": "Placed in the Top 30 of a graphic design competition themed “Perspective of Certificate”.", "th": "ติด Top 30 การแข่งขันออกแบบกราฟิกดีไซน์ แนวคิด “Perspective of Certificate”", "zh": "在以“Perspective of Certificate”为主题的平面设计比赛中进入前30名。"},
      images: ["images/activities/tdcc-2024-1.webp"],
      links: [{"label": {"en": "View original post", "th": "ดูโพสต์ต้นฉบับ", "zh": "查看原帖"}, "url": "https://www.facebook.com/share/1bXViRoPVj/"}],
      tags: [{"en": "Competition", "th": "การแข่งขัน", "zh": "比赛"}, {"en": "Graphic design", "th": "ออกแบบกราฟิก", "zh": "平面设计"}],
    },
    {
      title: { en: '', th: '', zh: '' },      // Name of the activity, e.g. 'Game Jam 2025'
      date: { en: '', th: '', zh: '' },       // Shown text, e.g. 'Mar 2025' or '2024 – 2025'
      sortDate: '',                           // For the order only, newest first: 'YYYY-MM' or 'YYYY' (empty = keep the order of this list)
      place: { en: '', th: '', zh: '' },      // Organizer or place, e.g. 'RMUTT' (empty = hidden)
      role: { en: '', th: '', zh: '' },       // Your role, e.g. 'Team leader' (empty = hidden)
      text: { en: '', th: '', zh: '' },       // What you did. A new line in the text starts a new line on the page
      images: [],                             // e.g. ['images/activities/game-jam-1.webp', 'images/activities/game-jam-2.webp']
      links: [],                              // e.g. [{ label: { en: 'Certificate', zh: '证书' }, url: 'https://...' }]
      tags: [],                               // e.g. [{ en: 'Competition', th: 'การแข่งขัน', zh: '比赛' }]  (Competition, Volunteer, Workshop, Internship, Club ...)
    },
  ],

  // ---------- "Latest updates" card (the word "Update" is added after the date) ----------
  // An update with an empty title is hidden. With no updates, the card is hidden.
  updates: [
    { title: { en: '', th: '', zh: '' }, date: { en: '', th: '', zh: '' } }, // e.g. title { en: 'Started a new project' }, date { en: 'Dec 2026' }
  ],
  // ---------- Contact channels ("Find me on" card + Contact tab) ----------
  // type: 'github', 'email', 'linkedin', 'wechat' or 'facebook' (picks the icon and name)
  // value: what people see. Empty '' = this channel is hidden.
  // url: full link. Email needs no url (it opens the mail app). WeChat has no link: it gets a Copy button.
  contacts: [
    { type: 'github', value: '@chittapon4work', url: 'https://github.com/chittapon4work' },
    { type: 'email', value: 'chittapon4work@gmail.com' },
    { type: 'linkedin', value: '', url: '' },             // Not given yet: hidden
    { type: 'wechat', value: 'SE-Shinla' },               // Your WeChat ID
    { type: 'facebook', value: 'chittapon.srijampn', url: 'https://www.facebook.com/chittapon.srijampn/' },
  ],
  wechatQr: '',                         // WeChat QR picture, e.g. 'images/wechat-qr.png' (empty = no QR)
  contactIntro: { en: '', th: '', zh: '' }, // Text at the top of the Contact tab (empty = no text)
};

import type { Lang } from '../i18n/ui';

export const profile = {
  name: {
    en: 'Athiwat Wiroonphattanadate',
    th: 'อธิวัฒน์ วิรุฬห์พัฒนเดช',
  },
  title: {
    en: 'Full-stack Developer | Software Engineer',
    th: 'Full-stack Developer | Software Engineer',
  },
  location: {
    en: 'Chiang Mai / Chiang Rai, Thailand',
    th: 'เชียงใหม่ / เชียงราย ประเทศไทย',
  },
  email: 'athiwat.wir@gmail.com',
  phone: '099-268-5988',
  brand: 'Athiwat',
} as const;

export const seo = {
  en: {
    title: 'Athiwat Wiroonphattanadate | Full-stack Developer',
    description:
      'Full-stack Developer specializing in Laravel, PHP, Nuxt.js, Vue.js, business applications, ERP systems, REST API integration, and web development.',
  },
  th: {
    title: 'Athiwat Wiroonphattanadate | Full-stack Developer และ Software Engineer',
    description:
      'นักพัฒนา Full-stack เชี่ยวชาญด้าน Laravel, PHP, Nuxt.js, Vue.js พัฒนา Web Application ระบบบริหารจัดการธุรกิจ ERP และ REST API',
  },
} as const;

export const hero = {
  en: {
    headline: 'Web Applications & Business Systems',
    summary:
      'Portfolio of full-stack work across booking platforms, e-learning, analytics, e-commerce operations and API integrations — built with Laravel, Nuxt.js, Vue.js and MySQL.',
  },
  th: {
    headline: 'เว็บแอปพลิเคชันและระบบธุรกิจ',
    summary:
      'พอร์ตโฟลิโองาน Full-stack ครอบคลุมระบบจอง แพลตฟอร์มเรียนออนไลน์ Analytics งาน E-Commerce และการเชื่อมต่อ API ด้วย Laravel, Nuxt.js, Vue.js และ MySQL',
  },
} as const;

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/Athiwat-show-time',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/athiwat-wir',
  },
] as const;

export const resumes = {
  en: null as string | null,
  th: null as string | null,
} as const;

export const about = {
  en: `I hold a Bachelor of Science in Information Technology from Maejo University. My professional experience began in software testing, where I developed a strong foundation in test case design, functional testing, user acceptance testing, and test automation.

I later expanded into software engineering, developing ERP solutions with Openbravo ERP and building business functions such as accounting, quotations, billing documents, invoicing, and financial reports.

From 2017 to 2026, I worked as a self-employed e-commerce operator and freelance software developer. This experience gave me practical exposure to business operations, order management, digital marketing, customer communication, and the development of custom web applications.

Today, my work focuses on building web applications, business management systems, booking platforms, e-commerce websites, and API integrations using technologies such as Laravel, PHP, Nuxt.js, Vue.js, and MySQL.`,
  th: `ผมสำเร็จการศึกษาระดับปริญญาตรี วิทยาศาสตรบัณฑิต สาขาเทคโนโลยีสารสนเทศ จากมหาวิทยาลัยแม่โจ้ เริ่มต้นประสบการณ์การทำงานด้าน Software Testing ทำให้มีพื้นฐานด้านการออกแบบ Test Case การทดสอบระบบ การตรวจรับระบบร่วมกับผู้ใช้งาน และการพัฒนาระบบทดสอบอัตโนมัติ

ต่อยอดสู่การทำงานด้าน Software Engineering โดยพัฒนาและปรับแต่งระบบ ERP ด้วย Openbravo ERP รวมถึงพัฒนาระบบงานทางธุรกิจ เช่น ระบบบัญชี ใบเสนอราคา ใบวางบิล ใบแจ้งหนี้ และรายงานทางการเงิน

ในช่วงปี 2017–2026 ผมดำเนินธุรกิจ E-Commerce ควบคู่กับการรับงานพัฒนาซอฟต์แวร์อิสระ ทำให้ได้เรียนรู้กระบวนการดำเนินธุรกิจจริง ตั้งแต่การจัดหาสินค้า การขาย การจัดการคำสั่งซื้อ การตลาดออนไลน์ การสื่อสารกับลูกค้า ไปจนถึงการพัฒนาระบบเพื่อสนับสนุนการทำงานภายในธุรกิจ

ปัจจุบันมุ่งเน้นการพัฒนา Web Application ระบบบริหารจัดการธุรกิจ ระบบจองบริการ เว็บไซต์ E-Commerce และการเชื่อมต่อ API โดยใช้เทคโนโลยี เช่น Laravel, PHP, Nuxt.js, Vue.js และ MySQL`,
} as const;

export const expertise = {
  en: [
    {
      title: 'Full-stack Web Development',
      description:
        'Developing web applications with Laravel for backend services and Nuxt.js or Vue.js for frontend applications.',
    },
    {
      title: 'Backend & API Development',
      description:
        'Designing RESTful APIs, application logic, database structures, and third-party integrations.',
    },
    {
      title: 'Business & ERP Systems',
      description:
        'Developing business workflows and ERP functions, including accounting documents, quotations, billing, invoicing, and financial reports.',
    },
    {
      title: 'Booking & E-commerce Systems',
      description:
        'Building booking platforms, order management systems, and e-commerce websites.',
    },
    {
      title: 'Software Quality & Testing',
      description:
        'Experience in test case design, functional testing, UAT, and browser-based test automation.',
    },
    {
      title: 'Server & Deployment',
      description:
        'Working with Linux servers, hosting environments, Cloudflare, DNS, Node.js, and PM2.',
    },
  ],
  th: [
    {
      title: 'Full-stack Web Development',
      description:
        'พัฒนา Web Application โดยใช้ Laravel สำหรับ Backend และ Nuxt.js หรือ Vue.js สำหรับ Frontend',
    },
    {
      title: 'Backend & API Development',
      description:
        'ออกแบบ RESTful API พัฒนาระบบประมวลผล ออกแบบฐานข้อมูล และเชื่อมต่อบริการภายนอก',
    },
    {
      title: 'Business & ERP Systems',
      description:
        'พัฒนาระบบงานธุรกิจและ ERP เช่น ระบบบัญชี ใบเสนอราคา ใบวางบิล ใบแจ้งหนี้ และรายงานทางการเงิน',
    },
    {
      title: 'Booking & E-Commerce Systems',
      description:
        'พัฒนาระบบจองบริการ ระบบจัดการคำสั่งซื้อ และเว็บไซต์ E-Commerce',
    },
    {
      title: 'Software Quality & Testing',
      description:
        'มีประสบการณ์ออกแบบ Test Case ทดสอบระบบ Functional Testing, UAT และระบบทดสอบอัตโนมัติผ่านเว็บเบราว์เซอร์',
    },
    {
      title: 'Server & Deployment',
      description:
        'ดูแลและจัดการ Linux Server, Hosting, Cloudflare, DNS รวมถึง Node.js และ PM2',
    },
  ],
} as const;

export const skills = {
  en: [
    { category: 'Backend', icon: 'server', items: ['PHP', 'Laravel'] },
    {
      category: 'Frontend',
      icon: 'layout',
      items: ['JavaScript', 'Vue.js', 'Nuxt.js', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    { category: 'Database', icon: 'database', items: ['MySQL'] },
    { category: 'CMS', icon: 'globe', items: ['WordPress'] },
    {
      category: 'Infrastructure',
      icon: 'cloud',
      items: ['Linux', 'Cloudflare', 'Server Management', 'Deployment'],
    },
    {
      category: 'Other',
      icon: 'sparkles',
      items: [
        'REST API',
        'API Integration',
        'Git',
        'ERP / Business Systems',
        'AI-Assisted Development',
      ],
    },
  ],
  th: [
    { category: 'Backend', icon: 'server', items: ['PHP', 'Laravel'] },
    {
      category: 'Frontend',
      icon: 'layout',
      items: ['JavaScript', 'Vue.js', 'Nuxt.js', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    { category: 'Database', icon: 'database', items: ['MySQL'] },
    { category: 'CMS', icon: 'globe', items: ['WordPress'] },
    {
      category: 'Infrastructure',
      icon: 'cloud',
      items: ['Linux', 'Cloudflare', 'Server Management', 'Deployment'],
    },
    {
      category: 'อื่นๆ',
      icon: 'sparkles',
      items: [
        'REST API',
        'API Integration',
        'Git',
        'ERP / Business Systems',
        'AI-Assisted Development',
      ],
    },
  ],
} as const;

export type ExperienceRole = {
  title: string;
  bullets: string[];
};

export type ExperienceItem = {
  company: string;
  period: string;
  roles: ExperienceRole[];
};

export const experience: Record<Lang, ExperienceItem[]> = {
  en: [
    {
      company: 'Self-Employed | Freelance',
      period: '2017–Present',
      roles: [
        {
          title: 'Freelance Software Development',
          bullets: [
            'Developed full-stack web applications using Laravel for backend APIs and Nuxt.js for frontend applications.',
            'Designed and implemented RESTful APIs and database structures.',
            'Integrated applications with external services, including payment gateways and third-party APIs.',
            'Developed business management systems, booking systems, and e-commerce websites.',
          ],
        },
        {
          title: 'E-Commerce Business & Operations',
          bullets: [
            'Operated an import business sourcing products from China, covering product procurement, sales, and business operations.',
            'Planned and managed advertising campaigns through Facebook and TikTok.',
            'Developed an internal Order Management System for business operations.',
            'Integrated LINE Messaging API to manage customer communications.',
            'Integrated Thailand Post API to create shipments and track delivery statuses.',
          ],
        },
      ],
    },
    {
      company: 'Aware Corporation Limited (CNX)',
      period: '2013–2017',
      roles: [
        {
          title: 'Software Engineer',
          bullets: [
            'Developed and customized ERP solutions using Openbravo ERP.',
            'Developed business and accounting functions, including quotations, billing documents, and invoices.',
            'Created financial reports, including Profit & Loss reports.',
            'Designed and managed databases for ERP applications.',
            'Analyzed business processes and improved workflows to support organizational operations.',
          ],
        },
        {
          title: 'Software Tester / Test Automation',
          bullets: [
            'Designed and developed a test automation management system using CakePHP.',
            'Built web-based tools for creating, managing, and executing test cases.',
            'Developed user interaction simulations to reproduce data entry and user workflows.',
            'Integrated Selenium WebDriver to automate browser-based testing.',
          ],
        },
      ],
    },
    {
      company: 'Aware Corporation Limited (BKK)',
      period: '2012',
      roles: [
        {
          title: 'Software Tester',
          bullets: [
            'Designed and prepared test cases based on system specifications and requirements.',
            'Performed functional testing to verify system behavior and correctness.',
            'Executed tests, documented results, and reported software defects.',
            'Participated in User Acceptance Testing (UAT) with actual users.',
            'Coordinated with users to collect feedback and confirm system readiness before deployment.',
          ],
        },
      ],
    },
  ],
  th: [
    {
      company: 'Self-Employed | Freelance',
      period: '2017–Present',
      roles: [
        {
          title: 'Freelance Software Development',
          bullets: [
            'พัฒนาระบบ Web Application แบบ Full-stack โดยใช้ Laravel สำหรับ Backend API และ Nuxt.js สำหรับ Frontend',
            'ออกแบบและพัฒนา RESTful API รวมถึงโครงสร้างฐานข้อมูล',
            'เชื่อมต่อระบบกับบริการภายนอก เช่น Payment Gateway และ Third-party API',
            'พัฒนาระบบบริหารจัดการธุรกิจ ระบบจองบริการ และเว็บไซต์ E-Commerce',
          ],
        },
        {
          title: 'E-Commerce Business & Operations',
          bullets: [
            'ดำเนินธุรกิจนำเข้าสินค้าจากประเทศจีน ตั้งแต่การจัดหาสินค้า การขาย และบริหารจัดการธุรกิจ',
            'วางแผนและบริหารแคมเปญโฆษณาผ่าน Facebook และ TikTok',
            'พัฒนาระบบจัดการคำสั่งซื้อ (Order Management System) สำหรับใช้งานภายในธุรกิจ',
            'เชื่อมต่อ LINE Messaging API เพื่อจัดการการสื่อสารกับลูกค้า',
            'เชื่อมต่อ API ของไปรษณีย์ไทย เพื่อสร้างและติดตามสถานะการจัดส่งสินค้า',
          ],
        },
      ],
    },
    {
      company: 'Aware Corporation Limited (CNX)',
      period: '2013–2017',
      roles: [
        {
          title: 'Software Engineer',
          bullets: [
            'พัฒนาและปรับแต่งระบบ ERP ด้วย Openbravo ERP',
            'พัฒนาระบบบัญชี ใบเสนอราคา ใบวางบิล และใบแจ้งหนี้',
            'พัฒนารายงานทางการเงิน เช่น งบกำไรขาดทุน (Profit & Loss)',
            'ออกแบบและจัดการฐานข้อมูลสำหรับระบบ ERP',
            'วิเคราะห์กระบวนการทางธุรกิจและปรับปรุง Workflow ให้รองรับการทำงานขององค์กร',
          ],
        },
        {
          title: 'Software Tester / Test Automation',
          bullets: [
            'ออกแบบและพัฒนาระบบบริหารจัดการการทดสอบอัตโนมัติด้วย CakePHP',
            'พัฒนาเครื่องมือสำหรับสร้าง จัดการ และสั่งรัน Test Case ผ่าน Web Application',
            'พัฒนาระบบจำลองการกรอกข้อมูลและการทำงานของผู้ใช้งาน',
            'เชื่อมต่อ Selenium WebDriver เพื่อทดสอบการทำงานผ่านเว็บเบราว์เซอร์แบบอัตโนมัติ',
          ],
        },
      ],
    },
    {
      company: 'Aware Corporation Limited (BKK)',
      period: '2012',
      roles: [
        {
          title: 'Software Tester',
          bullets: [
            'ออกแบบและจัดทำกรณีทดสอบ (Test Case) ตามข้อกำหนดและความต้องการของระบบ',
            'ทดสอบการทำงานของระบบ (Functional Testing) เพื่อตรวจสอบความถูกต้องและประสิทธิภาพ',
            'ดำเนินการทดสอบ บันทึกผล และรายงานข้อผิดพลาดของซอฟต์แวร์',
            'ทดสอบและตรวจรับระบบร่วมกับผู้ใช้งานจริง (User Acceptance Testing: UAT)',
            'ประสานงานกับผู้ใช้งานเพื่อรวบรวมข้อเสนอแนะและยืนยันความพร้อมก่อนนำระบบไปใช้งาน',
          ],
        },
      ],
    },
  ],
};

export const education = {
  en: {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Maejo University',
    period: '2008–2011',
  },
  th: {
    degree: 'วิทยาศาสตรบัณฑิต สาขาเทคโนโลยีสารสนเทศ',
    school: 'มหาวิทยาลัยแม่โจ้',
    period: 'พ.ศ. 2551–2554',
  },
} as const;

export const services = {
  en: [
    {
      icon: 'monitor',
      title: 'Website Development',
      description:
        'Corporate and marketing websites for business presentation and online presence.',
    },
    {
      icon: 'layers',
      title: 'Web Application Development',
      description:
        'Full-stack web applications tailored to business requirements and workflows.',
    },
    {
      icon: 'code',
      title: 'Backend & API Development',
      description:
        'Backend services, RESTful APIs, application logic and third-party integrations.',
    },
    {
      icon: 'briefcase',
      title: 'Business Management Systems',
      description:
        'Custom systems for operations, workflows, order management and administration.',
    },
    {
      icon: 'database',
      title: 'Database Design',
      description:
        'Database structure planning and implementation for reliable business applications.',
    },
    {
      icon: 'server',
      title: 'Server Management & Deployment',
      description:
        'Linux server management, Cloudflare configuration and application deployment.',
    },
    {
      icon: 'globe',
      title: 'WordPress Development',
      description:
        'Corporate websites and e-commerce sites using WordPress and WooCommerce.',
    },
  ],
  th: [
    {
      icon: 'monitor',
      title: 'พัฒนาเว็บไซต์',
      description:
        'พัฒนาเว็บไซต์องค์กรและเว็บไซต์นำเสนอธุรกิจสำหรับการสื่อสารออนไลน์',
    },
    {
      icon: 'layers',
      title: 'พัฒนา Web Application',
      description:
        'พัฒนาเว็บแอปพลิเคชันแบบ Full-stack ให้เหมาะกับความต้องการและกระบวนการทำงานของธุรกิจ',
    },
    {
      icon: 'code',
      title: 'พัฒนา Backend และ API',
      description:
        'พัฒนาระบบ Backend, RESTful API ตรรกะการทำงานของระบบ และการเชื่อมต่อบริการภายนอก',
    },
    {
      icon: 'briefcase',
      title: 'พัฒนาระบบบริหารจัดการธุรกิจ',
      description:
        'พัฒนาระบบสนับสนุนการดำเนินงาน Workflow การจัดการคำสั่งซื้อ และงานหลังบ้าน',
    },
    {
      icon: 'database',
      title: 'ออกแบบฐานข้อมูล',
      description:
        'วางแผนและออกแบบโครงสร้างฐานข้อมูลเพื่อรองรับระบบธุรกิจอย่างมีประสิทธิภาพ',
    },
    {
      icon: 'server',
      title: 'ดูแล Server และ Deployment',
      description:
        'จัดการ Linux Server ตั้งค่า Cloudflare และนำแอปพลิเคชันขึ้นใช้งาน',
    },
    {
      icon: 'globe',
      title: 'พัฒนาเว็บไซต์ WordPress',
      description:
        'พัฒนาเว็บไซต์องค์กรและเว็บไซต์ E-Commerce ด้วย WordPress และ WooCommerce',
    },
  ],
} as const;

export const aiAssistance = {
  en: {
    eyebrow: 'AI-Assisted Development',
    title: 'How I Use AI in Real Work',
    summary:
      'I use AI as a productivity partner in software development — to move faster, explore options and improve quality — while keeping architecture decisions, business logic and final delivery under human control.',
    items: [
      {
        title: 'Faster Development',
        description:
          'Use AI to draft code, generate boilerplate and accelerate repetitive implementation so more time can focus on business logic and system quality.',
        image: '/images/ai/ai-coding.jpg',
      },
      {
        title: 'Debugging & Problem Solving',
        description:
          'Use AI to analyze errors, compare possible causes and explore fix options faster when troubleshooting backend, frontend or integration issues.',
        image: '/images/ai/ai-debugging.jpg',
      },
      {
        title: 'System Design Support',
        description:
          'Use AI to brainstorm architecture options, API flow ideas and database structure approaches before validating the best fit for the business.',
        image: '/images/ai/ai-architecture.jpg',
      },
      {
        title: 'Docs & Requirements Clarity',
        description:
          'Use AI to refine requirements, summarize workflows and draft clearer technical notes or implementation checklists for smoother delivery.',
        image: '/images/ai/ai-docs.jpg',
      },
    ],
  },
  th: {
    eyebrow: 'AI-Assisted Development',
    title: 'ใช้ AI ช่วยงานพัฒนาอย่างไร',
    summary:
      'ผมใช้ AI เป็นคู่คิดและตัวช่วยเพิ่มประสิทธิภาพในการพัฒนาซอฟต์แวร์ เพื่อทำงานได้เร็วขึ้น สำรวจทางเลือกได้มากขึ้น และยกระดับคุณภาพงาน โดยยังคงตัดสินใจด้านสถาปัตยกรรม Business Logic และการส่งมอบด้วยตัวเอง',
    items: [
      {
        title: 'เร่งการพัฒนาโค้ด',
        description:
          'ใช้ AI ช่วยร่างโค้ด สร้าง boilerplate และลดงานซ้ำซ้อน เพื่อให้โฟกัสกับ Business Logic และคุณภาพของระบบได้มากขึ้น',
        image: '/images/ai/ai-coding.jpg',
      },
      {
        title: 'วิเคราะห์ปัญหาและ Debug',
        description:
          'ใช้ AI ช่วยวิเคราะห์ error สำรวจสาเหตุที่เป็นไปได้ และเปรียบเทียบแนวทางแก้ปัญหา เมื่อเจอประเด็นฝั่ง Backend, Frontend หรือ Integration',
        image: '/images/ai/ai-debugging.jpg',
      },
      {
        title: 'ช่วยคิดออกแบบระบบ',
        description:
          'ใช้ AI เป็นตัวช่วย brainstorm แนวทาง Architecture, API flow และโครงสร้างฐานข้อมูล ก่อนคัดเลือกแนวทางที่เหมาะกับธุรกิจจริง',
        image: '/images/ai/ai-architecture.jpg',
      },
      {
        title: 'จัดระเบียบเอกสารและ Requirement',
        description:
          'ใช้ AI ช่วยสรุปความต้องการ จัดระเบียบ Workflow และร่างบันทึกทางเทคนิคหรือ checklist เพื่อให้การพัฒนาและส่งมอบชัดเจนขึ้น',
        image: '/images/ai/ai-docs.jpg',
      },
    ],
  },
} as const;

export const contact = {
  en: {
    title: 'Contact & Profiles',
    summary:
      'Email, phone, and professional profiles for this portfolio.',
  },
  th: {
    title: 'ติดต่อและโปรไฟล์',
    summary:
      'ช่องทางติดต่อและโปรไฟล์สำหรับพอร์ตโฟลิโอนี้',
  },
} as const;

export function localize<T extends Record<Lang, unknown>>(
  content: T,
  lang: Lang,
): T[Lang] {
  return content[lang];
}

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
    en: 'Chiang San, Chiang Rai, Thailand',
    th: 'อำเภอเชียงแสน จังหวัดเชียงราย ประเทศไทย',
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
    headline: 'Building Web Applications and Business Solutions.',
    summary:
      'I build practical web applications and business systems, combining software development experience with an understanding of business processes.',
  },
  th: {
    headline: 'พัฒนาเว็บแอปพลิเคชันและระบบธุรกิจ จากความต้องการสู่การใช้งานจริง',
    summary:
      'พัฒนาเว็บแอปพลิเคชันและระบบบริหารจัดการธุรกิจ โดยผสานความรู้ด้าน Software Development เข้ากับความเข้าใจกระบวนการทำงานของธุรกิจจริง',
  },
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
    { category: 'Backend', items: ['PHP', 'Laravel'] },
    {
      category: 'Frontend',
      items: ['JavaScript', 'Vue.js', 'Nuxt.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    { category: 'Database', items: ['MySQL', 'MariaDB'] },
    { category: 'CMS & E-commerce', items: ['WordPress', 'WooCommerce'] },
    {
      category: 'API & Integration',
      items: ['REST API', 'API Integration', 'LINE Messaging API'],
    },
    {
      category: 'Server & Infrastructure',
      items: ['Linux', 'Server Management', 'Cloudflare', 'DNS'],
    },
    {
      category: 'Development Tools',
      items: ['Git', 'GitHub', 'Node.js', 'PM2', 'AI-Assisted Development'],
    },
    {
      category: 'Testing',
      items: [
        'Test Case Design',
        'Functional Testing',
        'UAT',
        'Selenium WebDriver',
        'Test Automation',
      ],
    },
    {
      category: 'Digital Marketing',
      items: ['Facebook Ads', 'Meta Ads', 'TikTok Ads', 'LINE Official Account'],
    },
    {
      category: 'Analytics & SEO',
      items: [
        'Google Analytics 4',
        'Google Search Console',
        'Google Tag Manager',
        'SEO',
        'Technical SEO',
        'Google Business Profile',
      ],
    },
  ],
  th: [
    { category: 'Backend', items: ['PHP', 'Laravel'] },
    {
      category: 'Frontend',
      items: ['JavaScript', 'Vue.js', 'Nuxt.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    { category: 'Database', items: ['MySQL', 'MariaDB'] },
    { category: 'CMS & E-Commerce', items: ['WordPress', 'WooCommerce'] },
    {
      category: 'API & Integration',
      items: ['REST API', 'API Integration', 'LINE Messaging API'],
    },
    {
      category: 'Server & Infrastructure',
      items: ['Linux', 'Server Management', 'Cloudflare', 'DNS'],
    },
    {
      category: 'Development Tools',
      items: ['Git', 'GitHub', 'Node.js', 'PM2', 'AI-Assisted Development'],
    },
    {
      category: 'Software Testing',
      items: [
        'Test Case Design',
        'Functional Testing',
        'UAT',
        'Selenium WebDriver',
        'Test Automation',
      ],
    },
    {
      category: 'Digital Marketing',
      items: ['Facebook Ads', 'Meta Ads', 'TikTok Ads', 'LINE Official Account'],
    },
    {
      category: 'Analytics & SEO',
      items: [
        'Google Analytics 4',
        'Google Search Console',
        'Google Tag Manager',
        'SEO',
        'Technical SEO',
        'Google Business Profile',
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
      company: 'Aware Corporation Limited (BKK)',
      period: '2011',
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
    {
      company: 'Aware Corporation Limited (CNX)',
      period: '2012–2017',
      roles: [
        {
          title: 'Software Tester / Test Automation',
          bullets: [
            'Designed and developed a test automation management system using CakePHP.',
            'Built web-based tools for creating, managing, and executing test cases.',
            'Developed user interaction simulations to reproduce data entry and user workflows.',
            'Integrated Selenium WebDriver to automate browser-based testing.',
          ],
        },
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
      ],
    },
    {
      company: 'Self-Employed | Freelance',
      period: '2017–2026',
      roles: [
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
        {
          title: 'Freelance Software Development',
          bullets: [
            'Developed full-stack web applications using Laravel for backend APIs and Nuxt.js for frontend applications.',
            'Designed and implemented RESTful APIs and database structures.',
            'Integrated applications with external services, including payment gateways and third-party APIs.',
            'Developed business management systems, booking systems, and e-commerce websites.',
          ],
        },
      ],
    },
  ],
  th: [
    {
      company: 'Aware Corporation Limited (BKK)',
      period: '2011',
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
    {
      company: 'Aware Corporation Limited (CNX)',
      period: '2012–2017',
      roles: [
        {
          title: 'Software Tester / Test Automation',
          bullets: [
            'ออกแบบและพัฒนาระบบบริหารจัดการการทดสอบอัตโนมัติด้วย CakePHP',
            'พัฒนาเครื่องมือสำหรับสร้าง จัดการ และสั่งรัน Test Case ผ่าน Web Application',
            'พัฒนาระบบจำลองการกรอกข้อมูลและการทำงานของผู้ใช้งาน',
            'เชื่อมต่อ Selenium WebDriver เพื่อทดสอบการทำงานผ่านเว็บเบราว์เซอร์แบบอัตโนมัติ',
          ],
        },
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
      ],
    },
    {
      company: 'Self-Employed | Freelance',
      period: '2017–2026',
      roles: [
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
        {
          title: 'Freelance Software Development',
          bullets: [
            'พัฒนาระบบ Web Application แบบ Full-stack โดยใช้ Laravel สำหรับ Backend API และ Nuxt.js สำหรับ Frontend',
            'ออกแบบและพัฒนา RESTful API รวมถึงโครงสร้างฐานข้อมูล',
            'เชื่อมต่อระบบกับบริการภายนอก เช่น Payment Gateway และ Third-party API',
            'พัฒนาระบบบริหารจัดการธุรกิจ ระบบจองบริการ และเว็บไซต์ E-Commerce',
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
      title: 'Web Application Development',
      description:
        'Development of full-stack web applications tailored to business requirements.',
    },
    {
      title: 'Backend & API Development',
      description:
        'Backend services, RESTful APIs, database design, and third-party integrations.',
    },
    {
      title: 'Business Management Systems',
      description:
        'Custom systems that support business operations, workflows, order management, and administrative processes.',
    },
    {
      title: 'Booking & E-Commerce Development',
      description:
        'Booking platforms, e-commerce websites, and integrations for online business operations.',
    },
    {
      title: 'WordPress Development',
      description:
        'Corporate websites and e-commerce websites using WordPress and WooCommerce.',
    },
    {
      title: 'Server & Deployment Support',
      description:
        'Linux server management, DNS and Cloudflare configuration, and application deployment.',
    },
  ],
  th: [
    {
      title: 'พัฒนา Web Application',
      description:
        'พัฒนาเว็บแอปพลิเคชันแบบ Full-stack ให้เหมาะสมกับความต้องการและกระบวนการทำงานของธุรกิจ',
    },
    {
      title: 'พัฒนา Backend และ API',
      description:
        'พัฒนาระบบ Backend, RESTful API ออกแบบฐานข้อมูล และเชื่อมต่อบริการจากผู้ให้บริการภายนอก',
    },
    {
      title: 'พัฒนาระบบบริหารจัดการธุรกิจ',
      description:
        'พัฒนาระบบสนับสนุนการดำเนินธุรกิจ เช่น ระบบจัดการคำสั่งซื้อ Workflow และระบบงานหลังบ้าน',
    },
    {
      title: 'พัฒนาระบบจองและ E-Commerce',
      description:
        'พัฒนาแพลตฟอร์มจองบริการ เว็บไซต์ขายสินค้าออนไลน์ และระบบเชื่อมต่อที่เกี่ยวข้อง',
    },
    {
      title: 'พัฒนาเว็บไซต์ WordPress',
      description:
        'พัฒนาเว็บไซต์องค์กรและเว็บไซต์ E-Commerce ด้วย WordPress และ WooCommerce',
    },
    {
      title: 'ดูแล Server และ Deployment',
      description:
        'จัดการ Linux Server ตั้งค่า DNS และ Cloudflare รวมถึงการนำแอปพลิเคชันขึ้นใช้งาน',
    },
  ],
} as const;

export const contact = {
  en: {
    title: "Let's Build Something Useful.",
    summary:
      'Have a project, a business challenge, or a development opportunity? Feel free to get in touch.',
  },
  th: {
    title: 'มาร่วมพัฒนาระบบที่ตอบโจทย์ธุรกิจไปด้วยกัน',
    summary:
      'หากคุณมีโปรเจกต์ที่ต้องการพัฒนา กำลังมองหานักพัฒนาซอฟต์แวร์ หรือมีแนวคิดที่ต้องการต่อยอดเป็นระบบ สามารถติดต่อพูดคุยได้',
  },
} as const;

export function localize<T extends Record<Lang, unknown>>(
  content: T,
  lang: Lang,
): T[Lang] {
  return content[lang];
}

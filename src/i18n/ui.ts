export const languages = {
  en: 'English',
  th: 'ไทย',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.expertise': 'Expertise',
    'nav.experience': 'Experience',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'hero.cta.projects': 'View Projects',
    'hero.cta.contact': 'Contact Me',
    'hero.availability': 'Available for freelance projects',
    'projects.eyebrow': 'Selected Work',
    'projects.title': 'Selected Projects',
    'projects.subtitle':
      'Practical systems built for booking, commerce, education, and business operations.',
    'projects.view': 'View project',
    'projects.live': 'Visit live site',
    'about.eyebrow': 'About',
    'about.title': 'About Me',
    'expertise.eyebrow': 'Capabilities',
    'expertise.title': 'Core Expertise',
    'skills.eyebrow': 'Toolkit',
    'skills.title': 'Technical Skills',
    'experience.eyebrow': 'Career',
    'experience.title': 'Work Experience',
    'services.eyebrow': 'What I Offer',
    'services.title': 'Services',
    'contact.eyebrow': 'Contact',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.cta.primary': 'Contact Me',
    'contact.cta.secondary': 'Discuss a Project',
    'footer.rights': 'All rights reserved.',
    'project.overview': 'Overview',
    'project.features': 'Key Features',
    'project.technologies': 'Technologies',
    'project.gallery': 'Screenshots',
    'project.related': 'Related Projects',
    'project.back': 'Back to projects',
    'project.live': 'Live website',
    'lang.switch': 'Language',
  },
  th: {
    'nav.home': 'หน้าแรก',
    'nav.projects': 'โปรเจกต์',
    'nav.about': 'เกี่ยวกับผม',
    'nav.expertise': 'ความเชี่ยวชาญ',
    'nav.experience': 'ประสบการณ์',
    'nav.services': 'บริการ',
    'nav.contact': 'ติดต่อ',
    'nav.menu': 'เมนู',
    'nav.close': 'ปิด',
    'hero.cta.projects': 'ดูโปรเจกต์',
    'hero.cta.contact': 'ติดต่อผม',
    'hero.availability': 'พร้อมรับงานพัฒนาซอฟต์แวร์อิสระ',
    'projects.eyebrow': 'ผลงานคัดสรร',
    'projects.title': 'โปรเจกต์ที่คัดสรร',
    'projects.subtitle':
      'ระบบที่พัฒนาเพื่อการจอง ธุรกิจค้าขาย การศึกษา และการดำเนินงานขององค์กร',
    'projects.view': 'ดูรายละเอียด',
    'projects.live': 'เปิดเว็บไซต์',
    'about.eyebrow': 'เกี่ยวกับ',
    'about.title': 'เกี่ยวกับผม',
    'expertise.eyebrow': 'ความสามารถ',
    'expertise.title': 'ความเชี่ยวชาญหลัก',
    'skills.eyebrow': 'เครื่องมือ',
    'skills.title': 'ทักษะทางเทคนิค',
    'experience.eyebrow': 'เส้นทางอาชีพ',
    'experience.title': 'ประสบการณ์การทำงาน',
    'services.eyebrow': 'สิ่งที่มอบให้',
    'services.title': 'บริการ',
    'contact.eyebrow': 'ติดต่อ',
    'contact.email': 'อีเมล',
    'contact.phone': 'โทรศัพท์',
    'contact.location': 'ที่อยู่',
    'contact.cta.primary': 'ติดต่อผม',
    'contact.cta.secondary': 'พูดคุยเกี่ยวกับโปรเจกต์',
    'footer.rights': 'สงวนลิขสิทธิ์',
    'project.overview': 'ภาพรวม',
    'project.features': 'ความสามารถหลัก',
    'project.technologies': 'เทคโนโลยี',
    'project.gallery': 'ภาพหน้าจอ',
    'project.related': 'โปรเจกต์ที่เกี่ยวข้อง',
    'project.back': 'กลับไปยังโปรเจกต์',
    'project.live': 'เว็บไซต์จริง',
    'lang.switch': 'ภาษา',
  },
} as const;

export function t(lang: Lang, key: keyof (typeof ui)['en']): string {
  return ui[lang][key] ?? ui.en[key];
}

export function isLang(value: string): value is Lang {
  return value === 'en' || value === 'th';
}

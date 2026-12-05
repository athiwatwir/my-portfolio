# CV Notes — Full-stack Laravel Projects

เอกสารสรุปเทคนิค / tools / skills จากโค้ดจริงใน repo สำหรับนำไปเขียน CV  
อัปเดตจาก codebase บนเครื่อง (ไม่ใส่ secret / API key)

> **หมายเหตุ stack:** โปรเจกต์ที่ใช้ **Laravel + Nuxt จริง** คือ **ClickClass Tutor** และ **RUAM-X**  
> โปรเจกต์อื่นด้านล่างเป็น Full-stack Laravel (แยก Backend / Frontend หรือ Multi-site) ซึ่งใช้ในพอร์ตโฟลิโอและงาน CV ได้ แต่ไม่ควรระบุว่าเป็น Nuxt ถ้าไม่ได้ใช้

---

## Skills รวม (ดึงไปใส่ Skills / Tools ใน CV)

| หมวด | รายการจากโปรเจกต์จริง |
| --- | --- |
| Backend | PHP, Laravel 10–13, Eloquent, REST API, Service layer, Jobs/Queue, Mail |
| Auth / API | Laravel Sanctum, Spatie Permission, Laravel Passport (Tigerline legacy), API middleware / throttling, OpenAPI (Scramble) |
| Frontend | **Nuxt 4 + Vue 3 + Pinia + TypeScript** (ClickClass, RUAM-X), Vue 3 SPA (Tigerline admin รุ่นเก่า), Blade + Alpine.js + Vite + Tailwind |
| Database | MySQL, migrations, domain modeling (booking, LMS, property, order, analytics/tracking) |
| Payments | 2C2P Payment API, Omise (card / e-wallet), KGP PromptPay QR, slip verification |
| Storage / Media | Cloudflare R2 (S3-compatible), WebP conversion, signed / proxied media, streaming |
| Analytics | Visitor/session/event tracking, online presence, GeoIP lookup, IP organization classification |
| Integrations | LINE Messaging API, Thailand Post Tracking API, Telegram notify |
| Ops / Quality | Git, Vite, Tailwind CSS v3–v4, PDF (DomPDF / mPDF), Excel export, activity log, Feature tests |

---

## 1. ClickClass Tutor — Online Tutoring / E-Learning

**ประเภท:** Education / E-Learning Platform  
**Stack จริง:** Laravel 12 (API + Admin) + **Nuxt 4 / Vue 3** (Storefront)  
**Repos ที่เกี่ยวข้อง:** `atp6576-cct-back`, `atp6576-cct-front`  
**Public site:** clickclasstutor.com

### Architecture

```text
Nuxt 4 SPA (student / storefront)
        │  REST API (/api/v1) + Sanctum
        ▼
Laravel 12
  ├── Admin (Blade + TailAdmin + Alpine + Tailwind v4)
  ├── Business: Course / Enrollment / Order / Payment / Exam
  ├── MySQL
  └── Cloudflare R2 (media + video objects)
```

### เทคนิคที่ใช้

- แยก Backend API กับ Frontend คนละ repo (API-first)
- Storefront เป็น Nuxt SPA (`ssr: false`) เรียก catalog, cart, checkout, learning
- Auth นักเรียนผ่าน Sanctum + email verify / password reset
- Enrollment เป็นแหล่งสิทธิ์เรียน (course / video / exam)
- Payment verify ที่ backend: Omise (บัตร + e-wallet), KGP Thai QR, โอนแนบสลิป
- Webhook ชำระเงิน (Omise / KGP) + payment status polling
- Cloudflare R2 เก็บรูป/วิดีโอ/เอกสาร; แปลงรูปเป็น WebP
- Video streaming ผ่าน Laravel (signed stream endpoint + access check) ไม่เปิด public URL ถาวร
- Direct multipart upload ขึ้น R2 สำหรับวิดีโอ/เอกสารขนาดใหญ่
- Admin จัดการคอร์ส บทเรียน ข้อสอบ ออเดอร์ การเงิน คูปอง ใบเสร็จ

### Tools / Libraries

| Layer | Tools |
| --- | --- |
| Backend | Laravel 12, Sanctum, Flysystem S3 (R2), mPDF, Vite, Tailwind v4, Alpine.js, TipTap, FullCalendar, ApexCharts |
| Frontend | Nuxt 4, Vue 3, Vue Router, Tailwind v4, composables (`useApi`, `useAuth`, `useCart`, `useLessonPlayer`) |
| Payments | Omise, KGP PGW (PromptPay QR) |
| Storage | Cloudflare R2 |
| QA / style | Pest, Laravel Pint |

### Skills ที่โชว์ใน CV ได้

- Full-stack Laravel + Nuxt
- REST API design และ SPA consumption
- E-learning domain (course, chapter, video progress, exam attempt)
- Payment gateway integration + webhook handling
- Object storage (R2) และ media pipeline (WebP, signed stream)
- Admin operations dashboard

### CV bullets (EN)

- Built a full-stack e-learning platform with **Laravel 12 REST APIs** and a **Nuxt 4 / Vue 3** storefront for courses, checkout and learning.
- Implemented payment flows with **Omise**, **KGP PromptPay QR**, bank-slip review, webhooks and server-side payment verification.
- Integrated **Cloudflare R2** for course media with WebP conversion and access-controlled video streaming.
- Developed admin modules for courses, lessons, students, orders, coupons, receipts and finance workflows.

### CV bullets (TH)

- พัฒนาแพลตฟอร์มเรียนออนไลน์แบบ Full-stack ด้วย **Laravel 12 REST API** และ **Nuxt 4 / Vue 3** สำหรับหน้าร้าน การชำระเงิน และการเรียน
- เชื่อมต่อชำระเงินผ่าน **Omise**, **KGP PromptPay QR**, ตรวจสลิป และ webhook โดยยืนยันสถานะที่ฝั่ง server
- ใช้ **Cloudflare R2** จัดเก็บสื่อการเรียน พร้อมแปลง WebP และ stream วิดีโอแบบตรวจสิทธิ์
- พัฒนาระบบหลังบ้านสำหรับคอร์ส บทเรียน ผู้เรียน ออเดอร์ คูปอง ใบเสร็จ และการเงิน

---

## 2. Sirilanta — Ferry Booking & Management

**ประเภท:** Ferry Booking & Management System  
**Stack จริง:** Laravel 12 (Admin/API + Public booking + Payment app) — **ไม่ใช่ Nuxt**  
**Repos ที่เกี่ยวข้อง:** `ferry-sirilanta-admin`, `ferry-sirilanta`, `ferry-payment`

### Architecture

```text
Public booking frontend (Laravel)
Payment app (Laravel + 2C2P)
        │
        ▼
Admin / API backend (Laravel + MySQL)
  ├── Routes / Stations / Schedules
  ├── Bookings / Agents / Wallets
  ├── Promotions / Reports / PDF
  └── 2C2P hosted payment + callbacks
```

### เทคนิคที่ใช้

- แยกงาน Admin ออกจากหน้าจองสาธารณะ และแยกแอปชำระเงิน
- Domain ตารางเดินเรือ: Route, SubRoute, Station, RouteSchedule, RouteScheduleDaily
- Booking workflow + agent / sales partner / wallet top-up
- 2C2P Payment API v4 (credit / ETC channels, hosted page, backend notification)
- Sanctum API สำหรับ frontend ดึงเส้นทาง / โปรโมชัน / จอง
- Activity log, DomPDF พิมพ์เอกสาร, email notification

### Tools / Libraries

| Layer | Tools |
| --- | --- |
| Backend | Laravel 12, Sanctum, DomPDF, Spatie Activity Log, Vite, Tailwind |
| Payments | 2C2P (TwoC2PService, webhook / return URL) |
| Frontend public | Laravel Blade + services เรียก API (`BookingService`, `RouteService`, …) |

### Skills ที่โชว์ใน CV ได้

- Complex booking domain modeling
- Multi-app Laravel architecture
- Payment gateway (2C2P) integration
- Agent / partner / wallet operations
- Operational reporting and document printing

### CV bullets (EN)

- Developed a ferry booking platform with separated Laravel admin/API, public booking frontend and payment application.
- Modeled sailing routes, stations, daily schedules, bookings, agents and partner wallets.
- Integrated **2C2P** hosted payments with frontend return handling and server-to-server notifications.
- Built admin tools for pricing strategies, promotions, reports and printable booking documents.

### CV bullets (TH)

- พัฒนาระบบจองเรือโดยแยก Laravel Admin/API หน้าจองสาธารณะ และแอปชำระเงิน
- ออกแบบข้อมูลเส้นทาง สถานี ตารางเดินเรือรายวัน การจอง ตัวแทน และ wallet
- เชื่อมต่อ **2C2P** ทั้งหน้าชำระเงินและ webhook ฝั่ง server
- พัฒนาหลังบ้านสำหรับราคา โปรโมชัน รายงาน และพิมพ์เอกสารการจอง

---

## 3. Tigerline Ferry — Ferry Booking & Management

**ประเภท:** Ferry Booking & Management System  
**Stack จริง:** Laravel 10–12 + Vue 3 SPA (admin รุ่น `ferry_backend`) / Laravel admin รุ่นใหม่ (`ferry-admin`) + public site (`ferry-tiger`) + payment (`ferry-payment`)  
**Repos ที่เกี่ยวข้อง:** `ferry_backend`, `ferry-admin`, `ferry-tiger`, `ferry-payment`

### Architecture

```text
Public booking site (Laravel)
        │
Admin (Laravel + Vue SPA หรือ Laravel Blade admin รุ่นใหม่)
        │
Payment app (Laravel + 2C2P)
        ▼
MySQL — bookings, routes, schedules, add-ons, payments
```

### เทคนิคที่ใช้

- ระบบจองเส้นทางเรือ + add-on (meal, shuttle, activity ฯลฯ)
- Admin รุ่นเก่าใช้ Vue 3 + Vue Router ใน Laravel (SPA pages)
- Auth API ด้วย Sanctum / Passport (legacy backend)
- Payment orchestration ผ่าน 2C2P (token, hosted page, inquiry, webhook)
- Jobs สำหรับหมดอายุการจอง / แจ้งเตือนอีเมล
- DomPDF ออกตั๋ว/เอกสาร, LINE Notify ในบาง flow รุ่นเก่า

### Tools / Libraries

| Layer | Tools |
| --- | --- |
| Backend | Laravel 10/12, Sanctum, Passport (legacy), DomPDF, Guzzle, Vite |
| Frontend admin (legacy) | Vue 3, Vue Router, Vite |
| Payments | 2C2P Payment Orchestrator |
| Integrations | LINE Notify (legacy), Mail jobs |

### Skills ที่โชว์ใน CV ได้

- End-to-end booking product development
- Laravel + Vue SPA admin
- Payment orchestration and booking lifecycle jobs
- Multi-module ferry operations (route calendar, add-ons, partners)

### CV bullets (EN)

- Built and maintained ferry booking and operations systems covering schedules, ticket sales and online payments.
- Developed Laravel backends with Vue-based admin tooling for routes, bookings, add-ons and reports.
- Implemented **2C2P** payment orchestration, booking expiry jobs and email notification workflows.

### CV bullets (TH)

- พัฒนาและดูแลระบบจอง/บริหารเรือโดยสาร ครอบคลุมตารางเดินเรือ การขายตั๋ว และการชำระเงินออนไลน์
- พัฒนา Backend Laravel และเครื่องมือ Admin ด้วย Vue สำหรับเส้นทาง การจอง Add-on และรายงาน
- เชื่อมต่อ **2C2P** พร้อม job หมดอายุการจองและแจ้งเตือนทางอีเมล

---

## 4. Lovethaihome — Real Estate Multi-site Platform

**ประเภท:** Real Estate Platform  
**Stack จริง:** Laravel 11–12 multi-site (**ไม่ใช่ Nuxt**)  
**Repos ที่เกี่ยวข้อง:** `lh-office` (central agent), `lh-lovethaihome`, `lh-buythaihome`, `lh-home`

### Architecture

```text
Website A (Laravel) ─┐
Website B (Laravel) ─┼── REST API / shared data ──► lh-office (central agent)
Website C (Laravel) ─┘                                    │
                                                          ▼
                                                   MySQL property data
                                                   images / articles / agents
```

### เทคนิคที่ใช้

- Backend ทำหน้าที่เป็น **agent กลาง** จัดการทรัพย์สินครั้งเดียว หลายเว็บดึงไปแสดง
- API v1 สำหรับ properties, search, articles, agents, tags, site-config, customer-assets
- API client ฝั่งเว็บ (`LoveThaiHomeApiClient` / Service)
- Image pipeline: upload, WebP conversion, image proxy/cache, SEO tools
- Domain: Asset, AssetImage, AssetType, Zone, Province/Amphur, Agent, CustomerAsset
- แยกงานสำนักงาน (office admin) ออกจากเว็บนำเสนอขาย/เช่า

### Tools / Libraries

| Layer | Tools |
| --- | --- |
| Central backend | Laravel 12, Blade admin, Alpine, Tailwind v4, TipTap, Vite, Service layer |
| Public sites | Laravel 11/12, Alpine, Flowbite, Tailwind, SEO Tools (`artesaos/seotools`) |
| Media | Custom image upload/proxy services, WebP |

### Skills ที่โชว์ใน CV ได้

- Multi-site architecture / shared backend agent
- REST API for multiple consumers
- Real-estate content and listing management
- Image optimization and delivery
- Reusable service-oriented Laravel code

### CV bullets (EN)

- Designed a multi-site real estate platform with one central Laravel backend agent serving multiple frontend websites.
- Implemented property APIs for listings, search, agents, articles and customer property submissions.
- Built image upload/optimization workflows (WebP) and office admin tools for assets, zones and content.

### CV bullets (TH)

- ออกแบบแพลตฟอร์มอสังหาฯ แบบ Multi-site โดยมี Backend Laravel เป็น agent กลางให้หลายเว็บใช้งานร่วมกัน
- พัฒนา API สำหรับประกาศ ค้นหา ตัวแทน บทความ และรับข้อมูลทรัพย์จากลูกค้า
- พัฒนา workflow อัปโหลด/แปลงรูป WebP และระบบสำนักงานจัดการสินทรัพย์ โซน และคอนเทนต์

---

## 5. Order Management System (Orderpang)

**ประเภท:** Internal Business / E-Commerce Operations  
**Stack จริง:** Laravel 11–12 monolith (**ไม่ใช่ Nuxt**)  
**Repos ที่เกี่ยวข้อง:** `orderpage` (ใช้งานจริงด้าน order/shipping), `op2026` (รุ่นขยายโดเมนบัญชี/คลัง/ช่องทางขาย)

### Architecture

```text
Internal Laravel app (staff)
  ├── Orders / Customers / Products
  ├── LINE Messaging webhook + chat ops
  ├── Thailand Post API (create/track shipment)
  └── Telegram notifications / Excel export
```

### เทคนิคที่ใช้

- ระบบจัดการออเดอร์ภายในสำหรับธุรกิจขายของออนไลน์
- LINE Messaging API (webhook, resolve user, messaging client)
- Thailand Post Tracking API (authenticate token, cache token, tracking jobs)
- Telegram แจ้งเตือนสถานะ/ดีบักการเรียก API
- Excel export (`maatwebsite/excel`), COD / bank slip / shipping labels
- รุ่น `op2026` ขยายไปบัญชี คลัง สถานะออเดอร์หลายช่องทาง และ attendance ที่เกี่ยวข้องกับองค์กร

### Tools / Libraries

| Layer | Tools |
| --- | --- |
| App | Laravel 11/12, Sanctum, Vite, Tailwind, Alpine (op2026 admin UI) |
| Integrations | LINE Bot SDK / Messaging client, Thailand Post API, Telegram Bot SDK |
| Data | MySQL, Excel export, queued tracking jobs |

### Skills ที่โชว์ใน CV ได้

- Internal business system design
- Third-party logistics + messaging integrations
- Webhook-driven workflows
- Operational tooling for e-commerce staff

### CV bullets (EN)

- Developed an internal order management system for e-commerce operations.
- Integrated **LINE Messaging API** for customer communication and **Thailand Post API** for shipment creation/tracking.
- Added supporting tools such as Telegram notifications, Excel export and COD / shipping workflows.

### CV bullets (TH)

- พัฒนาระบบจัดการคำสั่งซื้อภายในสำหรับงาน E-Commerce
- เชื่อมต่อ **LINE Messaging API** เพื่อสื่อสารกับลูกค้า และ **API ไปรษณีย์ไทย** เพื่อสร้าง/ติดตามพัสดุ
- เพิ่มเครื่องมือช่วยงาน เช่น Telegram notify, ส่งออก Excel และ workflow COD / การจัดส่ง

---

## 6. RUAM-X — Web Analytics / Visitor Tracking Platform

**ประเภท:** Analytics / Tracking Platform (RuamSlot API + Admin)  
**Stack จริง:** Laravel (API) + **Nuxt 4 / Vue 3 / TypeScript** (Admin dashboard)  
**Repos ที่เกี่ยวข้อง:** `glowz/ruam-x` (backend), `glowz/ruam-x-app` (admin frontend)

### Architecture

```text
Tracked websites (Nuxt / other frontends)
        │  Tracking API + X-Access-Key
        ▼
Laravel API (ruam-x)
  ├── Tracking: visitor / session / events / identify
  ├── Admin: auth, websites, online stats
  ├── GeoIP job + IP org classification
  ├── Sanctum + Spatie roles/permissions
  └── OpenAPI docs (Scramble)
        ▲
        │  Admin REST API (+ Nuxt proxy /api/**)
Nuxt 4 Admin (ruam-x-app)
  ├── Login / websites CRUD
  ├── Online presence dashboards
  └── Pinia + typed API services
```

### เทคนิคที่ใช้

- แยก Backend API กับ Admin Frontend คนละ repo (Laravel + Nuxt)
- Tracking pipeline: `visitor` → `session/start` → `events` / `heartbeat` → `session/end` → `identify`
- Website access key (`X-Access-Key`) สำหรับ ingest ข้อมูลจากหลายเว็บ
- Capture client context: IP, browser, device, user-agent, page views
- Async GeoIP lookup ผ่าน queue + cache (`ip_geo_cache`) และจัดหมวด IP organization / ISP
- Online presence stats ต่อเว็บไซต์: คนออนไลน์, journey, entry links, top pages, network location, history
- Admin auth ด้วย Sanctum token + Spatie Permission (roles)
- API documentation: Scramble UI + OpenAPI 3.1 + integrator guides
- Nuxt admin ใช้ Pinia, TypeScript services, route proxy ไป Laravel (`/api/**`)
- Feature tests สำหรับ Tracking + Admin API

### Tools / Libraries

| Layer | Tools |
| --- | --- |
| Backend | Laravel, Sanctum, Spatie Laravel Permission, Scramble (OpenAPI), Jobs/Queue, Vite, Tailwind |
| Frontend | Nuxt 4, Vue 3, TypeScript, Pinia (`@pinia/nuxt`), Tailwind v4, TailAdmin UI, Reka UI, ApexCharts |
| Analytics | Custom tracking domain models, GeoIP lookup, IP organization classifier |
| Docs / QA | OpenAPI, Feature tests (`tests/Feature/Api/V1`) |

### Skills ที่โชว์ใน CV ได้

- Full-stack Laravel + Nuxt (API-first analytics product)
- Event / session tracking system design
- Multi-tenant website access keys
- Async GeoIP / IP intelligence
- Admin dashboard with typed API services
- API documentation and integrator DX

### CV bullets (EN)

- Built a web analytics platform with a **Laravel tracking/admin API** and a **Nuxt 4 TypeScript** admin dashboard.
- Implemented visitor, session, event and identify APIs with website access-key auth, throttling and online-presence analytics.
- Added async **GeoIP** enrichment, IP organization classification and OpenAPI documentation for integrators.
- Developed Nuxt admin modules for authentication, website management and real-time online visitor dashboards.

### CV bullets (TH)

- พัฒนาแพลตฟอร์ม Web Analytics แบบ Full-stack ด้วย **Laravel API** และ **Nuxt 4 / TypeScript** สำหรับ Admin
- พัฒนา Tracking API (visitor / session / event / identify) พร้อม access key ต่อเว็บไซต์ และสถิติผู้ใช้ออนไลน์
- เพิ่ม **GeoIP** แบบ async, จัดหมวด IP organization และเอกสาร OpenAPI สำหรับทีมที่เชื่อมต่อ
- พัฒนาหน้า Admin สำหรับ login, จัดการเว็บไซต์ และแดชบอร์ดผู้เยี่ยมชมแบบออนไลน์

---

## วิธีหยิบไปใส่ CV (แนะนำ)

1. **Skills line:** Laravel, PHP, Nuxt.js, Vue.js, TypeScript, MySQL, REST API, Cloudflare R2, Payment Gateway (Omise / 2C2P), LINE API, Web Analytics  
2. **โปรเจกต์หลักที่เน้น Laravel + Nuxt:** ClickClass Tutor, RUAM-X  
3. **โปรเจกต์เสริมที่โชว์ความหลากหลายของโดเมน:** Sirilanta / Tigerline (booking + payment), Lovethaihome (multi-site), Orderpang (integrations)  
4. อย่าใส่ชื่อ repo ส่วนตัว / secret / API key ใน CV  
5. ถ้าต้องระบุ frontend ของโปรเจกต์ที่ไม่ใช่ Nuxt ให้ใช้คำว่า *Laravel frontend* / *Vue SPA* / *multi-site Laravel websites* ตามจริง

---

## Mapping กับพอร์ตโฟลิโอเว็บ

| Portfolio slug / โปรเจกต์ | เอกสารนี้ | Frontend จริงจากโค้ด |
| --- | --- | --- |
| `clickclass` | §1 | Nuxt 4 |
| `sirilanta` | §2 | Laravel |
| `tigerline-ferry` | §3 | Laravel (+ Vue admin legacy) |
| `lovethaihome` | §4 | Laravel multi-site |
| `orderpang` | §5 | Laravel |
| RUAM-X (`glowz/ruam-x` + `glowz/ruam-x-app`) | §6 | Nuxt 4 |
| `wordpress-websites` | นอกขอบเขตไฟล์นี้ | WordPress / WooCommerce |

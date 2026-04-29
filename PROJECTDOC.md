# RAWAHI — Laravel Project Documentation
**Version:** 3.0 | **Updated:** 2026-04-30
**Platform:** Rawahi — Global multi-vendor marketplace & services directory

---

## QUICK REFERENCE

| Item | Decision |
|---|---|
| Framework | Laravel 11.x |
| Rendering | Blade (SSR) + REST API (Sanctum) for mobile |
| Database | MySQL 8.x |
| Languages | Dynamic (admin-managed via lang JSON files — add anytime) |
| Currency | Multi-currency (per vendor, admin-configurable exchange rates) |
| Payment | Razorpay (single gateway) |
| Images | Intervention Image v3 (free, self-hosted) |
| Real-time | Laravel WebSockets (free, self-hosted) |
| Queue | Laravel Queue with database driver (zero cost) |
| Maps | Leaflet.js + OpenStreetMap (free) |
| Auth | Laravel Breeze + Socialite (Google, Facebook) |

---

## 1. PROJECT OVERVIEW

Rawahi is a global multi-vertical SaaS marketplace that aggregates six business categories under one consumer application. A single customer account works across all verticals. The platform is designed for global deployment — multi-currency, multi-language, timezone-aware.

| Vertical | Business Type | Customer Transaction |
|---|---|---|
| Stores | E-commerce (product shopping) | Browse → Cart → Checkout → Order |
| Malls | Multi-store shopping center | Browse mall → nested store → Cart → Checkout |
| Restaurants | Dine-in table booking + food delivery | Select slot or food → Cart → Checkout |
| Hotels | Room booking | Select room → Cart → Checkout |
| Services | Staff-based appointment booking (salon etc.) | Select service + specialist + slot → Cart → Checkout |
| Jobs | Job board + applications | Browse → Apply (CV upload) |

**Three user roles:** Customer · Vendor (6 subtypes) · Admin

---

## 2. UI ANALYSIS SUMMARY

### 2.1 Page Inventory (50 unique pages — each has an Arabic RTL copy)

| Section | Pages |
|---|---|
| Auth | sign-in, sign-up, forgot-password, change-password, welcome |
| Account | my-account, my-profile, my-orders, order-details, my-coupons, my-deals, my-deals-details, payment-settings, payment-settings-add-new |
| Discovery | index (home), nearby-map, deals-coupons |
| Stores | stores, store, store-about, product |
| Store Checkout | store-cart, store-checkout, store-checkout-order-complete |
| Malls | malls, mall, mall-store, mall-store-product, about-mall-store |
| Restaurants | restaurants, restaurant-single |
| Restaurant Table | book-table, restaurant-table-cart, restaurant-table-checkout, restaurant-table-booking-complete |
| Food Delivery | food-cart, food-checkout, food-checkout-order-complete |
| Hotels | hotel-single, hotel-about, book-room, hotel-cart, hotel-checkout, hotel-checkout-booking-complete |
| Services | services, services-health-beauty, beauty-single, beauty-about, book-appointment, beauty-cart, beauty-checkout, beauty-checkout-order-complete |
| Jobs | about-company-jobs |

### 2.2 Navigation Structure

**Top bar:** About Rawahi · Help Center · FAQ · Language Switcher (EN / AR)

**Main nav:** Discover · Nearby · Deals · Stores · Services · Malls · Food · Jobs · Search · User · Cart

**Authenticated user dropdown:** My Profile · Change Password · Notifications · Wishlist · My Orders · My Coupons · My Deals · Payment Settings · Sign Out

### 2.3 Reusable UI Components

| Component | Description |
|---|---|
| Vendor Card | Logo + Name + Star Rating |
| Product Card | Image + Name + Current Price + Strikethrough Price + Wishlist Heart |
| Job Card | Title + Company + City Badge + Date + Experience Required |
| Coupon Card | Gradient + % Discount + Description + Expiry + Claim / Claimed state |
| Time Slot Picker | Grid of time buttons with active/disabled states |
| Specialist Picker | Avatar grid with name, active selection |
| Room Type Selector | Card with bed description + price/night, selectable |
| Star Rating | Visual bar + numeric value + Add Review modal |
| Map Address Modal | Embedded map + Save address button |
| Checkout Summary | Items + Subtotal + Discount + VAT 5% + Total |
| Sidebar Tabs | Vertical pill tabs (My Orders: All/Ongoing/Completed/Cancelled) |
| Pagination | Prev · 1 2 3 4 5 · Next |

---

## 3. CUSTOMER PANEL FEATURES

### 3.1 Authentication

- Register: First Name, Last Name, Mobile, Email, Date of Birth, Country, City, Password
- Sign In: Email + Password
- Social Login: Google OAuth, Facebook OAuth (via Laravel Socialite — free)
- Forgot Password: email-based reset link
- Change Password
- ✅ Mobile OTP verification on registration (via local SMS queue — use free tier of Twilio or self-host)
- Post-registration welcome screen

### 3.2 Account Management

- My Profile — edit all fields + map-based address picker (Leaflet.js / OpenStreetMap, free)
- Notifications center — in-app + email
- Wishlist / Favourites — heart toggle on products
- ✅ Address Book — save multiple delivery addresses, set default
- Payment Settings — view/add/remove saved Razorpay payment tokens

### 3.3 Discovery & Browsing

- Homepage: hero slider, category tiles, Recommended Stores carousel, Book Now carousel, Recommended Restaurants carousel, Available Jobs carousel
- Nearby Map — find vendors by current location (sort: Best Match, Distance, A–Z, Rating)
- ✅ Search — platform-wide text search across stores, services, restaurants, hotels, jobs
- ✅ Filters per vertical (price, rating, category, distance)

### 3.4 Deals & Promotions

- **Coupons** — claim % OFF coupon with expiry date
- **Rawahi Deals** — competition entries (guess the price / place to win a prize)
- **Seasons** — seasonal promotional coupons
- My Coupons — claimed coupons list
- My Deals — entered competitions list with status

### 3.5 E-commerce — Stores & Mall Stores

- Browse store listing with logo, name, rating
- Product grid with filters: Sort, Category, Brand, Price Range, Warranty, Color, Size
- Product detail: images gallery (main + thumbnails), description, specs, reviews
- Add to Wishlist
- Add to Cart
- Cart: item list, quantity control, remove, subtotal
- Checkout: delivery address, shipping method (Aramex / DHL / FedEx + fee), payment, coupon code, VAT 5%
- Order confirmation page

### 3.6 Restaurant

**Table Booking:**
- Restaurant detail: photo gallery, rating, reviews, available time slots (inside / outside)
- Book a table: Persons, Date, Time Slot, Table Place, Occasion, optional 50 SAR booking fee
- Cart → Checkout → Confirmation

**Food Delivery:**
- Browse menu with categories
- Add food items to cart
- Cart → Checkout → Confirmation

### 3.7 Hotel Room Booking

- Hotel detail: photo gallery, room types, star rating, reviews
- Book a room: Check-in, Check-out, Rooms qty, Adults, Kids, Room Type (with price/night)
- Cart → Checkout → Booking confirmation

### 3.8 Service / Salon Appointment

- Service provider detail: service list with icons + prices, gallery, location map, reviews
- Book appointment: Choose service → Select date → Select specialist (avatar grid) → Select time slot
- Cart → Checkout → Appointment confirmation

### 3.9 Jobs

- Browse job listings: title, company, city badge, date posted, experience required
- Company profile / about page
- Apply to job: cover letter + CV upload (PDF, max 5MB)
- ✅ Job search with filters: city, job type, experience level
- Application tracked in My Orders → "Job Application" type

### 3.10 Unified Order History

- My Orders — tabs: All / Ongoing / Completed / Cancelled
- Order types shown in one list: Shopping · Booking · Food Delivery · Job Application
- Order detail: items, amounts, status timeline, vendor contact
- ✅ Cancel order request (vendor or admin approval required)
- ✅ Reorder button for shopping orders

---

## 4. VENDOR PANEL FEATURES

> All vendor panels share the same URL prefix `/vendor/*`. The `CheckVendorType` middleware restricts access to the relevant sections per vendor type.

### 4.1 Store Vendor

**Dashboard**
- KPI cards: Total Orders, Revenue (today / this month), Pending Orders, Completed Orders
- Revenue bar chart (last 30 days)
- Recent orders table

**Product Management**
- CRUD products with fields: Name (EN + AR), Description, Category, Brand, Price, Sale Price, Warranty, Colors (multi), Sizes (multi), Stock quantity, Images (gallery — up to 10)
- Image upload: auto-generates 3 sizes via Intervention Image (see Section 10)
- Bulk stock update
- Product active/inactive toggle

**Order Management**
- List all orders (filter: status, date range)
- View order detail: customer info, items, amounts, shipping address
- Update order status: Pending → Processing → Shipped → Delivered / Cancelled
- ✅ Print invoice (PDF via barryvdh/laravel-dompdf — free)

**Store Profile**
- Store name (EN + AR), logo, banner image, description, working hours, contact
- Address with map pin

**Coupon Management**
- Create % or fixed-amount coupons
- Set: min order amount, max uses, per-user limit, expiry date

**Reports**
- Sales by period, top 10 products, revenue summary (exportable to CSV)

---

### 4.2 Restaurant Vendor

**Dashboard**
- Today: table bookings count, food orders count, total revenue
- Weekly chart

**Menu Management**
- ✅ Menu categories (e.g., Starters, Mains, Desserts, Drinks)
- CRUD food items: name (EN + AR), description, price, category, image, available toggle
- ✅ Mark item as "Sold Out" for the day

**Table Configuration**
- Define table sections: Inside / Outside (with seat capacity per section)
- ✅ Total tables count per section
- Set working hours and available time slots per day (slot interval configurable)
- Set optional booking fee (e.g., 50 SAR)
- Set occasion types (Business Meal, Birthday, Anniversary, etc.)

**Table Booking Management**
- List bookings with filter by date / status
- View detail: customer, date/time, persons, occasion, payment
- Confirm / Cancel booking
- ✅ Booking reminder sent to customer (email, 2h before)

**Food Order Management**
- Incoming delivery orders list
- Update status: New → Preparing → Ready → Delivered / Cancelled

**Restaurant Profile**
- Photos, description, cuisine types, operating hours, location

---

### 4.3 Hotel Vendor

**Dashboard**
- Occupancy today, this week's bookings, monthly revenue

**Room Type Management**
- CRUD room types: Name (EN + AR), Description, Bed type(s), Max adults, Max kids, Price/night, Total rooms, Images
- ✅ Room amenities list (WiFi, AC, TV, Minibar, etc. — checkbox list)

**Availability Management**
- ✅ Visual calendar showing room availability per type per day
- Block dates (maintenance, private hold)
- Set seasonal pricing override (higher/lower per date range)

**Booking Management**
- List bookings: filter by date, room type, status
- View detail: guest, check-in/out, total nights, amount, payment
- Update status: Pending → Confirmed → Checked In → Checked Out / Cancelled
- ✅ Export bookings as CSV

**Hotel Profile**
- Photos, star rating, amenities list, address, description

---

### 4.4 Job Provider Vendor

**Dashboard**
- Active jobs count, total applications received, new applications (unread count)

**Job Management**
- Post job: Title, Description, Requirements, City, Experience (min–max years), Job Type (Full-time / Part-time / Freelance / Internship), Salary range (optional), Expiry date
- Edit / Close / Repost jobs
- ✅ Duplicate job post for quick repost

**Application Management**
- View applicants per job with CV download
- Update application status: Pending → Under Review → Shortlisted → Interview → Rejected / Hired
- ✅ Notes field per applicant (internal)

**Company Profile**
- Company name, logo, description, industry, city, website

---

### 4.5 Service Provider Vendor (Salon / Beauty)

**Dashboard**
- Today's appointments, weekly appointment calendar overview, this month's revenue

**Service Management**
- CRUD services: Name (EN + AR), Category/Icon, Price (SAR), Duration (minutes), Status
- ✅ Service package bundles (e.g., "Full Makeup + Hairstyle — 350 SAR")

**Staff / Specialist Management**
- CRUD staff: Name, Avatar photo, Bio, Assigned services, Status
- ✅ Staff working days configuration per week
- Staff availability: define per-day start time, end time, break periods

**Slot Management**
- Auto-generate time slots based on service duration and staff availability
- Block specific slots (staff leave, maintenance)
- ✅ Buffer time between appointments (configurable per vendor)

**Appointment Management**
- List all appointments (filter: date, staff, status)
- View detail: customer, service, specialist, date/time, amount
- Confirm / Cancel / Mark Completed
- ✅ Appointment reminder email sent to customer (configurable: 24h / 2h before)

**Vendor Profile**
- Photos gallery, location map pin, description, working hours

---

## 5. ADMIN PANEL FEATURES

> Admin portal at `/admin/*`. Accessible only to users with `role = admin`.

### 5.1 User & Vendor Management
- List / search / filter all customers and vendors
- View customer profile + full order history
- Ban / unban user accounts
- **Vendor Approval Workflow:** Pending → Approved / Rejected with reason
- Assign or change vendor type
- ✅ Vendor verification badge management (verified tick)

### 5.2 Category Management
- Global categories with parent/child hierarchy
- Assign categories to vendor types (store, restaurant, service, hotel, jobs)
- EN + AR names, icon, sort order

### 5.3 Commission Management
- Global commission % per vertical (store / restaurant / hotel / service / jobs)
- Override per individual vendor
- ✅ Commission payout tracking (how much Rawahi has earned per period)

### 5.4 Deals & Coupon Management
- Create platform-wide coupons (% or fixed, expiry, usage limits)
- Manage Rawahi Deals (competition questions, answers, winners)
- Manage Seasons promotions

### 5.5 Order & Booking Oversight
- View all orders across all vendors with full detail
- Filter by: vertical, status, date, vendor, customer
- ✅ Dispute resolution: flag order, add admin note, force-complete or refund

### 5.6 Content Management (CMS)
- About Rawahi, Privacy Policy, Terms of Service, FAQ, Help Center
- EN + AR versions of each page

### 5.7 Platform Settings
- ✅ VAT rate (currently 5% SAR — configurable)
- ✅ Razorpay keys (public / secret — stored in `.env`)
- ✅ Email sender name and address
- ✅ Nearby map default radius
- ✅ Supported cities list
- ✅ Maintenance mode toggle

### 5.8 Reports & Analytics
- Revenue by vertical (chart + table)
- Top 10 vendors by GMV
- New users per day/week/month
- Total bookings vs cancellations
- ✅ Export reports as CSV

### 5.9 Notification Broadcast
- Send platform-wide notification to all customers
- Send notification to a specific vendor type
- Email broadcast to subscriber list (newsletter)

---

## 6. LARAVEL MODULE BREAKDOWN

| Module | Purpose | Roles |
|---|---|---|
| Auth | Registration, login (email + social), password reset, role guard | All |
| User | Profile, address book, wishlist, notifications | Customer |
| Vendor | Onboarding, profile, type config, approval workflow | Vendor, Admin |
| Product | CRUD products, variants, categories, brands | Store Vendor, Mall Vendor |
| Mall | Mall listing, nested store mapping | Mall Vendor, Admin |
| Menu | Restaurant food items, categories | Restaurant Vendor |
| Order | Unified order system — shopping, booking, food, job | All |
| Cart | DB-backed cart for all item types | Customer |
| Booking | Room / table / appointment bookings (unified) | Customer, Hotel/Restaurant/Service Vendor |
| Availability | Slot generation, staff schedules, room calendar, conflict prevention | Hotel/Restaurant/Service Vendor |
| Staff | Specialist profiles, schedules, service assignments | Service Vendor |
| Job | Job postings, applications, status tracking | Job Vendor, Customer |
| Service | Service CRUD, packages, duration, pricing | Service Vendor |
| Coupon & Deal | Coupons, competitions, seasons | Admin, Vendor, Customer |
| Payment | Razorpay integration, transaction records | Customer, Admin |
| Shipping | Shipping methods, provider rates per order | Store Vendor, Admin |
| Review & Rating | Star rating + text reviews for vendors | Customer |
| Notification | In-app DB notifications + email | Customer, Vendor |
| Media / Image | Intervention Image: resize, compress, store 3 variants | All |
| Geolocation | Nearby search, address picker, vendor geo coordinates | Customer, Admin |
| Localization | Dynamic multi-language (JSON files, admin-managed, RTL/LTR auto) | All |
| Currency | Multi-currency per vendor, exchange rates, admin-configurable | Admin, Vendor |
| SEO | Slugs, dynamic meta tags, sitemap, JSON-LD schema per page | Admin, Vendor |
| Commission | Platform fee calculation and tracking per transaction | Admin |
| Report | Aggregated analytics per vendor and platform-wide | Vendor, Admin |
| Settings | Platform-wide config (VAT, maps, payment keys, CMS) | Admin |

---

## 7. DATABASE DESIGN

### 7.1 Core Tables

```sql
-- USERS (customers, vendors, admins — one table)
users
  id, first_name, last_name, email, mobile, email_verified_at,
  mobile_verified_at, password, dob, country_id, city_id,
  role ENUM('customer','vendor','admin'),
  status ENUM('active','banned'), avatar, remember_token,
  created_at, updated_at

-- VENDORS
vendors
  id, user_id, vendor_type ENUM('store','mall_store','restaurant','hotel','service','job_provider'),
  name, slug, logo, banner, description_en, description_ar,
  address, city_id, country_id, latitude, longitude,
  currency_code VARCHAR(3) DEFAULT 'USD',
  timezone VARCHAR(50) DEFAULT 'UTC',
  status ENUM('pending','approved','rejected','suspended'),
  is_verified TINYINT(1) DEFAULT 0,
  commission_rate DECIMAL(5,2),
  created_at, updated_at
  INDEX(slug), INDEX(vendor_type), INDEX(status)

-- CATEGORIES
categories
  id, parent_id, vendor_type, name_en, name_ar, icon, sort_order, status,
  created_at

-- PRODUCTS (store & mall_store)
products
  id, vendor_id, category_id, name_en, name_ar, description_en, description_ar,
  slug VARCHAR(255), price, sale_price, brand, warranty, stock, status, created_at, updated_at
  UNIQUE(slug), INDEX(vendor_id), INDEX(category_id), INDEX(status)

product_images
  id, product_id, image_original, image_medium, image_thumb, sort_order

product_variants
  id, product_id, color, size, extra_price, stock

-- FOOD ITEMS (restaurant)
food_items
  id, vendor_id, category_id, name_en, name_ar, description_en, description_ar,
  price, image_original, image_medium, image_thumb,
  is_available TINYINT(1) DEFAULT 1, status, created_at, updated_at

-- SERVICES (salon/beauty)
services
  id, vendor_id, name_en, name_ar, slug VARCHAR(255), icon, price, duration_minutes, status
  UNIQUE(slug)

service_packages
  id, vendor_id, name_en, name_ar, service_ids JSON, total_price, status

-- STAFF (service vendor)
staff
  id, vendor_id, name, avatar_original, avatar_thumb, bio, status

staff_services
  staff_id, service_id

staff_availability
  id, staff_id, day_of_week TINYINT, start_time TIME, end_time TIME, break_start TIME, break_end TIME

-- ROOMS (hotel)
rooms
  id, vendor_id, name_en, name_ar, description_en, description_ar,
  bed_type, max_adults, max_kids, price_per_night, quantity, amenities JSON, status

room_images
  id, room_id, image_original, image_medium, image_thumb, sort_order

room_blocked_dates
  id, room_id, date DATE, reason

room_seasonal_pricing
  id, room_id, start_date DATE, end_date DATE, price_per_night DECIMAL(10,2)

-- RESTAURANT TABLES
restaurant_table_sections
  id, vendor_id, name ENUM('inside','outside'), total_seats, booking_fee DECIMAL(10,2)

restaurant_time_slots
  id, vendor_id, section_id, day_of_week TINYINT, slot_time TIME, is_active TINYINT(1)

-- JOBS
jobs
  id, vendor_id, title, slug VARCHAR(255), description, requirements, city, job_type,
  experience_min, experience_max, salary_min, salary_max,
  expires_at, status, created_at, updated_at
  UNIQUE(slug)

job_applications
  id, job_id, user_id, cover_letter TEXT, cv_path,
  status ENUM('pending','reviewing','shortlisted','interview','rejected','hired'),
  admin_notes TEXT, created_at, updated_at

-- UNIFIED ORDERS
orders
  id, user_id, vendor_id, order_number VARCHAR(20),
  order_type ENUM('shopping','food_delivery','table_booking','room_booking','appointment','job_application'),
  subtotal, discount, vat_amount, total,
  status ENUM('pending','confirmed','processing','completed','cancelled'),
  payment_status ENUM('unpaid','paid','refunded'),
  payment_method, razorpay_order_id, razorpay_payment_id,
  shipping_method, shipping_cost, delivery_address JSON,
  notes, created_at, updated_at
  INDEX(user_id), INDEX(vendor_id), INDEX(order_type), INDEX(status)

order_items
  id, order_id, item_type ENUM('product','food_item','room','service','table'),
  item_id, item_name, qty, unit_price, subtotal, item_snapshot JSON

-- BOOKINGS (hotel rooms, restaurant tables, appointments)
bookings
  id, order_id, user_id, vendor_id,
  booking_type ENUM('room','table','appointment'),
  booking_date DATE, booking_time TIME, end_time TIME,
  -- room fields
  room_id, check_in_date DATE, check_out_date DATE, adults TINYINT, kids TINYINT,
  -- table fields
  table_section_id, persons TINYINT, occasion VARCHAR(100),
  -- appointment fields
  staff_id, service_id,
  -- shared
  booking_fee DECIMAL(10,2) DEFAULT 0,
  status ENUM('pending','confirmed','completed','cancelled','no_show'),
  cancellation_reason TEXT,
  created_at, updated_at
  INDEX(booking_date), INDEX(staff_id), INDEX(room_id), INDEX(status)

-- CART
carts
  id, user_id NULLABLE, session_id, created_at, updated_at

cart_items
  id, cart_id, item_type, item_id, qty, unit_price, booking_meta JSON

-- COUPONS
coupons
  id, vendor_id NULLABLE, code, discount_type ENUM('percent','fixed'),
  discount_value, min_order_amount, max_uses, used_count, per_user_limit,
  applicable_type ENUM('all','store','food','hotel','service'),
  expires_at, status, created_at

user_coupons
  id, user_id, coupon_id, claimed_at, used_at, order_id NULLABLE

-- DEALS (competitions)
deals
  id, title_en, title_ar, image, type ENUM('guess_price','guess_place'),
  answer, prize_description, starts_at, ends_at, status

deal_entries
  id, deal_id, user_id, answer_submitted, is_correct, created_at

-- PAYMENT (Razorpay — single gateway)
payment_transactions
  id, order_id, user_id, amount, currency VARCHAR(3) DEFAULT 'SAR',
  razorpay_order_id, razorpay_payment_id, razorpay_signature,
  status ENUM('created','paid','failed','refunded'),
  created_at

-- REVIEWS
reviews
  id, user_id, vendor_id, order_id, rating TINYINT, body TEXT,
  status ENUM('pending','approved','rejected'), created_at
  INDEX(vendor_id)

-- NOTIFICATIONS (database-backed — zero cost)
notifications
  id, user_id, type, title, body, data JSON, read_at NULLABLE, created_at

-- WISHLISTS
wishlists
  id, user_id, item_type ENUM('product','vendor'), item_id, created_at
  UNIQUE(user_id, item_type, item_id)

-- ADDRESSES
user_addresses
  id, user_id, label VARCHAR(50), address_line, city, latitude, longitude,
  is_default TINYINT(1), created_at

-- SHIPPING METHODS (store orders only)
shipping_methods
  id, name, carrier ENUM('aramex','dhl','fedex','custom'), cost, min_days, max_days,
  vendor_id NULLABLE, is_active TINYINT(1)

-- COMMISSIONS
commissions
  id, vendor_type, vendor_id NULLABLE, rate_percent DECIMAL(5,2),
  effective_from DATE

-- SETTINGS (platform config — admin managed)
settings
  id, key VARCHAR(100) UNIQUE, value TEXT, group VARCHAR(50), created_at, updated_at

-- MEDIA (managed by Intervention Image — see Section 10)
media
  id, model_type, model_id, collection, file_name,
  original_path, medium_path, thumb_path,
  mime_type, size, created_at
  INDEX(model_type, model_id)

-- LANGUAGES (dynamic, admin-managed)
languages
  id, code VARCHAR(10), name VARCHAR(100), native_name VARCHAR(100),
  is_rtl TINYINT(1) DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1,
  sort_order TINYINT DEFAULT 0
  UNIQUE(code)

-- CURRENCIES (multi-currency support)
currencies
  id, code VARCHAR(3), name VARCHAR(100), symbol VARCHAR(10),
  exchange_rate DECIMAL(10,6) DEFAULT 1.000000,
  is_default TINYINT(1) DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1
  UNIQUE(code)

-- COUNTRIES & CITIES (global, admin-managed)
countries
  id, code VARCHAR(2), name_en VARCHAR(100), name_ar VARCHAR(100),
  phone_code VARCHAR(10), is_active TINYINT(1) DEFAULT 1

cities
  id, country_id, name_en VARCHAR(100), name_ar VARCHAR(100),
  latitude DECIMAL(10,7), longitude DECIMAL(10,7),
  timezone VARCHAR(50), is_active TINYINT(1) DEFAULT 1
  INDEX(country_id)

-- SEO META (polymorphic — one row per page/entity)
seo_meta
  id, model_type VARCHAR(100), model_id BIGINT UNSIGNED,
  meta_title VARCHAR(255), meta_description TEXT,
  meta_keywords VARCHAR(255),
  og_title VARCHAR(255), og_description TEXT, og_image VARCHAR(255),
  schema_json JSON,
  created_at, updated_at
  INDEX(model_type, model_id)
```

### 7.2 Key Relationships

```
users (1) ──── (1) vendors
vendors (1) ──── (M) products / food_items / rooms / jobs / services / staff
vendors (M) ──── (1) currencies     (currency_code FK)
vendors (M) ──── (1) cities         (city_id FK)
cities (M) ──── (1) countries       (country_id FK)
orders (1) ──── (M) order_items
orders (1) ──── (1) bookings
bookings (M) ──── (1) staff          [appointment]
bookings (M) ──── (1) rooms          [hotel]
bookings (M) ──── (1) restaurant_table_sections  [table]
staff (M) ──── (M) services         via staff_services
coupons (M) ──── (M) users          via user_coupons
reviews (M) ──── (1) vendors
cart (1) ──── (M) cart_items        (polymorphic)
media (M) ──── (1) any model        (polymorphic)
seo_meta (1) ──── (1) any model     (polymorphic — vendor, product, service, job)
```

---

## 8. USER FLOWS

### 8.1 Salon Appointment Booking
```
Home → Services listing
  → Service provider detail (AURA Saudi)
      ├─ View services list + prices
      ├─ View gallery, reviews, location map
      └─ [Book Appointment]
          → Select service → Select date → Select specialist → Select time slot
          → [Add to Cart]
          → Cart → Checkout (address + payment)
          → Razorpay payment popup
          → Appointment confirmation page ✓
          → Email confirmation sent to customer
          → Vendor notified (in-app + email)
```

### 8.2 Product Order (Store)
```
Stores listing → Store product grid
  → Filters (category, brand, price, size, color)
  → Product detail
  → [Add to Cart] / [Add to Wishlist]
  → Cart → Checkout
      ├─ Delivery address (address book or map picker)
      ├─ Shipping method (Aramex / DHL / FedEx + cost)
      ├─ Apply coupon code
      ├─ VAT 5% calculated
      └─ [Place Order] → Razorpay payment
  → Order confirmation ✓ → Invoice PDF emailed
```

### 8.3 Hotel Room Booking
```
Home "Book Now" carousel → Hotel detail
  → View room types + photos
  → [Book a Room]
      → Select: check-in, check-out, rooms, adults, kids, room type
      → [Add to Cart]
  → Cart → Checkout → Razorpay payment
  → Booking confirmation ✓ → Confirmation email
```

### 8.4 Restaurant Table Booking
```
Restaurants listing → Restaurant detail
  → View available time slots (inside / outside sections)
  → [Book a Table]
      → Select: persons, date, time slot, section, occasion
      → Acknowledge 50 SAR booking fee
      → [Add to Cart]
  → Cart → Checkout → Razorpay payment
  → Booking confirmation ✓
  → Reminder email sent 2h before booking time
```

### 8.5 Job Application
```
Home Jobs carousel → Job listing
  → Filter by city, type, experience
  → Job detail + Company profile
  → [Apply Now]
      → Upload CV (PDF, max 5MB) + cover letter
      → Submit application
  → Tracked in My Orders → "Job Application" (status: Pending → Shortlisted / Hired)
```

### 8.6 Vendor Managing Bookings
```
Vendor Login → Vendor Dashboard
  → Pending bookings alert badge
  → Bookings list (filter: date, status)
  → View booking detail
  → [Confirm] / [Cancel] / [Mark Completed]
  → Customer notified automatically (in-app + email)
```

---

## 9. LARAVEL ARCHITECTURE

### 9.1 Folder Structure

```
app/
├── Http/
│   ├── Controllers/
│   │   ├── Auth/
│   │   │   ├── LoginController.php
│   │   │   ├── RegisterController.php
│   │   │   ├── SocialAuthController.php      (Google, Facebook)
│   │   │   └── ForgotPasswordController.php
│   │   ├── Customer/
│   │   │   ├── ProfileController.php
│   │   │   ├── AddressController.php
│   │   │   ├── OrderController.php
│   │   │   ├── WishlistController.php
│   │   │   ├── CouponController.php
│   │   │   └── PaymentController.php
│   │   ├── Vendor/
│   │   │   ├── DashboardController.php
│   │   │   ├── ProfileController.php
│   │   │   ├── Store/
│   │   │   │   ├── ProductController.php
│   │   │   │   └── OrderController.php
│   │   │   ├── Restaurant/
│   │   │   │   ├── MenuController.php
│   │   │   │   ├── TableController.php
│   │   │   │   └── BookingController.php
│   │   │   ├── Hotel/
│   │   │   │   ├── RoomController.php
│   │   │   │   └── BookingController.php
│   │   │   ├── Service/
│   │   │   │   ├── ServiceController.php
│   │   │   │   ├── StaffController.php
│   │   │   │   └── AppointmentController.php
│   │   │   └── Job/
│   │   │       ├── JobController.php
│   │   │       └── ApplicationController.php
│   │   ├── Admin/
│   │   │   ├── UserController.php
│   │   │   ├── VendorController.php
│   │   │   ├── CategoryController.php
│   │   │   ├── CommissionController.php
│   │   │   ├── CouponController.php
│   │   │   ├── DealController.php
│   │   │   ├── OrderController.php
│   │   │   ├── ReportController.php
│   │   │   ├── LanguageController.php
│   │   │   ├── CurrencyController.php
│   │   │   └── SettingsController.php
│   │   └── Frontend/
│   │       ├── HomeController.php
│   │       ├── StoreController.php
│   │       ├── RestaurantController.php
│   │       ├── HotelController.php
│   │       ├── ServiceController.php
│   │       ├── JobController.php
│   │       ├── MallController.php
│   │       ├── CartController.php
│   │       ├── CheckoutController.php
│   │       └── NearbyController.php
│   │
│   ├── Middleware/
│   │   ├── IsCustomer.php
│   │   ├── IsVendor.php
│   │   ├── IsAdmin.php
│   │   ├── CheckVendorType.php       (ensures vendor accesses correct panel)
│   │   └── SetLocale.php             (EN/AR based on session or URL prefix)
│   │
│   └── Requests/                     (one FormRequest per entity/action)
│
├── Models/
│   ├── User.php
│   ├── Language.php
│   ├── Currency.php
│   ├── Country.php
│   ├── City.php
│   ├── Vendor.php
│   ├── Category.php
│   ├── Product.php
│   ├── ProductImage.php
│   ├── ProductVariant.php
│   ├── FoodItem.php
│   ├── Service.php
│   ├── ServicePackage.php
│   ├── Staff.php
│   ├── StaffAvailability.php
│   ├── Room.php
│   ├── RoomBlockedDate.php
│   ├── Job.php
│   ├── JobApplication.php
│   ├── Order.php
│   ├── OrderItem.php
│   ├── Booking.php
│   ├── Cart.php
│   ├── CartItem.php
│   ├── Coupon.php
│   ├── UserCoupon.php
│   ├── Deal.php
│   ├── DealEntry.php
│   ├── PaymentTransaction.php
│   ├── Review.php
│   ├── Notification.php
│   ├── Wishlist.php
│   ├── UserAddress.php
│   ├── ShippingMethod.php
│   ├── Commission.php
│   ├── Media.php
│   ├── Setting.php
│   └── SeoMeta.php
│
├── Services/                         (all business logic — keep controllers thin)
│   ├── OrderService.php
│   ├── BookingService.php
│   ├── AvailabilityService.php
│   ├── CartService.php
│   ├── CouponService.php
│   ├── PaymentService.php            (Razorpay wrapper)
│   ├── ImageService.php              (Intervention Image wrapper)
│   ├── CommissionService.php
│   ├── NotificationService.php
│   ├── SeoService.php                (meta tags, JSON-LD schema builder)
│   └── CurrencyService.php           (exchange rate conversion)
│
├── Events/
│   ├── OrderPlaced.php
│   ├── BookingConfirmed.php
│   ├── BookingCancelled.php
│   └── ApplicationReceived.php
│
├── Listeners/
│   ├── SendOrderConfirmationEmail.php
│   ├── NotifyVendorOfNewOrder.php
│   └── SendBookingReminder.php
│
├── Jobs/                             (queued jobs — database driver)
│   ├── SendEmailNotification.php
│   ├── ProcessImageResize.php
│   └── SendBookingReminderJob.php
│
└── Notifications/
    ├── OrderStatusUpdated.php
    ├── BookingStatusUpdated.php
    └── NewApplicationReceived.php

resources/
├── views/
│   ├── layouts/
│   │   ├── app.blade.php             (customer frontend — LTR/RTL)
│   │   ├── vendor.blade.php          (vendor dashboard)
│   │   └── admin.blade.php           (admin panel)
│   ├── customer/
│   ├── vendor/
│   └── admin/
└── lang/
    ├── en.json          (add any language here — auto-detected)
    ├── ar.json
    ├── hi.json
    └── fr.json

routes/
├── web.php                           (public frontend)
├── auth.php                          (login, register, password reset)
├── customer.php                      (auth:web, IsCustomer — prefix: /account)
├── vendor.php                        (auth:web, IsVendor — prefix: /vendor)
└── admin.php                         (auth:web, IsAdmin — prefix: /admin)
```

### 9.2 MVC Pattern Rules

- **Models:** Eloquent relationships, scopes, mutators. No business logic.
- **Controllers:** Receive request → call Service → return view/redirect. Max ~10 lines per method.
- **Services:** All business logic lives here (availability checking, coupon validation, price calculation, commission deduction).
- **Views:** Blade only. No PHP logic in views beyond simple conditionals.
- **FormRequests:** One per action (StoreProductRequest, CreateBookingRequest, etc.)

### 9.3 Multi-Role Authentication

```php
// Single users table. Role stored in `role` column.
// config/auth.php — three guards, one users table

'guards' => [
    'web'    => ['driver' => 'session', 'provider' => 'users'], // customer
    'vendor' => ['driver' => 'session', 'provider' => 'users'], // vendor
    'admin'  => ['driver' => 'session', 'provider' => 'users'], // admin
],
```

```php
// app/Http/Middleware/IsVendor.php
if (!auth()->check() || auth()->user()->role !== 'vendor') {
    abort(403);
}

// app/Http/Middleware/CheckVendorType.php
// Usage: ->middleware('vendor.type:store,mall_store')
if (!in_array(auth()->user()->vendor->vendor_type, $allowedTypes)) {
    abort(403);
}
```

### 9.4 RTL / Localization (Dynamic)

Active locales are driven by the `languages` database table — no code change needed to add a new language.

```php
// SetLocale middleware — validates locale against active DB languages
$activeLocales = Cache::remember('active_locales', 3600, fn() =>
    Language::where('is_active', 1)->pluck('code')->toArray()
);
if (!in_array($locale, $activeLocales)) {
    $locale = config('app.fallback_locale', 'en');
}
app()->setLocale($locale);
session(['locale' => $locale]);

// routes/web.php — locale prefix (dynamic, not hardcoded)
Route::group(['prefix' => '{locale}', 'middleware' => 'set.locale'], function () {
    // all frontend routes
});

// Blade layout — RTL/LTR driven by languages.is_rtl flag
$isRtl = Cache::remember("lang_rtl_{$locale}", 3600, fn() =>
    Language::where('code', $locale)->value('is_rtl')
);
```

```html
<html lang="{{ app()->getLocale() }}" dir="{{ $isRtl ? 'rtl' : 'ltr' }}">
@if($isRtl)
    <link rel="stylesheet" href="{{ asset('front/css/style-rtl.css') }}">
@else
    <link rel="stylesheet" href="{{ asset('front/css/style-ltr.css') }}">
@endif
```

**To add a new language (e.g., French):**
1. Create `resources/lang/fr.json` with translated keys
2. Insert row into `languages` table: `{ code: 'fr', name: 'French', is_rtl: 0, is_active: 1 }`
3. That's it — no code changes needed

**Lang file structure:**
```
resources/lang/
├── en.json       { "welcome": "Welcome", "book_now": "Book Now", ... }
├── ar.json       { "welcome": "مرحباً", "book_now": "احجز الآن", ... }
├── hi.json       { "welcome": "स्वागत", "book_now": "अभी बुक करें", ... }
└── fr.json       { "welcome": "Bienvenue", "book_now": "Réservez maintenant", ... }
```

All UI text uses `__('key')` or `@lang('key')` — never hardcoded strings in Blade.

---

## 10. ✅ IMAGE HANDLING STRATEGY

### Tool: Intervention Image v3 (free, open-source)

```bash
composer require intervention/image
```

### Three sizes for every uploaded image

| Variant | Dimensions | Quality | Use |
|---|---|---|---|
| Original | Up to 1200×900 | 80% | Lightbox / zoom |
| Medium | 600×450 | 70% | Product grid, detail page |
| Thumb | 150×150 | 60% | Cart, small cards, avatars |

### ImageService.php

```php
namespace App\Services;

use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class ImageService
{
    private ImageManager $manager;

    public function __construct()
    {
        $this->manager = new ImageManager(new Driver());
    }

    /**
     * Process and store an uploaded image in 3 sizes.
     * Returns array of stored paths.
     */
    public function store(UploadedFile $file, string $folder): array
    {
        $name = uniqid() . '.webp';
        $basePath = "uploads/{$folder}";

        $image = $this->manager->read($file);

        // Original (max 1200px wide, 80% quality)
        $original = $image->scaleDown(width: 1200);
        $originalPath = "{$basePath}/original/{$name}";
        Storage::put($originalPath, $original->toWebp(80));

        // Medium (600px wide, 70% quality)
        $medium = $image->scaleDown(width: 600);
        $mediumPath = "{$basePath}/medium/{$name}";
        Storage::put($mediumPath, $medium->toWebp(70));

        // Thumb (150×150 crop, 60% quality)
        $thumb = $image->coverDown(150, 150);
        $thumbPath = "{$basePath}/thumb/{$name}";
        Storage::put($thumbPath, $thumb->toWebp(60));

        return [
            'original' => $originalPath,
            'medium'   => $mediumPath,
            'thumb'    => $thumbPath,
        ];
    }
}
```

### Usage in a controller

```php
// In ProductController (vendor panel)
public function store(StoreProductRequest $request, ImageService $imageService)
{
    $product = Product::create($request->safe()->except('images'));

    foreach ($request->file('images', []) as $file) {
        $paths = $imageService->store($file, 'products');
        $product->images()->create($paths);
    }
}
```

### Image Serving

- Store images in `storage/app/public/uploads/` → symlinked to `public/storage/`
- Serve via Laravel's built-in asset helper: `asset(Storage::url($path))`
- No CDN needed for MVP. If traffic grows, move to Cloudflare R2 (free 10GB/month) — OPTIONAL.

---

## 11. ✅ PAYMENT INTEGRATION — RAZORPAY

### Why Razorpay
- Free to integrate. Charges only per transaction (no monthly fee).
- Simple PHP SDK, well-documented.

```bash
composer require razorpay/razorpay
```

### .env Configuration

```env
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxx
```

### PaymentService.php

```php
namespace App\Services;

use Razorpay\Api\Api;

class PaymentService
{
    private Api $api;

    public function __construct()
    {
        $this->api = new Api(
            config('services.razorpay.key_id'),
            config('services.razorpay.key_secret')
        );
    }

    public function createOrder(float $amount, string $orderRef): array
    {
        $order = $this->api->order->create([
            'amount'          => (int)($amount * 100), // in paise/halalas
            'currency'        => 'SAR',
            'receipt'         => $orderRef,
            'payment_capture' => 1,
        ]);

        return [
            'razorpay_order_id' => $order->id,
            'amount'            => $order->amount,
            'currency'          => $order->currency,
        ];
    }

    public function verifyPayment(string $orderId, string $paymentId, string $signature): bool
    {
        try {
            $this->api->utility->verifyPaymentSignature([
                'razorpay_order_id'   => $orderId,
                'razorpay_payment_id' => $paymentId,
                'razorpay_signature'  => $signature,
            ]);
            return true;
        } catch (\Exception $e) {
            return false;
        }
    }
}
```

### Checkout Flow (Blade)

```html
<!-- Blade: customer/checkout.blade.php -->
<button id="razorpay-btn">Pay {{ $order->total }} SAR</button>

<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
<script>
var options = {
    key: "{{ config('services.razorpay.key_id') }}",
    amount: "{{ $razorpayOrder['amount'] }}",
    currency: "SAR",
    order_id: "{{ $razorpayOrder['razorpay_order_id'] }}",
    name: "Rawahi",
    handler: function(response) {
        document.getElementById('razorpay_payment_id').value = response.razorpay_payment_id;
        document.getElementById('razorpay_signature').value = response.razorpay_signature;
        document.getElementById('payment-form').submit();
    }
};
var rzp = new Razorpay(options);
document.getElementById('razorpay-btn').addEventListener('click', function(){ rzp.open(); });
</script>
```

### config/services.php

```php
'razorpay' => [
    'key_id'     => env('RAZORPAY_KEY_ID'),
    'key_secret' => env('RAZORPAY_KEY_SECRET'),
],
```

---

## 12. ✅ UNIFIED BOOKING SYSTEM

All bookings (room / table / appointment) share one `bookings` table and one `BookingService`. The `booking_type` column determines which fields are active.

### BookingService.php — Core Logic

```php
namespace App\Services;

use App\Models\Booking;
use App\Models\Order;

class BookingService
{
    /**
     * Check availability before creating a booking.
     * Uses lockForUpdate() to prevent race conditions.
     */
    public function checkAvailability(array $params): bool
    {
        return DB::transaction(function () use ($params) {
            $conflict = Booking::where('vendor_id', $params['vendor_id'])
                ->where('booking_type', $params['type'])
                ->where('booking_date', $params['date'])
                ->where('status', '!=', 'cancelled')
                ->when($params['type'] === 'appointment', function ($q) use ($params) {
                    $q->where('staff_id', $params['staff_id'])
                      ->where('booking_time', $params['time']);
                })
                ->when($params['type'] === 'table', function ($q) use ($params) {
                    $q->where('table_section_id', $params['section_id'])
                      ->where('booking_time', $params['time']);
                })
                ->lockForUpdate()
                ->exists();

            return !$conflict;
        });
    }

    public function create(Order $order, array $bookingData): Booking
    {
        return Booking::create([
            'order_id'    => $order->id,
            'user_id'     => $order->user_id,
            'vendor_id'   => $order->vendor_id,
            'booking_type'=> $bookingData['type'],
            ...$bookingData,
        ]);
    }
}
```

### Slot Auto-Generation (Service Vendor)

```php
// AvailabilityService.php

public function getAvailableSlots(int $vendorId, int $staffId, string $date): array
{
    $dayOfWeek = Carbon::parse($date)->dayOfWeek;
    $availability = StaffAvailability::where('staff_id', $staffId)
        ->where('day_of_week', $dayOfWeek)->first();

    if (!$availability) return [];

    $slots = [];
    $current = Carbon::parse($date . ' ' . $availability->start_time);
    $end = Carbon::parse($date . ' ' . $availability->end_time);

    while ($current < $end) {
        $slotTime = $current->format('H:i');

        $booked = Booking::where('staff_id', $staffId)
            ->where('booking_date', $date)
            ->where('booking_time', $slotTime)
            ->where('status', '!=', 'cancelled')
            ->exists();

        $slots[] = ['time' => $slotTime, 'available' => !$booked];
        $current->addMinutes(30); // configurable interval
    }

    return $slots;
}
```

---

## 13. ✅ NOTIFICATION STRATEGY (Zero Cost)

### Database Notifications (primary — free)

Laravel's built-in database notification channel. No external service needed.

```php
// app/Notifications/BookingStatusUpdated.php
class BookingStatusUpdated extends Notification
{
    public function via($notifiable): array
    {
        return ['database', 'mail']; // both channels
    }

    public function toDatabase($notifiable): array
    {
        return [
            'title'      => 'Booking ' . ucfirst($this->status),
            'body'       => 'Your booking on ' . $this->booking->booking_date . ' has been ' . $this->status,
            'booking_id' => $this->booking->id,
        ];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Booking Update — Rawahi')
            ->line('Your booking status: ' . $this->status)
            ->action('View Booking', route('customer.orders.show', $this->booking->order_id));
    }
}
```

### Email (Laravel built-in Mailer — free with SMTP)

- Use **Mailtrap** for development (free tier)
- Use **Gmail SMTP** or **Brevo (Sendinblue)** free tier for production (300 emails/day free)
- Configure in `.env`:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.brevo.com
MAIL_PORT=587
MAIL_USERNAME=your_brevo_login
MAIL_PASSWORD=your_brevo_key
MAIL_FROM_ADDRESS=noreply@rawahi.com
MAIL_FROM_NAME="Rawahi"
```

### Queue (Database driver — free, no Redis needed for MVP)

```env
QUEUE_CONNECTION=database
```

```bash
php artisan queue:table && php artisan migrate
php artisan queue:work --daemon  # run via Supervisor on server
```

All emails + image processing + booking reminders dispatched as queued jobs.

### Real-time Notifications (Optional, free self-hosted)

```bash
composer require beyondcode/laravel-websockets  # free, self-hosted Pusher alternative
```

- Runs on your own server on port 6001
- Same Pusher JS client on frontend — zero extra cost
- For MVP, database polling every 30 seconds is sufficient (simpler, no extra setup)

---

## 14. ✅ FREE PACKAGE STACK

| Package | Purpose | Cost |
|---|---|---|
| `laravel/socialite` | Google + Facebook OAuth login | Free |
| `intervention/image` | Image resize + compression (3 sizes) | Free |
| `spatie/laravel-permission` | Role & permission management | Free |
| `laravel/sanctum` | API token auth (for future mobile app) | Free (built-in) |
| `spatie/laravel-translatable` | EN/AR translatable model fields | Free |
| `mcamara/laravel-localization` | Route-level locale switching (EN/AR) | Free |
| `barryvdh/laravel-dompdf` | Invoice/order PDF generation | Free |
| `razorpay/razorpay` | Payment processing SDK | Free (pay per transaction) |
| `beyondcode/laravel-websockets` | Self-hosted real-time WebSockets | Free |
| `spatie/laravel-sitemap` | SEO sitemap generation | Free |
| `spatie/laravel-sluggable` | Auto-generate URL slugs for vendors, products, jobs, services | Free |
| `yajra/laravel-datatables` | Admin panel server-side tables | Free |
| `mcamara/laravel-localization` | Dynamic locale prefix routing | Free |
| `league/flysystem-aws-s3-v3` | S3-compatible storage (Cloudflare R2 free tier) | Free (OPTIONAL) |

> All packages above are open-source. No paid SaaS dependency for the core platform.

---

## 15. ✅ DEVELOPMENT BUILD ORDER

Build in this sequence to ensure each layer depends on what's already done:

**Phase 1 — Foundation (Week 1–2)**
1. Laravel project setup, database migrations, Eloquent models
2. Multi-role auth (customer register/login, vendor login, admin login)
3. Google + Facebook OAuth (Socialite)
4. Image upload with Intervention Image (ImageService)
5. Dynamic multi-language setup (languages table, SetLocale middleware, JSON lang files, RTL layout)
6. Multi-currency setup (currencies table, CurrencyService, vendor currency assignment)
7. Countries & cities tables (seeded from open dataset)

**Phase 2 — Customer Core (Week 3–4)**
1. Customer profile + address book
2. Store listing + product listing + product detail
3. Cart (DB-backed) + Checkout + Razorpay payment
4. My Orders (unified — shopping type first)
5. Wishlist

**Phase 3 — Bookings (Week 5–7)**
1. Booking system foundation (BookingService, AvailabilityService)
2. Service / Salon: service listing → appointment booking → cart → checkout
3. Hotel: room listing → room booking → cart → checkout
4. Restaurant: table booking → cart → checkout
5. Restaurant food delivery → cart → checkout

**Phase 4 — Vendor Panels (Week 8–10)**
1. Vendor onboarding + approval workflow
2. Store vendor panel (products CRUD, orders management)
3. Service vendor panel (services, staff, slots, appointments)
4. Hotel vendor panel (rooms, availability calendar, bookings)
5. Restaurant vendor panel (menu, tables, bookings, food orders)
6. Job provider panel (job posts, applications)

**Phase 5 — Admin Panel (Week 11–12)**
1. Admin dashboard + user/vendor management
2. Category management + commission settings
3. Deals & Coupons management
4. Platform settings + CMS pages
5. Reports (revenue, bookings, top vendors)

**Phase 6 — Polish (Week 13–14)**
1. Deals & Coupons (customer-facing)
2. Nearby Map (Leaflet.js + OpenStreetMap)
3. Review & Rating system
4. Email notifications + booking reminders (queued jobs)
5. Job applications (CV upload + tracking)
6. SEO: slug fields, seo_meta table, dynamic meta Blade partial, JSON-LD schema
7. Sitemap generation (spatie/laravel-sitemap)
8. Performance: eager loading audit, pagination everywhere, query caching
9. Admin: Language manager + Currency manager UI

---

---

## 16. ✅ GLOBAL SUPPORT

The platform is not locked to any country or currency. Every component is designed for global deployment.

### Multi-Currency

Each vendor sets their own currency. The `currencies` table holds exchange rates (admin-updated). Prices are stored in the vendor's currency and displayed as-is (no live conversion for MVP — optional upgrade later).

```php
// CurrencyService.php
class CurrencyService
{
    public function format(float $amount, string $currencyCode): string
    {
        $currency = Cache::remember("currency:{$currencyCode}", 3600, fn() =>
            Currency::where('code', $currencyCode)->first()
        );
        return $currency->symbol . ' ' . number_format($amount, 2);
    }

    public function convert(float $amount, string $from, string $to): float
    {
        $fromRate = Cache::remember("currency_rate:{$from}", 3600, fn() =>
            Currency::where('code', $from)->value('exchange_rate')
        );
        $toRate = Cache::remember("currency_rate:{$to}", 3600, fn() =>
            Currency::where('code', $to)->value('exchange_rate')
        );
        return round($amount / $fromRate * $toRate, 2);
    }
}
```

### Timezone Handling

All datetimes stored in UTC in the database. Displayed to users/vendors in their local timezone.

```php
// Vendor model
protected $casts = [
    'created_at' => 'datetime',
];

// In booking display — convert UTC to vendor timezone
$bookingDisplay = $booking->booking_date->timezone($vendor->timezone)->format('d M Y h:i A');

// config/app.php
'timezone' => 'UTC',  // always store UTC

// Blade display helper
{{ $booking->booking_date->timezone(auth()->user()->timezone ?? 'UTC')->format('d M Y, h:i A') }}
```

### Country & City Management

- Admin manages countries and cities via the admin panel (add/edit/activate)
- Vendor selects their country + city during onboarding
- Customer selects their country + city in profile
- Cities include timezone — used for booking display

### Admin: Global Settings

Add to `settings` table (admin-configurable):
- `default_currency` — fallback currency code
- `default_locale` — fallback language code
- `supported_timezones` — comma-separated list (or derive from cities table)

---

## 17. ✅ MULTI-LANGUAGE SYSTEM

### How it works

Languages are managed via the `languages` database table. Adding a new language requires:
1. Creating `resources/lang/{code}.json`
2. Inserting a row in the `languages` table

No code changes, no redeployment. RTL is determined by the `is_rtl` flag in the `languages` table.

### Admin Language Manager

Admin panel at `/admin/languages`:
- List all languages (active/inactive toggle)
- Add language: code, name, native name, RTL flag, sort order
- Cannot delete a language — only deactivate (preserves translated content)

### All UI text uses translation keys

```blade
{{-- Never hardcode text in Blade --}}
{{ __('store.add_to_cart') }}
{{ __('booking.select_time_slot') }}
{{ __('auth.sign_in') }}

{{-- With placeholders --}}
{{ __('order.items_count', ['count' => $order->items->count()]) }}
```

### Vendor content (spatie/laravel-translatable)

Vendor-managed content (product names, service names, descriptions) uses `_en` / `_ar` / `_fr` columns. The `spatie/laravel-translatable` package handles this via JSON column — or stick with explicit columns per locale for simplicity.

```php
// Product model — explicit columns approach (simpler, no extra package needed)
public function getNameAttribute(): string
{
    $locale = app()->getLocale();
    $column = "name_{$locale}";
    return $this->$column ?? $this->name_en; // fallback to English
}
```

### Detecting active languages for nav switcher

```php
// In AppServiceProvider or View Composer
View::composer('layouts.app', function ($view) {
    $view->with('activeLanguages', Cache::remember('active_languages', 3600, fn() =>
        Language::where('is_active', 1)->orderBy('sort_order')->get()
    ));
});
```

```html
<!-- Language switcher in nav (Blade) -->
@foreach($activeLanguages as $lang)
    <a class="dropdown-item" href="{{ route('locale.switch', $lang->code) }}">
        {{ $lang->native_name }}
    </a>
@endforeach
```

---

## 18. ✅ SEO REQUIREMENTS

### Slug System

Every vendor, product, service, and job has a human-readable slug URL.

```bash
composer require spatie/laravel-sluggable
```

```php
// Product model
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Product extends Model
{
    use HasSlug;

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('name_en')
            ->saveSlugsTo('slug')
            ->slugsShouldBeNoLongerThan(80);
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
```

**Clean URL examples:**
```
/stores/aura-beauty-salon           (vendor)
/stores/aura-beauty-salon/haircut   (service)
/hotels/grand-palace-hotel          (vendor)
/jobs/senior-php-developer          (job post)
```

### Dynamic Meta Tags

Every page gets its own meta title, description, and keywords. The `seo_meta` table stores these per model.

```php
// SeoService.php
class SeoService
{
    public function getMeta(Model $model): ?SeoMeta
    {
        return Cache::remember(
            "seo_meta:{$model->getMorphClass()}:{$model->id}",
            3600,
            fn() => SeoMeta::where('model_type', $model->getMorphClass())
                          ->where('model_id', $model->id)
                          ->first()
        );
    }

    public function getJsonLdForVendor(Vendor $vendor): string
    {
        return json_encode([
            '@context'    => 'https://schema.org',
            '@type'       => 'LocalBusiness',
            'name'        => $vendor->name,
            'address'     => ['@type' => 'PostalAddress', 'addressLocality' => $vendor->city->name_en],
            'telephone'   => $vendor->user->mobile,
            'aggregateRating' => [
                '@type'       => 'AggregateRating',
                'ratingValue' => $vendor->avg_rating,
                'reviewCount' => $vendor->reviews_count,
            ],
        ]);
    }
}
```

### Blade SEO Partial

```html
{{-- resources/views/partials/seo.blade.php --}}
<title>{{ $seo->meta_title ?? $defaultTitle }} — Rawahi</title>
<meta name="description" content="{{ $seo->meta_description ?? $defaultDescription }}">
<meta name="keywords" content="{{ $seo->meta_keywords ?? '' }}">
<meta property="og:title" content="{{ $seo->og_title ?? $seo->meta_title ?? $defaultTitle }}">
<meta property="og:description" content="{{ $seo->og_description ?? $seo->meta_description ?? '' }}">
@if($seo?->og_image)
    <meta property="og:image" content="{{ asset('storage/' . $seo->og_image) }}">
@endif
@if($jsonLd ?? false)
    <script type="application/ld+json">{!! $jsonLd !!}</script>
@endif
```

```php
// In controller
public function show(Vendor $vendor)
{
    $seo = app(SeoService::class)->getMeta($vendor);
    $jsonLd = app(SeoService::class)->getJsonLdForVendor($vendor);
    return view('frontend.vendor.show', compact('vendor', 'seo', 'jsonLd'));
}
```

### Sitemap Generation

```php
// routes/web.php
Route::get('/sitemap.xml', [SitemapController::class, 'index']);

// SitemapController.php
use Spatie\Sitemap\Sitemap;
use Spatie\Sitemap\Tags\Url;

public function index()
{
    return Sitemap::create()
        ->add(Url::create('/')->setPriority(1.0))
        ->add(Vendor::approved()->get()->map(fn($v) =>
            Url::create("/stores/{$v->slug}")->setLastModificationDate($v->updated_at)
        ))
        ->add(Product::active()->get()->map(fn($p) =>
            Url::create("/products/{$p->slug}")
        ))
        ->add(Job::active()->get()->map(fn($j) =>
            Url::create("/jobs/{$j->slug}")
        ))
        ->toResponse(request());
}
```

**Schedule sitemap refresh** (add to `routes/console.php`):
```php
Schedule::call(fn() => Artisan::call('sitemap:generate'))->daily();
```

### SEO Management in Vendor Panel

Vendor panel includes an "SEO" tab on every profile/product/service edit page:
- Meta Title
- Meta Description
- Meta Keywords
- OG Image upload

Admin can also override SEO meta for any page via the admin panel.

### URL rules

| ❌ Bad | ✅ Good |
|---|---|
| `/products?id=123` | `/stores/aura/haircut-for-women` |
| `/vendor?type=hotel&id=45` | `/hotels/grand-palace-hotel` |
| `/jobs?id=88` | `/jobs/senior-php-developer` |

---

## 19. ✅ PERFORMANCE & BEST PRACTICES

### Caching Strategy

```php
// Cache expensive queries — always use Cache::remember()
$categories = Cache::remember('categories_tree', 3600, fn() =>
    Category::with('children')->whereNull('parent_id')->get()
);

$featuredVendors = Cache::remember('featured_vendors', 1800, fn() =>
    Vendor::approved()->with('city')->inRandomOrder()->limit(8)->get()
);

// Invalidate on model change using model observer
class VendorObserver
{
    public function saved(Vendor $vendor): void
    {
        Cache::forget("vendor:{$vendor->slug}");
        Cache::forget('featured_vendors');
    }
}
```

**Cache driver:** Use `file` driver for MVP (zero cost). Switch to `redis` for production scale.

```env
CACHE_STORE=file     # MVP
# CACHE_STORE=redis  # Production
```

### Prevent N+1 Queries — Eager Loading

```php
// ❌ N+1 — triggers one query per vendor
$vendors = Vendor::all();
foreach ($vendors as $v) { echo $v->city->name; }

// ✅ Eager load — 2 queries total
$vendors = Vendor::with(['city', 'category', 'media'])->approved()->paginate(12);

// ✅ Products with all relations in one go
$products = Product::with(['vendor', 'images', 'category', 'variants'])
    ->where('status', 'active')
    ->paginate(20);
```

Use Laravel Debugbar in development to catch N+1 issues before they hit production:
```bash
composer require barryvdh/laravel-debugbar --dev
```

### Pagination — Always

```php
// ❌ Never — loads entire table
$products = Product::where('vendor_id', $vendorId)->get();

// ✅ Always paginate
$products = Product::where('vendor_id', $vendorId)->paginate(20);
$orders = Order::where('user_id', auth()->id())->latest()->paginate(15);
$bookings = Booking::where('vendor_id', $vendorId)->paginate(25);
```

In Blade:
```html
{{ $products->links() }}  {{-- renders Bootstrap pagination --}}
```

### Image Lazy Loading

All product and vendor images use native browser lazy loading:

```html
<img src="{{ asset('storage/' . $product->image_medium) }}"
     loading="lazy"
     alt="{{ $product->name }}"
     width="600" height="450">
```

Always set `width` and `height` attributes to prevent cumulative layout shift (CLS).

### Select Only What You Need

```php
// ❌ Loads all 30+ columns
$vendors = Vendor::all();

// ✅ Load only what the listing page needs
$vendors = Vendor::select('id', 'name', 'slug', 'logo', 'city_id', 'vendor_type')
    ->with(['city:id,name_en'])
    ->approved()->paginate(12);
```

### DB Indexes Checklist

All high-query columns must be indexed (already included in Section 7 schemas):

| Table | Indexed Columns |
|---|---|
| vendors | `slug`, `vendor_type`, `status` |
| products | `vendor_id`, `category_id`, `status`, `slug` |
| orders | `user_id`, `vendor_id`, `order_type`, `status` |
| bookings | `booking_date`, `staff_id`, `room_id`, `status` |
| jobs | `vendor_id`, `status`, `slug` |
| seo_meta | `model_type`, `model_id` (composite) |

### Rate Limiting (API protection)

```php
// routes/api.php — prevent abuse
Route::middleware('throttle:60,1')->group(function () {
    Route::get('/vendors', [VendorController::class, 'index']);
});

// Stricter for payment endpoints
Route::middleware('throttle:10,1')->post('/checkout', [CheckoutController::class, 'store']);
```

---

## 20. KEY ARCHITECTURE DECISIONS

### Unified Order System
All transactions go through the `orders` table with an `order_type` discriminator. This directly matches the My Orders UI which shows Shopping / Booking / Food Delivery / Job Application in one list with the same status tabs (Ongoing / Completed / Cancelled).

### Unified Booking Table
One `bookings` table with `booking_type` (room / table / appointment). Nullable columns serve the right booking type. This avoids 3 separate tables while staying simple to query.

### Vendor Type Strategy
Single `vendors` table with `vendor_type` column. Vendor-specific data (rooms, staff, food items, jobs) lives in dedicated tables linked via `vendor_id`. The `CheckVendorType` middleware gates access so a restaurant vendor cannot access the hotel panel.

### Double-Booking Prevention
Use `DB::transaction()` with `lockForUpdate()` when creating any booking. This ensures two concurrent requests for the same slot cannot both succeed at the database level.

### Cart Merge on Login
Guest cart uses `session_id`. On login, the guest cart items merge into the authenticated user's cart and the guest cart is deleted.

### Image Storage
All images stored in `storage/app/public/uploads/`. Processed to 3 WebP variants immediately on upload via a queued job (`ProcessImageResize`). Use `storage:link` artisan command to expose publicly. No CDN required for MVP.

### Queue Driver
Use `database` queue driver for MVP — no Redis, no extra server. Switch to Redis if job queue volume grows (>1000 jobs/hour).

### Settings Table
Platform config (VAT rate, Razorpay keys reference, nearby radius) stored in a `settings` key-value table, cached in Laravel's cache (file driver). Admin can update without a code deploy.

```php
// Helper
function setting(string $key, $default = null)
{
    return Cache::remember("setting:{$key}", 3600, fn() =>
        Setting::where('key', $key)->value('value') ?? $default
    );
}
```

### Global-First Design
No hardcoded country, currency, or language anywhere in the codebase. All locale and currency decisions are driven by database tables (`languages`, `currencies`) managed by the admin. Adding a new language or currency requires zero code changes.

### SEO by Default
Every routable entity (vendor, product, service, job) has a slug. Every page loads its SEO meta from the `seo_meta` table via a polymorphic relationship, with sensible defaults if no custom meta is set.

---

*Documentation Version 3.0 — Global platform edition.*
*Build target: Laravel 11.x + MySQL 8 + Razorpay + Intervention Image + Multi-language + SEO.*

/* Veyro demo catalog and seed data. Brand strings use Veyro. */
window.VEYRO = window.VEYRO || {};

VEYRO.STORE = {
  name: "Veyro",
  tagline: "Everyday tech, home and style — delivered fast.",
  announcement: "Free standard shipping on orders over €75 · 30-day free returns",
  email: "support@veyro.test",
  phone: "+49 30 1234 5678",
  address: "Veyro Platz 7, 10115 Berlin, Germany",
  hours: "Mon–Fri 9:00–18:00 CET",
  freeShip: 75,
};

VEYRO.CATEGORIES = [
  { id: "electronics", name: "Electronics", desc: "Phones, laptops, audio and smart devices.", icon: "cpu", children: [
    { id: "smartphones", name: "Smartphones" }, { id: "laptops", name: "Laptops" },
    { id: "audio", name: "Audio" }, { id: "wearables", name: "Wearables" }, { id: "smart-home", name: "Smart Home" },
  ]},
  { id: "home-kitchen", name: "Home & Kitchen", desc: "Cookware, appliances and home essentials.", icon: "home", children: [
    { id: "cookware", name: "Cookware" }, { id: "small-appliances", name: "Small Appliances" }, { id: "home-decor", name: "Home Decor" },
  ]},
  { id: "fashion", name: "Fashion", desc: "Clothing, shoes and accessories.", icon: "shirt", children: [
    { id: "men", name: "Men" }, { id: "women", name: "Women" }, { id: "shoes", name: "Shoes" }, { id: "bags-accessories", name: "Bags & Accessories" },
  ]},
  { id: "beauty-care", name: "Beauty & Care", desc: "Skincare, haircare and grooming.", icon: "sparkle", children: [
    { id: "skincare", name: "Skincare" }, { id: "hair-grooming", name: "Hair & Grooming" },
  ]},
  { id: "sports-outdoors", name: "Sports & Outdoors", desc: "Fitness gear, outdoor and cycling.", icon: "activity", children: [
    { id: "fitness", name: "Fitness" }, { id: "outdoor-camping", name: "Outdoor & Camping" },
  ]},
  { id: "books-media", name: "Books & Media", desc: "Bestsellers, learning and entertainment.", icon: "book", children: [
    { id: "books", name: "Books" },
  ]},
  { id: "toys-games", name: "Toys & Games", desc: "Games, puzzles and creative play.", icon: "puzzle", children: [
    { id: "board-games", name: "Board Games" },
  ]},
  { id: "office-desk", name: "Office & Desk", desc: "Workspace furniture, stationery and storage.", icon: "briefcase", children: [
    { id: "desk-setup", name: "Desk Setup" },
  ]},
];

VEYRO.SHIPPING = [
  { id: "standard", name: "Standard", detail: "Tracked parcel delivery · 3–5 business days", cartDetail: "3–5 business days", cost: 4.99, freeOver: 75 },
  { id: "express", name: "Express", detail: "Priority handling, next working days · 1–2 business days", cartDetail: "1–2 business days", cost: 12.99 },
  { id: "collect", name: "Click & Collect", detail: "Pick up at the Berlin showroom · 1 business day", cartDetail: "1 business day", cost: 0 },
];

VEYRO.COUPONS = {
  WELCOME10: { code: "WELCOME10", type: "percent", value: 10, max: 50, label: "10% off (max €50.00)" },
  SAVE20: { code: "SAVE20", type: "fixed", value: 20, min: 150, label: "€20 off orders over €150" },
  FREESHIP: { code: "FREESHIP", type: "free_shipping", min: 25, label: "Free shipping" },
};

function P(p) {
  const price = p.sale != null ? p.sale : p.price;
  const compare = p.sale != null ? p.price : null;
  const discount = compare ? Math.round((1 - price / compare) * 100) : 0;
  return Object.assign({
    status: "active", featured: false, isNew: false, trending: false, bestseller: false,
    sold: 40, rating: 0, reviewCount: 0, stockAlert: 5, specs: [], reviews: [],
    image: p.image || "assets/products/" + p.id + ".jpg",
  }, p, { current: price, compare, discount });
}

VEYRO.PRODUCTS = [
  P({ id: "airbook-14", name: "Voltix AirBook 14 Laptop – Ryzen 7, 16 GB, 512 GB", brand: "Voltix", cat: "electronics", sub: "laptops", price: 1099, sale: 999, stock: 18, sku: "VOL-AB14-R7", rating: 4.6, reviewCount: 2, sold: 86, isNew: true, featured: true, icon: "laptop", bg: "#e8f1ff",
    short: "A light 14-inch laptop for work, study and travel.", desc: "Ryzen 7 performance, a bright 14-inch display and all-day battery life in a slim aluminium body.",
    specs: [["Processor","AMD Ryzen 7"],["Memory","16 GB"],["Storage","512 GB SSD"],["Display","14-inch IPS"]] }),
  P({ id: "workbook-15", name: "Voltix WorkBook 15 Laptop — Core i5, 8 GB, 256 GB", brand: "Voltix", cat: "electronics", sub: "laptops", price: 649, stock: 3, sku: "VOL-WB15-I5", rating: 4.0, reviewCount: 1, sold: 98, icon: "laptop", bg: "#eef2ff",
    short: "A dependable 15-inch laptop for everyday work.", desc: "Core i5 power, a full-size keyboard and a 15-inch display for documents, browsing and video calls.",
    specs: [["Processor","Intel Core i5"],["Memory","8 GB"],["Storage","256 GB SSD"],["Display","15.6-inch"]] }),
  P({ id: "nova-x", name: "Voltix Nova X 5G Smartphone 128 GB", brand: "Voltix", cat: "electronics", sub: "smartphones", price: 699, sale: 629, stock: 22, sku: "VOL-NOVA-X", rating: 4.5, reviewCount: 3, sold: 210, icon: "phone", bg: "#eaf4ff",
    short: "A bright 5G phone with a long-lasting battery.", desc: "6.5-inch OLED display, dual cameras and 128 GB of storage.",
    specs: [["Display","6.5-inch OLED"],["Storage","128 GB"],["Network","5G"],["Battery","5000 mAh"]] }),
  P({ id: "pulse-anc", name: "Aurion Pulse ANC Wireless Headphones", brand: "Aurion", cat: "electronics", sub: "audio", price: 199, sale: 149, stock: 74, sku: "AUR-PLS-ANC", rating: 4.6, reviewCount: 4, sold: 642, featured: true, bestseller: true, trending: true, icon: "headphones", bg: "#eef2ff",
    short: "Over-ear headphones with adaptive noise cancelling.", desc: "Soft ear cups, 30-hour battery and clear calls. Limited stock on the current colourway.",
    specs: [["Type","Over-ear"],["Battery","30 hours"],["ANC","Adaptive"],["Connection","Bluetooth 5.3"]] }),
  P({ id: "boom-mini", name: "Aurion Boom Mini Bluetooth Speaker", brand: "Aurion", cat: "electronics", sub: "audio", price: 59, sale: 49, stock: 140, sku: "AUR-BOOM-MINI", rating: 4.5, reviewCount: 2, sold: 380, icon: "speaker", bg: "#eef6ff",
    short: "A pocket speaker with surprisingly full sound.", desc: "IPX6 splash resistance and 12 hours of playback.",
    specs: [["Battery","12 hours"],["Rating","IPX6"],["Weight","280 g"]] }),
  P({ id: "buds-pro", name: "Aurion Buds Pro True Wireless Earbuds", brand: "Aurion", cat: "electronics", sub: "audio", price: 129, stock: 0, sku: "AUR-BDS-PRO", rating: 4.4, reviewCount: 2, sold: 520, bestseller: true, icon: "earbuds", bg: "#f3f4f6",
    short: "Compact earbuds with a charging case.", desc: "Secure fit, wireless charging case and clear voice pickup.",
    specs: [["Battery","6 + 18 hours"],["Case","Wireless"],["ANC","Yes"]] }),
  P({ id: "watch-s2", name: "Voltix Pulse Smartwatch S2", brand: "Voltix", cat: "electronics", sub: "wearables", price: 179, sale: 159, stock: 31, sku: "VOL-WATCH-S2", rating: 4.3, reviewCount: 2, sold: 140, icon: "watch", bg: "#eef2ff",
    short: "Fitness tracking with a bright always-on display.", desc: "Heart-rate, sleep and workout tracking with 7-day battery life.",
    specs: [["Display","1.4-inch AMOLED"],["Battery","7 days"],["Water","5 ATM"]] }),
  P({ id: "home-hub", name: "Voltix Home Hub Mini", brand: "Voltix", cat: "electronics", sub: "smart-home", price: 89, stock: 40, sku: "VOL-HUB-MINI", rating: 4.2, reviewCount: 1, sold: 77, icon: "hub", bg: "#eef6ff",
    short: "A compact hub for lights, plugs and sensors.", desc: "Works with the Veyro smart-home range and major voice assistants.",
    specs: [["Wi-Fi","Dual band"],["Matter","Yes"],["Power","USB-C"]] }),
  P({ id: "usb-hub", name: "Voltix 7-in-1 USB-C Hub", brand: "Voltix", cat: "electronics", sub: "laptops", price: 39.9, stock: 64, sku: "VOL-HUB-7", rating: 4.1, reviewCount: 1, sold: 190, icon: "hub", bg: "#f1f5f9",
    short: "HDMI, USB-A, SD and pass-through charging.", desc: "Aluminium hub for laptops with a single USB-C port.",
    specs: [["Ports","7"],["HDMI","4K 30 Hz"],["Power","100 W PD"]] }),
  P({ id: "barista", name: "Kochwerk Barista Espresso Machine", brand: "Kochwerk", cat: "home-kitchen", sub: "small-appliances", price: 349, sale: 299, stock: 17, sku: "KOC-ESP-BAR", rating: 4.5, reviewCount: 2, sold: 176, featured: true, icon: "espresso", bg: "#fff6d8",
    short: "15-bar espresso machine with steam wand and precise temperature control.",
    desc: "Café-style coffee at home. A 15-bar Italian pump and PID temperature control pull consistent shots, and the commercial-style steam wand textures milk for latte art.\n\nIncludes a 58 mm portafilter, single and double baskets, a milk jug and a tamper.",
    specs: [["Brand","Kochwerk"],["Pump pressure","15 bar"],["Temperature control","PID"],["Water tank","2 L, removable"],["Portafilter","58 mm"],["Power","1,600 W"],["SKU","KOC-ESP-BAR"]],
    reviews: [
      { name: "Lukas N.", rating: 5, title: "Great machine, learning curve", body: "Steam wand is powerful. Read the manual first — temperature control makes a real difference.", date: "Oct 18, 2026", verified: true },
      { name: "Jonas W.", rating: 4, title: "Café quality at home", body: "Took a few days to dial in the grind, but now my flat whites are as good as my local café.", date: "Oct 11, 2026", verified: true },
    ] }),
  P({ id: "airfryer", name: "Kochwerk Digital Air Fryer 5.5 L", brand: "Kochwerk", cat: "home-kitchen", sub: "small-appliances", price: 119, stock: 28, sku: "KOC-AF-55", rating: 4.4, reviewCount: 3, sold: 240, icon: "airfryer", bg: "#fff4e8",
    short: "Crisp results with little or no oil.", desc: "5.5 litre basket, digital presets and a dishwasher-safe tray.",
    specs: [["Capacity","5.5 L"],["Power","1,500 W"],["Presets","8"]] }),
  P({ id: "pan-28", name: "Kochwerk Non-Stick Frying Pan 28 cm", brand: "Kochwerk", cat: "home-kitchen", sub: "cookware", price: 44.9, stock: 90, sku: "KOC-PAN-28", rating: 4.5, reviewCount: 2, sold: 230, trending: true, icon: "pan", bg: "#eef6ff",
    short: "A durable non-stick pan for everyday cooking.", desc: "28 cm pan with a stay-cool handle and induction-ready base.",
    specs: [["Diameter","28 cm"],["Coating","Non-stick"],["Hob","All, including induction"]] }),
  P({ id: "kettle", name: "Kochwerk Gooseneck Kettle 1 L", brand: "Kochwerk", cat: "home-kitchen", sub: "small-appliances", price: 54.9, stock: 36, sku: "KOC-KTL-1L", rating: 4.3, reviewCount: 1, sold: 88, icon: "kettle", bg: "#f8fafc",
    short: "Precise pouring for pour-over coffee and tea.", desc: "1 litre capacity with a temperature hold function.",
    specs: [["Capacity","1 L"],["Power","1,200 W"],["Hold","Yes"]] }),
  P({ id: "arc-lamp", name: "Nordhaus Arc Floor Lamp", brand: "Nordhaus", cat: "home-kitchen", sub: "home-decor", price: 129, stock: 4, sku: "NRD-LAMP-ARC", rating: 0, reviewCount: 0, sold: 42, isNew: true, icon: "lamp", bg: "#f4f6fb",
    short: "A slim arc lamp for reading corners and sofas.", desc: "Warm LED bulb included, marble-effect base and a linen shade.",
    specs: [["Height","165 cm"],["Bulb","E27 LED included"],["Base","Weighted"]] }),
  P({ id: "linen-throw", name: "Nordhaus Linen Throw Blanket", brand: "Nordhaus", cat: "home-kitchen", sub: "home-decor", price: 39.9, stock: 48, sku: "NRD-THROW", rating: 4.6, reviewCount: 2, sold: 95, icon: "throw", bg: "#fff7ed",
    short: "A breathable linen throw for sofas and beds.", desc: "Stonewashed linen in a warm oat colour.",
    specs: [["Size","130 × 170 cm"],["Material","Linen"],["Care","Machine wash"]] }),
  P({ id: "cloudrun", name: "Stride Cloudrun Running Shoes", brand: "Stride", cat: "fashion", sub: "shoes", price: 119, stock: 51, sku: "STR-CLD-RUN", rating: 4.4, reviewCount: 2, sold: 391, featured: true, trending: true, icon: "shoe", bg: "#e8f1ff",
    short: "Cushioned daily trainers with a breathable upper.", desc: "Lightweight foam midsole and a grippy rubber outsole.",
    specs: [["Drop","8 mm"],["Use","Road running"],["Upper","Engineered mesh"]] }),
  P({ id: "classic-leather", name: "Stride Classic Leather Sneakers", brand: "Stride", cat: "fashion", sub: "shoes", price: 99, stock: 0, sku: "STR-CLS-LTH", rating: 4.2, reviewCount: 1, sold: 120, icon: "shoe", bg: "#f8fafc",
    short: "Clean leather sneakers for everyday wear.", desc: "Full-grain leather upper and a cushioned insole.",
    specs: [["Upper","Leather"],["Sole","Rubber"],["Fit","Regular"]] }),
  P({ id: "crew-tee", name: "Urbanline Organic Cotton Crew T-Shirt", brand: "Urbanline", cat: "fashion", sub: "men", price: 24.9, stock: 120, sku: "URB-TEE-ORG", rating: 4.5, reviewCount: 2, sold: 700, bestseller: true, icon: "shirt", bg: "#e8f1ff",
    short: "A soft organic cotton tee with a regular fit.", desc: "Mid-weight jersey that holds its shape after washing.",
    specs: [["Material","Organic cotton"],["Fit","Regular"],["Care","30 °C wash"]] }),
  P({ id: "chinos", name: "Urbanline Slim Fit Stretch Chinos", brand: "Urbanline", cat: "fashion", sub: "men", price: 59.9, sale: 44.9, stock: 54, sku: "URB-CHINO", rating: 0, reviewCount: 0, sold: 160, icon: "pants", bg: "#fff8dc",
    short: "Stretch chinos that move with you.", desc: "Slim fit with a hint of elastane and a clean tapered leg.",
    specs: [["Fit","Slim"],["Material","Cotton stretch"],["Rise","Mid"]] }),
  P({ id: "puffer", name: "Urbanline Water-Resistant Puffer Jacket", brand: "Urbanline", cat: "fashion", sub: "women", price: 129, sale: 99, stock: 26, sku: "URB-PUFF", rating: 4.4, reviewCount: 1, sold: 88, icon: "jacket", bg: "#e8f1ff",
    short: "A warm puffer with a water-resistant shell.", desc: "Recycled fill, packable hood and two zip pockets.",
    specs: [["Fill","Recycled"],["Shell","Water-resistant"],["Hood","Packable"]] }),
  P({ id: "backpack", name: "Urbanline Commuter Backpack 20 L", brand: "Urbanline", cat: "fashion", sub: "bags-accessories", price: 69, stock: 44, sku: "URB-BP-20", rating: 4.3, reviewCount: 1, sold: 205, trending: true, icon: "backpack", bg: "#fff6d8",
    short: "A 20-litre backpack with a padded laptop sleeve.", desc: "Water-resistant fabric, luggage pass-through and hidden pocket.",
    specs: [["Capacity","20 L"],["Laptop","15-inch"],["Material","Recycled nylon"]] }),
  P({ id: "scarf", name: "Urbanline Merino Wool Scarf", brand: "Urbanline", cat: "fashion", sub: "bags-accessories", price: 34.9, stock: 38, sku: "URB-SCARF", rating: 4.7, reviewCount: 1, sold: 64, icon: "scarf", bg: "#f8fafc",
    short: "A fine merino scarf for cool mornings.", desc: "Soft, breathable merino in a generous length.",
    specs: [["Material","Merino wool"],["Size","180 × 30 cm"]] }),
  P({ id: "serum", name: "Luma Hydrating Hyaluronic Serum 30 ml", brand: "Luma", cat: "beauty-care", sub: "skincare", price: 24.9, stock: 80, sku: "LUMA-HA-30", rating: 4.6, reviewCount: 2, sold: 510, bestseller: true, icon: "serum", bg: "#e8f1ff",
    short: "A lightweight serum for daily hydration.", desc: "Hyaluronic acid and glycerin in a fast-absorbing formula.",
    specs: [["Size","30 ml"],["Skin","All types"],["Scent","Fragrance-free"]] }),
  P({ id: "vitc", name: "Luma Vitamin C Brightening Cream 50 ml", brand: "Luma", cat: "beauty-care", sub: "skincare", price: 29.9, stock: 42, sku: "LUMA-VITC-50", rating: 0, reviewCount: 0, sold: 36, isNew: true, icon: "cream", bg: "#fff6d8",
    short: "A brightening cream with stable vitamin C.", desc: "Use in the morning under SPF for a more even tone.",
    specs: [["Size","50 ml"],["Key ingredient","Vitamin C"],["Texture","Light cream"]] }),
  P({ id: "cleanser", name: "Luma Gentle Gel Cleanser 150 ml", brand: "Luma", cat: "beauty-care", sub: "skincare", price: 16.9, stock: 70, sku: "LUMA-CLN-150", rating: 4.4, reviewCount: 1, sold: 150, icon: "serum", bg: "#eef6ff",
    short: "A soap-free gel cleanser for morning and night.", desc: "Removes SPF and light makeup without stripping skin.",
    specs: [["Size","150 ml"],["Type","Gel"],["pH","Balanced"]] }),
  P({ id: "trimmer", name: "Voltix Precision Board Trimmer", brand: "Voltix", cat: "beauty-care", sub: "hair-grooming", price: 49, stock: 33, sku: "VOL-TRIM", rating: 4.2, reviewCount: 1, sold: 97, icon: "trimmer", bg: "#f1f5f9",
    short: "A precise trimmer for beard and hairline work.", desc: "Stainless blades, 90-minute runtime and USB-C charging. Useful for head and hairline detailing.",
    specs: [["Runtime","90 min"],["Blades","Stainless"],["Charge","USB-C"]], tags: ["head", "grooming"] }),
  P({ id: "hair-oil", name: "Luma Repair Hair Oil 50 ml", brand: "Luma", cat: "beauty-care", sub: "hair-grooming", price: 18.9, stock: 55, sku: "LUMA-OIL-50", rating: 4.5, reviewCount: 1, sold: 72, icon: "serum", bg: "#fff7ed",
    short: "A light oil for dry ends and shine.", desc: "A few drops smooth frizz without weighing hair down.",
    specs: [["Size","50 ml"],["Hair","Dry or damaged"]] }),
  P({ id: "yoga", name: "Peakform Non-Slip Yoga Mat 6 mm", brand: "Peakform", cat: "sports-outdoors", sub: "fitness", price: 34.9, stock: 60, sku: "PK-YOGA-6", rating: 4.5, reviewCount: 1, sold: 188, trending: true, icon: "yoga", bg: "#e8f1ff",
    short: "A 6 mm mat with a grippy, non-slip surface.", desc: "Cushioned support for yoga, pilates and stretching.",
    specs: [["Thickness","6 mm"],["Size","183 × 61 cm"],["Material","TPE"]] }),
  P({ id: "bottle", name: "Trailcraft Insulated Steel Bottle 750 ml", brand: "Trailcraft", cat: "sports-outdoors", sub: "outdoor-camping", price: 27.9, stock: 95, sku: "TC-BTL-750", rating: 4.6, reviewCount: 2, sold: 610, bestseller: true, icon: "bottle", bg: "#fff6d8",
    short: "Keeps drinks cold for 24 hours.", desc: "Double-wall steel, leakproof lid and a powder-coated finish.",
    specs: [["Capacity","750 ml"],["Cold","24 hours"],["Hot","12 hours"]] }),
  P({ id: "bands", name: "Peakform Resistance Band Set", brand: "Peakform", cat: "sports-outdoors", sub: "fitness", price: 19.9, stock: 84, sku: "PK-BANDS", rating: 4.3, reviewCount: 1, sold: 140, icon: "bands", bg: "#eef6ff",
    short: "Five bands for strength and mobility work.", desc: "Includes a carry pouch and a printed exercise guide.",
    specs: [["Bands","5"],["Levels","Light to heavy"]] }),
  P({ id: "daypack", name: "Trailcraft 28 L Daypack", brand: "Trailcraft", cat: "sports-outdoors", sub: "outdoor-camping", price: 64.9, stock: 29, sku: "TC-PACK-28", rating: 4.4, reviewCount: 1, sold: 73, icon: "backpack", bg: "#e8f1ff",
    short: "A trail-ready daypack with a rain cover.", desc: "28 litres, ventilated back panel and hip belt.",
    specs: [["Capacity","28 L"],["Cover","Included"],["Weight","780 g"]] }),
  P({ id: "dumbbells", name: "Peakform Adjustable Dumbbell Pair", brand: "Peakform", cat: "sports-outdoors", sub: "fitness", price: 89, stock: 16, sku: "PK-DB-ADJ", rating: 4.5, reviewCount: 2, sold: 54, icon: "dumbbell", bg: "#f1f5f9",
    short: "Adjustable dumbbells from 2 to 20 kg each.", desc: "Quick-change plates and a compact stand.",
    specs: [["Range","2–20 kg"],["Pair","Yes"]] }),
  P({ id: "pragmatic", name: "The Pragmatic Web Developer (Paperback)", brand: "Inkwell Press", cat: "books-media", sub: "books", price: 39.9, stock: 40, sku: "INK-PWD", rating: 4.7, reviewCount: 1, sold: 130, trending: true, icon: "book", bg: "#eef2ff",
    short: "A practical guide to building for the modern web.", desc: "Clear chapters on architecture, accessibility and shipping maintainable front ends.",
    specs: [["Format","Paperback"],["Pages","312"],["Language","English"]] }),
  P({ id: "cook-atlas", name: "The Home Cook's Atlas", brand: "Inkwell Press", cat: "books-media", sub: "books", price: 29.9, sale: 22.9, stock: 35, sku: "INK-ATLAS", rating: 0, reviewCount: 0, sold: 48, icon: "book", bg: "#fff6d8",
    short: "Weeknight recipes organised by pantry staples.", desc: "A beautifully photographed cookbook for everyday cooking.",
    specs: [["Format","Hardcover"],["Pages","240"]] }),
  P({ id: "deep-notes", name: "Deep Work Notes (Paperback)", brand: "Inkwell Press", cat: "books-media", sub: "books", price: 18.9, stock: 50, sku: "INK-DWN", rating: 4.2, reviewCount: 1, sold: 61, icon: "book", bg: "#eef6ff",
    short: "Short essays on focus and better work habits.", desc: "A compact paperback for commutes and lunch breaks.",
    specs: [["Format","Paperback"],["Pages","176"]] }),
  P({ id: "city-guides", name: "Weekend City Guides Box Set", brand: "Inkwell Press", cat: "books-media", sub: "books", price: 27.9, stock: 22, sku: "INK-CITY", rating: 4.4, reviewCount: 1, sold: 39, icon: "book", bg: "#f8fafc",
    short: "Three pocket guides for short city breaks.", desc: "Maps, walks and neighbourhood notes in a slipcase.",
    specs: [["Format","Box set"],["Guides","3"]] }),
  P({ id: "harbor", name: "Playnest Harbor Strategy Game", brand: "Playnest", cat: "toys-games", sub: "board-games", price: 34.9, stock: 27, sku: "PN-HARBOR", rating: 4.6, reviewCount: 2, sold: 80, icon: "game", bg: "#e8f1ff",
    short: "A 45-minute strategy game for 2–4 players.", desc: "Build trade routes and outwit rival harbours.",
    specs: [["Players","2–4"],["Time","45 min"],["Age","10+"]] }),
  P({ id: "puzzle", name: "Playnest 1000-piece City Puzzle", brand: "Playnest", cat: "toys-games", sub: "board-games", price: 19.9, stock: 41, sku: "PN-PUZ-1K", rating: 4.3, reviewCount: 1, sold: 66, icon: "puzzle", bg: "#fff6d8",
    short: "A detailed cityscape puzzle for a quiet evening.", desc: "1000 pieces with a full-size poster guide.",
    specs: [["Pieces","1000"],["Size","70 × 50 cm"]] }),
  P({ id: "blocks", name: "Playnest Wooden Building Blocks", brand: "Playnest", cat: "toys-games", sub: "board-games", price: 24.9, stock: 33, sku: "PN-BLOCKS", rating: 4.8, reviewCount: 2, sold: 91, icon: "blocks", bg: "#fff7ed",
    short: "Smooth wooden blocks in a cotton storage bag.", desc: "50 pieces in natural and painted finishes.",
    specs: [["Pieces","50"],["Material","Beech wood"],["Age","3+"]] }),
  P({ id: "standing-desk", name: "Deskly Electric Standing Desk 140 × 70 cm", brand: "Deskly", cat: "office-desk", sub: "desk-setup", price: 449, sale: 399, stock: 11, sku: "DSK-DESK-140", rating: 4.5, reviewCount: 1, sold: 85, isNew: true, icon: "desk", bg: "#e8f1ff",
    short: "A quiet electric desk with memory presets.", desc: "Dual motors, cable tray and a 140 × 70 cm top.",
    specs: [["Size","140 × 70 cm"],["Height","62–127 cm"],["Motors","Dual"]] }),
  P({ id: "laptop-stand", name: "Deskly Aluminium Laptop Stand", brand: "Deskly", cat: "office-desk", sub: "desk-setup", price: 39.9, stock: 95, sku: "DSK-LS-ALU", rating: 0, reviewCount: 0, sold: 260, icon: "stand", bg: "#eef2ff",
    short: "Raises a laptop to a more comfortable viewing height.", desc: "Fold-flat aluminium stand with silicone pads.",
    specs: [["Material","Aluminium"],["Laptops","11–16 inch"]] }),
  P({ id: "mx-keyboard", name: "Voltix MX Wireless Mechanical Keyboard", brand: "Voltix", cat: "office-desk", sub: "desk-setup", price: 109, sale: 89, stock: 28, sku: "VOL-KB-MX", rating: 4.5, reviewCount: 1, sold: 175, isNew: true, icon: "keyboard", bg: "#e8f1ff",
    short: "A compact mechanical keyboard with quiet switches.", desc: "Wireless or USB-C, hot-swap sockets and a 75% layout.",
    specs: [["Layout","75%"],["Switches","Tactile"],["Connection","Bluetooth / USB-C"]] }),
  P({ id: "ergochair", name: "Deskly ErgoChair Mesh", brand: "Deskly", cat: "office-desk", sub: "desk-setup", price: 249, sale: 219, stock: 14, sku: "DSK-CH-ERG", rating: 4.4, reviewCount: 2, sold: 120, icon: "chair", bg: "#eef2ff",
    short: "A breathable mesh chair with adjustable lumbar support.", desc: "4D armrests, tilt lock and a 5-year frame warranty.",
    specs: [["Material","Mesh"],["Armrests","4D"],["Warranty","5 years"]] }),
  P({ id: "desk-mat", name: "Deskly Felt Desk Mat 90 × 40 cm", brand: "Deskly", cat: "office-desk", sub: "desk-setup", price: 29.9, stock: 52, sku: "DSK-MAT-90", rating: 4.3, reviewCount: 1, sold: 110, icon: "mat", bg: "#f8fafc",
    short: "A felt mat that protects the desk and quiets typing.", desc: "Non-slip backing and stitched edges.",
    specs: [["Size","90 × 40 cm"],["Material","Wool felt"]] }),
  P({ id: "nova-draft", name: "Voltix Nova Prototype 256 GB", brand: "Voltix", cat: "electronics", sub: "smartphones", price: 899, stock: 0, sku: "VOL-NOVA-P", status: "draft", icon: "phone", bg: "#f3f4f6",
    short: "Unreleased prototype listing.", desc: "Draft product kept out of the storefront.", specs: [["Storage","256 GB"]] }),
];

VEYRO.TESTIMONIALS = [
  { quote: "Lovely to type on — quiet and presets are handy.", name: "Sofia M.", product: "Voltix MX Wireless Mechanical Keyboard", initial: "S" },
  { quote: "The standing desk is quiet and presets are handy.", name: "Leonie B.", product: "Deskly Electric Standing Desk 140 × 70 cm", initial: "L" },
  { quote: "Light enough to take between laptop and tablet is instant.", name: "Leonie B.", product: "Voltix AirBook 14 Laptop — Ryzen 7, 16 GB", initial: "L" },
];

VEYRO.CUSTOMERS = [
  { id: "mia", name: "Mia Novak", email: "mia.novak.video@veyro.test", phone: "+49 151 2345 6789", since: "Oct 2026", role: "customer" },
  { id: "jonas", name: "Jonas Weber", email: "jonas.weber@example.com", phone: "+49 151 1111 1111", since: "Sep 2026", role: "customer" },
  { id: "emma", name: "Emma Lindqvist", email: "emma.lindqvist@example.com", phone: "+49 151 2222 2222", since: "Sep 2026", role: "customer" },
  { id: "lukas", name: "Lukas Novak", email: "lukas.novak@example.com", phone: "+49 151 3333 3333", since: "Aug 2026", role: "customer" },
  { id: "sofia", name: "Sofia Martin", email: "sofia.martin@example.com", phone: "+49 151 4444 4444", since: "Aug 2026", role: "customer" },
  { id: "amira", name: "Amira Haddad", email: "amira.haddad@example.com", phone: "+49 151 5555 5555", since: "Jul 2026", role: "customer" },
  { id: "admin", name: "Ledion Imeri", email: "admin@veyro.test", phone: "+49 30 1234 5678", since: "Jan 2026", role: "admin" },
  { id: "staff", name: "Store Manager", email: "manager@veyro.test", phone: "+49 30 1234 5678", since: "Jan 2026", role: "staff" },
];

VEYRO.SEED_ORDERS = [
  { id: "VR-261029-612ABA", customer: "Jonas Weber", email: "jonas.weber@example.com", placed: "Oct 29, 2026 22:33", payment: "Demo payment", payStatus: "Paid", status: "Pending", items: 2, total: 58.90 },
  { id: "VR-261029-C7AFF4", customer: "Emma Lindqvist", email: "emma.lindqvist@example.com", placed: "Oct 29, 2026 17:48", payment: "Cash on delivery", payStatus: "Unpaid", status: "Pending", items: 3, total: 148.98 },
  { id: "VR-261029-AF6D2A", customer: "Lukas Novak", email: "lukas.novak@example.com", placed: "Oct 29, 2026 16:10", payment: "Demo payment", payStatus: "Paid", status: "Pending", items: 3, total: 88.90 },
  { id: "VR-261029-1C008E", customer: "Sofia Martin", email: "sofia.martin@example.com", placed: "Oct 29, 2026 15:26", payment: "Demo payment", payStatus: "Paid", status: "Pending", items: 5, total: 372.70 },
  { id: "VR-261029-88CF0E", customer: "Lukas Novak", email: "lukas.novak@example.com", placed: "Oct 29, 2026 14:05", payment: "Demo payment", payStatus: "Paid", status: "Pending", items: 2, total: 343.90 },
  { id: "VR-261029-3RYPNK", customer: "Mia Novak", email: "mia.novak.video@veyro.test", placed: "Oct 29, 2026 13:58", payment: "Demo payment", payStatus: "Paid", status: "Confirmed", items: 3, total: 559.99,
    lines: [
      { id: "barista", name: "Kochwerk Barista Espresso Machine", sku: "KOC-ESP-BAR", qty: 1, price: 299 },
      { id: "pulse-anc", name: "Aurion Pulse ANC Wireless Headphones", sku: "AUR-PLS-ANC", qty: 2, price: 149 },
    ],
    subtotal: 597, discount: 50, coupon: "WELCOME10", shipping: 12.99, shipMethod: "Express",
    address: { name: "Mia Novak", line1: "Friedrichstraße 120", city: "Berlin", postal: "10117", country: "Germany", phone: "+49 151 2345 6789" },
    history: [
      { status: "Confirmed", note: "Demo payment received", at: "Oct 29, 2026 13:58", by: "Store Manager (admin)" },
      { status: "Pending", note: "Order placed", at: "Oct 29, 2026 13:58", by: "Mia Novak (customer)" },
    ],
  },
  { id: "VR-261029-CBE4A6", customer: "Amira Haddad", email: "amira.haddad@example.com", placed: "Oct 29, 2026 10:43", payment: "Demo payment", payStatus: "Paid", status: "Pending", items: 1, total: 341.99 },
  { id: "VR-261029-5D3E65", customer: "Lukas Novak", email: "lukas.novak@example.com", placed: "Oct 29, 2026 09:00", payment: "Cash on delivery", payStatus: "Unpaid", status: "Pending", items: 1, total: 49.89 },
  { id: "VR-261029-3BB2EF", customer: "Sofia Martin", email: "sofia.martin@example.com", placed: "Oct 29, 2026 08:41", payment: "Demo payment", payStatus: "Paid", status: "Processing", items: 3, total: 1037.00 },
  { id: "VR-261029-74C503", customer: "Emma Lindqvist", email: "emma.lindqvist@example.com", placed: "Oct 29, 2026 08:31", payment: "Demo payment", payStatus: "Paid", status: "Pending", items: 1, total: 129.00 },
];

VEYRO.AUDIT = [
  { when: "Oct 29, 2026 13:59", who: "Store Manager", action: "order.status", details: "VR-261029-3RYPNK → Processing" },
  { when: "Oct 29, 2026 13:58", who: "Mia Novak", action: "order.placed", details: "VR-261029-3RYPNK · €559.99" },
  { when: "Oct 29, 2026 12:10", who: "Ledion Imeri", action: "product.updated", details: "Kochwerk Barista Espresso Machine" },
  { when: "Oct 29, 2026 11:02", who: "Ledion Imeri", action: "coupon.updated", details: "WELCOME10" },
  { when: "Oct 28, 2026 18:44", who: "Store Manager", action: "review.approved", details: "Aurion Pulse ANC Wireless Headphones" },
];

VEYRO.SALES_DAYS = [
  ["Oct 16", 620], ["Oct 17", 180], ["Oct 18", 280], ["Oct 19", 540], ["Oct 20", 980],
  ["Oct 21", 420], ["Oct 22", 360], ["Oct 23", 1100], ["Oct 24", 1480], ["Oct 25", 920],
  ["Oct 26", 1760], ["Oct 27", 480], ["Oct 28", 640], ["Oct 29", 2680],
];

VEYRO.REPORT_DAYS = [
  ["Sep 30", 980], ["Oct 1", 720], ["Oct 2", 140], ["Oct 3", 180], ["Oct 4", 90],
  ["Oct 5", 1100], ["Oct 6", 640], ["Oct 7", 880], ["Oct 8", 120], ["Oct 9", 1980],
  ["Oct 10", 220], ["Oct 11", 540], ["Oct 12", 1620], ["Oct 13", 480], ["Oct 14", 760],
  ["Oct 15", 520], ["Oct 16", 80], ["Oct 17", 140], ["Oct 18", 700], ["Oct 19", 1180],
  ["Oct 20", 240], ["Oct 21", 360], ["Oct 22", 1280], ["Oct 23", 1540], ["Oct 24", 980],
  ["Oct 25", 1860], ["Oct 26", 420], ["Oct 27", 640], ["Oct 28", 2880],
];

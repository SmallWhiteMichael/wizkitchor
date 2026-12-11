/**
 * WizKitchor 全站内容数据
 * ---------------------------------------------------------------
 * 日常维护只需要改这一个文件：
 *   1. CONTACT  —— 品牌与联系方式
 *   2. PRODUCTS —— 产品展示（每个对象就是一个产品；gallery 数组为详情页提供多图切换）
 *   3. POSTS    —— 博客文章（content 支持 HTML 标签）
 * 修改后保存并刷新网页即可看到效果，无需重新构建。
 */

const CONTACT = {
  brand: "WizKitchor",
  email: "minimarvel2025@gmail.com",
  phone: "+1-213-9240676",
  phoneHref: "+12139240676",
  location: "Los Angeles, CA, USA"
};

const PRODUCTS = [
  {
    id: "round-handle-straw-tote",
    name: "Round-Handle Straw Tote",
    category: "Bags",
    tagline: "A soft woven tote with a circular handle.",
    description:
      "Handwoven from paper string in a warm brown finish, this relaxed hobo pairs a circular top handle with an adjustable shoulder strap. A cotton-lined interior, open patch pocket and front zipped pocket keep daily essentials neatly in reach, from beach days to city errands.",
    image: "round-tote-01.jpg",
    gallery: [
      "round-tote-01.jpg",
      "round-tote-02.jpg",
      "round-tote-03.jpg",
      "round-tote-04.jpg"
    ],
    badge: "New Arrival",
    features: [
      "Handwoven paper-string body in a warm brown finish",
      "Circular top handle plus an adjustable shoulder strap",
      "Cotton lining with an open patch pocket and front zipped pocket",
      "Roomy L-size silhouette for a water bottle, book and daily essentials",
      "Washable, tear-resistant kraft-paper construction"
    ],
    specs: [
      ["Material", "Paper string with cotton lining"],
      ["Dimensions", "38 x 28 x 10 cm"],
      ["Closure", "Drawstring"],
      ["Strap", "Adjustable shoulder strap"],
      ["Pockets", "Open patch pocket + front zipped pocket"],
      ["Colour", "Brown"]
    ]
  },
  {
    id: "straw-beach-top-handle-bag",
    name: "Woven Straw Top-Handle Bag",
    category: "Bags",
    tagline: "A vintage handle with a summer-ready weave.",
    description:
      "Handwoven from paper straw and finished with a classic top handle, this roomy hobo is built for beach days, holidays and everyday errands. The polyester-lined interior holds your phone, wallet, cosmetics and more, while the 200 g body stays comfortable to carry.",
    image: "bag-02.jpg",
    gallery: [
      "bag-02.jpg",
      "bag-12.jpg",
      "bag-04.jpg",
      "bag-06.jpg",
      "bag-08.jpg"
    ],
    badge: "New",
    features: [
      "Handwoven paper straw with a vintage top-handle silhouette",
      "Roomy 37 x 35 x 37 cm interior with a jetted pocket",
      "Lightweight 200 g build with a 40 cm shoulder strap",
      "Polyester lining and button closure for everyday use",
      "Made for vacations, beach days, shopping and daily wear"
    ],
    specs: [
      ["Material", "Paper straw with polyester lining"],
      ["Dimensions", "37 x 35 x 37 cm"],
      ["Weight", "200 g"],
      ["Strap length", "40 cm"],
      ["Closure", "Button"],
      ["Colour", "Brown"]
    ]
  },
  {
    id: "wizchef-smart-cooker",
    name: "WizChef Smart Cooker",
    category: "Cooking",
    tagline: "One pot. Endless possibilities.",
    description:
      "A 5-litre smart cooker with 12 guided programmes that takes the guesswork out of everyday cooking. From slow braises to weeknight stir-fries, dinner follows your schedule, not the other way around.",
    image: "product-cooker.svg",
    badge: "Bestseller",
    features: [
      "12 one-touch cooking programmes with automatic shut-off",
      "Precision temperature control from 40 °C to 230 °C",
      "Non-stick ceramic inner pot, dishwasher safe",
      "Keep-warm function for up to 12 hours"
    ],
    specs: [
      ["Capacity", "5 L / 5.3 qt"],
      ["Power", "1200 W"],
      ["Material", "Ceramic-coated aluminium"],
      ["Dimensions", "32 × 28 × 24 cm"]
    ]
  },
  {
    id: "wizbrew-temperature-kettle",
    name: "WizBrew Precision Kettle",
    category: "Beverage",
    tagline: "The right temperature, every time.",
    description:
      "A gooseneck kettle built for people who care about the details. Set the exact temperature you need, and pour with the control of a professional barista.",
    image: "product-kettle.svg",
    badge: "New",
    features: [
      "Adjustable temperature from 40 °C to 100 °C in 1 °C steps",
      "Slow pour gooseneck spout for precise extraction",
      "Hold-temperature mode for two hours",
      "Boil-dry protection and auto shut-off"
    ],
    specs: [
      ["Capacity", "1.0 L"],
      ["Power", "1500 W"],
      ["Material", "Brushed stainless steel"],
      ["Cord", "Detachable 360° base"]
    ]
  },
  {
    id: "wizcut-pro-knife-set",
    name: "WizCut Pro Knife Set",
    category: "Prep",
    tagline: "Sharper cuts, calmer cooking.",
    description:
      "Three essential knives forged from high-carbon stainless steel, balanced for long prep sessions and designed to keep their edge far longer than ordinary kitchen knives.",
    image: "product-knives.svg",
    badge: "",
    features: [
      "High-carbon stainless steel blades with full tang",
      "Ergonomic triple-riveted handles",
      "Includes chef, santoku and paring knives",
      "Free honing steel and protective sleeves"
    ],
    specs: [
      ["Blade length", "20 cm / 17 cm / 9 cm"],
      ["Hardness", "58 HRC"],
      ["Handle", "ABS + stainless steel"],
      ["Care", "Hand wash recommended"]
    ]
  },
  {
    id: "wizscale-smart-scale",
    name: "WizScale Smart Kitchen Scale",
    category: "Prep",
    tagline: "Precision you can see.",
    description:
      "A slim digital scale that reads to 0.1 gram and connects to the companion app for step-by-step recipes, portion tracking and nutritional estimates.",
    image: "product-scale.svg",
    badge: "Popular",
    features: [
      "0.1 g precision up to 3 kg capacity",
      "Tare function and nine unit conversions",
      "App sync with guided recipes and portion logs",
      "Rechargeable battery, USB-C charging"
    ],
    specs: [
      ["Capacity", "3 kg / 6.6 lb"],
      ["Precision", "0.1 g"],
      ["Platform", "Tempered glass"],
      ["Battery", "800 mAh rechargeable"]
    ]
  },
  {
    id: "wizfresh-vacuum-sealer",
    name: "WizFresh Vacuum Sealer",
    category: "Storage",
    tagline: "Less waste, more flavour.",
    description:
      "Compact one-touch vacuum sealing that keeps ingredients fresh up to five times longer. Ideal for meal prep, bulk buying and freezer organisation.",
    image: "product-sealer.svg",
    badge: "",
    features: [
      "One-touch vacuum and seal operation",
      "Dry and moist food modes",
      "Built-in cutter and roll storage",
      "Compact footprint for small kitchens"
    ],
    specs: [
      ["Seal width", "30 cm"],
      ["Power", "120 W"],
      ["Modes", "Vacuum / Seal / Pulse"],
      ["Weight", "1.6 kg"]
    ]
  },
  {
    id: "wizmix-mini-blender",
    name: "WizMix Mini Blender",
    category: "Cooking",
    tagline: "Big blending, small footprint.",
    description:
      "A 600 W personal blender that goes from smoothie to sauce in under a minute. The travel lid means your breakfast is ready to go when you are.",
    image: "product-blender.svg",
    badge: "",
    features: [
      "600 W motor with six stainless steel blades",
      "Three preset programmes plus pulse",
      "600 ml portable cup with travel lid",
      "All removable parts are dishwasher safe"
    ],
    specs: [
      ["Capacity", "600 ml"],
      ["Power", "600 W"],
      ["Blades", "6-blade stainless steel"],
      ["Weight", "1.1 kg"]
    ]
  }
];

const POSTS = [
  {
    id: "how-to-choose-a-smart-kitchen-scale",
    title: "How to Choose the Right Smart Kitchen Scale",
    date: "2026-10-18",
    category: "Guides",
    readTime: "5 min read",
    cover: "blog-scale.svg",
    excerpt:
      "Grams, tare, app sync and precision: a plain-English guide to picking a scale that actually makes your cooking easier.",
    content: `
      <p>A kitchen scale looks like a simple tool until you start baking, portioning meals or following a recipe from another country. Suddenly the difference between 180 g and 200 g matters. Here is what to look for before you buy.</p>
      <h2>Start with the precision you actually need</h2>
      <p>For everyday cooking, 1 g increments are more than enough. For baking, espresso or delicate pastry work, look for 0.1 g resolution. Our WizScale Smart Kitchen Scale offers 0.1 g precision up to 3 kg, which covers both cases.</p>
      <h2>Check the tare function</h2>
      <p>Tare lets you zero out the weight of a bowl so you only measure what goes into it. It sounds minor, but you will use it constantly. Make sure the tare button is easy to reach while the bowl is on the platform.</p>
      <h2>Decide if app sync is worth it</h2>
      <ul>
        <li><strong>Yes</strong> if you follow guided recipes or track portions regularly.</li>
        <li><strong>No</strong> if you just need reliable numbers and a clean countertop.</li>
      </ul>
      <h2>Do not forget the platform</h2>
      <p>Tempered glass is easy to wipe clean but shows fingerprints. Stainless steel is durable but can reflect light. Choose the surface you will actually enjoy using every day.</p>
      <blockquote>The best scale is the one you leave on the counter, not the one hidden in a cupboard.</blockquote>
      <h2>Final thought</h2>
      <p>Match the precision to your habits, prioritise a good tare function, and buy a model with a battery you can recharge. That is really all there is to it.</p>
    `
  },
  {
    id: "five-ways-to-speed-up-meal-prep",
    title: "Five Ways to Speed Up Your Meal Prep",
    date: "2026-09-30",
    category: "Tips",
    readTime: "4 min read",
    cover: "blog-prep.svg",
    excerpt:
      "Small changes to your routine can cut weeknight cooking time in half. These are the five that made the biggest difference in our test kitchen.",
    content: `
      <p>Meal prep does not have to mean spending your entire Sunday in the kitchen. A few deliberate habits can make weeknights noticeably calmer.</p>
      <h2>1. Start with one sharp knife</h2>
      <p>A dull knife slows you down and is more dangerous than a sharp one. Keep a single chef's knife honed and reach for it first.</p>
      <h2>2. Measure once, cook twice</h2>
      <p>When you weigh ingredients for dinner, cook a second portion and freeze it. The extra three minutes today save twenty tomorrow.</p>
      <h2>3. Use a scale instead of cups</h2>
      <p>A digital scale removes the guesswork from quantities and leaves fewer dishes to wash. It is the single biggest time-saver on this list.</p>
      <h2>4. Let appliances do the waiting</h2>
      <p>Set a programmable cooker or kettle and let it handle the timing while you prepare the rest of the meal.</p>
      <h2>5. Seal and label immediately</h2>
      <p>Vacuum-sealed portions last longer and are easy to identify later. A label with the date takes five seconds and prevents forgotten leftovers.</p>
      <p>Try one of these changes this week. You may be surprised how much a small adjustment adds up.</p>
    `
  },
  {
    id: "introducing-wizchef-smart-cooker",
    title: "Introducing the WizChef Smart Cooker",
    date: "2026-09-12",
    category: "News",
    readTime: "3 min read",
    cover: "blog-cooker.svg",
    excerpt:
      "Twelve guided programmes, a ceramic inner pot and a keep-warm mode that actually works. Meet the cooker we built for real weeknights.",
    content: `
      <p>We spent eighteen months asking one question: what would make a smart cooker genuinely useful rather than merely connected? The answer from our test kitchen was surprisingly simple — fewer decisions.</p>
      <h2>Twelve programmes, one button</h2>
      <p>Instead of a long list of settings you will never touch, WizChef focuses on the twelve methods people actually cook with: sauté, braise, steam, slow cook, rice, yoghurt and more. Each programme adjusts time and temperature for you.</p>
      <h2>A pot you will not dread washing</h2>
      <p>The ceramic-coated inner pot is dishwasher safe and resists sticking even after a long braise. It is the detail we are proudest of, because it is the one you notice every single day.</p>
      <h2>Built around your schedule</h2>
      <p>Delay start and a twelve-hour keep-warm mode mean dinner is ready when you are, not when the machine decides. If you want to know more, <a href="mailto:minimarvel2025@gmail.com?subject=WizChef%20Smart%20Cooker%20enquiry">get in touch with our team</a>.</p>
    `
  },
  {
    id: "care-and-cleaning-guide",
    title: "A Practical Guide to Kitchen Tool Care",
    date: "2026-08-25",
    category: "Guides",
    readTime: "6 min read",
    cover: "blog-care.svg",
    excerpt:
      "How to clean, store and maintain the tools you use most, without special products or a complicated routine.",
    content: `
      <p>Good tools last for years when you treat them sensibly. You do not need a shelf full of specialist cleaners — just a few consistent habits.</p>
      <h2>Clean while the pan is still warm</h2>
      <p>Warm water loosens residue far more easily than cold. Let the pan cool enough to handle safely, then wash it straight away.</p>
      <h2>Do not soak blades</h2>
      <p>Leaving a knife in standing water dulls the edge and damages the handle. Wash, dry and put it away immediately.</p>
      <h2>Avoid abrasive scrubbers on coatings</h2>
      <p>Use a soft sponge on ceramic and non-stick surfaces. A scrubber may clean faster today but shortens the life of the coating.</p>
      <h2>Store for airflow</h2>
      <p>Keep wooden boards upright and ensure containers are fully dry before closing the lid. Most odours come from trapped moisture, not from the food itself.</p>
      <h2>A simple monthly check</h2>
      <ul>
        <li>Hone knives with a steel.</li>
        <li>Inspect seals and gaskets for wear.</li>
        <li>Charge any device you do not use daily.</li>
      </ul>
      <p>Ten minutes a month is enough to keep a small kitchen running smoothly.</p>
    `
  },
  {
    id: "woven-straw-triangle-bag",
    name: "Woven Straw Triangle Bag",
    category: "Bags",
    tagline: "Handwoven texture, everyday ease.",
    description:
      "A lightweight paper-rope crochet bag with an oversized triangle silhouette and a contrast hollow-flower weave. Roomy enough for daily essentials, soft enough to sling over your shoulder, and distinctive enough to carry from beach days to city weekends.",
    image: "bag-12.jpg",
    gallery: [
      "bag-12.jpg",
      "bag-02.jpg",
      "bag-06.jpg",
      "bag-08.jpg",
      "bag-04.jpg"
    ],
    badge: "New Arrival",
    features: [
      "Hand-crocheted paper rope with a hollow square-flower pattern",
      "Two-tone contrast weave in beige, black, camel or beige-brown",
      "Soft, unstructured body with a single comfortable shoulder strap",
      "Magnetic snap closure; weighs only 200 g",
      "Spacious 35 x 35 x 35 cm shape for everyday essentials"
    ],
    specs: [
      ["Material", "Paper rope with polyester-cotton lining"],
      ["Dimensions", "35 x 35 x 35 cm"],
      ["Weight", "200 g"],
      ["Colours", "Beige / Black / Camel / Beige-Brown"],
      ["Closure", "Magnetic snap"],
      ["Strap", "Single shoulder strap"]
    ]
  },

];

if (typeof window !== "undefined") {
  window.WIZKITCHOR_DATA = { CONTACT, PRODUCTS, POSTS };
}

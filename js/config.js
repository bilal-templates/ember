/* ==========================================================================
   SITE CONFIG — every text, image, price and colour of the site is here.
   Edit this file only; index.html and main.js do not need changes.

   Tips
   • In texts, <br> breaks a line and <em>…</em> uses the accent colour.
   • Image paths are relative to index.html, e.g. 'images/my-photo.jpg'.
   • Video is optional:  video: { desktop: 'video/a.mp4', mobile: 'video/a-m.mp4' }
     Without video the image is used and all effects still work.
   ========================================================================== */
window.SITE_CONFIG = {

  // Ready-made themes: 'ember' | 'olive' | 'ocean' | 'coffee' | 'wine'
  // Or your own colours: theme: { accent: '#e63946', accent2: '#ffb4a2' }
  theme: 'ember',

  // Any Google Fonts family names (fonts.google.com)
  fonts: { heading: 'Cormorant Garamond', body: 'Inter' },

  effects: { sparks: true, grain: true },

  currency: '$',
  currencyAfter: false,       // true → "24 €" instead of "$24"
  loadingText: 'Lighting the fire',

  brand: {
    name: 'Ember <em>House</em>',   // shown in the header (HTML allowed)
    plainName: 'Ember House',       // plain text, used in the progress bar
    logo: ''                        // optional image logo: 'images/logo.png'
  },

  nav: [
    { label: 'Menu', target: '#menu' },
    { label: 'Book a table', target: '#reservation' }
  ],

  hero: {
    image: 'media/kor.jpg', video: { desktop: 'media/kor-d.mp4', mobile: 'media/kor-m.mp4' },
    // video: { desktop: 'video/hero.mp4', mobile: 'video/hero-m.mp4' },
    eyebrow: 'Wood fire · Small plates · Stone oven — Your City',
    title: 'Ember <em>House</em>',
    subtitle: 'For those who never rush the fire.',
    quote: 'The fire was lit an hour ago.<br><b>The embers are ready now.</b>',
    scrollHint: 'Scroll'
  },

  // Full-screen scenes that grow as you scroll. Add or remove as many as you like.
  scenes: [
    { image: 'media/sis.jpg', video: { desktop: 'media/sis-d.mp4', mobile: 'media/sis-m.mp4' }, label: 'Fire', title: 'Over the<br>embers',
      text: 'Every skewer waits until the coals turn white, then turns slowly in the chef\'s hands.',
      side: ['Oak charcoal.<br>Hand-turned skewers.', 'No gas,<br>no hurry.'] },
    { image: 'media/adana.jpg', video: { desktop: 'media/adana-d.mp4', mobile: 'media/adana-m.mp4' }, label: 'Grill', title: 'Cut by<br>hand',
      text: 'Lamb and a touch of fat, chopped by knife and grilled flat right over the coals.',
      price: '$24', side: ['Chopped by knife,<br>never minced.', 'Chilli, salt,<br>and patience.'] },
    { image: 'media/firin.jpg', video: { desktop: 'media/firin-d.mp4', mobile: 'media/firin-m.mp4' }, label: 'Stone oven', title: 'Baked in<br>wood fire',
      text: 'Flatbreads from a stone oven. Dough rolled in the morning, gone by night.',
      price: 'Flatbread $9', side: ['Stone oven,<br>wood fire.', 'Thin dough,<br>crisp edges.'] },
    { image: 'media/meze.jpg', video: { desktop: 'media/meze-d.mp4', mobile: 'media/meze-m.mp4' }, label: 'Small plates', title: 'The table<br>is set',
      text: 'Twelve small plates every day. Smoky, fresh, garlicky — pick what you like.',
      side: ['Twelve plates,<br>fresh daily.', 'Bread from the oven,<br>still warm.'] },
    { image: 'media/tatli.jpg', video: { desktop: 'media/tatli-d.mp4', mobile: 'media/tatli-m.mp4' }, label: 'Dessert', title: 'A sweet<br>ending',
      text: 'Pistachio pastry, oven-baked cheese dessert, warm syrup and cold cream.',
      price: 'Dessert $8', side: ['Forty thin layers,<br>pistachio.', 'Warm syrup,<br>cold cream.'] },
    { image: 'media/kahve.jpg', video: { desktop: 'media/kahve-d.mp4', mobile: 'media/kahve-m.mp4' }, label: 'Coffee', title: 'Brewed in<br>hot sand',
      text: 'The last word of the meal: coffee brewed slowly in sand heated by the embers.',
      side: ['Sand heated<br>by the fire.', 'Served with<br>a sweet bite.'] }
  ],

  // Menu items: ['Name', 'Description', 'Price', 'Badge (optional)']
  menu: {
    kicker: 'Menu',
    title: 'What\'s on the table?',
    intro: 'From soup to coffee, from the grill to the stone oven. Everything daily, everything by hand.',
    note: 'Please ask our staff about allergens.',
    categories: [
      { name: 'Starters', image: 'media/meze.jpg', items: [
        ['Lentil soup', 'Lemon, chilli flakes, toasted bread', '7'],
        ['Smoked aubergine', 'Garlic yoghurt, sizzling butter', '9', 'Chef\'s pick'],
        ['Spicy tomato salad', 'Hand-chopped, pomegranate molasses', '8'],
        ['Hummus', 'Tahini, cumin, olive oil', '8'],
        ['Walnut pepper dip', 'Roasted red pepper, walnut', '8']
      ]},
      { name: 'From the grill', image: 'media/adana.jpg', items: [
        ['House kebab', 'Lamb, hand-chopped, flat skewer', '24', 'Signature'],
        ['Mild kebab', 'Same recipe, no chilli', '24'],
        ['Wrapped kebab', 'Flatbread, tomato sauce, butter, yoghurt', '26'],
        ['Lamb chops', 'Four chops, bone-in', '34'],
        ['Mixed grill for two', 'Kebab, skewers, chops, wings', '62']
      ]},
      { name: 'Stone oven', image: 'media/firin.jpg', items: [
        ['Thin flatbread', 'Spiced minced meat, parsley, lemon', '9'],
        ['Cheese boat', 'Melted cheese, optional egg', '14'],
        ['Mixed boat', 'Meat, cheese, peppers', '17']
      ]},
      { name: 'Desserts', image: 'media/tatli.jpg', items: [
        ['Baked cheese dessert', 'Shredded pastry, pistachio', '9', 'Served hot'],
        ['Pistachio pastry', 'Four slices, with cream', '10'],
        ['Rice pudding', 'Oven-baked, cinnamon', '6']
      ]},
      { name: 'Drinks', image: 'media/tatli.jpg', items: [
        ['Yoghurt drink', 'Frothy, served in copper', '3'],
        ['Fresh lemonade', 'With mint', '5'],
        ['Sand coffee', 'With a sweet bite', '4'],
        ['Tea', 'Tulip glass', '2']
      ]}
    ]
  },

  // Scrolling photo strip. Leave empty to reuse the scene images.
  // Turn off completely with: gallery: false
  gallery: [],

  // "About" block with numbers. Remove with: about: null
  about: {
    kicker: 'Our way',
    title: 'The language of fire',
    intro: 'A few rules that never change in our kitchen.',
    stats: [
      ['60′', 'The fire is lit an hour before the first skewer.'],
      ['100%', 'Oak charcoal. No gas, no briquettes.'],
      ['40+', 'Dishes, from small plates to desserts, fresh daily.'],
      ['12', 'Seats at the counter, right in front of the fire.']
    ]
  },

  reservation: {
    background: { image: 'media/salon.jpg', video: { desktop: 'media/salon-d.mp4', mobile: 'media/salon-m.mp4' } },
    kicker: 'Reservation',
    title: 'A seat by<br>the fire',
    intro: 'Seats by the fire are limited. We recommend booking a day ahead for dinner.',
    buttonText: 'Book a table',
    icon: 'calendar',               // 'whatsapp' | 'message' | 'phone' | 'calendar' | ''
    whatsapp: '',                   // e.g. '15551234567' — opens a WhatsApp chat
    whatsappMessage: 'Hello, I would like to book a table.',
    buttonLink: '',                 // or any link: booking page, 'tel:+15551234567', 'mailto:…'
    demoAlert: 'Demo: add your booking link or phone number in js/config.js.',
    details: [
      ['Hours', 'Every day 12:00 – 00:00'],
      ['Address', '123 Example Street, Your City'],
      ['Phone', '+1 (555) 000 0000'],
      ['Takeaway', 'From the grill and the oven']
    ],
    // Google Maps → Share → Embed a map → copy the src="…" address here
    mapEmbed: ''
  },

  footer: ['Ember House is a fictional restaurant — demo content.', 'Photos & videos: Pexels (not included in the download)']
};

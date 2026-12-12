export const contact = {
  phone: "+62 812-2526-2656",
  phoneRaw: "6281225262656",
  email: "info@tattvabali.com",
  instagram: "https://www.instagram.com/tattvaretreatwellness",
  facebook: "https://www.facebook.com/profile.php?id=61556976670054",
  company: "PT Tattva Kharisma Bali",
};

export const wa = (text?: string) =>
  `https://api.whatsapp.com/send?phone=${contact.phoneRaw}${text ? `&text=${encodeURIComponent(text)}` : ""}`;

export const locations = {
  ubud: {
    name: "Tattva Ubud",
    full: "Tattva Ubud Retreat & Wellness",
    logo: "tattva-bali-logo",
    address: "Jalan Raya Sayan, Banjar Sindu, Tebongkang, Ubud, Gianyar, Bali 80571",
    map: "https://www.google.com/maps/search/?api=1&query=Tattva+Ubud+Retreat+%26+Wellness+Sayan+Ubud",
  },
  uluwatu: {
    name: "Tattva Uluwatu",
    full: "Tattva Uluwatu Surf & Yoga Retreat",
    logo: "tattva-uluwatu-logo",
    address: "Jalan Uluwatu, Gang Mecutan 7, Blok A17, Jimbaran, Bali 80361",
    map: "https://www.google.com/maps/search/?api=1&query=Tattva+Uluwatu+Surf+%26+Yoga+Retreat+Jimbaran",
  },
} as const;

export type LocationKey = keyof typeof locations;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/ubud", label: "Tattva Ubud" },
  { href: "/uluwatu", label: "Tattva Uluwatu" },
  { href: "/yoga-teachers", label: "Yoga teachers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact-us", label: "Contact" },
];

export type Package = { name: string; price: string; items: string[] };
export type Retreat = {
  slug: string;
  location: LocationKey;
  title: string;
  short: string;
  tagline: string;
  intro: string;
  image: string;
  image2: string;
  /** photos in the row under the package columns */
  wide: string[];
  from: string;
  packages: Package[];
};

export const retreats: Retreat[] = [
  {
    slug: "soul-rebirth-retreat",
    location: "ubud",
    title: "Soul & Rebirth Transformation",
    short: "Yoga, meditation and Balinese healing rituals by the river.",
    tagline: "Reconnect. Release. Rebirth.",
    intro:
      "Yoga, meditation and authentic Balinese healing rituals in the calm of Ubud. A supportive space to pause, reflect and begin again.",
    image: "p1010243",
    image2: "soul-rebirth-retreat-tattva-bali",
    wide: ["soul-rebirth-retreat-ubud-tattva-bali", "tattva-bali-yoga-retreat"],
    from: "IDR 8,500,000",
    packages: [
      { name: "3 days, 2 nights", price: "IDR 8,500,000", items: ["2 nights accommodation", "Full board healthy meals", "Inner Light session", "Yoga classes", "Cultural connection session", "Full-body relaxation massage", "Soul blessing ceremony"] },
      { name: "5 days, 4 nights", price: "IDR 15,500,000", items: ["4 nights accommodation", "Full board healthy meals", "Conscious connection", "Yoga classes", "Palm reading session", "Signature massage", "Culture circle and water healing", "Hands-on art experience"] },
      { name: "7 days, 6 nights", price: "IDR 25,500,000", items: ["6 nights accommodation", "Full board healthy meals", "Intuitive reflection, open chakra", "Yoga classes", "Palm reading and numerology", "Sound healing and body ritual", "Arts and crafts session", "Ubud tour and Gate of Heaven"] },
    ],
  },
  {
    slug: "soul-detox-retreat",
    location: "ubud",
    title: "Relax, Recharge & Reconnect",
    short: "Rest, healthy meals and restorative yoga in nature.",
    tagline: "Slow down, rest and restore",
    intro:
      "Yoga, healthy meals and restorative rituals in Bali's peaceful nature. Return home refreshed, relaxed and inspired.",
    image: "samadhi-shores-uluwatu-bali",
    image2: "soul-detox-retreat-bali-1",
    wide: ["yoga-teacher-tattva-bali", "healthy-food-tattva-bali"],
    from: "IDR 10,527,000",
    packages: [
      { name: "3 days, 2 nights", price: "IDR 10,527,000", items: ["2 nights accommodation", "Full board healthy meals", "Yoga session", "Chakra balancing and energy healing", "Restorative body relaxation", "Free and easy Ubud tour"] },
    ],
  },
  {
    slug: "balance-beyond-yogi",
    location: "ubud",
    title: "Adventure Wellness Retreat",
    short: "Daily yoga balanced with rafting, ATV and waterfalls.",
    tagline: "Where adventure meets wellness in Ubud",
    intro:
      "Daily yoga and holistic therapies balanced with river rafting, ATV trails, jungle swings, waterfalls and island hopping.",
    image: "dsc03932",
    image2: "balance-beyond-yogi-bali-ubud",
    wide: ["yoga-retreat-ubud-bali", "ubud-yoga-retreats"],
    from: "IDR 8,827,000",
    packages: [
      { name: "3 days, 2 nights", price: "IDR 8,827,000", items: ["2 nights accommodation", "Full board healthy meals", "Mindfulness practice", "Yoga classes", "Wellness massage", "Nature walk and jungle swing"] },
      { name: "5 days, 4 nights", price: "IDR 14,371,000", items: ["4 nights accommodation", "Full board healthy meals", "Inner stillness session", "Yoga classes", "Serenity massage", "River rafting", "ATV dirt trail journey"] },
      { name: "7 days, 6 nights", price: "IDR 22,750,000", items: ["6 nights accommodation", "Full board healthy meals", "Conscious connection", "Yoga classes", "Rejuvenation ritual", "Waterfall and temple journey", "Nusa Penida island hopping", "Kintamani sunrise trek"] },
    ],
  },
  {
    slug: "tattva-soul-recovery-ritual",
    location: "ubud",
    title: "Soul Recovery Ritual",
    short: "A 2-hour signature ritual inspired by Sastra Bali Kuno.",
    tagline: "A Balinese ritual, personal to you",
    intro:
      "Personalised through your Weton Bali birth calculation and guided by Balinese practitioners. Open to in-house and visiting guests.",
    image: "water-bless",
    image2: "waterblessing",
    wide: ["yoga-shala-ubud-tattva-bali"],
    from: "IDR 1,500,000",
    packages: [
      { name: "2-hour ritual", price: "IDR 1,500,000", items: ["Traditional aura opening ceremony", "Chakra activation", "Karma release ceremony", "Healthy Balinese wellness lunch", "No experience needed", "For staying and visiting guests"] },
    ],
  },
  {
    slug: "wave-and-soul",
    location: "uluwatu",
    title: "Wave and Soul",
    short: "Daily yoga, guided surf sessions and soulful rituals.",
    tagline: "Where the ocean meets your inner peace",
    intro:
      "Daily yoga, guided surf sessions and soulful rituals for yoga lovers and ocean seekers. All levels welcome.",
    image: "wave-and-soul",
    image2: "wave-and-soul-uluwatu",
    wide: ["uluwatu-yoga-retreats", "ready-to-yoga-wave-bali"],
    from: "IDR 5,775,000",
    packages: [
      { name: "3 days, 2 nights", price: "IDR 5,775,000", items: ["2 nights accommodation", "Full board healthy meals", "Inner Light session", "Yoga classes", "Surfing session", "Full-body relaxation massage"] },
      { name: "5 days, 4 nights", price: "IDR 12,788,000", items: ["4 nights accommodation", "Full board healthy meals", "Conscious connection, palm reading", "Yoga classes", "Surfing session", "Signature massage", "Culture circle and water healing"] },
      { name: "7 days, 6 nights", price: "IDR 21,688,000", items: ["6 nights accommodation", "Full board healthy meals", "Yoga classes", "Palm reading and numerology", "Sound healing and open chakra", "Blissful body ritual", "Uluwatu temple ceremony", "Nusa Penida island hopping"] },
    ],
  },
  {
    slug: "samadhi-shores",
    location: "uluwatu",
    title: "Samadhi Shores",
    short: "Yoga, ocean rituals and mindful connection.",
    tagline: "Flow, breathe, be",
    intro:
      "Daily yoga, ocean rituals, nourishing meals and mindful connection, named after the Sanskrit word for deep meditative absorption.",
    image: "samadhi-shores",
    image2: "samadhi-shores-tattva-uluwatu-bali",
    wide: ["yoga-space-tattva-uluwatu", "uluwatu-yoga-retreat-bali"],
    from: "IDR 8,338,000",
    packages: [
      { name: "3 days, 2 nights", price: "IDR 8,338,000", items: ["2 nights accommodation", "Full board healthy meals", "Palm reading", "Soul purification", "Yoga classes", "Wellness massage"] },
      { name: "5 days, 4 nights", price: "IDR 12,858,000", items: ["4 nights accommodation", "Full board healthy meals", "Palm reading and numerology", "Yoga classes", "Balance and flow workshop", "Serenity massage", "Uluwatu temple journey"] },
      { name: "7 days, 6 nights", price: "IDR 19,588,000", items: ["6 nights accommodation", "Full board healthy meals", "Palm reading and numerology", "Yoga classes", "Sound bath workshop", "Rejuvenation massage", "Water bliss and Uluwatu temple", "Nusa Penida island hopping"] },
    ],
  },
  {
    slug: "namaste-reef",
    location: "uluwatu",
    title: "Namaste Reef",
    short: "Morning and afternoon surf with local instructors.",
    tagline: "Ride waves, find balance",
    intro:
      "A conscious surf and yoga adventure with experienced local instructors, for complete beginners and improving surfers.",
    image: "tattva-uluwatu-bali-yoga-surf",
    image2: "learn-surfing-in-bali",
    wide: ["uluwatu-yoga-retreat", "tattva-uluwatu-yoga-studio"],
    from: "IDR 7,969,000",
    packages: [
      { name: "3 days, 2 nights", price: "IDR 7,969,000", items: ["2 nights accommodation", "Full board healthy meals", "Morning and afternoon surf", "Restorative body relaxation"] },
      { name: "5 days, 4 nights", price: "IDR 17,176,000", items: ["4 nights accommodation", "Full board healthy meals", "Morning and afternoon surf", "Water sport activity", "Serenity massage", "Jimbaran seafood dinner"] },
      { name: "7 days, 6 nights", price: "IDR 22,868,000", items: ["6 nights accommodation", "Full board healthy meals", "Morning and afternoon surf", "Wellness massage", "Nusa Penida island hopping", "Sunset dinner cruise"] },
    ],
  },
];

export const teachers = [
  { name: "Wayan Suwitra", where: "Ubud", image: "wayan-suwitra-bali-yoga", bio: "Born in Lembeng, Sukawati. Devoted to yoga since 2006, he has studied with Balinese and European masters of yoga and meditation." },
  { name: "Nyoman Widiasih", where: "Ubud", image: "nyoman-widiasih-bali-yoga", bio: "Practising since 2010, after yoga healed the pain in her muscles. She trained deeply with Balinese and international master teachers." },
  { name: "Ni Komang Ayu Diantari", where: "Ubud and Uluwatu", image: "dian-sound-healing", bio: "Dian discovered yoga in 2013 and began teaching in her village in 2017. She guides yoga and sound healing for the mind." },
  { name: "Ketut Andiasa", where: "Uluwatu", image: "ketut-andiasa", bio: "Born in Denpasar. Practising since 2008 to live a healthier, harmonious life that aligns body, mind and spirit." },
  { name: "Ayu Putri Sanjiwani", where: "Uluwatu", image: "ayu-putri-sanjiwani", bio: "Born in Jimbaran. Practising since 2003, when yoga helped her recover from vertigo and return to everyday life." },
];

export const reviews = [
  { name: "Trip.com member", text: "Great stay in a quiet location. The resort is small and lovely. The yoga space by the river is beautiful, you can take a class or make flower offerings. The staff were amazing. 10/10 stay." },
  { name: "Brian Naidu", text: "One of the best hotels I have stayed in in all my travels. Quiet and clean. Service and location were perfect for a nice relaxing stay." },
  { name: "Mateja Küster", text: "I did a 7 day, 6 night yoga retreat and had a great experience. The rooms are spacious and have everything you need, the staff very friendly and helpful." },
  { name: "Dayu Wedawidari Manuaba", text: "Clean, comfortable, good air, great team. Recommended." },
];

export const gallery: { label: string; images: string[] }[] = [
  { label: "Ubud retreats", images: ["ubud-yoga-retreat-wellness", "soul-rebirth-retreat-ubud-tattva-bali", "waterblessing", "ubud-yoga-retreats", "soul-rebirth-retreat-tattva-bali", "somatic-healing-retreat-bali-1", "balance-beyond-yogi-bali-ubud", "soul-detox-retreat-bali-1", "yoga-retreat-ubud-bali", "water-bless", "tattva-bali-yoga-retreat-wellness", "two-sacred-space-bali-wellness"] },
  { label: "Yoga shala", images: ["yoga-shala-tattva-ubud", "yoga-shala-ubud-tattva-bali", "yoga-shala-tattva-ubud-bali", "bali-yoga-classes-ubud", "yoga-teacher-tattva-bali", "yoga-ubud-bali", "dsc03932", "p1010243"] },
  { label: "Ubud stay", images: ["tattva-ubud-pool", "poolside-tattva-ubud", "tattva-ubud-bali-front", "night-poolside-tattva-bali", "bedroom-tattva-ubud", "tattva-ubud-bedroom-view", "bedroom-twins-tattva-ubud", "tattva-bali-retreats-ubud", "tattva-ubud-lounge", "bathtub-tattva-ubud", "bathroom-view-tattva-ubud", "art-ornament-tattva-ubud", "healthy-food-tattva-ubud", "super-food-tattva-bali", "bedroom-view-tattva-ubud"] },
  { label: "Uluwatu retreats", images: ["samadhi-shores", "uluwatu-wellness-retreat-bali", "tattva-uluwatu-wellness", "uluwatu-yoga-retreat", "uluwatu-yoga-retreats", "tattva-uluwatu-yoga-studio", "uluwatu-yoga-retreat-bali", "samadhi-shores-tattva-uluwatu-bali", "yoga-space-tattva-uluwatu", "guru-dian-bali-yoga-retreats"] },
  { label: "Yoga & surf", images: ["tattva-uluwatu-bali-yoga-surf", "learn-surfing-in-bali", "ready-to-yoga-wave-bali", "bali-yoga-retreat-uluwatu", "yoga-surf-in-uluwatu-bali", "tattva-bali-yoga-surf", "wave-and-soul", "wave-surf-yoga-retreat-bali", "yoga-surf-uluwatu-bali"] },
  { label: "Uluwatu stay", images: ["swimming-pool-tattva-uluwatu-bali", "tattva-uluwatu-bali-pool", "pateo-tattva-uluwatu", "deluxe-room-with-balcony-tattva-uluwatu", "bedroom-deluxe-room-with-balcony-tattva-uluwatu", "standard-room-with-garden-tattva-uluwatu", "living-room-tattva-uluwatu-bali", "breakfst-setup-tattva-uluwatu", "healthy-food-tattva-bali", "bedroom-tattva-uluwatu", "bedroom-tattva-uluwatu-bali", "bedroom-view-tattva-uluwatu-bali", "corner-view-room-tattva-uluwatu", "bedroom-standard-room-with-garden-view-tattva-uluwatu", "bathroom-deluxe-room-tattva-uluwatu"] },
];

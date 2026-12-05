/* =========================================================
   AKA Podcast – Site data
   To add a new episode, add an object at the TOP of EPISODES.
   (id = YouTube video ID, slug = URL-friendly name)
   ========================================================= */
export const CHANNEL = {
  name: "A.k.A (Atithi Kab Aaoge) Podcast",
  handle: "@A.k.AAtithiKabAaogePodcast",
  url: "https://www.youtube.com/@A.k.AAtithiKabAaogePodcast",
  subscribe: "https://www.youtube.com/@A.k.AAtithiKabAaogePodcast?sub_confirmation=1",
  subscribers: 168,
  videos: 41,
  tagline: "Every Conversation Holds a Story",
  taglineOriginal: "Har Baat Mein Ek Kahani",
};

/* TODO: fill in your details. Anything left empty is hidden on the website.
   formEndpoint: a Formspree/Getform URL sends form submissions straight to your inbox. */
export const CONTACT = {
  email: "",          // e.g. "hello@akapodcast.in"
  whatsapp: "",       // e.g. "919876543210" (country code, no +)
  instagram: "",      // e.g. "https://instagram.com/akapodcast"
  facebook: "",
  formEndpoint: "",   // e.g. "https://formspree.io/f/xxxxxxx"
  location: "Dehradun, Uttarakhand, India",
};

export const CATEGORIES = {
  all: "All Episodes",
  artists: "Artists & Music",
  creators: "Creators",
  changemakers: "Changemakers",
  culture: "Culture & Travel",
};

export const EPISODES = [
  {
    id: "as-EK0_9hU0",
    slug: "german-meets-pahadi-culture",
    ep: 6,
    title: "German Meets Pahadi Culture! Indian Wedding Experience & Culture Shock",
    guest: "Ayush & Nicolas Lukkmann",
    role: "Cross-cultural guests",
    category: "culture",
    duration: "1:12:15",
    desc: "A German guest, a Pahadi wedding and a whole lot of culture shock. Food, family, rituals and the moments when two very different worlds ended up at the same table.",
    long: [
      "What happens when someone from Germany lands in the middle of a big, loud, joyful Pahadi wedding? In this episode we sit down for a warm, funny and surprisingly deep conversation about what it really feels like to experience Indian culture from the inside.",
      "We talk about first impressions of India, the food that won hearts (and the spice that didn't), how families work differently in both countries, and the small everyday things Indians never notice but visitors find fascinating.",
      "Beyond the laughs, this is an episode about curiosity and respect: how travelling with an open mind changes the way you see your own home.",
    ],
    learn: [
      "First impressions of India through a European lens",
      "What a Pahadi wedding looks like to a first-time guest",
      "The biggest culture shocks, from food to family",
      "What Germany and India can learn from each other",
    ],
    topics: ["Culture Shock", "Indian Wedding", "Pahadi Life", "Travel"],
  },
  {
    id: "3c_8DEt3VaU",
    slug: "yatharth-singh-dance-fitness-business",
    ep: 5,
    title: "From Dance to Fitness, Now a Content Creator & Businessman!",
    guest: "Yatharth Singh",
    role: "Dancer, fitness & fashion creator, entrepreneur",
    category: "creators",
    duration: "1:18:48",
    desc: "How did a journey that started on the dance stage lead to the gym, fashion and business? Yatharth Singh opens up about content creation, discipline and going from creator to entrepreneur.",
    long: [
      "Yatharth Singh's story is one of constant reinvention. He started as a dancer, found his way into fitness, built an audience as a fashion and lifestyle creator, and is now running a business of his own.",
      "In this long-form conversation we go behind the camera: the early days of posting with no views, staying consistent, dealing with criticism, building a personal brand, and turning attention into a real business.",
      "If you are a young creator wondering whether to follow your passion or play it safe, this episode is full of honest, practical advice.",
    ],
    learn: [
      "How skills from dance carried over to fitness and content",
      "Building consistency when nobody is watching yet",
      "Turning a personal brand into a business",
      "Balancing creativity, discipline and money",
    ],
    topics: ["Dance", "Fitness", "Content Creation", "Business"],
  },
  {
    id: "9HHYUdhRWqg",
    slug: "prateek-choudhary-tattoo-extreme",
    ep: 4,
    title: "The Story Behind the Ink! 8 Years of Tattooing, Struggle & Success",
    guest: "Prateek Choudhary",
    role: "Tattoo artist, Tattoo Extreme (Dehradun)",
    category: "artists",
    duration: "1:07:25",
    desc: "A raw and real conversation with Dehradun tattoo artist Prateek Choudhary. Eight years of hard work, opening a studio, changing how people see tattoos and the stories hidden behind every design.",
    long: [
      "Tattoos are permanent, and so are the stories behind them. Prateek Choudhary of Tattoo Extreme has spent eight years turning skin into canvas in Dehradun, and in this episode he takes us through the entire journey.",
      "We talk about how he got started, the struggle of convincing family and society, learning the craft, setting up his own studio and the most meaningful pieces he has ever inked.",
      "It is an inspiring look at what it takes to build a respected creative business in a small city, one client at a time.",
    ],
    learn: [
      "How a tattoo artist learns and sharpens the craft",
      "Breaking stereotypes around tattoos in small-town India",
      "What it takes to open and run your own studio",
      "The emotional stories clients bring to the chair",
    ],
    topics: ["Tattoo Art", "Struggle", "Entrepreneurship", "Dehradun"],
  },
  {
    id: "eGaga0J7zyA",
    slug: "brijesh-chandra-free-army-training",
    ep: 3,
    title: "Who Is Brijesh Chandra? The Story Behind Training Kids for the Army",
    guest: "Brijesh Chandra",
    role: "Free army training mentor",
    category: "changemakers",
    duration: "47:53",
    desc: "\"We don't look at money, we look at talent and hard work.\" Brijesh Chandra prepares young people for the armed forces for free. A story of patriotism, discipline and service.",
    long: [
      "Brijesh Chandra does something remarkable: he trains young boys and girls for the armed forces, and he does it for free. For him, talent and hard work matter far more than whether a family can afford coaching.",
      "In this episode we learn what motivated him to start, what a typical training day looks like, the discipline he expects from every student, and the pride he feels when his students go on to serve the nation.",
      "This is one of our most inspiring conversations: a reminder that real change often happens quietly, far away from the spotlight.",
    ],
    learn: [
      "Why he chose to train students without charging a fee",
      "What physical and mental preparation for the forces involves",
      "The role of discipline in shaping young lives",
      "How communities can support grassroots changemakers",
    ],
    topics: ["Army Training", "Service", "Youth", "Inspiration"],
  },
  {
    id: "b01wBXEehUU",
    slug: "shivam-dimri-15-instruments",
    ep: 2,
    title: "From Tabla to Djembe: A Journey Through 15+ Instruments",
    guest: "Shivam Dimri",
    role: "Multi-instrumentalist & percussionist",
    category: "artists",
    duration: "1:00:48",
    desc: "A rare instrument, a true artist and plenty of stories. Shivam Dimri plays more than 15 instruments. From tabla to djembe, this journey of rhythm and melody is one to hear.",
    long: [
      "Most musicians spend a lifetime mastering one instrument. Shivam Dimri plays more than fifteen. In this episode he brings his passion for rhythm into the studio and tells the story of how it all began.",
      "We cover his early training on the tabla, discovering world percussion like the djembe, practising for hours every day, performing live, and why rare instruments deserve a bigger audience.",
      "Expect music, laughter and a lot of respect for the patience that real artistry demands.",
    ],
    learn: [
      "How he learned to play over 15 instruments",
      "The connection between Indian and world percussion",
      "Practice routines that build real mastery",
      "Making a living as an independent musician",
    ],
    topics: ["Music", "Instruments", "Percussion", "Live Jam"],
  },
  {
    id: "rkWOcxR2tqM",
    slug: "naveen-dhyani-uttarakhand-music-industry",
    ep: 1,
    title: "Inside Uttarakhand's Music Industry with Naveen Dhyani",
    guest: "Naveen Dhyani",
    role: "Uttarakhand music artist",
    category: "artists",
    duration: "1:02:18",
    desc: "Melody, struggle and success, all in one conversation. Naveen Dhyani takes us inside Uttarakhand's music industry: recording, releases, money and passion.",
    long: [
      "Our very first full episode, and one that set the tone for everything that followed. Naveen Dhyani gives an insider's view of the Uttarakhand music industry, a world many listeners love but few truly understand.",
      "We discuss how regional songs are produced and released, how artists earn (or don't), the impact of YouTube and social media on Pahadi music, and what it takes to keep going when success takes years.",
      "A must-watch for anyone who loves regional music or dreams of building a career in it.",
    ],
    learn: [
      "How regional music is recorded, produced and released",
      "The real economics behind Pahadi songs",
      "How YouTube changed the game for local artists",
      "Advice for young singers starting out",
    ],
    topics: ["Uttarakhand Music", "Industry", "Singing", "Struggle"],
  },
];

export const SHORTS = [
  { id: "VJNuUohwo1U", title: "From Dance to Fitness & Fashion Creator | Yatharth Singh", duration: "1:37", guest: "Yatharth Singh" },
  { id: "F1rTRU-4za8", title: "The story behind the ink: Prateek Choudhary, raw & real", duration: "1:10", guest: "Prateek Choudhary" },
  { id: "3AVTXY_XCQ4", title: "Talent and Hard Work Over Money | Free Army Training", duration: "0:34", guest: "Brijesh Chandra" },
  { id: "jDS_WrrpPSg", title: "A rare instrument, a true artist. Podcast coming soon!", duration: "0:59", guest: "Shivam Dimri" },
  { id: "idg2FpKoEYc", title: "Melody, Struggle & Success. Trailer is live!", duration: "1:42", guest: "Naveen Dhyani" },
];

/* Blog / Stories – original editorial articles */
export const POSTS = [
  {
    slug: "why-every-guest-has-a-story",
    title: "Why Every Guest Has a Story Worth Hearing",
    excerpt: "The idea behind AKA is simple: everyone you walk past is carrying a story. Here is why we believe in long, honest conversations.",
    category: "Behind the Mic",
    read: "4 min read",
    cover: "rkWOcxR2tqM",
    body: [
      { h: "It started with a question" },
      { p: "Every podcast begins with a question. Ours was: \"Everyone has a story, but who is actually listening?\" Social media is full of highlights. It rarely shows the years of effort, the doubt and the small wins that make up a real life." },
      { p: "AKA exists to slow down and listen. We invite people into the studio, pour the tea and let the conversation go wherever it needs to go." },
      { h: "Why long-form?" },
      { p: "A 30-second clip can make you smile. An hour-long conversation can change the way you think. Long-form gives our guests the space to explain the why behind the what: why they kept going, why they took the risk, why it mattered." },
      { h: "Ordinary people, extraordinary journeys" },
      { p: "You will not always find celebrities on our chairs. You will find a tattoo artist who built a studio from scratch, a mentor who trains kids for the army for free, and a musician who plays more than fifteen instruments. Their stories deserve the same spotlight." },
      { quote: "Every person is a walking book. All it takes is someone willing to ask." },
      { p: "That is the promise behind our name. Atithi Kab Aaoge: when is the next guest coming, and what story will they bring?" },
    ],
  },
  {
    slug: "how-we-record-an-episode",
    title: "Behind the Scenes: How We Record an AKA Episode",
    excerpt: "From the first phone call to the final upload, here is what goes into every conversation you watch on our channel.",
    category: "Behind the Mic",
    read: "5 min read",
    cover: "3c_8DEt3VaU",
    body: [
      { h: "1. Finding the guest" },
      { p: "Many of our guests come from your recommendations. We look for people with a genuine journey: creators, artists, entrepreneurs and changemakers whose stories can inspire someone else." },
      { h: "2. The pre-chat" },
      { p: "Before we ever turn on a camera, we have a relaxed call. There is no script. We simply get to know the person and the moments that shaped them, so the episode can go deeper." },
      { h: "3. Recording day" },
      { p: "Two chairs, two mics, a small table and two cups of tea, just like our logo. Recordings usually run between one and one-and-a-half hours. We let the conversation breathe and we never rush a good story." },
      { h: "4. Editing & shorts" },
      { p: "After recording we edit for clarity while keeping the conversation raw and real. We also cut short clips and teasers so the story can reach more people." },
      { h: "5. Going live" },
      { p: "The full episode goes live on YouTube along with shorts and a trailer. Then the best part begins: your comments, shares and suggestions for the next guest." },
    ],
  },
  {
    slug: "lessons-from-our-first-six-guests",
    title: "6 Lessons From Our First Six Guests",
    excerpt: "Musicians, a tattoo artist, a mentor, a creator and a traveller. Different paths, but the same lessons kept coming up.",
    category: "Lessons",
    read: "6 min read",
    cover: "9HHYUdhRWqg",
    body: [
      { p: "After six full conversations we noticed something: no matter how different our guests' fields were, a few themes kept returning. Here are the lessons we keep thinking about." },
      { h: "1. Consistency beats talent that gives up" },
      { p: "Whether it was eight years of tattooing or years of building a regional music career, every guest spoke about showing up when there was no applause." },
      { h: "2. Your small city is not a limit" },
      { p: "Several of our guests built their work in and around Dehradun and Uttarakhand. Local roots became their strength, not their ceiling." },
      { h: "3. Skills stack up" },
      { p: "Yatharth Singh went from dance to fitness to content to business. Nothing he learned was wasted. Every skill became a foundation for the next." },
      { h: "4. Money is not the only measure" },
      { p: "Brijesh Chandra's free army training reminded us that some of the most valuable work in the world is done for purpose, not profit." },
      { h: "5. Curiosity is a superpower" },
      { p: "Shivam Dimri's love for rare instruments and our German guest's openness to a new culture both came from the same place: curiosity." },
      { h: "6. Everyone's struggle is real" },
      { p: "Behind every success story we heard, there was doubt, rejection and hard days. Hearing that is exactly what makes these stories useful." },
    ],
  },
  {
    slug: "uttarakhand-creative-scene",
    title: "Uttarakhand's Creative Scene Is Bigger Than You Think",
    excerpt: "Music, art, fitness, content and community work. The hills are full of talent, and it deserves a bigger stage.",
    category: "Culture",
    read: "4 min read",
    cover: "as-EK0_9hU0",
    body: [
      { p: "When people think of Uttarakhand, they think of mountains, temples and tourism. But spend some time in Dehradun and the surrounding towns and you will discover a creative scene full of energy." },
      { h: "Music with deep roots" },
      { p: "Pahadi music has a loyal audience, and a new generation of artists is blending traditional sounds with modern production. Our conversations with Naveen Dhyani and Shivam Dimri go deep into this world." },
      { h: "Art, business and new careers" },
      { p: "Tattoo studios, fitness brands and independent creators are proving that you can build a creative career without moving to a metro." },
      { h: "A culture worth sharing" },
      { p: "As our German guest discovered, the warmth of Pahadi culture leaves a lasting impression. These stories deserve to travel far beyond the hills." },
      { quote: "Talent is everywhere. Opportunity and attention are not. That is the gap we want to close." },
    ],
  },
];

export const FAQS = [
  { q: "What does AKA stand for?", a: "AKA stands for \"Atithi Kab Aaoge\", which means \"When will the guest come?\" In Indian culture a guest is treated like family, and we welcome every guest that way. Each time, we ask the same question: who is the next guest, and what story will they bring?" },
  { q: "How often do new episodes come out?", a: "New episodes are released regularly on our YouTube channel, along with shorts and teasers in between. Subscribe and hit the bell icon to be notified first." },
  { q: "Can I be a guest on the podcast?", a: "Absolutely! If you are a creator, artist, entrepreneur or changemaker with a story worth sharing, fill out the form on the \"Be a Guest\" page and our team will reach out." },
  { q: "Do you offer sponsorships or brand collaborations?", a: "Yes. We work with brands, cafés, studios and local businesses. Visit the \"Partner With Us\" page or send us a message through the contact form." },
  { q: "What language are the episodes in?", a: "Most conversations are in Hindi and Hinglish so they feel natural and personal. Some episodes with international guests include English." },
  { q: "Where is the podcast recorded?", a: "We are based in Dehradun, Uttarakhand, and most of our episodes are recorded here. For special guests we sometimes record on location." },
  { q: "Is there a fee to appear on the show?", a: "No. Appearing on AKA is completely free. We choose guests based on their story, not their budget or follower count." },
  { q: "Can I recommend someone else as a guest?", a: "Yes, please do! Many of our best episodes started with a viewer recommendation. Use the guest form and select \"I want to recommend someone\"." },
];

export const thumb = (id, q = "hqdefault") => `https://i.ytimg.com/vi/${id}/${q}.jpg`;
export const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
export const durationToMinutes = (d) => {
  const p = d.split(":").map(Number);
  return p.length === 3 ? p[0] * 60 + p[1] : p[0];
};
export const LOGO = `${import.meta.env.BASE_URL}logo.jpg`;

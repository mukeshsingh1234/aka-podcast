/* ============================================================
 AKA Podcast – all site content lives here.
 Edit this file to add episodes, shorts, blog posts or FAQs.
 ============================================================ */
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

/* Fill these in to show them on the site. Each one is an object, e.g.
     email:     { icon: "✉️", label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" }
     instagram: { icon: "📸", label: "Instagram", value: "@akapodcast", href: "https://instagram.com/akapodcast" }
   When email is set, the Contact / Be-a-Guest forms open the visitor's mail app addressed to it. */
export const CONTACT = {
  email: "",
  whatsapp: "",
  instagram: "",
  facebook: "",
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
    id: "as-EK0_9hU0", slug: "german-meets-pahadi-culture", ep: 6,
    title: "German Meets Pahadi Culture! Indian Wedding Experience & Culture Shock",
    guest: "Ayush & Nicolas Lukkmann", role: "Cross-cultural guests", category: "culture", duration: "1:12:15",
    desc: "A German guest, a Pahadi wedding and a whole lot of culture shock. Food, family, rituals and the moments when two very different worlds ended up at the same table.",
    long: [
      "What happens when someone from Germany lands in the middle of a big, loud, joyful Pahadi wedding? In this episode we sit down for a warm, funny and surprisingly deep conversation about what it really feels like to experience Indian culture from the inside.",
      "We talk about first impressions of India, the food that won hearts (and the spice that didn't), how families work differently in both countries, and the small everyday things Indians never notice but visitors find fascinating.",
      "Beyond the laughs, this is an episode about curiosity and respect: how travelling with an open mind changes the way you see your own home.",
    ],
    learn: ["First impressions of India through a European lens", "What a Pahadi wedding looks like to a first-time guest", "The biggest culture shocks, from food to family", "What Germany and India can learn from each other"],
    topics: ["Culture Shock", "Indian Wedding", "Pahadi Life", "Travel"],
  },
  {
    id: "3c_8DEt3VaU", slug: "yatharth-singh-dance-fitness-business", ep: 5,
    title: "From Dance to Fitness, Now a Content Creator & Businessman!",
    guest: "Yatharth Singh", role: "Dancer, fitness & fashion creator, entrepreneur", category: "creators", duration: "1:18:48",
    desc: "How did a journey that started on the dance stage lead to the gym, fashion and business? Yatharth Singh opens up about content creation, discipline and going from creator to entrepreneur.",
    long: [
      "Yatharth Singh's story is one of constant reinvention. He started as a dancer, found his way into fitness, built an audience as a fashion and lifestyle creator, and is now running a business of his own.",
      "In this long-form conversation we go behind the camera: the early days of posting with no views, staying consistent, dealing with criticism, building a personal brand, and turning attention into a real business.",
      "If you are a young creator wondering whether to follow your passion or play it safe, this episode is full of honest, practical advice.",
    ],
    learn: ["How skills from dance carried over to fitness and content", "Building consistency when nobody is watching yet", "Turning a personal brand into a business", "Balancing creativity, discipline and money"],
    topics: ["Dance", "Fitness", "Content Creation", "Business"],
  },
  {
    id: "9HHYUdhRWqg", slug: "prateek-choudhary-tattoo-extreme", ep: 4,
    title: "The Story Behind the Ink! 8 Years of Tattooing, Struggle & Success",
    guest: "Prateek Choudhary", role: "Tattoo artist, Tattoo Extreme (Dehradun)", category: "artists", duration: "1:07:25",
    desc: "A raw and real conversation with Dehradun tattoo artist Prateek Choudhary. Eight years of hard work, opening a studio, changing how people see tattoos and the stories hidden behind every design.",
    long: [
      "Tattoos are permanent, and so are the stories behind them. Prateek Choudhary of Tattoo Extreme has spent eight years turning skin into canvas in Dehradun, and in this episode he takes us through the entire journey.",
      "We talk about how he got started, the struggle of convincing family and society, learning the craft, setting up his own studio and the most meaningful pieces he has ever inked.",
      "It is an inspiring look at what it takes to build a respected creative business in a small city, one client at a time.",
    ],
    learn: ["How a tattoo artist learns and sharpens the craft", "Breaking stereotypes around tattoos in small-town India", "What it takes to open and run your own studio", "The emotional stories clients bring to the chair"],
    topics: ["Tattoo Art", "Struggle", "Entrepreneurship", "Dehradun"],
  },
  {
    id: "eGaga0J7zyA", slug: "brijesh-chandra-free-army-training", ep: 3,
    title: "Who Is Brijesh Chandra? The Story Behind Training Kids for the Army",
    guest: "Brijesh Chandra", role: "Free army training mentor", category: "changemakers", duration: "47:53",
    desc: "\"We don't look at money, we look at talent and hard work.\" Brijesh Chandra prepares young people for the armed forces for free. A story of patriotism, discipline and service.",
    long: [
      "Brijesh Chandra does something remarkable: he trains young boys and girls for the armed forces, and he does it for free. For him, talent and hard work matter far more than whether a family can afford coaching.",
      "In this episode we learn what motivated him to start, what a typical training day looks like, the discipline he expects from every student, and the pride he feels when his students go on to serve the nation.",
      "This is one of our most inspiring conversations: a reminder that real change often happens quietly, far away from the spotlight.",
    ],
    learn: ["Why he chose to train students without charging a fee", "What physical and mental preparation for the forces involves", "The role of discipline in shaping young lives", "How communities can support grassroots changemakers"],
    topics: ["Army Training", "Service", "Youth", "Inspiration"],
  },
  {
    id: "b01wBXEehUU", slug: "shivam-dimri-15-instruments", ep: 2,
    title: "From Tabla to Djembe: A Journey Through 15+ Instruments",
    guest: "Shivam Dimri", role: "Multi-instrumentalist & percussionist", category: "artists", duration: "1:00:48",
    desc: "A rare instrument, a true artist and plenty of stories. Shivam Dimri plays more than 15 instruments. From tabla to djembe, this journey of rhythm and melody is one to hear.",
    long: [
      "Most musicians spend a lifetime mastering one instrument. Shivam Dimri plays more than fifteen. In this episode he brings his passion for rhythm into the studio and tells the story of how it all began.",
      "We cover his early training on the tabla, discovering world percussion like the djembe, practising for hours every day, performing live, and why rare instruments deserve a bigger audience.",
      "Expect music, laughter and a lot of respect for the patience that real artistry demands.",
    ],
    learn: ["How he learned to play over 15 instruments", "The connection between Indian and world percussion", "Practice routines that build real mastery", "Making a living as an independent musician"],
    topics: ["Music", "Instruments", "Percussion", "Live Jam"],
  },
  {
    id: "rkWOcxR2tqM", slug: "naveen-dhyani-uttarakhand-music-industry", ep: 1,
    title: "Inside Uttarakhand's Music Industry with Naveen Dhyani",
    guest: "Naveen Dhyani", role: "Uttarakhand music artist", category: "artists", duration: "1:02:18",
    desc: "Melody, struggle and success, all in one conversation. Naveen Dhyani takes us inside Uttarakhand's music industry: recording, releases, money and passion.",
    long: [
      "Our very first full episode, and one that set the tone for everything that followed. Naveen Dhyani gives an insider's view of the Uttarakhand music industry, a world many listeners love but few truly understand.",
      "We discuss how regional songs are produced and released, how artists earn (or don't), the impact of YouTube and social media on Pahadi music, and what it takes to keep going when success takes years.",
      "A must-watch for anyone who loves regional music or dreams of building a career in it.",
    ],
    learn: ["How regional music is recorded, produced and released", "The real economics behind Pahadi songs", "How YouTube changed the game for local artists", "Advice for young singers starting out"],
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

export const POSTS = [
  {
    slug: "why-every-guest-has-a-story", title: "Why Every Guest Has a Story Worth Hearing",
    excerpt: "The idea behind AKA is simple: everyone you walk past is carrying a story. Here is why we believe in long, honest conversations.",
    category: "Behind the Mic", read: "4 min read", cover: "rkWOcxR2tqM",
    body: [
      { h: "It started with a question" },
      { p: 'Every podcast begins with a question. Ours was: "Everyone has a story, but who is actually listening?" Social media is full of highlights. It rarely shows the years of effort, the doubt and the small wins that make up a real life.' },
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
    slug: "how-we-record-an-episode", title: "Behind the Scenes: How We Record an AKA Episode",
    excerpt: "From the first phone call to the final upload, here is what goes into every conversation you watch on our channel.",
    category: "Behind the Mic", read: "5 min read", cover: "3c_8DEt3VaU",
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
    slug: "lessons-from-our-first-six-guests", title: "6 Lessons From Our First Six Guests",
    excerpt: "Musicians, a tattoo artist, a mentor, a creator and a traveller. Different paths, but the same lessons kept coming up.",
    category: "Lessons", read: "6 min read", cover: "9HHYUdhRWqg",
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
    slug: "uttarakhand-creative-scene", title: "Uttarakhand's Creative Scene Is Bigger Than You Think",
    excerpt: "Music, art, fitness, content and community work. The hills are full of talent, and it deserves a bigger stage.",
    category: "Culture", read: "4 min read", cover: "as-EK0_9hU0",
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

export const FAQ = [
  { q: "What does AKA stand for?", a: 'AKA stands for "Atithi Kab Aaoge", which means "When will the guest come?" In Indian culture a guest is treated like family, and we welcome every guest that way. Each time, we ask the same question: who is the next guest, and what story will they bring?' },
  { q: "How often do new episodes come out?", a: "New episodes are released regularly on our YouTube channel, along with shorts and teasers in between. Subscribe and hit the bell icon to be notified first." },
  { q: "Can I be a guest on the podcast?", a: 'Absolutely! If you are a creator, artist, entrepreneur or changemaker with a story worth sharing, fill out the form on the "Be a Guest" page and our team will reach out.' },
  { q: "Do you offer sponsorships or brand collaborations?", a: 'Yes. We work with brands, cafés, studios and local businesses. Visit the "Partner With Us" page or send us a message through the contact form.' },
  { q: "What language are the episodes in?", a: "Most conversations are in Hindi and Hinglish so they feel natural and personal. Some episodes with international guests include English." },
  { q: "Where is the podcast recorded?", a: "We are based in Dehradun, Uttarakhand, and most of our episodes are recorded here. For special guests we sometimes record on location." },
  { q: "Is there a fee to appear on the show?", a: "No. Appearing on AKA is completely free. We choose guests based on their story, not their budget or follower count." },
  { q: "Can I recommend someone else as a guest?", a: 'Yes, please do! Many of our best episodes started with a viewer recommendation. Use the guest form and select "I want to recommend someone".' },
];

export const GUEST_TYPES = [
  { icon: "🎨", title: "Artists & Musicians", text: "The hard work behind the melody, the colour and the rhythm. Artists who are building an identity through their craft." },
  { icon: "📱", title: "Creators & Influencers", text: "The real life behind the camera: consistency, trolls, brand deals and the truth about growth." },
  { icon: "🚀", title: "Entrepreneurs", text: "People who started from zero and built something real. Stories of risk, loss, comebacks and success." },
  { icon: "🇮🇳", title: "Changemakers", text: "People quietly changing society without any noise. Stories of service, struggle and true inspiration." },
];

export const WHY_WATCH = [
  { icon: "🎙️", title: "Raw & Real", text: "No script, no filter. Just honest conversation, like two friends talking over a cup of tea." },
  { icon: "☕", title: "Chai-Style Conversations", text: "We treat every guest like family. That's why they open up and share the stories they rarely tell." },
  { icon: "🏔️", title: "Voices From the Hills", text: "A stage for talent from Uttarakhand and beyond, people who deserve far more attention than they get." },
  { icon: "💡", title: "Lessons in Every Episode", text: "Practical takeaways on careers, money, mindset and life from people who have lived it." },
  { icon: "🎧", title: "Long-Form + Shorts", text: "Hour-long deep dives or 60-second highlights. Watch whatever fits your day." },
  { icon: "🤝", title: "Community First", text: "Your suggestions help choose our next guest. This podcast belongs to you as much as it does to us." },
];

export const HOW_IT_WORKS = [
  { icon: "🔍", title: "We find the story", text: "Through your recommendations and our own search, we find people with journeys worth sharing." },
  { icon: "☕", title: "We pour the chai", text: "A relaxed pre-chat, no script. We get to know the person behind the profile." },
  { icon: "🎙️", title: "We hit record", text: "Two chairs, two mics, one honest conversation that goes wherever it needs to go." },
  { icon: "🚀", title: "You hear it first", text: "Full episode, shorts and highlights go live on YouTube for you to watch and share." },
];

export const GUEST_QUALITIES = [
  { icon: "🔥", title: "Grit", text: "Every guest has kept going through years when nobody was watching." },
  { icon: "🎯", title: "Purpose", text: "They know why they do what they do, and it shows in every answer." },
  { icon: "🌱", title: "Growth", text: "They started small and kept learning, adapting and building." },
  { icon: "💛", title: "Heart", text: "Behind the skills and success, they are warm and genuine people." },
];

export const WHY_SHORTS = [
  { icon: "⚡", title: "Quick Inspiration", text: "One powerful moment from a long conversation, perfect for a short break." },
  { icon: "🎬", title: "Trailers & Teasers", text: "Get a first look at upcoming episodes before they go live." },
  { icon: "📲", title: "Made to Share", text: "Found a clip that hit home? Send it to a friend who needs to hear it." },
];

export const LOGO_MEANING = [
  { icon: "🎙️", title: "The Vintage Mic", text: "An old-school microphone, because storytelling is an ancient tradition. We're simply bringing it into a new era." },
  { icon: "🪑", title: "Two Chairs", text: "Host and guest as equals. Not an interview, a conversation. Face to face, heart to heart." },
  { icon: "☕", title: "Two Cups of Chai", text: "Every great conversation in India happens over tea. That warmth runs through every episode." },
  { icon: "✨", title: "The Golden K", text: 'The golden "K" in the middle stands for "Kab" (when): the question we always ask, when is the next guest coming?' },
];

export const VALUES = [
  { icon: "🫶", title: "Atithi Devo Bhava", text: "A guest is like family. Presenting their story with respect and honesty is our first rule." },
  { icon: "🔍", title: "Honesty", text: "No fake drama, no misleading clickbait. The struggle and the success are both raw and real." },
  { icon: "🌱", title: "Local to Global", text: "Giving talent from the hills and small towns the stage it truly deserves." },
  { icon: "📚", title: "Learning & Inspiration", text: "Every viewer should leave each episode having learned something and feeling a little more inspired." },
  { icon: "🤝", title: "Community", text: "Your comments, suggestions and recommendations are what keep AKA moving forward." },
  { icon: "🎬", title: "Quality", text: "Clear audio, clean video and thoughtful editing, so your experience always feels premium." },
];

export const TIMELINE = [
  { when: "The Beginning", title: "An idea born from a question", text: '"Everyone has a story, but who is listening?" That question laid the foundation of AKA: two chairs, one mic and one camera.' },
  { when: "The Trailer", title: "Melody, Struggle & Success", text: 'Our first trailer went live and people immediately asked: when is the full episode? That\'s when "Atithi Kab Aaoge" found its real meaning.' },
  { when: "Episode 01", title: "Inside Uttarakhand's music industry", text: "Our first full conversation with Naveen Dhyani opened up the world of Pahadi music like never before." },
  { when: "Episodes 02–04", title: "Artists and changemakers", text: "Shivam Dimri's 15+ instruments, Brijesh Chandra's free army training and Prateek Choudhary's tattoo journey." },
  { when: "Episodes 05–06", title: "Creators and culture", text: "Yatharth Singh's path from dance to business, and a German guest's first Pahadi wedding." },
  { when: "What's Next", title: "When will the next guest come?", text: "New guests, new cities, new stories. And maybe the next chair is yours." },
];

export const GUEST_STEPS = [
  { icon: "📝", title: "Fill the Form", text: "Tell us a little about yourself and your story. Don't forget to add your social links." },
  { icon: "📞", title: "A Quick Call", text: "Our team will call you for a short chat so we can understand your story properly." },
  { icon: "🎙️", title: "Recording Day", text: "Come to the studio, grab a cup of chai and talk freely. We'll take care of the rest." },
  { icon: "🚀", title: "Episode Goes Live", text: "Your episode goes live on YouTube with a thumbnail and shorts. Share it with the world!" },
];

export const LOOKING_FOR = [
  "You've built something from scratch: a business, brand, art form or community",
  "You have a genuine story of struggle and comeback",
  "You work in a unique skill, craft or profession",
  "You're quietly doing meaningful work for society",
  "You're a creator ready to share the truth behind the camera",
  "Your story could give someone else the courage to begin",
];

export const GUEST_PERKS = [
  { icon: "🎥", title: "Professional Production", text: "Multi-camera setup, clean audio and careful editing. You'll look and sound your best." },
  { icon: "✂️", title: "Free Shorts & Clips", text: "We create short clips from your episode that you can share on your own channels." },
  { icon: "📣", title: "Reach a New Audience", text: "Your story reaches our community of viewers who love real, inspiring journeys." },
];

export const GUEST_FAQ = [
  { q: "Is there a fee to be a guest?", a: "No. Appearing on AKA is completely free. We look for talent and stories, not money." },
  { q: "Do I need a big following?", a: "Not at all! Some of our best stories came from people the world didn't know yet. You need a story, not followers." },
  { q: "How long is a recording?", a: "Usually one to one-and-a-half hours. From that we create a full episode and several shorts." },
  { q: "Do I need to prepare?", a: "There's no script. We have a short pre-chat to agree on topics. On recording day, just come as you are." },
  { q: "Can I record remotely?", a: "We prefer recording in person for the best experience, but for special cases we're happy to discuss options." },
];

export const PARTNER_OPTIONS = [
  { icon: "🎯", title: "Episode Sponsorship", text: "Present a full episode with a natural host mention at the start and a call-to-action at the end." },
  { icon: "📦", title: "Product Integration", text: "Your product appears naturally on set or in the conversation, in an authentic way that fits." },
  { icon: "✂️", title: "Branded Shorts", text: "Short-form clips created around your brand message, built for Instagram and YouTube Shorts." },
  { icon: "☕", title: "Venue Partnerships", text: "Cafés, studios and co-working spaces can host recordings and get featured on the show." },
  { icon: "🎤", title: "Live Podcast Events", text: "Bring a live AKA session to your college fest, meetup or community event." },
  { icon: "🤝", title: "Creator Collabs", text: "Fellow creators and channels: let's build crossover content that serves both audiences." },
];

export const PARTNER_WHY = [
  "A loyal, growing Hindi/Hinglish-speaking audience",
  "Long-form content with high attention and trust",
  "Strong local reach in Dehradun and Uttarakhand",
  "Authentic, story-led integrations, never pushy ads",
  "Every partnership tailored to your goals and budget",
];

export const CONTACT_REASONS = [
  { icon: "💼", title: "Sponsorships", text: "Put your brand in front of an engaged audience with authentic, story-led integrations." },
  { icon: "🎙️", title: "Guest Requests", text: "Want to be on the show or recommend someone? We read every single suggestion." },
  { icon: "💬", title: "Feedback", text: "Loved an episode? Have an idea for a topic? We'd genuinely love to hear it." },
];

export const PRIVACY = [
  { h: "Information we collect", p: "When you fill out a form on this website (such as the guest application, contact form or newsletter signup), we collect the details you provide, such as your name, phone number, email address, city and message." },
  { h: "How we use it", p: "We use your information only to respond to your message, review guest applications, and send you updates you asked for. We never sell or rent your personal information to anyone." },
  { h: "Embedded videos", p: "Episodes on this website are embedded from YouTube using privacy-enhanced mode. When you play a video, YouTube may collect data according to its own privacy policy." },
  { h: "Your choices", p: "You can ask us at any time to update or delete the information you've shared with us by contacting us through the contact page." },
  { h: "Changes", p: "We may update this policy from time to time. Any changes will be posted on this page." },
];


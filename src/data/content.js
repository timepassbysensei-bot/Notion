/**
 * Single source of truth for every data point on the site.
 * Nothing here is decorative filler — each entry maps to a section
 * requested in the brief. Keep this file authoritative.
 */

/* ----------------------------- HERO ------------------------------ */
export const HERO = {
  names: ["Ravi Dey", "Prakash Dey", "Sleep Sensei"],
  bio: "Welcome to sleepsensei.in. I am a student, the founder of Sensei Marketing, a professional marketer, and a PR manager with ambitions as big as sitting next to Elon Musk one day. I blend creativity, AI, and strategy to build engaging digital experiences.",
  siteUrl: "https://sleepsensei.in",
};

/* --------------------------- SKILLS ------------------------------ */
export const SKILLS = [
  { label: "Creative Story Writing", value: 100 },
  { label: "Pitching & Persuasive Comm", value: 90 },
  { label: "Personal Management & PR", value: 80 },
  { label: "AI Tools & Prompting", value: 80 },
  { label: "Web Page Building", value: 50 },
  { label: "Video Editing", value: 20 },
];

/* -------------------- ENTREPRENEURIAL JOURNEY -------------------- */
export const JOURNEY = {
  successful: [
    "Local Floor Cleaning Product Company",
    "Meme Pages & Instagram Page Flipping",
    "Social Media Management",
    "Marketing Agency (Sensei Marketing)",
    "Personal Storytelling YouTube Channel",
    "Website Building",
  ],
  experiments: [
    "Gaming Channel",
    "AI Music YouTube Channel",
    "Print on Demand (PoD)",
    "Dropshipping",
  ],
};

/* ------------------------- MILESTONES ---------------------------- */
export const MILESTONES = [
  { year: "2026", text: "Reached 35K YouTube Sub milestone." },
  { year: "2026", text: 'Produced independent short film "First Crush".' },
  { year: "2025", text: "Collaborated and worked with Genzway." },
  { year: "2023", text: "Founded Sensei Marketing." },
];

/* ------------------------- FAVORITES ----------------------------- */
export const FAVORITES = [
  { label: "Anime", value: "Attack on Titan" },
  { label: "Game", value: "Genshin Impact" },
  { label: "Movie", value: "Your Name" },
  { label: "Singer", value: "Shreya Ghoshal" },
  { label: "Actor", value: "Myself" },
  { label: "Favorite Person", value: "Mom" },
];

/* ---------------------------- QUIZ ------------------------------- */
/**
 * Every right answer = 5% → 20 questions = 100%.
 * `correct` holds the index/indices of the accepted option(s).
 * Some questions accept ANY answer (7 "All valid", 16 "Any").
 */
export const QUIZ = [
  { q: "How old is Ravi?", options: ["14", "15", "16", "17"], correct: [1] },
  { q: "Which standard (class) is he in?", options: ["7", "8", "9", "10"], correct: [1] },
  {
    q: "His favorite anime?",
    options: ["Attack on Titan", "Dragon Ball Super", "Chainsaw Man", "Dr. Stone"],
    correct: [0],
  },
  {
    q: "His favorite anime movie?",
    options: ["Your Name", "Grave of the Fireflies", "Weathering With You", "Deadpool"],
    correct: [0],
  },
  {
    q: "His favorite character?",
    options: ["Goku", "Eren", "Deadpool", "Levi"],
    correct: [0],
  },
  {
    q: "Who is his best friend?",
    options: ["Amit", "Ashid", "Annan", "Suraj"],
    correct: [2],
  },
  {
    q: "What is his name?",
    options: ["Ravi", "Prakash", "Sleep Sensei"],
    correct: [0, 1, 2],
    note: "All valid — they're all him.",
  },
  {
    q: "Where does he live?",
    options: ["Bokaro", "Kolkata", "Gua", "Odisha"],
    correct: [0],
  },
  {
    q: "What does he love the most?",
    options: ["Games", "Crush", "AI", "Business"],
    correct: [3],
  },
  {
    q: "His crush's name (initials)?",
    options: ["PK", "SC", "SPG", "A"],
    correct: [2],
  },
  {
    q: "What is he NOT good at in school?",
    options: ["SLTS", "SLM", "SHBF", "SHM"],
    correct: [0],
  },
  {
    q: "How many girlfriends has he had?",
    options: ["0", "1", "2", "3"],
    correct: [1],
  },
  {
    q: "Family's reaction to his first earning?",
    options: ["GF gave it", "He's an adult now", "Buy an IPL team", "Not enough for life"],
    correct: [2],
  },
  {
    q: 'The "ravi00087" first channel was actually named?',
    options: ["Ravi007", "Ravi0007", "Ravi07", "Ravi700"],
    correct: [1],
  },
  {
    q: "What does he regret the most?",
    options: ["M", "DT", "LT", "SEGAO"],
    correct: [0],
  },
  {
    q: "Who knows about his YouTube channel?",
    options: ["Amit", "Siya", "Annan", "Ashid"],
    correct: [0, 1, 2, 3],
    note: "Any answer counts — a few people know.",
  },
  {
    q: "His most viewed video is about?",
    options: ["First Crush", "First Love", "The Day I Saw Her", "Best Day"],
    correct: [2],
  },
  {
    q: "How many videos has he made about his crush?",
    options: ["5", "2", "3", "6"],
    correct: [0],
  },
  {
    q: "Who is his female best friend?",
    options: ["Buni", "Siya", "Sonu", "Muskan"],
    correct: [1],
  },
  {
    q: "Why does he hide his YouTube channel?",
    options: ["Private life", "Fewer subs", "Surprise at 100k", "When she is mine"],
    correct: [0],
  },
];

export const QUIZ_INTRO =
  "Don't judge my grammar... Every right answer = 5%.";

/* --------------- NAME SEARCH ("What I Think About You") ---------- */
/**
 * Keys are lower-cased. Aliases share the same message.
 * NOTE: the exact prose from the previous build was not supplied in the
 * task, so these messages were authored to fit each person/character.
 */
export const NAME_THOUGHTS = [
  {
    keys: ["shreya", "shreya ghoshal"],
    message:
      "The voice that scores my whole life. Pure magic — some things you just admire forever.",
  },
  { keys: ["ravi"], message: "That's me. Hi. Building quietly, dreaming loudly." },
  { keys: ["amit"], message: "Solid, dependable, and always down for the chaos. A real one." },
  {
    keys: ["anna", "annan"],
    message: "My best friend. Half my stories start with 'so me and Annan...' — legend.",
  },
  { keys: ["ashid"], message: "Sharp mind, sharper jokes. Keeps me grounded." },
  { keys: ["kuldeep"], message: "Calm energy, big heart. The kind of friend you keep for decades." },
  {
    keys: ["siya"],
    message: "My female best friend. Understands the version of me I don't explain to everyone.",
  },
  { keys: ["jiten"], message: "Underrated genius. Watch this space." },
  { keys: ["anukapl", "anukalp"], message: "Different wavelength, same frequency. We just get it." },
  { keys: ["modi"], message: "Respect the ambition and the stagecraft — a masterclass in narrative." },
  { keys: ["jigar"], message: "Big dreams, bigger hustle. Kindred spirit." },
  { keys: ["khushi"], message: "Sunshine person. The room lifts when you walk in." },
  { keys: ["priti"], message: "Quietly brilliant and endlessly kind. Rare combo." },
  {
    keys: ["tapu", "prince", "piyush"],
    message: "The wildcard trio energy. Never a dull second, never a boring day.",
  },
  { keys: ["sagar"], message: "Deep as the name. Loyal, thoughtful, real." },
  { keys: ["vikash"], message: "Growth is literally in the name and you live up to it." },
  { keys: ["samir"], message: "Cool head, warm heart. Good taste in everything." },
  { keys: ["riya"], message: "Effortless vibe. You make hard things look easy." },
  { keys: ["payal"], message: "Kind, sincere, and quietly ambitious. I rate you highly." },
  { keys: ["aryan"], message: "Main-character energy. Go get it." },
  {
    keys: ["raja", "raja sir"],
    message: "Mentor material. Taught me more than a few classrooms ever did.",
  },
  { keys: ["goku"], message: "The blueprint. Never stops leveling up. My favorite, always." },
  { keys: ["eren"], message: "Complicated, relentless, unforgettable. Peak character writing." },
  { keys: ["levi"], message: "Humanity's strongest. Cold exterior, unmatched loyalty." },
  { keys: ["deadpool"], message: "Chaos in a red suit. Comedy and combat — respect." },
  {
    keys: ["elun musk", "elon musk"],
    message: "The goal. One day I'm sitting right next to you. Watch.",
  },
  { keys: ["suraj"], message: "Bright by name and nature. Good friend, better human." },
  { keys: ["sunny", "sunny sir"], message: "Sharp guidance, zero nonsense. Learned a lot from you." },
  {
    keys: ["walle", "wall-e", "wall e"],
    message: "Small robot, biggest heart in cinema. Loyalty and hope in one frame.",
  },
  { keys: ["nancy"], message: "Kind soul with a spark. Good to know you." },
];

export const NAME_SEARCH_FALLBACK =
  "Hmm, I don't have a note for that name yet — but if you're reading this, you probably matter more than I've written down. Try a name I might know.";

/* ------------------------ ANIME CAROUSEL ------------------------- */
export const ANIME = [
  {
    title: "Dragon Ball",
    vibe: "Where it all began. Pure adventure & power fantasy.",
    best: "Goku's endless growth and iconic transformations.",
    weak: "Pacing drags in the longer sagas.",
    review: "The grandfather of shonen. Nostalgia turned to legend.",
    rating: 9.5,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Attack on Titan",
    vibe: "Bleak, political, world-shattering tension.",
    best: "Every reveal rewrites everything you thought you knew.",
    weak: "Gets dense — you have to pay attention.",
    review: "My #1. A masterpiece on freedom, cycles and consequence.",
    rating: 10,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Demon Slayer",
    vibe: "Gorgeous animation, emotional core.",
    best: "The fight choreography is unreal — ufotable magic.",
    weak: "Story beats can feel familiar.",
    review: "Style and heart in equal measure. A visual feast.",
    rating: 9,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Hunter x Hunter",
    vibe: "Deceptively cute, secretly ruthless.",
    best: "The Chimera Ant arc — peak storytelling.",
    weak: "The hiatus. You know the one.",
    review: "The smartest power system in anime. Genius.",
    rating: 9.7,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Spy x Family",
    vibe: "Wholesome chaos, found family.",
    best: "Anya. Simply Anya.",
    weak: "Low stakes by design.",
    review: "Comfort anime done to perfection. Waku waku.",
    rating: 8.8,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "No Longer Allowed in Another World",
    vibe: "Dark comedy isekai with a melancholic twist.",
    best: "The self-aware, gloomy protagonist gag.",
    weak: "Humor won't land for everyone.",
    review: "A weird, charming subversion of the isekai formula.",
    rating: 8,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Solo Leveling",
    vibe: "Cinematic glow-up power fantasy.",
    best: "The shadow army and that relentless come-up.",
    weak: "Plot is simple — vibes over depth.",
    review: "Pure serotonin. Adaptation nailed the hype.",
    rating: 9,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Shangri-La Frontier",
    vibe: "Gamer heaven — VRMMO done right.",
    best: "Boss fights that feel genuinely strategic.",
    weak: "Needs some gaming context to fully click.",
    review: "For anyone who loves games, this is a love letter.",
    rating: 8.5,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Chainsaw Man",
    vibe: "Unhinged, punk, emotionally brutal.",
    best: "Denji's raw, chaotic humanity.",
    weak: "Tonally whiplashy — not for everyone.",
    review: "A middle finger to clichés. Bold and unforgettable.",
    rating: 9.2,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Dr. Stone",
    vibe: "Science is the superpower.",
    best: "Rebuilding civilization from zero — so satisfying.",
    weak: "Occasionally over-explains.",
    review: "Ten billion percent thrilling. Smart and optimistic.",
    rating: 8.9,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Assassination Classroom",
    vibe: "Absurd premise, surprisingly deep heart.",
    best: "Koro-sensei — best teacher in fiction, tentacles aside.",
    weak: "Slow to hook you in episode one.",
    review: "Will make you laugh, then quietly cry. Underrated gem.",
    rating: 9.1,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Death Note",
    vibe: "Cat-and-mouse psychological warfare.",
    best: "Light vs L — the greatest mind games ever animated.",
    weak: "The back half loses a step.",
    review: "A gateway anime for a reason. Iconic and tense.",
    rating: 9.4,
    youtube: "https://youtube.com/@ravi00087",
  },
  {
    title: "Campfire Cooking in Another World",
    vibe: "Cozy isekai with a very good dog.",
    best: "Fer and Sui. The food looks unfairly good.",
    weak: "Almost zero conflict — it's a vibe, not a thriller.",
    review: "Pure comfort. Watch it hungry at your own risk.",
    rating: 8.2,
    youtube: "https://youtube.com/@ravi00087",
  },
];

/* --------------------------- MARQUEE ----------------------------- */
export const MARQUEE_WORDS = [
  "PERFORMANCE",
  "CREATIVITY",
  "AI",
  "BRANDING",
  "STRATEGY",
  "STORYTELLING",
];

/* ------------------------- NAV / SOCIAL -------------------------- */
export const NAV_LINKS = [
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Milestones", href: "#milestones" },
  { label: "Anime", href: "#anime" },
  { label: "Shreyas AI", href: "#shreyas" },
  { label: "Contact", href: "#contact" },
];

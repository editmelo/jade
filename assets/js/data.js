/* ------------------------------------------------------------------
   Site content lives here so it's easy to edit without touching layout.
   Anything marked TODO is placeholder copy waiting on Jade's details.
------------------------------------------------------------------- */

// TODO: swap in Jade's real inbox. The contact form opens an email to this address.
const CONTACT_EMAIL = "jade@example.com";

// The six services, in Jade's order. `about` is her own introduction to each one.
// `tone` picks the card's hover color: peacock, purple or black.
const SERVICES = [
  {
    id: "copywriting",
    name: "Copywriting",
    short: "Copy",
    tone: "peacock",
    verb: "I write words that sell.",
    line: "Websites, launches, emails and captions that sound like you and get people to act.",
    about:
      "Developing thoughtful, engaging, and purposeful written content that gives brands a voice. From brand messaging and promotional copy to creative written concepts, each piece is developed to communicate with intention and leave an impression.",
    gets: ["Website copy", "Launch and campaign copy", "Email sequences and newsletters", "Social captions and ads"],
    goodFor: "Businesses with a great offer and a website that isn't pulling its weight."
  },
  {
    id: "storytelling",
    name: "Storytelling and articles",
    short: "Stories",
    tone: "purple",
    verb: "I tell stories people finish.",
    line: "Origin stories, essays, scripts, features and ghostwritten thought leadership.",
    about:
      "Every person, brand, and idea has a story worth telling. I develop original written pieces, editorial features, personal introductions, and articles that capture individuality, highlight perspectives, and bring stories to life through words.",
    gets: ["Brand and founder origin stories", "Articles, features and blog posts", "Ghostwritten thought leadership", "Scripts for video, podcast and stage"],
    goodFor: "Founders, experts, public figures and organizations with a story worth telling.",
    more: { href: "articles.html", label: "Read my articles" }
  },
  {
    id: "strategy",
    name: "Content strategy",
    short: "Strategy",
    tone: "black",
    verb: "I plan what you post and why.",
    line: "A plan for what to say, where to say it and how often, so content stops being guesswork.",
    about:
      "Building the foundation behind meaningful content. From brainstorming and developing content ideas to establishing messaging, themes, and creative approaches, I create strategic content concepts that help brands communicate their vision and connect with their audiences.",
    gets: ["Audience and content audits", "Content pillars and calendars", "Channel plans for social, podcast and blog", "Repurposing systems"],
    goodFor: "Creators, podcasters and small teams who are tired of wondering what to post."
  },
  {
    id: "brand",
    name: "Brand development",
    short: "Brand",
    tone: "peacock",
    verb: "I build brands from the name up.",
    line: "Voice, message and identity, built in a clear process so you always know where we're going.",
    about:
      "Developing the ideas, identity, and direction that give a brand its character. Through creative concepts, brand positioning, messaging, and identity development, I help shape brands into something recognizable, intentional, and distinct.",
    gets: ["Brand voice and messaging guide", "Naming and taglines", "Positioning and audience profile", "Launch-ready brand story"],
    goodFor: "New businesses, rebrands and organizations that have outgrown how they describe themselves.",
    process: [
      { step: "Discover", text: "Your goals, your people, what you love and what makes you cringe." },
      { step: "Define", text: "Your promise, your audience and what sets you apart, agreed in writing." },
      { step: "Voice", text: "How you sound: the words you use and the ones you never will." },
      { step: "Build", text: "Messaging, story, taglines and guidelines in one brand guide." },
      { step: "Launch", text: "The tools and first pieces of content to show the world who you are now." }
    ]
  },
  {
    id: "editing",
    name: "Content editing",
    short: "Editing",
    tone: "purple",
    verb: "I make good drafts great.",
    line: "Structural edits, line edits and polish for anything you've already written.",
    about:
      "Strengthening content through thoughtful editing and refinement. From improving structure and flow to refining language, tone, and messaging, I work to ensure every piece communicates clearly while maintaining its original purpose and personality.",
    gets: ["Developmental and structural edits", "Line and copy edits", "Proofreading", "Voice consistency passes"],
    goodFor: "Writers, businesses and teams with drafts that are almost there."
  },
  {
    id: "direction",
    name: "Creative direction",
    short: "Direction",
    tone: "black",
    verb: "I direct the whole vibe.",
    line: "Concepts, shoots, campaigns and the look and feel that ties them together.",
    about:
      "Transforming ideas into creative experiences. From promotional videos and photoshoots to campaign concepts and visual storytelling, I develop original creative concepts and provide direction that helps bring an idea from its initial vision to its final execution.",
    gets: ["Campaign and shoot concepts", "Mood boards and visual direction", "On-set direction", "Performance and event creative"],
    goodFor: "Brands launching something, performers with a show to sell, and creators leveling up their look."
  }
];

// Production work lives on its own page but can still tag portfolio pieces.
const PRODUCTION = { id: "production", name: "The Color Jade Productions", tone: "jade", link: "color-jade.html" };

// TODO: confirm the services, descriptions and years for each client with Jade.
const PORTFOLIO = [
  {
    id: "sean-tucker",
    client: "Sean Tucker",
    services: ["storytelling", "strategy"],
    role: "Articles and content strategy",
    summary: "Articles written in Sean's voice, backed by a content plan that keeps them coming.",
    did: ["Wrote articles in Sean's voice", "Built the content strategy behind them", "Planned topics and publishing rhythm"],
    photo: "assets/articles/sean-tucker.jpg",
    tag: "Read the profile",
    note: "Read my profile of Sean, <em>A Man of Many Layers</em>, published November 2026.",
    link: { url: "article-sean-tucker.html", label: "Read the article" }
  },
  {
    id: "top-hat",
    client: "Top Hat: A Cigar League",
    services: ["brand", "copywriting"],
    role: "Brand development and copywriting",
    summary: "A brand and website voice as smooth as the product, for an Indianapolis cigar league built on good company.",
    did: [
      "Developed the league's brand voice, personality and values",
      "Wrote the website copy, from the slow-burn story to the pairing guide",
      "Crafted the membership invitation that builds the waitlist"
    ],
    // A client with a logo and a live site shows both on its card and in its details.
    logo: "assets/clients/top-hat-logo.webp",
    link: { url: "https://tophat.revieweditmelo.com/", label: "Visit the Top Hat site" }
  },
  {
    id: "yaa-podcast",
    client: "You Actually Alright Podcast",
    services: ["strategy", "direction"],
    role: "Content strategy and creative direction",
    summary: "A podcast about checking in on yourself, given a plan and a look to match.",
    did: ["Planned episode and social content", "Set the creative direction", "Built a repurposing flow from episodes to posts"]
  },
  {
    id: "color-jade",
    client: "The Color Jade Productions",
    services: ["production", "direction"],
    role: "Founder and creative director",
    summary: "My own production company, where ideas become finished work.",
    did: ["Founded and built the brand", "Direct and produce client projects", "Lead concept through delivery"]
  },
  {
    id: "fierce-felines",
    client: "Fierce Felines Dance Line",
    services: ["direction", "copywriting"],
    role: "Creative direction and content",
    summary: "Energy on the field, energy on the feed.",
    did: ["Creative direction for performance content", "Wrote captions and promo copy", "Helped shape the team's identity"]
  },
  {
    id: "diamond-divas",
    client: "Diamond Divas of Indy",
    services: ["brand", "direction"],
    role: "Brand development and creative direction",
    summary: "Sparkle, turned into a brand that holds together everywhere it shows up.",
    did: ["Brand development", "Creative direction for shoots and events", "Social content"]
  },
  {
    id: "edit-me-lo",
    client: "Edit Me Lo",
    services: ["editing", "copywriting"],
    role: "Content editing and copywriting",
    summary: "Editing and copy for a brand that's all about getting the words right.",
    did: ["Content editing", "Copywriting", "Voice consistency across channels"],
    logo: "assets/clients/edit-me-lo-logo.png",
    note: "Visit Edit Me Lo, the creative agency behind brand design, websites and marketing.",
    link: { url: "https://www.editmelo.com", label: "Visit the Edit Me Lo site" }
  },
  {
    id: "madam-coroner",
    client: "Madam Coroner",
    subtitle: "Marion County Coroner",
    services: ["storytelling", "direction"],
    role: "Storytelling and social video, with Edit Me Lo",
    summary: "Telling the human story behind a public office with care and clarity.",
    did: ["Narrative writing", "Articles and features", "Public-facing messaging", "Social media videos on TikTok, made with Edit Me Lo"],
    tag: "On TikTok",
    note: "Watch the social media videos on the Madam Coroner TikTok.",
    link: { url: "https://www.tiktok.com/@alfarenamcginty", label: "Watch on TikTok" }
  }
];

// Jade's published articles, newest first. Each one has its own page (href).
// To add one: make a copy of article-sean-tucker.html, then add an entry here.
const ARTICLES = [
  {
    id: "sean-tucker",
    href: "article-sean-tucker.html",
    kind: "Profile",
    title: "A Man of Many Layers, Creatively Marking His Spot in the Lights",
    subtitle: "This Is Sean Tucker",
    date: "2026-11-18",
    dateLabel: "November 18, 2026",
    minutes: 8,
    image: "assets/articles/sean-tucker.jpg",
    imageAlt: "Sean Tucker in a black shirt, resting his chin on his hand",
    excerpt: "From the start, Tucker knew he was destined for greatness. He was determined to prove that his strong-willed personality, and his refusal to be ordinary would take him beyond the horizon than what people would say he would go."
  }
];

// Who Jade works with. Each one is a tab on work-with-jade.html.
const PEOPLE = [
  {
    id: "founders",
    label: "Founders and small businesses",
    tone: "peacock",
    feel: "You know exactly what you do. Putting it into words that make people buy is another story.",
    services: ["brand", "copywriting", "strategy"],
    leave: "A brand voice that sounds like you on your best day, and copy that turns browsers into buyers.",
    example: "Top Hat: A Cigar League"
  },
  {
    id: "creators",
    label: "Creators and podcasters",
    tone: "purple",
    feel: "You've got the ideas and the mic. What you don't have is time to plan every post or a look that ties it together.",
    services: ["strategy", "direction", "production"],
    leave: "A content plan you can actually keep, and a look people recognize before they see your name.",
    example: "You Actually Alright Podcast"
  },
  {
    id: "performers",
    label: "Performers, teams and community groups",
    tone: "black",
    feel: "Your energy is huge in person. Online, it doesn't come across the same way.",
    services: ["direction", "production", "copywriting"],
    leave: "Content that feels like the front row, and a brand that makes new members want in.",
    example: "Fierce Felines Dance Line and Diamond Divas of Indy"
  },
  {
    id: "leaders",
    label: "Thought leaders and personal brands",
    tone: "peacock",
    feel: "You have real expertise and strong opinions. You also have a calendar with no room to write.",
    services: ["storytelling", "strategy"],
    leave: "A steady stream of articles in your voice, and a reputation that grows while you do your actual job.",
    example: "Sean Tucker"
  },
  {
    id: "public",
    label: "Public offices and mission-driven organizations",
    tone: "purple",
    feel: "Your work matters, but it's complex. People need to understand it and trust you.",
    services: ["storytelling", "editing"],
    leave: "Clear, human writing that explains what you do and why it matters, without the jargon.",
    example: "Madam Coroner (Marion County Coroner)"
  },
  {
    id: "writers",
    label: "Writers and anyone with a draft",
    tone: "black",
    feel: "It's written. It's close. Something still isn't landing and you can't see it anymore.",
    services: ["editing", "storytelling"],
    leave: "The same piece, in your voice, only sharper, tighter and ready to publish.",
    example: "Edit Me Lo"
  }
];

// Font pairings Jade can try on fonts.html. The first one is the site default.
const FONT_PAIRS = [
  {
    id: "editorial",
    name: "Editorial",
    note: "High-fashion serif headlines with a clean geometric body. Polished, a little dramatic.",
    display: "Bodoni Moda", sans: "Jost", weight: 650, optical: "none",
    href: "family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..800&family=Jost:wght@300..700"
  },
  {
    id: "soft-luxe",
    name: "Soft luxe",
    note: "A graceful, classic serif paired with a friendly modern sans. Elegant and warm.",
    display: "Cormorant Garamond", sans: "Manrope", weight: 700,
    href: "family=Cormorant+Garamond:ital,wght@0,400..700;1,400..700&family=Manrope:wght@300..800"
  },
  {
    id: "warm-modern",
    name: "Warm modern",
    note: "A rounded, characterful serif with a crisp sans. Grown-up but approachable.",
    display: "Fraunces", sans: "Outfit", weight: 600,
    href: "family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&family=Outfit:wght@300..700"
  },
  {
    id: "minimal",
    name: "Fashion minimal",
    note: "A slim, condensed serif with a neutral sans. Quiet, stylish and very clean.",
    display: "Instrument Serif", sans: "DM Sans", weight: 400,
    href: "family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300..700"
  },
  {
    id: "bold-art",
    name: "Bold and artsy",
    note: "An expressive, wide sans for headlines. Confident, creative and modern, no serif at all.",
    display: "Syne", sans: "Manrope", weight: 700,
    href: "family=Syne:wght@400..800&family=Manrope:wght@300..800"
  }
];

// Film and video work, shown in the screening room on portfolio.html.
// Each film has a <id>.jpg poster in assets/video. A film with `youtube` plays
// from Jade's YouTube channel; the rest play <id>.mp4 from assets/video.
const YOUTUBE_CHANNEL = "https://www.youtube.com/@TheColorJade";
const FILM_GROUPS = [
  {
    id: "narrative",
    title: "Narrative short film",
    intro: [
      "A narrative short film written, developed, and produced during my academic studies in film and television production. This project showcases my skills in screenwriting, narrative development, visual storytelling, directing, and post-production editing.",
      "From translating the script into a visual story to making creative decisions behind the camera and shaping the final edit, this production allowed me to apply my understanding of the filmmaking process and bring an original story from the page to the screen."
    ]
  },
  {
    id: "documentary",
    title: "Video production: interview and documentary projects",
    intro: [
      "A collection of interview-style and documentary video projects created during my academic studies in film and television production. These projects provided hands-on experience in developing story concepts, conducting interviews, capturing authentic footage, and translating real-life experiences into visual stories.",
      "Through these productions, I explored the fundamentals of documentary storytelling, camera operation, shot composition, lighting, audio recording, B-roll, and post-production editing. Each project strengthened my technical skills while developing my ability to tell meaningful stories through video."
    ]
  },
  {
    id: "audio",
    title: "Audio storytelling project: Setting the scene",
    intro: [
      "Find a video clip that captures your interest and use it as the visual foundation for an original audio experience. Strip the clip of all its original audio and create your own audio to accompany the footage. Through dialogue, narration, music, ambient sounds, and sound effects, bring the visuals to life and communicate the story unfolding on screen.",
      "Your challenge is to use sound intentionally to establish the atmosphere, capture the emotion, and enhance the storytelling of the visual footage."
    ],
    note: "Every sound in these clips is mine. Turn your sound on."
  }
];

const FILMS = [
  { id: "reflections-in-the-garden", group: "narrative", title: "Reflections in the Garden", kind: "Narrative short film", length: "2:44", credit: "Screenplay by Jade Dickerson" },
  { id: "dazzling-diamonds", group: "documentary", title: "Dazzling Diamonds", kind: "Documentary", length: "8:40" },
  { id: "through-the-lens", group: "documentary", title: "Through the Lens", kind: "Documentary short", length: "1:56" },
  { id: "interview-project", group: "documentary", title: "Interview Project", kind: "A-roll interview with Shelton Dickerson", length: "5:24" },
  { id: "audio-transformers", group: "audio", title: "Transformers", kind: "Original sound design", length: "2:05", youtube: "SxCO3wpTmIY" },
  { id: "audio-incredibles-2", group: "audio", title: "The Incredibles II", kind: "Original sound design: Jack-Jack vs. the raccoon", length: "1:05", youtube: "_HvU3bBVUV4" },
  { id: "audio-wall-e", group: "audio", title: "WALL-E", kind: "Original sound design: the opening", length: "1:24", youtube: "G7kwc5pYbyQ" }
];

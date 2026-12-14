/* CultureConnect is a small, static learning site. User progress stays in this browser. */
"use strict";

const STORAGE_KEYS = {
  progress: "cultureconnect-progress-v1",
  saved: "cultureconnect-saved-v1",
  profile: "cultureconnect-profile-v1"
};

const SOURCES = {
  unescoIntangible: {
    label: "UNESCO Intangible Cultural Heritage",
    url: "https://ich.unesco.org/"
  },
  unescoGlobal: {
    label: "UNESCO: Global citizenship and peace education",
    url: "https://www.unesco.org/en/global-citizenship-peace-education"
  },
  oecd: {
    label: "OECD: Global competence",
    url: "https://www.oecd.org/en/topics/sub-issues/global-competence.html"
  },
  unescoLanguages: {
    label: "UNESCO: Languages",
    url: "https://www.unesco.org/en/languages"
  },
  unescoBatik: {
    label: "UNESCO: Indonesian batik",
    url: "https://ich.unesco.org/en/RL/indonesian-batik-00170"
  },
  unescoWashoku: {
    label: "UNESCO: Washoku",
    url: "https://ich.unesco.org/en/RL/washoku-traditional-dietary-cultures-of-the-japanese-notably-for-the-celebration-of-new-year-00869"
  },
  unescoKimjang: {
    label: "UNESCO: Kimjang",
    url: "https://ich.unesco.org/en/RL/kimjang-making-and-sharing-kimchi-in-the-republic-of-korea-00881"
  },
  unescoDayOfDead: {
    label: "UNESCO: Indigenous festivity dedicated to the dead",
    url: "https://ich.unesco.org/en/RL/indigenous-festivity-dedicated-to-the-dead-00054"
  },
  unescoSinging: {
    label: "UNESCO: Georgian polyphonic singing",
    url: "https://ich.unesco.org/en/RL/georgian-polyphonic-singing-00008"
  },
  unescoLivingHeritage: {
    label: "UNESCO: Living heritage and education",
    url: "https://ich.unesco.org/en/education-01017"
  }
};

const cultures = [
  {
    id: "batik",
    title: "Indonesian batik",
    region: "Asia",
    topic: "History",
    icon: "✿",
    art: "batik",
    intro: "Batik is a textile-making tradition. Its patterns, techniques and meanings vary across places and makers.",
    context: "Indonesian batik is a craft and cultural practice that uses a resist-dyeing technique. Knowledge is passed on in different ways, and the designs and their meanings are not identical everywhere. Looking closely at who makes a textile and where it comes from is more useful than treating one pattern as representative of all Indonesia.",
    perspective: "A textile can hold artistic, family, community or economic meaning. The story attached to a particular piece depends on its maker and context; ask before assuming what a design means.",
    reflection: "What questions could help you learn about the maker and context of a textile without making assumptions?",
    keywords: "craft patterns textile indonesia art making tradition",
    sourceKeys: ["unescoBatik", "unescoLivingHeritage"]
  },
  {
    id: "washoku",
    title: "Washoku: foodways in Japan",
    region: "Asia",
    topic: "Celebrations",
    icon: "◉",
    art: "washoku",
    intro: "Washoku is a set of traditional dietary cultures associated especially with the Japanese New Year.",
    context: "Washoku has the knowledge and practices around preparing and sharing food. It highlights seasonal ingredients and social occasions, including New Year. This is one recognised tradition, not a description of what every person in Japan eats or celebrates.",
    perspective: "Food can connect people to seasons, family memories and community events. People also adapt traditions or relate to them differently, so one example cannot speak for everyone.",
    reflection: "How might food traditions change as families move, generations change, or ingredients become available?",
    keywords: "japan food seasonal new year cooking family meal",
    sourceKeys: ["unescoWashoku", "unescoLivingHeritage"]
  },
  {
    id: "kimjang",
    title: "Kimjang: making and sharing kimchi",
    region: "Asia",
    topic: "Daily life",
    icon: "❋",
    art: "kimjang",
    intro: "Kimjang is a community practice of making and sharing kimchi in the Republic of Korea.",
    context: "The heritage entry focuses on the collective preparation and sharing of kimchi. The practice is connected with seasonal preparation and community relationships. How households take part can differ, and contemporary routines continue to change.",
    perspective: "Shared work can be a way to strengthen relationships and pass on knowledge. The meaning of a practice may be personal as well as communal.",
    reflection: "What kinds of knowledge can people pass on when they prepare something together?",
    keywords: "korea korean kimchi community sharing food seasonal",
    sourceKeys: ["unescoKimjang", "unescoLivingHeritage"]
  },
  {
    id: "day-of-dead",
    title: "Indigenous festivity dedicated to the dead",
    region: "North America",
    topic: "Beliefs",
    icon: "✺",
    art: "memory",
    intro: "An Indigenous festivity in Mexico dedicated to the deceased. It is a specific living tradition, not a universal account of remembrance.",
    context: "Practices connected with remembering deceased relatives and community members. Traditions and beliefs around death vary between communities, families and individuals. The source gives context for one recognised practice; it should not be used to generalise about all people in Mexico or Indigenous peoples.",
    perspective: "Rituals around memory can express care, belonging and beliefs about life and death. People may interpret or practise them differently.",
    reflection: "How can learning the context of a remembrance practice change the way you understand it?",
    keywords: "mexico indigenous memory ancestors remembrance beliefs ritual",
    sourceKeys: ["unescoDayOfDead", "unescoLivingHeritage"]
  },
  {
    id: "polyphonic-singing",
    title: "Shared song and social connection",
    region: "Europe",
    topic: "Values",
    icon: "♫",
    art: "singing",
    intro: "Georgian polyphonic singing in different regional forms and social settings. It offers one example for exploring shared music.",
    context: "Georgian polyphonic singing is a living tradition with regional forms and a place in social life. The source documents the practice; it does not claim that every person in Georgia relates to it in the same way.",
    perspective: "Shared music can create opportunities for participation and connection. The meaning of a performance depends on the people and setting, and no single example represents everyone's values.",
    reflection: "What questions could help you understand what a shared tradition means to the people who practise it?",
    keywords: "georgia music voice language singing harmony europe",
    sourceKeys: ["unescoSinging", "unescoLivingHeritage"]
  },
  {
    id: "language-diversity",
    title: "Languages shape connection",
    region: "Oceania",
    topic: "Language",
    icon: "Aa",
    art: "language",
    intro: "Languages carry knowledge and help people connect. Language resources explore the value of linguistic diversity.",
    context: "People may use different languages across home, school, work and community life. Some communicate in more than one language, and language use can change over time. This module is a broad learning prompt rather than a description of a single Oceanian community.",
    perspective: "A person's language is part of their experience, but it does not determine everything about their identity or beliefs. Ask people how they prefer to communicate.",
    reflection: "What might be gained when a school or community makes space for more than one language?",
    keywords: "language multilingual communication identity translation oceania",
    sourceKeys: ["unescoLanguages", "oecd"]
  }
];

const stories = [
  {
    id: "story-patterns",
    title: "A pattern is not the whole story",
    category: "Case study",
    icon: "✿",
    excerpt: "A textile can lead to questions about craft, place, makers and change. Start with the source, then ask what it does—and does not—tell you.",
    detail: "This short educational case study uses Indonesian batik as a starting point. A recognised textile tradition, but no single pattern tells the whole story of Indonesia, and patterns can carry different meanings in different settings. A careful learner names the specific source, considers who made the item, and stays open to more than one interpretation. This is an explanatory learning text, not a first-person account.",
    label: "Source-based learning case study",
    sourceKeys: ["unescoBatik"]
  },
  {
    id: "story-listening",
    title: "Listen for the conversation",
    category: "Listening guide",
    icon: "♫",
    excerpt: "Georgian polyphonic singing gives us a way to listen for how several parts can make one shared musical experience.",
    detail: "The entry on Georgian polyphonic singing describes forms that differ by region. For this listening activity, notice the layers: Which voice do you hear first? How do the lines support or respond to one another? This is a guided listening prompt based on a public heritage description, not an interview or a quotation from a singer.",
    label: "Source-based listening activity",
    sourceKeys: ["unescoSinging"]
  },
  {
    id: "story-assumptions",
    title: "The quiet group-work moment",
    category: "Fictional scenario",
    icon: "◌",
    excerpt: "A fictional classroom moment explores why one behaviour can have several possible explanations—and why asking kindly is better than guessing.",
    detail: "Fictional scenario: During a group task, Sam pauses before sharing an idea. A teammate assumes Sam has nothing to contribute. Sam might be thinking, checking a fact, feeling unsure, or simply waiting for a turn. There is no single cultural explanation. The group can make room for different ways to join in by inviting everyone to contribute and asking what would help. The purpose is to practise curiosity, not to diagnose anyone.",
    label: "Fictional learning scenario",
    sourceKeys: ["oecd", "unescoGlobal"]
  }
];

const modules = [
  {
    id: "beliefs", title: "Understanding beliefs", icon: "◉",
    summary: "Beliefs can shape how people make meaning, but no group shares one single worldview.",
    objective: "Notice how beliefs may influence choices while remembering that individuals interpret and practise them differently.",
    example: "The entry on a specific Indigenous festivity in Mexico offers one contextual example of remembrance. It does not represent every person in Mexico or every Indigenous community.",
    reflection: "What would you need to know before interpreting a practice you have not seen before?",
    activity: "Open the Beliefs and Worldviews quest and separate evidence from assumption.",
    sourceKeys: ["unescoDayOfDead", "unescoGlobal"]
  },
  {
    id: "values", title: "Understanding values", icon: "✧",
    summary: "Values are ideas people consider important; priorities can differ within any community.",
    objective: "Explore how values can guide decisions without ranking one person's priorities above another's.",
    example: "Encourage learners to consider different perspectives and interact respectfully across difference.",
    reflection: "How might two people who value fairness reach different conclusions about the same situation?",
    activity: "Try the Values and Perspectives quest.",
    sourceKeys: ["oecd", "unescoGlobal"]
  },
  {
    id: "language", title: "Language and communication", icon: "Aa",
    summary: "Words, listening and communication preferences influence how people connect.",
    objective: "Recognise linguistic diversity and choose respectful ways to check understanding.",
    example: "People can use different languages across home, school and community life. Language resources explore why language diversity matters.",
    reflection: "What can you do when you are unsure whether you understood someone correctly?",
    activity: "Try the Language and Communication quest.",
    sourceKeys: ["unescoLanguages", "oecd"]
  },
  {
    id: "daily-life", title: "Daily life and social practices", icon: "⌂",
    summary: "Routines are shaped by many things, including family, place, access and personal choice.",
    objective: "Avoid assuming that one person's routine represents a whole country or community.",
    example: "The Kimjang entry describes a shared food practice in the Republic of Korea, while recognising it as a particular heritage element rather than everyone's routine.",
    reflection: "Which parts of your daily routine are personal, and which are shared with others?",
    activity: "Try Daily Life and Cultural Context.",
    sourceKeys: ["unescoKimjang", "unescoLivingHeritage"]
  },
  {
    id: "history", title: "History and cultural change", icon: "◷",
    summary: "Cultural practices have histories and continue to change as people shape them.",
    objective: "Connect a practice to its context and notice that living traditions are not frozen in time.",
    example: "The batik entry documents a textile craft and its transmission. Makers and communities continue to shape how knowledge is practised and shared.",
    reflection: "Why might a tradition change and still matter to people?",
    activity: "Try History and Cultural Change.",
    sourceKeys: ["unescoBatik", "unescoLivingHeritage"]
  },
  {
    id: "celebrations", title: "Celebrations and traditions", icon: "✦",
    summary: "A celebration can hold meaning for people in different ways and at different times.",
    objective: "Ask what a celebration means to the people involved instead of relying on a surface description.",
    example: "The washoku entry describes a traditional dietary culture and its connection to the Japanese New Year. It is one contextual example, not a universal experience.",
    reflection: "What might a celebration help a family or community remember or share?",
    activity: "Explore the Washoku topic and check the source.",
    sourceKeys: ["unescoWashoku", "unescoLivingHeritage"]
  },
  {
    id: "perspectives", title: "Perspectives and assumptions", icon: "◎",
    summary: "A first impression is a starting point for a question, not proof about a person.",
    objective: "Practise noticing assumptions and looking for more than one explanation.",
    example: "The learning frameworks emphasise perspective-taking and respectful interaction. A person's actions can have many personal and situational causes.",
    reflection: "What is one assumption you could turn into an open question?",
    activity: "Try the Question an Assumption quest.",
    sourceKeys: ["oecd", "unescoGlobal"]
  },
  {
    id: "communication", title: "Respectful intercultural communication", icon: "↗",
    summary: "Respectful communication makes room for listening, clarification and repair.",
    objective: "Use curiosity, active listening and non-judgemental questions when meaning is unclear.",
    example: "The learning frameworks emphasise learning with others, understanding perspectives and communicating respectfully.",
    reflection: "How could you check your understanding without putting someone on the spot?",
    activity: "Complete the Respectful Communication quest.",
    sourceKeys: ["unescoGlobal", "oecd"]
  }
];

const quests = [
  {
    id: "beliefs", title: "Beliefs and Worldviews", topic: "Beliefs", icon: "◉", time: "5 min", level: "Curious starter",
    intro: "Explore how beliefs can influence meaning and choices, while remembering that people within a community may think differently.",
    material: "A heritage source can describe a particular practice in context. It cannot tell us what every individual believes. Be precise about the example, and leave room for personal variation.",
    sourceKeys: ["unescoDayOfDead", "unescoGlobal"],
    questions: [
      { text: "A source describes one community practice. What is the safest conclusion?", options: ["Everyone in that country follows it", "It is one documented practice in a specific context", "It proves all people there share the same beliefs"], answer: 1, why: "A source about one practice is evidence about that documented context, not everyone in a country." },
      { text: "What should you do when you are unsure what a practice means?", options: ["Guess based on a film", "Ask respectfully and consult reliable context", "Assume it means the same thing everywhere"], answer: 1, why: "Context and respectful questions are more reliable than assumptions." },
      { text: "Can two people from the same community interpret a belief differently?", options: ["Yes", "No, everyone must interpret it identically", "Only if they live in different countries"], answer: 0, why: "People and communities are diverse; interpretations can vary." }
    ]
  },
  {
    id: "values", title: "Values and Perspectives", topic: "Values", icon: "✧", time: "5 min", level: "Curious starter",
    intro: "Practise understanding more than one perspective without deciding that one group is better.",
    material: "A value is something a person or group considers important. People may share a value but disagree about how it should guide a decision. Ask about reasons before judging.",
    sourceKeys: ["oecd", "unescoGlobal"],
    questions: [
      { text: "Two classmates value fairness but disagree on a rule. What is a useful next step?", options: ["Call one of them unfair", "Ask what each means by fairness and listen", "Assume the disagreement comes from culture"], answer: 1, why: "Clarifying meanings helps explain a disagreement without stereotyping." },
      { text: "Does understanding a perspective mean you must agree with it?", options: ["Yes", "No; understanding and agreement are different", "Only when it is unfamiliar"], answer: 1, why: "You can understand someone's reasoning while retaining your own view." },
      { text: "Which question is most open?", options: ["Why are you like that?", "What matters to you in this situation?", "Why does your culture do this?"], answer: 1, why: "An open question invites the person to explain their own perspective." }
    ]
  },
  {
    id: "language", title: "Language and Communication", topic: "Language", icon: "Aa", time: "4 min", level: "Easy",
    intro: "Explore language as a way to connect, share knowledge and express identity.",
    material: "People may use different languages in different settings. Language ability does not tell you everything about a person's identity. Check how someone prefers to communicate rather than guessing.",
    sourceKeys: ["unescoLanguages", "oecd"],
    questions: [
      { text: "You are unsure whether you understood a classmate. What helps?", options: ["Pretend you understood", "Politely paraphrase and ask if you got it right", "Ask someone else to speak for them"], answer: 1, why: "A respectful check gives the person a chance to confirm or clarify." },
      { text: "What can language carry?", options: ["Only instructions", "Knowledge, connection and meaning", "A complete description of someone's personality"], answer: 1, why: "Language can carry knowledge and meaning, but it does not define a whole person." },
      { text: "Is it okay to assume someone wants you to translate for them?", options: ["Yes, always", "Ask what support they prefer", "Only if they are quiet"], answer: 1, why: "Ask rather than assuming someone's needs or preferences." }
    ]
  },
  {
    id: "daily-life", title: "Daily Life and Cultural Context", topic: "Daily life", icon: "⌂", time: "5 min", level: "Easy",
    intro: "Notice how a shared practice can have a context without representing everyone's daily routine.",
    material: "The Kimjang is making and sharing kimchi in the Republic of Korea. This specific practice can open a conversation about shared knowledge and community, but it is not every household's routine.",
    sourceKeys: ["unescoKimjang", "unescoLivingHeritage"],
    questions: [
      { text: "A source describes a community food practice. What can you conclude?", options: ["Every household does it in the same way", "It is a documented practice with a particular context", "It is the only important food tradition"], answer: 1, why: "Describe the source accurately without extending its claim to everyone." },
      { text: "Which can shape someone's daily routine?", options: ["Only nationality", "Many factors, including family, place, access and personal choice", "A single cultural rule"], answer: 1, why: "Daily life is influenced by many factors, not one identity label." },
      { text: "How can you learn about a practice?", options: ["Read a reliable source and ask open questions", "Use one person's experience as a universal rule", "Rely on a stereotype"], answer: 0, why: "Reliable context and open questions support better understanding." }
    ]
  },
  {
    id: "history", title: "History and Cultural Change", topic: "History", icon: "◷", time: "5 min", level: "Explorer",
    intro: "Connect a tradition to its history and notice how living heritage continues to develop.",
    material: "The batik entry describes a textile practice and its transmission. Cultural knowledge can be passed on and adapted; living traditions are not frozen in a single moment.",
    sourceKeys: ["unescoBatik", "unescoLivingHeritage"],
    questions: [
      { text: "Why include history when learning about a cultural practice?", options: ["To prove it never changes", "To understand context and how meanings develop", "To rank traditions by age"], answer: 1, why: "History helps explain context and change; it is not a reason to rank cultures." },
      { text: "Can a tradition change and remain meaningful?", options: ["Yes", "No, change makes it inauthentic", "Only if outsiders approve"], answer: 0, why: "Living practices can change as communities shape them." },
      { text: "What does one heritage entry represent?", options: ["A useful documented example", "Every person's experience in a country", "A complete account of world history"], answer: 0, why: "A source documents a specific example and has limits." }
    ]
  },
  {
    id: "assumptions", title: "Question an Assumption", topic: "Perspectives", icon: "◎", time: "4 min", level: "Perspective quest",
    intro: "Practise turning a quick judgement into a curious question.",
    material: "In the fictional group-work scenario, Sam pauses before speaking. Several personal or situational explanations are possible. The respectful response is to make space and ask what would help, not to attribute the pause to a whole culture.",
    sourceKeys: ["oecd", "unescoGlobal"],
    questions: [
      { text: "You notice someone is quiet in a group. What do you know for sure?", options: ["They have nothing to say", "Only that they have not spoken yet", "Their culture makes them quiet"], answer: 1, why: "The observation is limited. The reason is not yet known." },
      { text: "Which response invites participation without pressure?", options: ["You never talk—why?", "Would you like to share now or add a thought later?", "I know what you are thinking"], answer: 1, why: "Offering options respects different ways and timings of contributing." },
      { text: "What should you do with a first impression?", options: ["Treat it as proof", "Turn it into a question and seek context", "Share it as a fact"], answer: 1, why: "A first impression can prompt inquiry, but it is not evidence about motive." }
    ]
  },
  {
    id: "communication", title: "Respectful Communication", topic: "Communication", icon: "↗", time: "4 min", level: "Perspective quest",
    intro: "Try a practical sequence for listening and clarifying when meaning is unclear.",
    material: "Respectful communication can include listening without interrupting, checking what you understood, and being open to correction. If harm happens, acknowledge it and ask what repair would be helpful.",
    sourceKeys: ["oecd", "unescoGlobal"],
    questions: [
      { text: "You realise your comment may have hurt someone. What is a respectful first step?", options: ["Explain why they should not feel hurt", "Acknowledge the impact and listen", "Ignore it until it disappears"], answer: 1, why: "Listening and acknowledging impact open the way to repair." },
      { text: "How can you check meaning?", options: ["Repeat your interpretation as fact", "Ask an open, non-judgemental question", "Assume your intent was understood"], answer: 1, why: "Open questions let the other person clarify their meaning." },
      { text: "What is active listening?", options: ["Planning a reply while they speak", "Paying attention and checking understanding", "Agreeing with every point"], answer: 1, why: "Listening is about attention and understanding, not automatic agreement." }
    ]
  }
];

const badges = [
  { id: "world-explorer", title: "World Explorer", icon: "✦", description: "Complete your first quest.", earned: (p) => p.completed.length >= 1 },
  { id: "curious-mind", title: "Curious Mind", icon: "✧", description: "Complete three quests.", earned: (p) => p.completed.length >= 3 },
  { id: "global-thinker", title: "Global Thinker", icon: "◎", description: "Complete the five core topic quests.", earned: (p) => ["beliefs", "values", "language", "daily-life", "history"].every(id => p.completed.includes(id)) },
  { id: "perspective-seeker", title: "Perspective Seeker", icon: "◉", description: "Complete Question an Assumption.", earned: (p) => p.completed.includes("assumptions") },
  { id: "respectful-communicator", title: "Respectful Communicator", icon: "↗", description: "Complete Respectful Communication.", earned: (p) => p.completed.includes("communication") },
  { id: "culture-connector", title: "Culture Connector", icon: "⌘", description: "Save three cultural topics.", earned: (p, saved) => saved.length >= 3 }
];

const app = document.querySelector("#app");
const dialog = document.querySelector("#detail-dialog");
const dialogContent = document.querySelector("#dialog-content");
const progress = readStored(STORAGE_KEYS.progress, { completed: [] }, isProgress);
const saved = readStored(STORAGE_KEYS.saved, [], isSavedTopics);
const profile = readStored(STORAGE_KEYS.profile, { name: "" }, value => value && typeof value.name === "string");
let activeRegion = "";
let activeStoryFilter = "All";
let activeExploreSearch = "";
let activeTopicFilter = "All topics";
let activeModule = "";
let activeAdventureIndex = 0;
let reflectionDrafts = [];
let currentRoute = "home";
let globalSearchItems = [];

function isProgress(value) {
  return value &&
    Array.isArray(value.completed) &&
    new Set(value.completed).size === value.completed.length &&
    value.completed.every(id => quests.some(quest => quest.id === id));
}

function isSavedTopics(value) {
  return Array.isArray(value) &&
    new Set(value).size === value.length &&
    value.every(id => cultures.some(culture => culture.id === id));
}

function readStored(key, fallback, validator) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return validator(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function persist(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast("Browser storage is unavailable. This change may not remain after refresh.");
    return false;
  }
}

function encode(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function sourceLinks(keys) {
  return keys.map(key => SOURCES[key]).filter(Boolean)
    .map(source => `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${encode(source.label)} ↗</a>`)
    .join("");
}

function art(icon, kind, label = "") {
  return `<div class="art art-${encode(kind)}" role="img" aria-label="${encode(label || "Decorative illustration")}"><span aria-hidden="true">${encode(icon)}</span></div>`;
}

function getRoute() {
  const hash = location.hash.slice(1);
  const route = hash.split("?")[0];
  return ["home", "explore", "quests", "learn", "stories", "profile", "resources", "help", "contact"].includes(route) ? route : "home";
}

function setActiveNav(route) {
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function render() {
  currentRoute = getRoute();
  if (currentRoute === "learn") {
    const moduleId = new URLSearchParams(location.hash.split("?")[1] || "").get("module");
    if (modules.some(module => module.id === moduleId)) activeModule = moduleId;
  }
  document.body.classList.toggle("home-theme", currentRoute === "home");
  document.querySelector(".primary-nav").classList.remove("is-open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  setActiveNav(currentRoute);
  const views = {
    home: renderHome,
    explore: renderExplore,
    quests: renderQuests,
    learn: renderLearn,
    stories: renderStories,
    profile: renderProfile,
    resources: renderResources,
    help: renderHelp,
    contact: renderContact
  };
  app.innerHTML = views[currentRoute]();
  bindPageInteractions();
  if (currentRoute === "explore") {
    const topicId = new URLSearchParams(location.hash.split("?")[1] || "").get("topic");
    if (topicId) openCulture(topicId);
  }
  if (currentRoute === "stories") {
    const storyId = new URLSearchParams(location.hash.split("?")[1] || "").get("story");
    if (storyId) openStory(storyId);
  }
  if (currentRoute === "quests") {
    const questId = new URLSearchParams(location.hash.split("?")[1] || "").get("quest");
    if (questId) openQuest(questId);
  }
}

function renderHome() {
  const feature = cultures.find(item => item.id === "washoku");
  const topCultures = cultures.slice(0, 3);
  const featuredQuests = [
    { id: "beliefs", title: "Look beyond the first impression", description: "See how context can change what a practice means.", icon: "◉" },
    { id: "communication", title: "Make room for another view", description: "Practise asking before assuming.", icon: "↗" }
  ];
  const adventures = [
    { id: "washoku", title: "Seasonal foodways", description: "Explore a source-linked example connected with Japanese New Year.", icon: "◉" },
    { id: "batik", title: "Patterns with context", description: "Discover a textile practice through its makers, history and source.", icon: "✿" },
    { id: "polyphonic-singing", title: "Listen to many voices", description: "Use a Georgian music tradition as a guided listening prompt.", icon: "♫" },
    { id: "kimjang", title: "Knowledge shared together", description: "Explore a documented practice of making and sharing kimchi.", icon: "❋" }
  ];
  return `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">CultureConnect · curiosity with context</p>
          <h1>Discover the world <em>beyond</em> what you know.</h1>
          <p class="lead">Explore the beliefs, values, languages, histories and everyday experiences that shape how people see the world.</p>
          <div class="hero-actions"><a class="button" href="#explore">Explore cultures <span aria-hidden="true">→</span></a><a class="button secondary" href="#quests">Start a quest <span aria-hidden="true">↗</span></a></div>
        </div>
        <article class="spotlight-card">
          <div class="art art-washoku spotlight-image" role="img" aria-label="Illustration representing seasonal food and shared meals"><span aria-hidden="true">◉</span></div>
          <div class="spotlight-copy">
            <p class="eyebrow light">Culture of the week · Asia</p>
            <h2>${feature.title}</h2>
            <p>${feature.intro}</p>
            <ul class="fact-list">
              <li>The dietary tradition with Japanese New Year.</li>
              <li>The source describes knowledge and practices around preparing and sharing food.</li>
              <li>Seasonal ingredients and social occasions are part of its account.</li>
            </ul>
            <div class="source-links">${sourceLinks(feature.sourceKeys)}</div>
            <button class="button small-button" type="button" data-action="open-culture" data-id="${feature.id}">Explore the spotlight <span aria-hidden="true">→</span></button>
          </div>
          <span class="spotlight-badge">A story, not the whole story</span>
        </div>
      </div>
    </section>

    <section class="section home-grid-section">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">Find your next step</p><h2>Curiosity connects us.</h2><p>Reflect, take action, or find a place to explore.</p></div></div>
        <div class="home-feature-grid">
          <article class="home-feature-card community-card">
            <p class="eyebrow">Community buzz · private reflection</p>
            <h3>What are you wondering about?</h3>
            <p class="card-intro">Share a thought with yourself. Your reflection stays on this page for this visit only.</p>
            <div class="speech-bubble">“What is one assumption I have learned to question?”</div>
            <form id="reflection-form">
              <label class="field" for="reflection-input">Your reflection<textarea id="reflection-input" name="reflection" maxlength="240" required placeholder="Write a thought or question..."></textarea></label>
              <div class="reflection-submit"><button class="button small-button" type="submit">Add reflection</button><span class="small muted">Up to 240 characters</span></div>
              <div class="reflection-list" id="reflection-list" aria-live="polite"></div>
            </form>
          </article>

          <article class="home-feature-card quests-preview">
            <p class="eyebrow">Featured quests</p>
            <h3>Small actions, wider perspectives.</h3>
            <p class="card-intro">Choose a short activity and make progress at your own pace.</p>
            <div class="featured-quest-list">
              ${featuredQuests.map(quest => {
                const complete = progress.completed.includes(quest.id);
                const percent = complete ? 100 : 0;
                return `<div class="featured-quest">
                  <div class="quest-preview-heading"><span class="quest-preview-icon" aria-hidden="true">${quest.icon}</span><div><h4>${quest.title}</h4><p>${quest.description}</p></div></div>
                  <div class="progress-track" role="progressbar" aria-label="${quest.title} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><div class="progress-fill" style="width:${percent}%"></div></div>
                  <div class="quest-preview-footer"><span>${complete ? "Completed" : "Ready when you are"}</span><a href="#quests?quest=${quest.id}">${complete ? "Review quest" : "Start quest"} →</a></div>
                </div>`;
              }).join("")}
            </div>
          </article>

          <article class="home-feature-card map-preview">
            <p class="eyebrow">Global map finder</p>
            <h3>Choose a place to begin.</h3>
            <p class="card-intro">Select a pin to find the examples available in that region.</p>
            <div class="map-finder-tools">
              <label class="field" for="map-search">Search cultural topics<input id="map-search" type="search" placeholder="Try “language” or “song”"></label>
              <label class="field" for="map-region">Filter by region<select id="map-region"><option value="">All regions</option>${["Asia", "Africa", "Europe", "North America", "South America", "Oceania"].map(region => `<option value="${region}" ${activeRegion === region ? "selected" : ""}>${region}</option>`).join("")}</select></label>
              <label class="field" for="map-topic">Filter by topic<select id="map-topic"><option value="">All topics</option>${["Beliefs", "Values", "Language", "Daily life", "History", "Celebrations"].map(topic => `<option value="${topic}">${topic}</option>`).join("")}</select></label>
            </div>
            <div class="map-panel" aria-label="Illustrated world map with selectable regions">
              <div class="map-art" aria-hidden="true"><svg viewBox="0 0 640 330" fill="currentColor"><path d="M75 85l42-22 35 7 11 19 41 2 28 20-12 20-31 6-16 20-34-4-16 31-20-10-6-38-25-10-10-24zM195 192l27 10 18 31-6 28-17 33-16-16-7-34-16-27zM308 81l25-13 22 8 6 22-18 17-28-7-13-15zM325 129l34-14 40 14 17 24-19 34-28 18-21 45-22-21 2-38-19-24zM386 82l64-19 65 21 29 32-19 23-45-7-16 15-35-9-24 19-25-16-25 5-15-25 12-17zM510 221l36-15 33 11-2 23-41 16-29-14z" /></svg></div>
              <div class="map-dots">${["North America", "South America", "Europe", "Africa", "Asia", "Oceania"].map(region => `<button class="map-dot" type="button" data-action="region" data-region="${region}" aria-label="Explore ${region}" aria-pressed="${activeRegion === region}"></button>`).join("")}</div>
            </div>
            <div class="region-result" id="region-result" aria-live="polite">${regionResultMarkup(activeRegion)}</div>
            <div class="region-controls" aria-label="Choose a region">${["Asia", "Africa", "Europe", "North America", "South America", "Oceania"].map(region => `<button class="region-button" type="button" data-action="region" data-region="${region}" aria-pressed="${activeRegion === region}">${region}</button>`).join("")}</div>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">A few places to begin</p><h2>Explore the details.</h2><p>Specific examples open up thoughtful questions. They never speak for everyone.</p></div><a class="text-link" href="#explore">Browse all topics ↗</a></div>
        <div class="grid">${topCultures.map(cultureCard).join("")}</div>
      </div>
    </section>

    <section class="section section-tint" aria-labelledby="adventures-title">
      <div class="container">
        <div class="section-heading">
          <div><p class="eyebrow">Featured adventures</p><h2 id="adventures-title">Follow a question somewhere new.</h2><p>Short, source-linked journeys make it easier to start exploring.</p></div>
          <div class="carousel-controls" aria-label="Adventure carousel controls">
            <button class="icon-button" type="button" data-action="carousel" data-direction="-1" aria-label="Show previous adventure">←</button>
            <button class="icon-button" type="button" data-action="carousel" data-direction="1" aria-label="Show next adventure">→</button>
          </div>
        </div>
        <div class="adventure-wrap">
          <div class="adventure-track" id="adventure-track" role="region" aria-label="Featured cultural adventures" aria-roledescription="carousel" tabindex="0">
            ${adventures.map((adventure, index) => `<article class="adventure-card" data-icon="${adventure.icon}" aria-label="Adventure ${index + 1} of ${adventures.length}"><h3>${encode(adventure.title)}</h3><p>${encode(adventure.description)}</p><a href="#explore?topic=${adventure.id}">Explore this topic →</a></article>`).join("")}
          </div>
          <div class="carousel-indicators" aria-label="Choose an adventure">
            ${adventures.map((adventure, index) => `<button type="button" data-action="carousel-to" data-index="${index}" aria-label="Show adventure ${index + 1}: ${encode(adventure.title)}" aria-current="${index === activeAdventureIndex}"></button>`).join("")}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-tint">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">Different lenses</p><h2>Stories that make space for perspective.</h2><p>Read a source-based case study or practise with a clearly labelled fictional scenario.</p></div><a class="text-link" href="#stories">All stories ↗</a></div>
        <div class="grid">${stories.map(storyCard).join("")}</div>
      </div>
    </section>

    `;
}

function regionResultMarkup(region, term = "", topic = "") {
  const search = term.trim().toLowerCase();
  if (!region && !search) {
    return `<p class="eyebrow">Choose a region</p><h3>Start with a place, not a generalisation.</h3><p class="small muted">Select a marker, search for a topic, or choose a region to see examples in this learning set.</p>`;
  }
  const matching = cultures.filter(item => {
    const queryMatch = !search || `${item.title} ${item.intro} ${item.region} ${item.topic} ${item.keywords}`.toLowerCase().includes(search);
    return (!region || item.region === region) &&
      (!topic || item.topic === topic) &&
      queryMatch;
  });
  const heading = region || "Search results";
  if (!matching.length) {
    return `<p class="eyebrow">${region ? "Region selected" : "No match yet"}</p><h3>${encode(heading)}</h3><p class="small muted">No topics match those filters yet. Try another word or browse all topics.</p><a class="text-link" href="#explore${region ? `?region=${encodeURIComponent(region)}` : ""}">Browse Explore ↗</a>`;
  }
  return `<p class="eyebrow">${region ? "Region selected" : "Matching topics"}</p><h3>${encode(heading)}</h3><ul class="map-region-search-results">${matching.map(item => `<li><button type="button" data-action="open-culture" data-id="${item.id}">${encode(item.title)} · ${encode(item.topic)}</button></li>`).join("")}</ul><a class="text-link" href="#explore${region ? `?region=${encodeURIComponent(region)}` : ""}">See all matching topics ↗</a>`;
}

function cultureCard(item) {
  const savedState = saved.includes(item.id);
  return `<article class="card culture-card">${art(item.icon, item.art, `${item.title} illustration`)}<div class="card-body"><span class="pill">${encode(item.region)} · ${encode(item.topic)}</span><h3>${encode(item.title)}</h3><p>${encode(item.intro)}</p><div class="card-footer"><button class="button small-button" type="button" data-action="open-culture" data-id="${item.id}">Learn more <span aria-hidden="true">→</span></button><button class="icon-button" type="button" style="width:36px;height:36px" aria-label="${savedState ? "Remove saved topic" : "Save topic"}: ${encode(item.title)}" aria-pressed="${savedState}" data-action="toggle-save" data-id="${item.id}">${savedState ? "♥" : "♡"}</button></div></div></article>`;
}

function storyCard(story) {
  const label = story.category === "Fictional scenario" ? "Fictional scenario" : story.label;
  return `<article class="card story-card"><span class="story-mark" aria-hidden="true">${encode(story.icon)}</span><span class="pill ${story.category === "Fictional scenario" ? "coral" : "lavender"}">${encode(label)}</span><h3 style="margin-top:13px">${encode(story.title)}</h3><p>${encode(story.excerpt)}</p><button class="text-link" type="button" data-action="open-story" data-id="${story.id}">Read story →</button></article>`;
}

function renderExplore() {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const region = params.get("region") || "";
  const regionOptions = ["All regions", "Asia", "Africa", "Europe", "North America", "South America", "Oceania"];
  const topicOptions = ["All topics", "Beliefs", "Values", "Language", "Daily life", "History", "Celebrations"];
  const term = activeExploreSearch;
  const matching = cultures.filter(item => {
    const queryMatch = !term || `${item.title} ${item.intro} ${item.region} ${item.topic} ${item.keywords}`.toLowerCase().includes(term.toLowerCase());
    const regionMatch = !region || item.region === region;
    const topicMatch = activeTopicFilter === "All topics" || item.topic === activeTopicFilter;
    return queryMatch && regionMatch && topicMatch;
  });
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Curiosity starts here</p><h1>Explore cultures.</h1><p class="lead">Find context-rich examples about beliefs, values, language, daily life, history and celebrations. A card is a doorway—not a whole community in one paragraph.</p><div class="tag-row"><span class="pill">Beliefs</span><span class="pill">Values</span><span class="pill">Language</span><span class="pill">Daily life</span><span class="pill">History</span></div></div></section>
  <section class="section-tight"><div class="container">
    <div class="filter-bar">
      <label class="field">Search topics<input id="explore-search" type="search" value="${encode(term)}" placeholder="Try “language” or “Japan”"></label>
      <label class="field">Region<select id="explore-region">${regionOptions.map(option => `<option value="${option === "All regions" ? "" : option}" ${(region || "") === (option === "All regions" ? "" : option) ? "selected" : ""}>${option}</option>`).join("")}</select></label>
      <label class="field">Topic<select id="explore-topic">${topicOptions.map(option => `<option ${activeTopicFilter === option ? "selected" : ""}>${option}</option>`).join("")}</select></label>
      <button class="button ghost clear-filter" type="button" data-action="clear-filters">Clear filters</button>
    </div>
    <p class="result-meta" id="explore-count" aria-live="polite">Showing ${matching.length} of ${cultures.length} cultural topics</p>
    <div class="grid" id="culture-grid">${matching.map(cultureCard).join("")}</div>
    ${matching.length ? "" : `<div class="empty-state"><div class="empty-icon" aria-hidden="true">⌕</div><h3>No matching topics yet</h3><p>Try a different search or clear one of the filters.</p><button class="button small-button" type="button" data-action="clear-filters">Show all topics</button></div>`}
    <div class="info-box" style="margin-top:24px"><h4>How to read these examples</h4><p>Each entry links to its source. Use it to learn about that specific topic, then remember that a community includes many people and experiences.</p></div>
  </div></section>`;
}

function renderStories() {
  const categories = ["All", ...new Set(stories.map(story => story.category))];
  const term = globalSearchItems.storyTerm || "";
  const matching = stories.filter(story => (activeStoryFilter === "All" || story.category === activeStoryFilter) && (!term || `${story.title} ${story.excerpt} ${story.category}`.toLowerCase().includes(term.toLowerCase())));
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Stories & perspectives</p><h1>Read between the lines.</h1><p class="lead">Source-based case studies and clearly labelled learning scenarios help us practise empathy without inventing personal testimony.</p></div></section>
  <section class="section-tight"><div class="container">
    <article class="story-feature"><div class="story-feature-art" aria-hidden="true">✿</div><div class="story-feature-copy"><span class="pill">Featured · source-based case study</span><h2>A pattern is not the whole story</h2><p class="muted">A textile can lead to questions about craft, place, makers and change. Start with a source, then notice what it does—and does not—tell you.</p><button class="button small-button" type="button" data-action="open-story" data-id="story-patterns">Read the case study →</button></div></article>
    <div class="filter-bar" style="grid-template-columns:1fr auto;margin-top:28px"><label class="field">Search stories<input id="story-search" type="search" value="${encode(term)}" placeholder="Search stories..."></label><label class="field">Story type<select id="story-filter">${categories.map(option => `<option ${activeStoryFilter === option ? "selected" : ""}>${encode(option)}</option>`).join("")}</select></label></div>
    <p class="result-meta" aria-live="polite">${matching.length} ${matching.length === 1 ? "story" : "stories"}</p><div class="grid">${matching.map(storyCard).join("")}</div>
  </div></section>`;
}

function getBadgeMarkup() {
  return `<div class="badge-grid">${badges.map(badge => {
    const earned = badge.earned(progress, saved);
    return `<article class="badge-card ${earned ? "" : "locked"}"><span class="badge-symbol" aria-hidden="true">${badge.icon}</span><div><h4>${encode(badge.title)}${earned ? " ✓" : ""}</h4><p>${encode(badge.description)}</p><p>${earned ? "Earned" : "Not yet earned"}</p></div></article>`;
  }).join("")}</div>`;
}

function renderQuests() {
  const completed = progress.completed.length;
  const percent = Math.round(completed / quests.length * 100);
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Learn by doing</p><h1>Small quests. Bigger perspectives.</h1><p class="lead">Short activities combine learning, original quiz questions and feedback. Complete the factual questions to finish each quest; retry any answer you miss.</p></div></section>
  <section class="section-tight"><div class="container">
    <div class="dashboard-stats"><div class="stat-card"><strong>${quests.length}</strong><span>Quests available</span></div><div class="stat-card"><strong>${completed}</strong><span>Quests completed</span></div><div class="stat-card"><strong>${percent}%</strong><span>Overall progress</span></div><div class="stat-card"><strong>${badges.filter(badge => badge.earned(progress, saved)).length}</strong><span>Badges earned</span></div></div>
    <div class="card" style="padding:18px 20px;margin-bottom:26px"><div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:10px"><strong class="small">Quest journey</strong><span class="small muted">${completed} / ${quests.length}</span></div><div class="progress-track" role="progressbar" aria-label="Quest completion" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${percent}%"></div></div></div>
    <div class="section-heading"><div><p class="eyebrow">Choose your next step</p><h2>Quest board</h2><p>Each quest has three source-linked knowledge checks. A correct answer includes an explanation.</p></div></div>
    <div class="grid">${quests.map(quest => `<article class="card quest-card"><span class="quest-icon" aria-hidden="true">${quest.icon}</span><div class="tag-row"><span class="pill">${encode(quest.topic)}</span><span class="pill navy">${encode(quest.level)}</span></div><h3 style="margin-top:12px">${encode(quest.title)}</h3><p>${encode(quest.intro)}</p><div class="card-footer"><span class="quest-status">${progress.completed.includes(quest.id) ? "✓ Completed" : `${quest.time} · 3 questions`}</span><button class="button small-button" type="button" data-action="open-quest" data-id="${quest.id}">${progress.completed.includes(quest.id) ? "Try again" : "Start quest"} →</button></div></article>`).join("")}</div>
    <div style="margin-top:48px"><div class="section-heading"><div><p class="eyebrow">Progress, not perfection</p><h2>Your badges</h2><p>Badges unlock from completed learning activities and saved topics. They are stored in this browser.</p></div></div>${getBadgeMarkup()}</div>
  </div></section>`;
}

function renderLearn() {
  const selected = modules.find(module => module.id === activeModule);
  return `<section class="page-hero"><div class="container"><p class="eyebrow">A learning pathway</p><h1>Understand more. Assume less.</h1><p class="lead">Eight bite-sized learning modules make space for context, reflection and respectful communication.</p></div></section>
  <section class="section-tight"><div class="container">
    <div class="learn-path">${modules.map(module => `<article class="card module-card"><span class="quest-icon" aria-hidden="true">${module.icon}</span><h3>${encode(module.title)}</h3><p>${encode(module.summary)}</p><button type="button" class="text-link" data-action="open-module" data-id="${module.id}">Open module →</button></article>`).join("")}</div>
    ${selected ? moduleDetail(selected) : `<div class="module-detail"><div class="module-content"><p class="eyebrow">Start here</p><h3>How to use this pathway</h3><p class="muted">Choose a module to see a short explanation, learning objective, reflection prompt, sources and a related activity. You can move through them in any order.</p><div class="tag-row"><span class="pill">Context</span><span class="pill">Reflection</span><span class="pill">Reliable sources</span><span class="pill">No single story</span></div></div></div>`}
    <div class="feature-band" style="margin-top:30px"><div class="art art-language" role="img" aria-label="Illustration representing many voices"><span aria-hidden="true">Aa</span></div><div class="feature-copy"><p class="eyebrow">Recommended next</p><h2>Try a three-minute perspective shift.</h2><p>Open the assumption quest to explore why a first impression is not the whole explanation.</p><a class="button small-button" href="#quests?quest=assumptions">Start the quest →</a></div></div>
  </div></section>`;
}

function moduleDetail(module) {
  return `<section class="module-detail" aria-live="polite"><div class="module-content"><p class="eyebrow">Learning module</p><h3>${encode(module.title)}</h3><p>${encode(module.summary)}</p><h4>Learning objective</h4><p class="muted">${encode(module.objective)}</p><h4>Example and context</h4><p class="muted">${encode(module.example)}</p><div class="info-box"><h4>Pause and reflect</h4><p>${encode(module.reflection)}</p></div><div class="card-footer"><a class="button small-button" href="#quests">${encode(module.activity)} →</a><div class="source-links">${sourceLinks(module.sourceKeys)}</div></div></div></section>`;
}

function renderProfile() {
  const name = profile.name || "";
  const completedQuests = quests.filter(quest => progress.completed.includes(quest.id));
  const savedCultures = cultures.filter(item => saved.includes(item.id));
  const percent = Math.round(progress.completed.length / quests.length * 100);
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Your learning space · stored on this device</p><h1>Curiosity looks good on you${name ? `, ${encode(name)}` : ""}.</h1><p class="lead">No account needed. Your display name, saved topics and quest progress stay in this browser.</p></div></section>
  <section class="section-tight"><div class="container">
    <div class="profile-grid">
      <div class="card profile-card"><div class="avatar-large" aria-hidden="true">${encode(name.trim().charAt(0).toUpperCase() || "W")}</div><h3>Your profile</h3><p class="muted small">Choose a display name if you like. Please do not enter sensitive personal information.</p><form id="profile-form"><label class="field" for="profile-name">Display name<input id="profile-name" name="displayName" maxlength="40" value="${encode(name)}" placeholder="Curious learner"></label><button class="button small-button" type="submit" style="margin-top:13px">Save name</button></form></div>
      <div><div class="dashboard-stats" style="grid-template-columns:repeat(3,1fr);margin-top:0"><div class="stat-card"><strong>${progress.completed.length}</strong><span>Quests completed</span></div><div class="stat-card"><strong>${percent}%</strong><span>Learning progress</span></div><div class="stat-card"><strong>${saved.length}</strong><span>Saved topics</span></div></div><div class="card profile-card"><h3>Completed activities</h3>${completedQuests.length ? `<ul class="source-list">${completedQuests.map(quest => `<li>${encode(quest.title)}</li>`).join("")}</ul>` : `<p class="muted">Your first completed quest will appear here. <a class="text-link" href="#quests">Explore quests →</a></p>`}</div></div>
    </div>
    <div style="margin-top:32px"><div class="section-heading"><div><p class="eyebrow">Your collection</p><h2>Saved topics</h2><p>Keep useful starting points close at hand.</p></div><a class="text-link" href="#explore">Find more topics ↗</a></div>
      ${savedCultures.length ? `<div class="grid">${savedCultures.map(cultureCard).join("")}</div>` : `<div class="empty-state"><div class="empty-icon" aria-hidden="true">♡</div><h3>Your saved topics live here</h3><p>Save a topic from Explore to build your own learning list.</p><a class="button small-button" href="#explore">Explore topics →</a></div>`}
    </div>
    <div style="margin-top:32px"><div class="section-heading"><div><p class="eyebrow">Earned and still to come</p><h2>Badges</h2></div></div>${getBadgeMarkup()}</div>
    <div class="card profile-card" style="margin-top:30px"><h3>Reset local progress</h3><p class="muted small">This clears your display name, saved topics and completed quests from this browser. This cannot be undone.</p><button class="button ghost" type="button" data-action="reset-progress">Reset my progress</button></div>
  </div></section>`;
}

function renderResources() {
  const resourceItems = [
    { kind: "Cultural heritage", title: SOURCES.unescoIntangible.label, description: "UNESCO's database provides descriptions of recognised living heritage elements. Read each entry as a specific case, not a claim about everyone in a country.", key: "unescoIntangible" },
    { kind: "Education framework", title: SOURCES.unescoGlobal.label, description: "UNESCO's global citizenship and peace education work supports learning about perspectives, respect and shared responsibility.", key: "unescoGlobal" },
    { kind: "Education framework", title: SOURCES.oecd.label, description: "The OECD introduces global competence, including understanding perspectives and interacting respectfully across difference.", key: "oecd" },
    { kind: "Language", title: SOURCES.unescoLanguages.label, description: "UNESCO's language resources highlight the importance of linguistic diversity and multilingualism.", key: "unescoLanguages" },
    { kind: "Case study", title: SOURCES.unescoBatik.label, description: "A source for the batik example on this site. Use it to explore the documented practice and its transmission.", key: "unescoBatik" },
    { kind: "Case study", title: SOURCES.unescoWashoku.label, description: "A source for the Washoku spotlight. It connects the tradition with Japanese New Year and dietary culture.", key: "unescoWashoku" },
    { kind: "Case study", title: SOURCES.unescoKimjang.label, description: "A source for the Kimjang example, described as making and sharing kimchi in the Republic of Korea.", key: "unescoKimjang" },
    { kind: "Case study", title: SOURCES.unescoDayOfDead.label, description: "A source for the specific Indigenous festivity example in Mexico. Its scope is not all Mexican or Indigenous experience.", key: "unescoDayOfDead" },
    { kind: "Case study", title: SOURCES.unescoSinging.label, description: "A source for the Georgian polyphonic singing example and its regional forms.", key: "unescoSinging" },
    { kind: "Learning resource", title: SOURCES.unescoLivingHeritage.label, description: "UNESCO resources for bringing living heritage into education and learning.", key: "unescoLivingHeritage" }
  ];
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Follow the source</p><h1>Good questions need good sources.</h1><p class="lead">These open resources inform the learning examples. Read the original context and check what each source does—and does not—claim.</p></div></section>
  <section class="section-tight"><div class="container"><div class="resources-grid">${resourceItems.map(item => `<article class="card resource-card"><span class="source-kind">${encode(item.kind)}</span><h3 style="margin-top:10px">${encode(item.title)}</h3><p>${encode(item.description)}</p><a href="${SOURCES[item.key].url}" target="_blank" rel="noopener noreferrer">Open source ↗</a></article>`).join("")}</div>
  <div class="info-box" style="margin-top:24px"><h3>How we describe evidence</h3><p>Factual summaries link to a named source. Interpretations are framed as possibilities, not universal facts. Fictional scenarios are labelled. Stories on this site are not presented as interviews or personal testimony.</p></div></div></section>`;
}

function renderHelp() {
  const faqs = [
    ["How do I explore cultures?", "Open Explore, search by a word or use the region and topic filters together. Choose “Learn more” to read the context and sources for a specific example."],
    ["How do I start a quest?", "Open Quests and choose a card. Read the short introduction and source-linked material, answer the three questions, and use the feedback to retry any missed answers."],
    ["How do badges and progress work?", "Quest progress counts each completed quest only once. Badges unlock from defined conditions: completing quests or saving three topics. Your progress is stored locally in this browser."],
    ["How do I save a topic?", "Use the heart button on a culture card. Find saved topics in My space (Profile). Selecting the heart again removes a saved topic."],
    ["Can other people see my reflections or profile?", "No. This project has no account system or backend. Your profile and saved progress stay in this browser; the home reflection is only shown during the current page visit."],
    ["What happens if I reset or clear browser data?", "Resetting from your profile removes local progress after confirmation. Clearing browser data may also remove it. There is no online backup."],
    ["Does the contact form send a message?", "No. The form demonstrates validation only; it does not send or store a message. Do not enter real personal information."],
    ["How should I use a cultural example?", "Treat it as one contextual starting point. People within any community have different experiences. Check the source, avoid generalising, and ask respectful questions."]
  ];
  return `<section class="page-hero"><div class="container"><p class="eyebrow">A little help</p><h1>Good to know.</h1><p class="lead">Here are a few quick answers to help you use CultureConnect thoughtfully.</p></div></section>
  <section class="section-tight"><div class="container">${faqs.map(([question, answer]) => `<details class="faq-item"><summary>${encode(question)}</summary><p>${encode(answer)}</p></details>`).join("")}<div class="info-box" style="margin-top:24px"><h3>Explore respectfully</h3><p>Curiosity is a great start. Keep checking context, avoid speaking for people you do not know, and remember that no culture is one story.</p></div></div></section>`;
}

function renderContact() {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Contact & feedback</p><h1>Send a thought our way.</h1><p class="lead">This student project demonstrates an accessible contact form. It does not send or store messages, so please do not enter personal information.</p></div></section>
  <section class="section-tight"><div class="container contact-layout"><div><p class="eyebrow">About CultureConnect</p><h2 style="font-size:34px">A more thoughtful way to explore.</h2><p class="muted">CultureConnect is a free, offline-friendly cultural-learning prototype built with HTML, CSS and JavaScript. It aims to help students practise curiosity, context and respectful communication.</p><div class="info-box"><h4>Demo only</h4><p>This form validates your input in the browser. No email is sent, and no data leaves this page.</p></div></div>
  <form class="contact-form" id="contact-form" novalidate><label class="field" for="contact-name">Name<input id="contact-name" name="name" autocomplete="name" required maxlength="80"></label><label class="field" for="contact-email">Email<input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="120"></label><label class="field" for="contact-message">Message<textarea id="contact-message" name="message" rows="5" required maxlength="1000"></textarea></label><p class="form-error" id="contact-error" role="alert"></p><button class="button" type="submit">Check form</button><div id="contact-success" aria-live="polite"></div></form>
  </div></section>`;
}

function openCulture(id) {
  const item = cultures.find(culture => culture.id === id);
  if (!item) return;
  dialogContent.innerHTML = `${art(item.icon, item.art, `${item.title} illustration`)}<p class="eyebrow" style="margin-top:20px">${encode(item.region)} · ${encode(item.topic)}</p><h2 id="dialog-title">${encode(item.title)}</h2><p class="lead">${encode(item.intro)}</p><div class="two-column"><div class="info-box"><h4>Context</h4><p>${encode(item.context)}</p></div><div class="info-box"><h4>More than one perspective</h4><p>${encode(item.perspective)}</p></div></div><div class="info-box" style="margin-top:14px"><h4>Pause and reflect</h4><p>${encode(item.reflection)}</p></div><div class="source-links">${sourceLinks(item.sourceKeys)}</div><div class="card-footer"><button class="button small-button" type="button" data-action="toggle-save" data-id="${item.id}">${saved.includes(item.id) ? "♥ Saved — remove" : "♡ Save this topic"}</button><a class="text-link" href="#quests">Try a quest ↗</a></div>`;
  showDialog();
}

function openStory(id) {
  const story = stories.find(item => item.id === id);
  if (!story) return;
  dialogContent.innerHTML = `<div class="story-feature-art" aria-hidden="true">${encode(story.icon)}</div><p class="eyebrow" style="margin-top:20px">${encode(story.label || story.category)}</p><h2 id="dialog-title">${encode(story.title)}</h2><p class="lead">${encode(story.excerpt)}</p><div class="info-box"><h4>${story.category === "Fictional scenario" ? "Fictional learning scenario" : "Story context"}</h4><p>${encode(story.detail)}</p></div><div class="info-box" style="margin-top:14px"><h4>Reflection questions</h4><ul><li>What context does the source or scenario offer?</li><li>What do you still not know?</li><li>What respectful question could you ask next?</li></ul></div><div class="source-links">${sourceLinks(story.sourceKeys)}</div><div class="card-footer"><a class="text-link" href="#explore">Explore related topics ↗</a><a class="text-link" href="#learn">Visit Learn ↗</a></div>`;
  showDialog();
}

function showDialog() {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function openQuest(id) {
  const quest = quests.find(item => item.id === id);
  if (!quest) return;
  const completedBefore = progress.completed.includes(id);
  dialogContent.innerHTML = `<p class="eyebrow">${encode(quest.topic)} · ${encode(quest.time)}</p><h2 id="dialog-title">${encode(quest.title)}</h2><p class="lead">${encode(quest.intro)}</p><div class="info-box"><h4>Quick learning note</h4><p>${encode(quest.material)}</p><div class="source-links">${sourceLinks(quest.sourceKeys)}</div></div><form id="quest-form" class="quiz-panel" data-quest-id="${quest.id}">${quest.questions.map((question, index) => `<fieldset class="quiz-question"><legend>${index + 1}. ${encode(question.text)}</legend>${question.options.map((option, optionIndex) => `<label class="answer-option"><input type="radio" name="answer-${index}" value="${optionIndex}" required><span>${encode(option)}</span></label>`).join("")}<div class="question-feedback" id="feedback-${index}" aria-live="polite"></div></fieldset>`).join("")}<button class="button" type="submit">${completedBefore ? "Check answers again" : "Submit answers"} →</button><div id="quiz-result" aria-live="polite"></div></form><div class="card-footer"><a class="text-link" href="#quests">Back to quest board ↗</a></div>`;
  showDialog();
}

function toggleSaved(id) {
  const item = cultures.find(culture => culture.id === id);
  if (!item) return;
  const wasSaved = saved.includes(id);
  const updated = wasSaved ? saved.filter(savedId => savedId !== id) : [...saved, id];
  saved.splice(0, saved.length, ...updated);
  persist(STORAGE_KEYS.saved, saved);
  if (!wasSaved && badges.find(badge => badge.id === "culture-connector").earned(progress, saved)) showToast("Badge earned: Culture Connector!");
  showToast(wasSaved ? "Removed from your saved topics." : "Topic saved to your profile.");
  if (dialog.open) {
    const button = dialogContent.querySelector(`[data-action="toggle-save"][data-id="${id}"]`);
    if (button) button.textContent = wasSaved ? "♡ Save this topic" : "♥ Saved — remove";
  }
  if (currentRoute === "profile" || currentRoute === "quests" || currentRoute === "explore") render();
}

function completeQuest(id) {
  if (!progress.completed.includes(id)) {
    const previousBadges = badges.filter(badge => badge.earned(progress, saved)).map(badge => badge.id);
    progress.completed.push(id);
    persist(STORAGE_KEYS.progress, progress);
    const newBadges = badges.filter(badge => badge.earned(progress, saved) && !previousBadges.includes(badge.id));
    newBadges.forEach(badge => showToast(`Badge earned: ${badge.title}!`));
  }
  if (currentRoute === "quests") render();
}

function bindPageInteractions() {
  const exploreSearch = document.querySelector("#explore-search");
  if (exploreSearch) {
    const params = new URLSearchParams(location.hash.split("?")[1] || "");
    const regionSelect = document.querySelector("#explore-region");
    if (params.get("region")) regionSelect.value = params.get("region");
    exploreSearch.addEventListener("input", () => {
      activeExploreSearch = exploreSearch.value;
      refreshExploreGrid();
    });
    regionSelect.addEventListener("change", () => {
      const url = regionSelect.value ? `#explore?region=${encodeURIComponent(regionSelect.value)}` : "#explore";
      history.replaceState(null, "", url);
      render();
    });
    document.querySelector("#explore-topic").addEventListener("change", event => {
      activeTopicFilter = event.target.value;
      render();
    });
  }
  const storySearch = document.querySelector("#story-search");
  if (storySearch) {
    storySearch.addEventListener("input", () => {
      globalSearchItems.storyTerm = storySearch.value;
      render();
      const next = document.querySelector("#story-search");
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    });
    document.querySelector("#story-filter").addEventListener("change", event => {
      activeStoryFilter = event.target.value;
      render();
    });
  }

  const mapSearch = document.querySelector("#map-search");
  const mapRegion = document.querySelector("#map-region");
  const mapTopic = document.querySelector("#map-topic");
  if (mapSearch) {
    mapSearch.addEventListener("input", () => {
      const result = document.querySelector("#region-result");
      if (result) result.innerHTML = regionResultMarkup(activeRegion, mapSearch.value, mapTopic.value);
    });
    mapRegion.addEventListener("change", () => updateRegion(mapRegion.value));
    mapTopic.addEventListener("change", () => {
      const result = document.querySelector("#region-result");
      if (result) result.innerHTML = regionResultMarkup(activeRegion, mapSearch.value, mapTopic.value);
    });
  }

  const adventureTrack = document.querySelector("#adventure-track");
  if (adventureTrack) {
    adventureTrack.addEventListener("scroll", () => {
      const slides = [...adventureTrack.querySelectorAll(".adventure-card")];
      if (!slides.length) return;
      const trackStart = adventureTrack.getBoundingClientRect().left;
      const nearest = slides.reduce((best, slide, index) => {
        const distance = Math.abs(slide.getBoundingClientRect().left - trackStart);
        return distance < best.distance ? { index, distance } : best;
      }, { index: 0, distance: Number.POSITIVE_INFINITY });
      activeAdventureIndex = nearest.index;
      document.querySelectorAll(".carousel-indicators button").forEach((button, index) => {
        button.setAttribute("aria-current", String(index === activeAdventureIndex));
      });
    }, { passive: true });
    adventureTrack.addEventListener("keydown", event => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        updateAdventureCarousel(activeAdventureIndex + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        updateAdventureCarousel(activeAdventureIndex - 1);
      }
    });
  }
}

function refreshExploreGrid() {
  const grid = document.querySelector("#culture-grid");
  if (!grid) return;
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const region = params.get("region") || "";
  const matching = cultures.filter(item => {
    const queryMatch = !activeExploreSearch || `${item.title} ${item.intro} ${item.region} ${item.topic} ${item.keywords}`.toLowerCase().includes(activeExploreSearch.toLowerCase());
    return queryMatch && (!region || item.region === region) && (activeTopicFilter === "All topics" || item.topic === activeTopicFilter);
  });
  grid.innerHTML = matching.map(cultureCard).join("");
  const count = document.querySelector("#explore-count");
  if (count) count.textContent = `Showing ${matching.length} of ${cultures.length} cultural topics`;
  const empty = document.querySelector(".empty-state");
  if (!matching.length && !empty) grid.insertAdjacentHTML("afterend", `<div class="empty-state"><div class="empty-icon" aria-hidden="true">⌕</div><h3>No matching topics yet</h3><p>Try a different search or clear one of the filters.</p><button class="button small-button" type="button" data-action="clear-filters">Show all topics</button></div>`);
  if (matching.length && empty) empty.remove();
}

function showToast(message) {
  const region = document.querySelector("#toast-region");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 3500);
}

function updateRegion(region) {
  activeRegion = region;
  document.querySelectorAll(".map-dot, .region-button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.region === region)));
  const regionSelect = document.querySelector("#map-region");
  if (regionSelect) regionSelect.value = region;
  const result = document.querySelector("#region-result");
  const search = document.querySelector("#map-search");
  const topic = document.querySelector("#map-topic");
  if (result) result.innerHTML = regionResultMarkup(region, search?.value || "", topic?.value || "");
}

function updateAdventureCarousel(index) {
  const track = document.querySelector("#adventure-track");
  if (!track) return;
  const slides = [...track.querySelectorAll(".adventure-card")];
  if (!slides.length) return;
  activeAdventureIndex = (index + slides.length) % slides.length;
  track.scrollTo({
    left: slides[activeAdventureIndex].offsetLeft - track.offsetLeft,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
  document.querySelectorAll(".carousel-indicators button").forEach((button, buttonIndex) => {
    button.setAttribute("aria-current", String(buttonIndex === activeAdventureIndex));
  });
}

function handleQuestSubmit(form) {
  const quest = quests.find(item => item.id === form.dataset.questId);
  if (!quest) return;
  const formData = new FormData(form);
  const answers = quest.questions.map((_, index) => formData.get(`answer-${index}`));
  if (answers.some(answer => answer === null)) {
    showToast("Choose an answer for each question first.");
    return;
  }
  let score = 0;
  quest.questions.forEach((question, index) => {
    const isCorrect = Number(answers[index]) === question.answer;
    if (isCorrect) score++;
    const feedback = document.querySelector(`#feedback-${index}`);
    feedback.className = `feedback ${isCorrect ? "correct" : "incorrect"}`;
    feedback.textContent = `${isCorrect ? "Correct. " : "Not quite. "} ${question.why}${isCorrect ? "" : " Try this question again."}`;
  });
  const result = document.querySelector("#quiz-result");
  if (score === quest.questions.length) {
    result.innerHTML = `<div class="quiz-results"><h3>Quest complete — ${score}/${quest.questions.length}</h3><p>You used evidence and context to think it through. Nice work.</p></div>`;
    completeQuest(quest.id);
  } else {
    result.innerHTML = `<div class="quiz-results"><h3>${score}/${quest.questions.length} correct</h3><p>Read the feedback, adjust any missed answers and submit again. You can retry without losing progress.</p></div>`;
  }
}

function handleGlobalSearch(term) {
  const search = term.trim().toLowerCase();
  let results = [];
  if (search) {
    results = [
      ...cultures.filter(item => `${item.title} ${item.intro} ${item.region} ${item.topic} ${item.keywords}`.toLowerCase().includes(search)).map(item => ({ type: "Topic", title: item.title, href: `#explore?topic=${item.id}` })),
      ...stories.filter(item => `${item.title} ${item.excerpt} ${item.category}`.toLowerCase().includes(search)).map(item => ({ type: "Story", title: item.title, href: `#stories?story=${item.id}` })),
      ...modules.filter(item => `${item.title} ${item.summary}`.toLowerCase().includes(search)).map(item => ({ type: "Learn", title: item.title, href: `#learn?module=${item.id}` }))
    ].slice(0, 7);
  }
  let panel = document.querySelector("#global-search-results");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "global-search-results";
    panel.className = "search-results";
    document.querySelector(".header-actions").append(panel);
  }
  panel.replaceChildren();
  if (!search) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  if (!results.length) {
    const empty = document.createElement("p");
    empty.textContent = "No matching topics found.";
    panel.append(empty);
    return;
  }
  results.forEach(result => {
    const link = document.createElement("a");
    link.href = result.href;
    const label = document.createElement("span");
    label.textContent = result.type;
    const title = document.createElement("strong");
    title.textContent = result.title;
    link.append(label, title);
    panel.append(link);
  });
}

document.addEventListener("click", event => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const { action, id } = target.dataset;
  if (action === "open-culture") openCulture(id);
  if (action === "open-story") openStory(id);
  if (action === "open-quest") openQuest(id);
  if (action === "toggle-save") toggleSaved(id);
  if (action === "region") updateRegion(target.dataset.region);
  if (action === "reset-region") updateRegion("");
  if (action === "clear-filters") {
    activeExploreSearch = "";
    activeTopicFilter = "All topics";
    history.replaceState(null, "", "#explore");
    render();
  }
  if (action === "carousel") {
    updateAdventureCarousel(activeAdventureIndex + Number(target.dataset.direction));
  }
  if (action === "carousel-to") updateAdventureCarousel(Number(target.dataset.index));
  if (action === "open-module") {
    activeModule = id;
    render();
    document.querySelector(".module-detail")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  if (action === "reset-progress") {
    if (window.confirm("Reset your display name, saved topics and completed quests in this browser? This cannot be undone.")) {
      progress.completed = [];
      saved.splice(0, saved.length);
      profile.name = "";
      persist(STORAGE_KEYS.progress, progress);
      persist(STORAGE_KEYS.saved, saved);
      persist(STORAGE_KEYS.profile, profile);
      showToast("Your local progress has been reset.");
      render();
    }
  }
});

document.addEventListener("submit", event => {
  if (event.target.id === "reflection-form") {
    event.preventDefault();
    const input = document.querySelector("#reflection-input");
    const text = input.value.trim();
    if (!text) return;
    reflectionDrafts.unshift(text);
    const list = document.querySelector("#reflection-list");
    const item = document.createElement("div");
    item.className = "reflection-item";
    item.textContent = text;
    list.prepend(item);
    input.value = "";
  }
  if (event.target.id === "quest-form") {
    event.preventDefault();
    handleQuestSubmit(event.target);
  }
  if (event.target.id === "profile-form") {
    event.preventDefault();
    const name = document.querySelector("#profile-name").value.trim();
    profile.name = name;
    persist(STORAGE_KEYS.profile, profile);
    showToast(name ? "Your display name has been saved on this browser." : "Your display name has been cleared.");
    render();
  }
  if (event.target.id === "contact-form") {
    event.preventDefault();
    const form = event.target;
    const error = document.querySelector("#contact-error");
    const success = document.querySelector("#contact-success");
    error.textContent = "";
    success.replaceChildren();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !email || !message) {
      error.textContent = "Please complete all three fields.";
      return;
    }
    if (!emailValid) {
      error.textContent = "Enter an email address in a valid format.";
      form.elements.email.focus();
      return;
    }
    const notice = document.createElement("p");
    notice.className = "form-success";
    notice.textContent = "The form looks complete. This demo does not send or save your message.";
    success.append(notice);
    form.reset();
  }
});

document.querySelector(".menu-toggle").addEventListener("click", event => {
  const nav = document.querySelector(".primary-nav");
  const isOpen = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  event.currentTarget.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelector(".primary-nav").addEventListener("click", event => {
  if (event.target.closest("a")) {
    document.querySelector(".primary-nav").classList.remove("is-open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#global-search").addEventListener("input", event => handleGlobalSearch(event.target.value));
document.querySelector("#global-search").addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.target.value = "";
    handleGlobalSearch("");
  }
  if (event.key === "Enter") {
    const first = document.querySelector("#global-search-results a");
    if (first) location.hash = first.getAttribute("href");
  }
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && dialog.open) dialog.close();
});
window.addEventListener("hashchange", render);

render();
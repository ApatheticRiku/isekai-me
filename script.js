/* ==============================================
   Isekai Me — Generator Logic & Data Pools
   ============================================== */

// ─── Fantasy Names (global pool) ──────────────────

const fantasyNames = [
    "Aldric Shadowmere",
    "Seraphina Nightbloom",
    "Kael Thorne",
    "Lyra Moonshadow",
    "Darian Blackwood",
    "Vespera Duskwhisper",
    "Orin Stormrider",
    "Isolde Ravencrest",
    "Theron Ashvale",
    "Morgana Frostveil",
    "Cedric Ironhart",
    "Elowen Starweaver",
    "Gideon Darkwater",
    "Rowena Bloodmoon",
    "Tiberius Grimshaw",
    "Sylvara Dreamthorn",
    "Magnus Voidwalker",
    "Ophelia Doomweaver",
    "Roran Wolfsbane",
    "Celestine Gravewind",
    "Balthazar Hex",
    "Nyx Shadowrend",
    "Fenris Nightstalker",
    "Zephyra Soulbinder",
    "Draven Hellbrand",
    "Lilith Cryptborn",
    "Varek Stormcrow",
    "Aria Netherquill",
    "Malachar the Unpronounceable",
    "Bob the Apocalyptic",
];

// ─── Companions (global pool) ─────────────────────

const companions = [
    {
        name: "Grimble the Overly Honest Mimic",
        desc: "A treasure chest who can't stop blurting out everyone's secrets. Surprisingly good at therapy.",
        icon: "📦",
    },
    {
        name: "Lady Whiskers, Grand Duchess of Destruction",
        desc: "A fluffy calico cat who is actually a sealed elder god. Mostly just knocks things off tables.",
        icon: "🐱",
    },
    {
        name: "Chad the Himbo Paladin",
        desc: "Impossibly handsome, impossibly dumb. His abs have their own divine blessing. Heart of pure gold.",
        icon: "⚔️",
    },
    {
        name: "Sylphie the Chronically Online Elf",
        desc: "A 3000-year-old elf who spent the last 2000 years doomscrolling. Knows every meme ever created.",
        icon: "🧝",
    },
    {
        name: "Bartholomew, the Sentient Sword of Sarcasm",
        desc: "A legendary blade that won't shut up. Insults your form constantly but secretly cares.",
        icon: "🗡️",
    },
    {
        name: "Chef Boyardee, Orcish Gourmand",
        desc: "A seven-foot orc who gave up raiding to open a food truck. Makes a life-changing ramen.",
        icon: "👨‍🍳",
    },
    {
        name: "Professor Wobble, Slime Academic",
        desc: "A gelatinous cube with a PhD in dungeon ecology. Wears a tiny mortarboard. Very pedantic.",
        icon: "🫧",
    },
    {
        name: "Karen the Dragon",
        desc: "An actual dragon who demands to speak to the manager of every dungeon. Breathes legal threats.",
        icon: "🐉",
    },
    {
        name: "Steve from Accounting",
        desc: "Also got isekai'd. No powers. Just Steve. He's weirdly calm about everything and makes great coffee.",
        icon: "☕",
    },
    {
        name: "Nyx-Nyx, the Edgy Rogue with a Heart of... More Edge",
        desc: "Has at least 12 tragic backstories. Wears black on black. Secretly writes poetry about friendship.",
        icon: "🌑",
    },
    {
        name: "Gloop the Adorable Slime King",
        desc: "Wants to conquer the world but is too cute to be taken seriously. Dissolves into happy wiggles.",
        icon: "💧",
    },
    {
        name: "Sister Agatha, Battle Nun",
        desc: "A nun who dual-wields holy water squirt guns. Says 'bless you' after every kill. Wholesome but terrifying.",
        icon: "🙏",
    },
    {
        name: "Rustbucket, the Anxious War Golem",
        desc: "A 12-foot magical automaton with severe social anxiety. Apologizes after every attack.",
        icon: "🤖",
    },
    {
        name: "Princess Peaches, Runaway Royal",
        desc: "Fled the castle because ruling is boring. Expert at disguise (wears sunglasses). Surprisingly scrappy.",
        icon: "👑",
    },
    {
        name: "Zargoth the World-Eater (Intern)",
        desc: "An ancient cosmic horror doing an internship to pad its resume. Brings good snacks to meetings.",
        icon: "🐙",
    },
];

// ─── Themed Bundles ───────────────────────────────
// Each theme ties together: earth jobs → isekai roles → cheat skills → subtitles
// so every roll is internally coherent.

const themes = [
    // ── CORPORATE / OFFICE ──
    {
        name: "Corporate Drone",
        jobs: [
            "Office Worker",
            "Corporate Middle Manager",
            "Unpaid Intern",
            "Data Entry Clerk",
            "Assistant to the Regional Manager",
            "Spreadsheet Analyst",
            "Meeting Scheduler",
            "TPS Report Filer",
        ],
        titleTemplates: [
            {
                template: "I Was a {job} and Now I'm the Demon Lord's {role}",
                roles: ["Accountant", "Tax Advisor", "Chief of Staff", "Personal Assistant", "Efficiency Consultant", "Merger & Acquisitions Director", "Compliance Officer", "Quarterly Earnings Prophet"],
            },
            {
                template: "I Was a {job} and Now I'm the {role} of the {place}",
                roles: ["Middle Manager", "Head of HR", "Union Representative", "VP of Synergy", "Chief Bureaucracy Officer", "Director of Redundancy"],
                places: ["Dark Citadel", "Dungeon Corporate Campus", "Labyrinth of Bureaucracy", "Floating Islands of HR", "Realm of Mild Inconvenience"],
            },
            {
                template: "That Time I Got Fired as a {job} and Became the {role}",
                roles: ["Lich King's HR Director", "Demon Queen's Secretary", "Guild Receptionist of Legend", "Multiversal Health Inspector", "Adventurer's Guild Union Rep"],
            },
        ],
        cheatSkills: [
            "Excel Manipulation: Can rewrite reality by editing spreadsheets",
            "PowerPoint of Persuasion: Any slide deck convinces anyone of anything",
            "Reply-All Cataclysm: One email hits every being in the realm simultaneously",
            "Meeting Scheduler: Freeze time for everyone while you 'find a time that works'",
            "Synergy Buzzword Blast: Weaponize corporate jargon as concussive force",
            "Performance Review of Doom: Judge an enemy's life choices; they must improve or perish",
            "Out-of-Office Auto-Reply: Auto-dodge any attack with a polite vacation message",
            "Bureaucratic Immunity: No rule, law, or curse applies if you file the right form",
        ],
        subtitles: [
            "His only power? Making demons fill out TPS reports.",
            "He put 'proficient in Excel' on his resume. The demon lord was impressed.",
            "Saving the world, one passive-aggressive memo at a time.",
            "The demon lord never expected to be audited.",
            "The most powerful magic of all: a well-formatted spreadsheet.",
            "In another world with my performance review.",
            "Adventure awaits! (Pending managerial approval.)",
            "She came, she saw, she filed a complaint with the celestial authorities.",
        ],
    },

    // ── FOOD SERVICE ──
    {
        name: "Food Service",
        jobs: [
            "Part-Time Barista",
            "Cat Café Owner",
            "Competitive Hot Dog Eater",
            "Line Cook",
            "Food Truck Operator",
            "Artisanal Pickle Artisan",
            "Pet Food Taster",
            "Pizza Delivery Driver",
        ],
        titleTemplates: [
            {
                template: "I Was a {job} and Now I'm the Demon Lord's {role}",
                roles: ["Personal Chef", "Royal Taste Tester", "Court Barista", "Banquet Coordinator", "Official Snack Provider", "Head of Catering"],
            },
            {
                template: "I Was a {job} and Now I'm the {role}",
                roles: ["Sultan of Snacks", "God of Coffee", "Slime Rancher Supreme", "Vending Machine Hero", "Baron of Break Rooms", "Grand Chef of the Apocalypse"],
            },
            {
                template: "That Time I Got Fired as a {job} and Became the {role}",
                roles: ["Dragon's Personal Shopper", "Immortal King's Life Coach", "Potion Quality Control Tester", "World's Only S-Rank Barista"],
            },
        ],
        cheatSkills: [
            "Microwave Mastery: Can instantly cook any monster to a perfect medium-rare",
            "Snack Summoning: Conjure any snack from any dimension, including healing potion boba",
            "Unlimited Coffee Rush: Triple speed for 5 minutes, then crash for 30 seconds",
            "Perfect Seasoning: Any dish becomes a 5-star meal that buffs all who eat it",
            "Fry Oil Bender: Control hot oil with telekinetic precision — lethal and delicious",
            "Mystery Meat Identification: Know exactly what any monster will taste like before cooking it",
            "Latte Art Enchantment: Foam patterns that cast buffs on whoever drinks them",
            "Endless Breadsticks: Summon an infinite supply of breadsticks. They're okay.",
        ],
        subtitles: [
            "They said the chosen one would come. They didn't expect a barista.",
            "The hero this world deserves... is currently on a coffee break.",
            "In a world of swords and sorcery, she brought a clipboard... and a latte.",
            "When you wish for adventure but get a hostile takeover of the cafeteria instead.",
            "One person's midlife crisis is another world's head chef.",
            "She just wanted to make coffee. Now she has to save the realm.",
            "The prophecy foretold a mighty warrior. It got a barista with a grudge.",
            "Not all heroes wear capes. Some wear aprons.",
        ],
    },

    // ── CUSTOMER SERVICE / RETAIL ──
    {
        name: "Customer Service",
        jobs: [
            "DMV Clerk",
            "Telemarketer",
            "Vending Machine Restocker",
            "Rental Tuxedo Fitter",
            "Mall Santa (off-season)",
            "Parking Ticket Appeals Specialist",
            "Professional Line-Stander",
            "Returns Desk Associate",
        ],
        titleTemplates: [
            {
                template: "I Was a {job} and Now I'm the {role} of the {place}",
                roles: ["Customer Support Lead", "Complaints Department Overlord", "Supreme Overlord", "HOA President", "Vibe Curator"],
                places: ["Dark Citadel", "Underground Mall", "Realm of Mild Inconvenience", "Eternal Abyss", "Forbidden Continent"],
            },
            {
                template: "I Was a {job} and Now I'm the Demon Lord's {role}",
                roles: ["Social Media Manager", "Customer Retention Specialist", "Scapegoat", "PR Disaster Coordinator", "Head of Guest Experience"],
            },
            {
                template: "That Time I Got Fired as a {job} and Became the {role}",
                roles: ["Guild Receptionist of Legend", "Multiversal Health Inspector", "Adventurer's Guild Union Rep", "Strongest Sage (entry-level position)"],
            },
        ],
        cheatSkills: [
            "Customer Service Aura: Enemies become irate but must wait in an ethereal queue",
            "Five-Star Review Smite: Rate enemies 1 star and they get smited by cosmic Yelp",
            "Small Talk no Jutsu: Stun-lock anyone with endless weather commentary",
            "CAPTCHA of Confusion: Enemies must prove they're not robots or be banished",
            "Subscription Model Curse: Foes take recurring damage unless they unsubscribe",
            "Return Policy of Ruin: Reverse any attack within 30 days, no questions asked",
            "Queue Management: Reorder the initiative of any battle at will",
            "The Customer Is Always Right: Reality bends to make your complaints true",
        ],
        subtitles: [
            "Destiny called. She sent it to voicemail. Twice.",
            "She came, she saw, she filed a complaint with the celestial authorities.",
            "When you die and get isekai'd but still have to deal with customers.",
            "The demon lord never expected a negative Yelp review.",
            "In another world with my customer satisfaction survey.",
            "Your call is very important to us. Please hold for the apocalypse.",
            "Not all heroes wear capes. Some wear name tags.",
            "The prophecy foretold a mighty warrior. It got a DMV clerk.",
        ],
    },

    // ── CREATIVE / ENTERTAINMENT ──
    {
        name: "Creative",
        jobs: [
            "ASMR YouTuber",
            "Elevator Music Composer",
            "Fortune Cookie Writer",
            "Escape Room Designer",
            "Medieval Times Knight Actor",
            "Haunted House Scare Actor",
            "Toothpaste Flavor Namer",
            "Professional Mourner",
        ],
        titleTemplates: [
            {
                template: "I Was a {job} and Now I'm the Hero's {role}",
                roles: ["Hype Man", "Stunt Double", "Hype Playlist Curator", "Understudy", "PR Agent", "Theme Song Composer"],
            },
            {
                template: "I Was a {job} and Now I'm the {role}",
                roles: ["Grand Poobah of Procrastination", "Archmage of IT Support", "Empress of Excel", "Baron of Break Rooms"],
            },
            {
                template: "I Was Reincarnated as a {role} After Working as a {job}",
                roles: ["Plot-Armored Side Character", "Background Tree #47", "The Concept of Tuesday", "Sentient Door", "Magic Sword (entry level)"],
            },
        ],
        cheatSkills: [
            "Karaoke of Destruction: Sing badly enough to cause seismic events",
            "Dad Joke Annihilation: Tell jokes so terrible enemies take psychic damage",
            "Clip Art Conjuration: Bring badly-drawn swords and shields into physical existence",
            "Passive-Aggressive Post-It Notes: Debuffs that stack endlessly on foes",
            "Auto-Save Scumming: Reload from the last checkpoint whenever things go wrong",
            "Fortune Cookie Prophecy: Write a fortune; it becomes true within 24 hours",
            "Method Acting Mastery: Become anyone you've ever portrayed, gaining their abilities",
            "Elevator Music of Peace: Play music so bland enemies lose the will to fight",
        ],
        subtitles: [
            "A ridiculous tale of spreadsheets, dark magic, and accidental world domination",
            "When you wish for adventure but get a hostile takeover instead.",
            "One person's midlife crisis is another world's apocalypse.",
            "A story of courage, friendship, and weaponized bureaucracy.",
            "Not all heroes wear capes. Some wear business casual.",
            "The most powerful magic of all: a well-formatted spreadsheet.",
            "She came, she saw, she filed a complaint with the celestial authorities.",
            "In another world with my performance review.",
        ],
    },

    // ── MANUAL LABOR / ODD JOBS ──
    {
        name: "Manual Labor",
        jobs: [
            "Middle School Janitor",
            "Golf Ball Diver",
            "Snake Milker",
            "IKEA Furniture Assembly Instructor",
            "Professional Cuddler",
            "Dog Psychologist",
            "Yoga Instructor",
            "Window Washer (skyscraper division)",
        ],
        titleTemplates: [
            {
                template: "I Was a {job} and Now I'm the {role}",
                roles: ["World's Only S-Rank Janitor", "Dungeon Health Inspector", "Slime Rancher Supreme", "Vending Machine Hero", "God of Spreadsheets"],
            },
            {
                template: "I Was a {job} and Now I'm the Demon Lord's {role}",
                roles: ["Therapist", "Life Coach", "Interior Decorator", "Babysitter", "Wedding Planner"],
            },
            {
                template: "That Time I Got Fired as a {job} and Became the {role}",
                roles: ["Immortal King's Life Coach", "Dragon's Personal Shopper", "Potion Quality Control Tester", "World's Only S-Rank Janitor"],
            },
        ],
        cheatSkills: [
            "Printer Whisperer: All mechanical devices obey you out of sheer fear",
            "Inventory Management Pro: Carry literally everything, perfectly sorted, with search",
            "Power Nap Recovery: Fully heal by napping for exactly 12 seconds mid-battle",
            "Infinite Paperwork: Any form filled out magically enforces itself on the world",
            "Snake Charm: Command any serpentine creature, including dragons and wyrm-gods",
            "Furniture Assembly of Binding: Assemble IKEA furniture that becomes golems under your control",
            "Professional Cuddle: Hug an enemy so warmly they switch sides",
            "Deep Clean Exorcism: Mop away curses, hexes, and evil spirits with industrial solvent",
        ],
        subtitles: [
            "She just wanted PTO. Now she has to save the realm.",
            "The hero this world deserves... is currently on a coffee break.",
            "In a world of swords and sorcery, she brought a mop.",
            "Destiny called. She sent it to voicemail. Twice.",
            "The prophecy foretold a mighty warrior. It got a janitor.",
            "When you die and get isekai'd but still have student loans.",
            "Adventure awaits! (Pending managerial approval.)",
            "Not all heroes wear capes. Some wear coveralls.",
        ],
    },

    // ── WEIRD / SURREAL ──
    {
        name: "Weird",
        jobs: [
            "Professional Mourner",
            "Snake Milker",
            "Toothpaste Flavor Namer",
            "Fortune Cookie Writer",
            "Haunted House Scare Actor",
            "Medieval Times Knight Actor",
            "Competitive Hot Dog Eater",
            "Elevator Music Composer",
        ],
        titleTemplates: [
            {
                template: "I Was Reincarnated as a {role} After Working as a {job}",
                roles: ["Vending Machine", "Hot Spring", "Sentient Door", "Dungeon Trap (unionized)", "Farming Hoe of Destiny", "Vending Machine (again)", "The Concept of Tuesday"],
            },
            {
                template: "I Was a {job} and Now I'm the {role} of the {place}",
                roles: ["Accidental Prophet", "Reluctant Chosen One", "Supreme Overlord", "Vibe Curator", "Health & Safety Inspector"],
                places: ["Mushroom Federation", "Underground Mall", "Realm of Mild Inconvenience", "Eternal Abyss", "Crystal Kingdom"],
            },
            {
                template: "That Time I Got Fired as a {job} and Became the {role}",
                roles: ["Strongest Sage (entry-level position)", "Demon Queen's Secretary", "Lich King's HR Director", "Multiversal Health Inspector"],
            },
        ],
        cheatSkills: [
            "Tax Evasion Sanctuary: Become legally invisible to all authorities, divine or mortal",
            "Spreadsheet Necromancy: Raise the dead by entering their names into Google Sheets",
            "Zoom Call of the Void: Trap enemies in an endless virtual meeting with no host",
            "Wi-Fi Hotspot of Power: Allies in range get +50% stats, but you must stay still",
            "Email Forwarding: Redirect any attack to a random enemy CC'd on the thread",
            "CAPTCHA of Confusion: Enemies must prove they're not robots or be banished",
            "Clip Art Conjuration: Bring badly-drawn swords and shields into physical existence",
            "Auto-Save Scumming: Reload from the last checkpoint whenever things go wrong",
        ],
        subtitles: [
            "A ridiculous tale of spreadsheets, dark magic, and accidental world domination",
            "When you wish for adventure but get a hostile takeover instead.",
            "One person's midlife crisis is another world's apocalypse.",
            "The hero this world deserves... is currently questioning their life choices.",
            "Destiny called. She sent it to voicemail. Twice.",
            "The prophecy foretold a mighty warrior. It got... whatever this is.",
            "In another world with my existential crisis.",
            "A story of courage, friendship, and weaponized absurdity.",
        ],
    },
];

// ─── Utility ──────────────────────────────────────

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function pickN(arr, n) {
    return shuffle(arr).slice(0, n);
}

// ─── Generator ────────────────────────────────────

function generateProtagonist() {
    // Pick a theme first — everything flows from this
    const theme = pickRandom(themes);

    // Pick from within the theme
    const job = pickRandom(theme.jobs);
    const skill = pickRandom(theme.cheatSkills);
    const subtitle = pickRandom(theme.subtitles);

    // Pick a title template from this theme and fill it
    const titleData = pickRandom(theme.titleTemplates);
    const role = pickRandom(titleData.roles);
    const place = titleData.places ? pickRandom(titleData.places) : null;

    let title = titleData.template
        .replace("{job}", job)
        .replace("{role}", role);
    if (place) {
        title = title.replace("{place}", place);
    }

    // Global pools
    const name = pickRandom(fantasyNames);
    const party = pickN(companions, 3);

    return { name, job, skill, party, title, subtitle };
}

// ─── DOM Rendering ────────────────────────────────

function renderAll(data) {
    // Title
    const titleEl = document.getElementById("lnTitle");
    titleEl.innerHTML = data.title.replace(/\n/g, "<br>");

    // Subtitle
    document.getElementById("lnSubtitle").textContent = data.subtitle;

    // Protagonist card
    document.getElementById("fantasyName").textContent = data.name;
    document.getElementById("earthJob").textContent = data.job;
    document.getElementById("cheatSkill").textContent = data.skill;

    // Companions
    const grid = document.getElementById("companionsGrid");
    grid.innerHTML = data.party
        .map(
            (c) => `
        <div class="companion-card">
            <span class="companion-icon">${c.icon}</span>
            <div class="companion-info">
                <div class="companion-name">${c.name}</div>
                <div class="companion-desc">${c.desc}</div>
            </div>
        </div>`
        )
        .join("");
}

// ─── Transition Animation ─────────────────────────

function animateElements(selector, animClass, duration) {
    const els = document.querySelectorAll(selector);
    els.forEach((el) => {
        el.classList.add(animClass);
        el.addEventListener(
            "animationend",
            () => el.classList.remove(animClass),
            { once: true }
        );
    });
}

function getIsekai() {
    const button = document.getElementById("isekaiButton");
    const cover = document.getElementById("lnCover");

    // Prevent double-clicks during animation
    if (button.disabled) return;
    button.disabled = true;

    // Button sparkle + spin
    button.classList.add("sparkling");
    button.classList.add("spinning");
    button.addEventListener(
        "animationend",
        () => {
            button.classList.remove("sparkling", "spinning");
        },
        { once: true }
    );

    // Cover shrink
    cover.classList.add("rolling");

    // Fade out text elements
    const textEls = cover.querySelectorAll(
        "#lnTitle, #lnSubtitle, .stat-value, .companion-card"
    );
    textEls.forEach((el) => el.classList.add("fade-out"));

    // After fade-out, generate new data and reveal
    setTimeout(() => {
        const data = generateProtagonist();
        renderAll(data);

        // Remove rolling, add fresh reveal
        cover.classList.remove("rolling");
        cover.classList.add("fresh");
        cover.addEventListener(
            "animationend",
            () => cover.classList.remove("fresh"),
            { once: true }
        );

        // Fade in new text
        const newTextEls = cover.querySelectorAll(
            "#lnTitle, #lnSubtitle, .stat-value, .companion-card"
        );
        newTextEls.forEach((el) => {
            el.classList.remove("fade-out");
            el.classList.add("fade-in");
            el.addEventListener(
                "animationend",
                () => el.classList.remove("fade-in"),
                { once: true }
            );
        });

        button.disabled = false;
    }, 300);
}

// ─── Initial Load ─────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
    const data = generateProtagonist();
    renderAll(data);
});

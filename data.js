/* ==========================================================================
   MODE — Editorial Content Data
   All homepage modules and the article template read from this file.
   ========================================================================== */

const MODE_ARTICLES = [
  {
    id: 1,
    slug: "paris-fashion-week-highlights",
    category: "Runway",
    title: "Paris Fashion Week: The Collections That Defined the Season",
    excerpt: "From the Tuileries to the Palais Garnier, the Autumn/Winter shows made a quiet argument for craft over spectacle.",
    date: "July 18, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop",
    featured: true,
    body: [
      "There is a particular hush that falls over Paris in the last week of a collections season — a city so accustomed to spectacle that it has started, instead, to reward restraint. This season's shows were staged in fewer tents and more houses: raw ateliers, disused train halls, private courtyards where the audience sat close enough to hear the fabric move.",
      "PULLQUOTE::The loudest idea on the Paris runways this season was silence — clothes engineered to be heard through their construction, not their noise.",
      "Tailoring returned as the organizing principle of the week. Houses that built their reputations on decoration instead sent out narrow shoulders, single-button closures, and trousers cut with the kind of precision that only shows itself in motion. Where embellishment appeared, it was structural — a seam exposed rather than hidden, a lining used as the outer layer.",
      "Colour told its own story. Editors compared notes between shows and kept landing on the same three tones: a bone white, a near-black ink, and one recurring, unmistakable red — worn as a single coat, a lining flash, or a lone accessory against total monochrome. It read less like coordination between houses and more like a shared instinct for what the season required.",
      "Backstage, the conversation among stylists was less about the next viral moment and more about longevity — pieces built to be photographed in five years, not five minutes. That, more than any single show, may be the real headline of the week: an industry recalibrating what 'newness' is worth.",
      "By the closing show, the argument had assembled itself without anyone stating it outright. Fashion week did not need a manifesto this season. The clothes were the position."
    ],
  },
  {
    id: 2,
    slug: "the-return-of-quiet-luxury",
    category: "Trend Report",
    title: "The Return of Quiet Luxury: Why Fashion Is Whispering Again",
    excerpt: "No logos, no noise. The industry's most influential wardrobes are being built on fabric, fit, and restraint.",
    date: "July 14, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop",
    featured: true,
    body: [
      "Quiet luxury was never really about being quiet. It was about being sure — sure enough in the cut of a coat or the weight of a cashmere knit that the wearer never needed a logo to do the talking. That confidence is what has made the aesthetic feel less like a trend cycle and more like a correction.",
      "PULLQUOTE::Quiet luxury isn't the absence of style. It's style with nothing left to prove.",
      "The look itself is deceptively simple to describe and notoriously difficult to execute: a camel coat in the right wool, trousers that break exactly once over the shoe, a shirt collar that sits without a wrinkle. None of it announces its price. All of it depends on it.",
      "What has changed this season is who's buying into the idea. It is no longer the preserve of old-money dressing or a single generation's taste — it has become a kind of shared vocabulary across red carpets, boardrooms, and street style galleries alike, precisely because it photographs as timeless rather than trend-bound.",
      "Retailers have taken notice. Buying teams report a measurable shift toward fewer, better pieces — a single well-made blazer replacing three fast-fashion equivalents. It is a slower, more expensive way to dress, and increasingly, an aspirational one.",
      "The irony, of course, is that quiet luxury has become one of the loudest conversations in fashion. But perhaps that is exactly the point: the clothes stay quiet so the craftsmanship can speak instead."
    ],
  },
  {
    id: 3,
    slug: "inside-the-ateliers-a-designer-spotlight",
    category: "Designer Spotlight",
    title: "Inside the Ateliers: What a Century of Haute Couture Actually Takes",
    excerpt: "Behind every couture gown are hundreds of hours of hand embroidery, draping, and fitting most audiences never see.",
    date: "July 10, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=2000&auto=format&fit=crop",
    featured: true,
    body: [
      "Haute couture is a legally protected term in France, and for good reason: to earn it, a house must maintain its own atelier, employ a minimum number of full-time staff, and present a collection of made-to-measure designs twice a year to the Chambre Syndicale de la Haute Couture. It is one of the last corners of fashion still governed by hand skill rather than production speed.",
      "A single embroidered evening gown can pass through the hands of a dozen specialists — a draper, a hand-embroiderer trained for years in techniques like Lunéville hook-work, a corsetiere, a pleater — before a single fitting takes place. Some pieces take upward of a thousand hours to complete.",
      "PULLQUOTE::In an industry built on speed, couture is the one place where a thousand hours of hand work is still considered reasonable.",
      "That scale of labour is precisely why couture rarely sells in the way ready-to-wear does. Most houses that maintain a couture line do so at a loss, treating it instead as a laboratory — a place to test techniques, silhouettes, and fabrications that eventually filter down into the more commercial ready-to-wear and accessories lines that actually sustain the business.",
      "The ateliers themselves are stratified by specialty: the flou workshop handles draped, fluid garments, while the tailleur workshop builds structured pieces from the inside out, sometimes with dozens of interior layers invisible in the finished silhouette. Apprentices can spend a decade before being trusted with couture-level embroidery.",
      "It is this infrastructure of trained hands — not any single designer's name — that ultimately defines what couture is. The houses that continue to invest in it aren't just producing clothing; they're maintaining a set of techniques that would otherwise disappear from the industry entirely."
    ],
  },
  {
    id: 4,
    slug: "evening-gowns-and-red-carpet-glamour",
    category: "Red Carpet",
    title: "The Anatomy of a Red Carpet Gown: What Makes an Evening Look Work",
    excerpt: "Structure, silhouette, and the seconds-long walk they're really designed for — inside the making of a statement gown.",
    date: "July 6, 2026",
    readTime: "6 min read",
    image: "./gown.jpg",
    heroImage:"./gown.jpg",
    featured: false,
    body: [
      "A red carpet gown lives a strange double life. It must survive a car ride, a flight of stairs, and hours of standing, yet it is ultimately judged on a handful of still photographs taken at a single, static moment. Designing for that paradox is its own discipline.",
      "Structure does the work most viewers never notice. Internal boning, weighted hems, and built-in corsetry keep a gown falling correctly whether its wearer is seated, walking, or turning for photographers. The most photographed gowns are rarely the most comfortable — the two goals are often in direct tension.",
      "PULLQUOTE::A red carpet gown is engineered for a single photograph, then never worn quite the same way again.",
      "Colour and silhouette choices tend to follow the room, not just the individual: designers and stylists study the venue, the lighting rig, and even the carpet colour itself before finalising a look, since a shade that reads as ivory under studio light can wash out entirely under a stage's cooler tones.",
      "The accessory choices matter as much as the gown. A single striking earring or a sculptural clutch can anchor an otherwise minimal silhouette, giving photographers a focal point beyond the dress itself — often the detail that ends up defining the look in the next morning's coverage.",
      "What separates a forgettable gown from an iconic one usually isn't complexity. It's a single clear idea — a colour, a neckline, a shape — executed with total conviction, so that it reads instantly even in a thumbnail-sized photograph."
    ],
  },
  {
    id: 5,
    slug: "tailored-suits-the-new-power-dressing",
    category: "Tailoring",
    title: "Tailored Suits: Power Dressing for a Different Kind of Room",
    excerpt: "The suit is being reclaimed — cut closer, styled looser, and worn by a far wider range of people than the boardroom ever imagined.",
    date: "July 2, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2000&auto=format&fit=crop",
    featured: false,
    body: [
      "The suit has always been a costume for authority, but the shape of that authority keeps changing, and so does the cut. This season's tailoring favours a closer shoulder, a shorter jacket length, and trousers that taper rather than pool — a silhouette built for movement rather than posture alone.",
      "PULLQUOTE::A well-cut suit no longer asks permission to be in the room. It simply changes what the room assumes about who belongs there.",
      "Fabric choice has shifted the mood as much as cut. Heavier flannel and structured wool are being replaced, at least for part of the year, with lighter crepe and fluid tropical wools that drape rather than stand — suits that photograph as sharp but move as soft.",
      "Styling has done the rest of the work. The suit is now worn without a shirt beneath the jacket as often as with one, paired with sneakers as readily as with heels, and increasingly styled as separates rather than a matched set — a blazer doing double duty over jeans on one day and the full look on the next.",
      "What hasn't changed is the psychology. A well-tailored jacket still does something to posture that no other garment quite replicates, which is precisely why it keeps returning to the runway season after season, regardless of what else is trending around it."
    ],
  },
  {
    id: 6,
    slug: "luxury-streetwear-crossover",
    category: "Streetwear",
    title: "Luxury Streetwear: How the Runway and the Street Finally Merged",
    excerpt: "Sneakers under couture, hoodies under tailoring — the line between high fashion and street style has all but disappeared.",
    date: "June 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=2000&auto=format&fit=crop",
    featured: false,
    body: [
      "For decades, luxury fashion and streetwear developed in near-total isolation from each other — one built on the atelier, the other on the skate park and the sneaker line. That separation is now effectively gone, and the runway shows are the clearest evidence.",
      "Houses that once treated sportswear fabrics as beneath them are now building entire collections around technical nylon, fleece, and rubberised trims, while streetwear labels have absorbed couture-level construction techniques — bonded seams, hand-finished embroidery — into hoodies and cargo pants.",
      "PULLQUOTE::The most interesting tailoring on the runway this year was hiding inside a hooded sweatshirt.",
      "Collaboration has accelerated the blur. Limited releases pairing a heritage fashion house with a sneaker brand routinely sell out within minutes, and the resale market for those pieces now rivals that of couture gowns — a strange but telling sign of where cultural value has migrated.",
      "What's driven the shift more than anything else is a generation of shoppers who never accepted the old hierarchy in the first place. To them, a rare sneaker and a hand-tailored jacket aren't opposites; they're simply two forms of the same currency — scarcity, craft, and cultural relevance.",
      "The result is a wardrobe logic that would have been unthinkable a generation ago: a tailored overcoat worn over a graphic hoodie, finished with archival sneakers, photographed for the same magazines that once covered couture exclusively."
    ],
  },
  {
    id: 7,
    slug: "sustainable-luxury-fashion",
    category: "Sustainability",
    title: "Sustainable Luxury: Can Fashion's Slowest Corner Actually Change the Industry?",
    excerpt: "From regenerative fibers to repair ateliers, luxury houses are testing whether sustainability and exclusivity can coexist.",
    date: "June 24, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2000&auto=format&fit=crop",
    featured: false,
    body: [
      "Luxury fashion has a peculiar advantage in the sustainability conversation: its business model was never built on disposability in the first place. A well-made coat is designed to outlast its owner, which puts high-end houses in a position fast fashion simply cannot occupy.",
      "That advantage is now being deliberately expanded. Several major houses have introduced in-house repair and restoration services, encouraging clients to mend and re-tailor decades-old pieces rather than replace them — reframing longevity itself as a luxury feature rather than a compromise.",
      "PULLQUOTE::The most radical thing a luxury house can do for the planet is convince a customer to keep wearing what they already own.",
      "On the materials side, regenerative wool, traceable cashmere, and lab-grown alternatives to exotic leathers have moved from experimental capsule lines into mainline collections. Traceability, once a niche concern, is increasingly a selling point printed directly onto the garment tag.",
      "The resale market has become an unlikely ally. Certified pre-owned programs run directly by the houses themselves now let a heritage handbag or coat re-enter circulation with full authentication, extending its life while preserving — and in some cases increasing — its resale value.",
      "None of this makes luxury fashion sustainable in an absolute sense; the industry still consumes enormous resources. But the direction of travel is real, and increasingly, it's being driven by clients who now ask about a garment's afterlife as readily as they ask about its cut."
    ],
  },
  {
    id: 8,
    slug: "iconic-accessories-through-the-decades",
    category: "Accessories",
    title: "Iconic Accessories: The Objects That Outlasted Their Decades",
    excerpt: "A handbag, a pair of sunglasses, a single strand of pearls — how a handful of accessories became permanent fixtures of fashion history.",
    date: "June 20, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2000&auto=format&fit=crop",
    featured: false,
    body: [
      "Trends move in seasons; true icons move in decades. What separates an accessory that fades from one that becomes permanent is rarely novelty — it's almost always a kind of structural clarity, a shape so resolved that it doesn't need updating to stay relevant.",
      "The structured top-handle handbag is the clearest example. Versions of the silhouette have persisted across nearly a century of fashion, largely unchanged in proportion, because the shape itself solved a problem — balance, capacity, silhouette against the body — rather than chasing a passing look.",
      "PULLQUOTE::An accessory becomes iconic the moment it stops needing a trend to justify its existence.",
      "Sunglasses tell a similar story. A handful of frame shapes — the oversized round lens, the aviator, the cat-eye — keep returning not because fashion has run out of ideas, but because they solved the assignment so completely the first time that reinvention would only weaken them.",
      "Jewellery operates by a different logic entirely: permanence through restraint. A single strand of pearls or a plain gold cuff persists precisely because it refuses to date itself, offering the wearer a constant against an otherwise fast-moving wardrobe.",
      "The lesson for anyone building a personal accessory collection is the same one the houses learned decades ago: buy the shape that solves a problem, not the one that simply matches this season's palette."
    ],
  },
  {
    id: 9,
    slug: "inside-the-world-of-haute-couture",
    category: "Haute Couture",
    title: "Inside the World of Haute Couture: A Season on the Calendar",
    excerpt: "Twice a year, a handful of houses stage the most labour-intensive shows in fashion. Here's what actually happens between the invitations and the applause.",
    date: "June 16, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=2000&auto=format&fit=crop",
    featured: false,
    body: [
      "The couture calendar runs on a rhythm most of the industry has abandoned: two collections a year, each built almost entirely by hand, for a client list small enough to be counted in the low hundreds worldwide. It is, by any modern business logic, an inefficient way to make clothing — which is exactly why it still exists.",
      "Preparation begins months before a single guest is seated. Fabric is sourced and sometimes custom-woven, embroidery samples are approved swatch by swatch, and toiles — rough fitting versions of each garment — are constructed, fitted, unpicked, and rebuilt, occasionally a dozen times, before a final fabric is ever cut.",
      "PULLQUOTE::A couture show lasts twenty minutes. The work behind it is measured in months, not minutes.",
      "Clients themselves are fitted individually, sometimes across three or more appointments, with adjustments made to the muslin toile before the final garment is even assembled in its intended fabric. This is the fundamental difference between couture and ready-to-wear: nothing is made until it fits one specific body.",
      "Backstage on show day, the atmosphere is closer to a laboratory unveiling than a party — dressers who have fitted each fitting model personally, embroiderers checking their own work under the harsh backstage light one last time, house directors counting down the walk order by memory.",
      "When the lights come up and the applause starts, it lasts, at most, a few minutes. The clothes, and the hundreds of hours inside them, are what remain long after the room empties."
    ],
  },
  {
    id: 10,
    slug: "runway-to-ready-to-wear",
    category: "Ready-to-Wear",
    title: "Runway to Ready-to-Wear: How a Look Actually Reaches Your Closet",
    excerpt: "The gap between a spectacular runway moment and the version that ends up in stores is wider — and more strategic — than most shoppers assume.",
    date: "June 12, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=1600&auto=format&fit=crop",
    heroImage: "https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=2000&auto=format&fit=crop",
    featured: false,
    body: [
      "A runway show is, in part, a piece of theatre — designed to generate a reaction, a headline, a still image that travels. The version of that look that actually reaches a store rack months later has usually been through a quiet, deliberate process of translation.",
      "Commercial teams sit in on the same shows as editors, but they're watching for something different: which silhouettes can be produced at scale, which fabrics can be sourced in the necessary volume, and which of the season's boldest ideas can be softened just enough to sell without losing what made them notable in the first place.",
      "PULLQUOTE::What you see on the runway is the argument. What reaches the store is the translation of that argument into something a wider audience can actually wear.",
      "Colour is often the first casualty of that translation. A runway palette built for stage lighting and photography frequently narrows considerably by the time it reaches production, in favour of tones buyers have shown they will reliably purchase.",
      "Construction changes too, though less visibly. Hand-finished details from the show sample are frequently replaced with machine equivalents that approximate the look at a fraction of the labour cost — a necessary compromise for anything made in commercial quantities rather than as a single sample.",
      "None of this makes ready-to-wear a lesser version of the runway. It's simply a different discipline — one measured not in spectacle, but in how faithfully an idea survives contact with a much larger, much more practical audience."
    ],
  },
];

function modeGetArticleBySlug(slug) {
  if (!typeof MODE_ARTICLES !== "undefined" && !Array.isArray(MODE_ARTICLES)) return null;
  return MODE_ARTICLES.find((a) => a.slug === slug) || null;
}

function modeGetArticleById(id) {
  if (!typeof MODE_ARTICLES !== "undefined" && !Array.isArray(MODE_ARTICLES)) return null;
  return MODE_ARTICLES.find((a) => a.id === Number(id)) || null;
}

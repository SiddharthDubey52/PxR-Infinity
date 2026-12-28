/**
 * Extra H2 sections and FAQs added below a page's existing content (Dec 2026 push), keyed by page path.
 * Rendered by components/sections/ExtraSections.tsx; FAQs are appended to the page's own list, so the
 * visible FAQ and the FAQPage JSON-LD always match.
 *
 * Rules: the ₹10,000 line appears only through MEME_PRICE_* and never beside a page, post or reach count.
 * `examples` are public campaigns by other brands: own words, source link, and an automatic
 * "not PXR Infinity's work" label.
 */
import type { Faq } from './services'

export type ExtraSection = {
  id: string
  eyebrow?: string
  title: string
  paragraphs?: string[]
  /** H3 + text (supports [links](/path)) */
  blocks?: { title: string; text: string }[]
  list?: string[]
  examples?: { name: string; text: string; source: string }[]
  table?: { caption: string; head: string[]; rows: string[][] }
}

const HUB = '/services/brand-campaigns'

export const extraSections: Record<string, ExtraSection[]> = {
  // /services/brand-campaigns: its extra sections were merged into the page itself (lib/data/services.ts).

  '/pr-for-startups-and-d2c-brands': [
    {
      id: 'what-is-d2c-marketing',
      eyebrow: 'Meaning',
      title: 'What is D2C marketing?',
      paragraphs: [
        'D2C (direct-to-consumer) marketing is how a brand that sells through its own website or app, instead of mainly through shops, finds and keeps customers. It combines awareness work such as creators, memes and PR with performance ads, email or WhatsApp, and repeat-purchase offers, all measured against the brand’s own customer data.',
        'That last part is what separates it from ordinary retail marketing. A D2C marketing company can see who bought, what they saw first and whether they came back. We cover the awareness half, as one part of our work as a [brand campaign agency](/services/brand-campaigns), and share dates and links with whoever runs your ads.',
      ],
    },
    {
      id: 'd2c-marketing-examples',
      eyebrow: 'Examples',
      title: 'D2C marketing examples in India',
      examples: [
        { name: 'Mamaearth', text: 'Worked with about 500 “mom bloggers” to reach parents who care about ingredients. The lesson: many small, trusted voices can do what one big face can’t.', source: 'https://www.afaqs.com/news/mktg/as-a-digital-first-brand-tv-is-an-important-part-of-our-strategy-sambit-dash-mamaearth' },
        { name: 'SUGAR Cosmetics', text: 'Used social media mainly to teach make-up, with many creators reviewing its products, instead of flooding followers with offers.', source: 'https://inc42.com/features/how-sugar-cosmetics-leveraged-social-media-influencers-for-d2c-play/' },
        { name: 'The Whole Truth', text: 'Uses humour to call out misleading food labels and health claims. A clear opinion gave a small food brand something to say every week.', source: 'https://www.socialsamosa.com/social-media-strategy/the-whole-truth-foods-social-media-playbook-humour-no-bs-marketing-8739051' },
        { name: 'boAt', text: 'Followed young buyers into music and cricket and gave its customers a name of their own, “boAtheads”. Belonging became part of the product.', source: 'https://indiantelevision.com/mam/boats-marketing-strategy-is-to-move-where-the-millennial-moves/' },
      ],
    },
  ],

  '/services/influencer-marketing': [
    {
      id: 'for-business-sizes',
      eyebrow: 'By business size',
      title: 'Influencer marketing for brands, startups and small businesses',
      blocks: [
        { title: 'For established brands', text: 'The risk for a known brand is sameness: twenty creators reading one script. We split the message instead, so each creator takes one angle, and we check for recent work with your competitors. Usage rights are agreed at the start, because the best creator videos usually end up in your ads. Larger programmes often run beside a [brand campaign](/services/brand-campaigns) with memes and an X trend.' },
        { title: 'For startups', text: 'A startup needs to explain itself before it can persuade. We look for creators who are good at “here’s what this does and why I use it”, and launch them in one cluster so the name is seen several times in a week. What people ask in the comments is free research, and we pass it on to your product team.' },
        { title: 'For small businesses', text: 'Go local and go small. A handful of nano creators in your city, invited to try the product or visit the shop, usually teaches you more than one large paid post. Barter can work at this size if the product is worth having. Keep the ask simple: one reel, one honest opinion, one link or address.' },
      ],
    },
    {
      id: 'campaign-management-steps',
      eyebrow: 'Step by step',
      title: 'Influencer campaign management, step by step',
      paragraphs: ['This is how we run a campaign from first call to final report. The template, the examples and the agency-or-platform question are in our [influencer campaign guide](/blog/influencer-campaign-guide-india).'],
      list: [
        '**Goal and measure.** One goal, and one number that will tell us if it worked.',
        '**Shortlist.** Creators checked for audience, language, comments and recent brand posts.',
        '**Brief.** The message, the must-say points, the things to avoid and the disclosure label.',
        '**Agreement.** Deliverables, dates, usage rights and revisions, in writing.',
        '**Drafts.** Reviewed for accuracy and tone, without rewriting the creator’s voice.',
        '**Posting.** Scheduled so posts support each other, with someone watching the comments.',
        '**Report.** Results creator by creator, plus who to work with again.',
      ],
    },
    {
      id: 'cities',
      eyebrow: 'Where we work',
      title: 'Clients in Mumbai, Delhi NCR and across India',
      paragraphs: [
        'We run creator campaigns for brands in Mumbai, Delhi NCR and the rest of the country. Planning happens over calls and WhatsApp, so your city changes the creator list, not the service. A café in Gurugram needs people who eat out nearby. A beauty brand in Mumbai may want creators in Lucknow and Indore, because that is where its orders come from.',
        'Tell us where your customers live and which language they use. We shortlist by audience city, not by the creator’s address, and plan product delivery before anyone promises a posting date.',
      ],
    },
  ],

  '/services/social-media-management': [
    {
      id: 'instagram-agency-for-brands',
      eyebrow: 'Instagram',
      title: 'Instagram marketing agency for brands',
      paragraphs: [
        'For a brand, Instagram has three jobs: be found, be liked and be checked before a purchase. The grid answers the third. Reels and collaborations do the first. Stories, replies and a bit of humour do the second. Most brand accounts put all their effort into the grid and wonder why growth is flat.',
        'We plan the month around all three, then agree with you which one matters most right now. When an account needs a bigger push than its own followers can give, it becomes part of a wider plan with our [brand campaign agency](/services/brand-campaigns) team.',
      ],
    },
    {
      id: 'reels-marketing',
      eyebrow: 'Reels',
      title: 'Reels marketing agency for brands',
      paragraphs: [
        'A brand reel fails when it starts with a logo. We open on a situation, a question or an odd image, and let the product arrive when it makes sense. Our reels marketing strategy is built on repeatable series, because a format people recognise by the third episode is worth more than ten unrelated ideas.',
        'In practice that means two or three running formats, filmed in batches, with space for a trending audio when it truly fits. Each month we keep the format that earned saves and shares and replace the weakest. Our guide to [reels strategy for brands](/blog/reels-strategy-for-brands-india) shows how to set one up.',
      ],
    },
    {
      id: 'campaign-ideas',
      eyebrow: 'Ideas',
      title: 'Social media campaign ideas',
      paragraphs: ['Eight ideas that suit most Indian brands. For where each fits in a larger plan, see [types of brand awareness campaigns](/blog/types-of-brand-awareness-campaigns) and our list of ways to [increase brand awareness](/blog/how-to-increase-brand-awareness).'],
      list: [
        '**Reply week.** Answer customer comments with short videos for seven days.',
        '**One product, seven people.** A week of creators using the same item in different lives.',
        '**Ask me what’s inside.** Open the factory, kitchen or warehouse and take questions.',
        '**Regional takeover.** One language or state leads your stories for a weekend.',
        '**The honest review wall.** Share real reviews, including a funny bad one, with permission.',
        '**Finish the sentence.** Start a line your customers can complete, and post the best ones.',
        '**Festival countdown.** One small, useful post a day before a festival.',
        '**Behind the launch.** Show what went wrong as well as what went right.',
      ],
    },
    {
      id: 'cities',
      eyebrow: 'Where we work',
      title: 'Clients in Mumbai, Delhi NCR and across India',
      paragraphs: [
        'We manage accounts for brands and public figures in Mumbai, Delhi NCR and across India. Calendars, approvals and reports are shared online, which suits teams that are rarely in one room anyway. Your staff can film everyday clips on a phone, and we plan, edit, post and reply.',
        'The city still shapes the content. Monsoon posts make sense in Mumbai weeks before they do in Delhi, and a Delhi winter joke means little in Chennai. We keep a local calendar for the places you sell in, with Hindi, English or a regional language as needed.',
      ],
    },
  ],

  '/services/brand-launch-campaigns': [
    {
      id: 'teaser-campaigns',
      eyebrow: 'Teasers',
      title: 'Teaser campaigns before launch',
      paragraphs: [
        'A teaser campaign shows people that something is coming without saying exactly what. It gives launch day an audience that is already curious. It works for products with a surprise in them, such as a new category, a famous collaborator or a big design change. It works badly when there’s nothing to reveal, because people feel tricked.',
        'Start one to three weeks ahead, and release a little more each time. OnePlus did this well with its first phone in India: [a teaser campaign and a forum contest for the earliest invites](https://www.gsmarena.com/oneplus_one_india_launch_teaser_campaign_starts-news-10280.php) made waiting part of the story. That is a public example, not our work. Our guide to [launching and promoting a brand in India](/blog/how-to-launch-and-promote-a-brand-in-india) covers the weeks before and after.',
      ],
      list: [
        '**The cropped photo.** Show one detail a day until someone guesses it.',
        '**The wrong answer.** Let creators guess what the product is, badly and seriously.',
        '**The unexplained object.** Place something from the launch in public and film reactions.',
        '**The waitlist clue.** People who sign up get the next hint an hour early.',
      ],
    },
  ],

  '/services/meme-marketing': [
    {
      id: 'viral-marketing-planning',
      eyebrow: 'Viral marketing',
      title: 'Viral marketing agency in India: how we plan for virality (without promising it)',
      paragraphs: [
        'We work with brands across India, and many first messages ask for the same thing: make it go viral. No one can promise that. Viral campaigns look like luck from outside, but there are parts of them you can plan, and those are the parts we work on.',
        'For public Indian cases and what they have in common, see our [brand campaign examples](/blog/brand-campaign-examples-india). If memes are only one part of what you need, start with our [brand campaign agency](/services/brand-campaigns) page.',
      ],
      list: [
        '**A reason to send it.** People share what says something about them or their friend. If we can’t finish the sentence “send this to the friend who…”, the idea isn’t ready.',
        '**Several attempts.** Five different ideas beat one expensive one, because nobody knows in advance which will travel.',
        '**The right first audience.** We place it where the joke is already understood, then widen.',
        '**Room to copy.** Templates and lines others can reuse go further than finished videos.',
        '**A second day.** When something catches, the follow-up is ready before the internet moves on.',
      ],
    },
    {
      id: 'meme-ideas-by-industry',
      eyebrow: 'Ideas',
      title: 'Meme marketing ideas for brands',
      paragraphs: ['Ten starting points, one per industry. Each is about the customer, not the product. Our guide to [meme marketing for brands](/blog/meme-marketing-for-brands-india) has more, with safety rules.'],
      list: [
        '**Food delivery:** “I’ll just order for myself”, and then the whole family appears.',
        '**Fintech:** the salary message and the rent message, thirty seconds apart.',
        '**Skincare:** night routine on day one versus day nine.',
        '**EdTech:** the group study that became a chai meeting.',
        '**Travel:** the trip that has lived in a WhatsApp group since 2019.',
        '**Fashion:** “what will you wear?” asked six weeks before the wedding.',
        '**Home and appliances:** the one plug point everyone in the house fights for.',
        '**Fitness:** the January gym crowd, seen by someone who goes in March.',
        '**Pet care:** the dog who hears a packet open from three rooms away.',
        '**B2B software:** the file named final_final_v7.',
      ],
    },
  ],

  '/services/meme-marketing/moment-marketing': [
    {
      id: 'on-the-day',
      eyebrow: 'Timeline',
      title: 'How our moment marketing team works on the day',
      paragraphs: ['Hours vary with the moment and your approvals. The order doesn’t.'],
      table: {
        caption: 'From trend spotted to post live',
        head: ['Stage', 'What happens', 'Who decides'],
        rows: [
          ['Spot', 'A clip, phrase or event starts climbing on X or Instagram', 'Our team'],
          ['Check', 'Is it safe, is it fresh, and does the brand have a reason to join?', 'Our team, using your no-go list'],
          ['Write', 'Two or three lines and a rough visual', 'Writer and designer'],
          ['Approve', 'Sent to your named approver on WhatsApp', 'You'],
          ['Post', 'Live on your handle; the strongest goes to chosen pages', 'Our team'],
          ['Watch', 'Replies answered, and the post pulled if the mood changes', 'Both'],
        ],
      },
    },
    {
      id: 'examples-india',
      eyebrow: 'Examples',
      title: 'Moment marketing examples in India',
      examples: [
        { name: 'Amul', text: 'Has commented on the week’s news with a pun and a cartoon for decades. Nobody explains the format any more, and that’s the point of consistency.', source: 'https://en.wikipedia.org/wiki/Amul_girl' },
        { name: 'Zomato and Blinkit', text: 'Put up neighbouring billboards that split a famous film line between milk and kheer in January 2023, and other brands soon joined in.', source: 'https://www.storyboard18.com/quantum-brief/a-zomato-and-blinkit-collaboration-on-billboards-doodh-mangoge-4658.htm' },
        { name: 'Mother Dairy', text: 'Joined that same billboard joke with its own milk variants, a neat case of a brand with a real right to be there.', source: 'https://www.businesstoday.in/visualstories/corporates/kashmir-mangoge-kashmir-trip-dedenge-brands-go-bananas-over-zomato-blinkit-ad-17223-05-01-2023' },
        { name: 'Swiggy', text: 'Marked the Chandrayaan-3 landing with a delivery pun, a one-line post that needed no product shot.', source: 'https://www.editorji.com/business-news/chandrayaan-3-from-amul-to-zomato-here-s-how-brands-are-leveraging-on-the-lunar-mission-s-success-1692889612089' },
        { name: 'Netflix India', text: 'Was among the brands that picked up the “pawri ho rahi hai” clip in February 2021, while it was still climbing.', source: 'https://scroll.in/video/986995' },
        { name: 'State Bank of India', text: 'Used the same “pawri” line to mention offers on its banking app. A serious brand can play, if the link to the product is real.', source: 'https://scroll.in/video/986995' },
      ],
    },
    {
      id: 'strategy',
      eyebrow: 'Strategy',
      title: 'Moment marketing strategy',
      paragraphs: [
        'A strategy here is mostly a set of decisions made early. Decide which moments belong to you: a tea brand owns rain and cricket, a payments app owns salary day. Split them into dates you can prepare for and surprises you’ll judge on the day. Then set a limit, because a brand that appears in every trend stops being noticed in any.',
        'Measure the format over a quarter and not post by post. Look at shares, new followers and whether people start tagging you when something happens. That last one is the real prize. For moments that deserve a full push with creators and an X trend, see our [brand campaign agency](/services/brand-campaigns) page.',
      ],
    },
  ],

  '/services/x-twitter-trends': [
    {
      id: 'famous-hashtag-campaigns',
      eyebrow: 'Examples',
      title: 'Famous hashtag campaigns, and what made them trend',
      paragraphs: [
        'The hashtags people remember share three traits. They are a sentence you could say aloud, like #ShareTheLoad. They ask for something small, like #TouchThePickle. And they arrive with a film, an event or an argument worth talking about, so the tag has a reason to exist.',
        'We describe eight public Indian examples, along with ideas and a way to write your own line, in our [hashtag campaign plan](/blog/hashtag-campaign-planning-template#famous-hashtag-campaigns-in-india).',
      ],
    },
  ],

  '/services/celebrity-pr': [
    {
      id: 'endorsements-for-brands',
      eyebrow: 'For brands',
      title: 'Is your brand working with a celebrity?',
      paragraphs: [
        'A signed face is only the start; the announcement still has to be noticed. We amplify endorsements online through meme pages, creators, X trends and PR. For how deals work, what drives fees and the disclosure rules, read our guide to [celebrity endorsement in India](/blog/celebrity-endorsement-india).',
      ],
    },
  ],

  '/services/pr-media-coverage': [
    {
      id: 'pr-campaigns',
      eyebrow: 'PR campaigns',
      title: 'Planning a PR campaign, not just an article',
      paragraphs: [
        'A PR campaign is a series of stories with one purpose, such as a launch, a comeback or a cause, and not a single placement. We plan the angles in order, so each piece of coverage gives the next editor a reason to say yes. Our [PR campaign guide](/blog/pr-campaign-guide) explains the types, with ideas and Indian examples.',
        'When the story belongs to a brand and needs memes, creators and a trend around it, it becomes a job for our [brand campaign agency](/services/brand-campaigns) team.',
      ],
    },
  ],

  '/services/youtube-promotion': [
    {
      id: 'brands-on-youtube',
      eyebrow: 'For brands',
      title: 'Promoting a brand video as part of a campaign',
      paragraphs: [
        'A brand film on YouTube needs an audience on day one. We cut it into short clips for meme pages and creators that lead people back to the full video. If the film belongs to a bigger push, our [brand campaign agency](/services/brand-campaigns) team plans the trend and PR around the same date.',
      ],
    },
  ],
}

/** Added after each page's existing FAQs. */
export const extraFaqs: Record<string, Faq[]> = {
  // /services/brand-campaigns: FAQs merged into the page's own list.
  '/pr-for-startups-and-d2c-brands': [
    { q: 'Do you work with early-stage startups?', a: 'Yes, including before launch. At that stage we suggest one focused test, usually memes or a small group of creators, so you learn how people react to the idea before spending more.' },
    { q: 'What does a D2C marketing agency in India do?', a: 'It helps a brand that sells directly to customers get known and bought, through creators, content, PR, ads and retention. Some cover everything; we cover the awareness side and work alongside your performance team.' },
  ],
  '/services/influencer-marketing': [
    { q: 'Do you write the influencer campaign brief?', a: 'Yes. We write it from your goals and product facts, you approve it, and creators get one clear page with the message, the must-say points, the dates and the disclosure label.', cta: { label: 'See the brief template', href: '/blog/influencer-campaign-brief-template' } },
    { q: 'Do you manage creators the way a talent agency does?', a: 'No. Creator management agencies represent creators and find them deals. We work for the brand: we choose the creators, brief them and report back to you.' },
  ],
  '/services/youtube-promotion': [
    { q: 'Are you a marketing agency for YouTube channels?', a: 'Yes, for the promotion side. We bring viewers from meme pages, creators, X and Shorts, and review titles, thumbnails and openings. If you want someone to run the channel day to day, that is part of our social media management service.', cta: { label: 'See: social media management', href: '/services/social-media-management' } },
  ],
  '/services/music-album-promotion': [
    { q: 'Are you a marketing agency for music?', a: 'Yes. We promote songs, albums and artists through creators, meme pages, X trends, entertainment pages and media features. If a brand is launching with a song or an anthem, our brand campaigns team plans both together.', cta: { label: 'See: brand campaigns', href: HUB } },
  ],
}

/**
 * SERVICES — every /services/[slug] page is generated from this list.
 * To add a service: copy one object, change the slug + copy. Done.
 * `icon` must be a key from components/ui/Icon.tsx.
 * `mainKeyword` is for planning only (one main keyword per page — never reuse one).
 * `updatedAt` feeds the sitemap's lastModified — change it when the content really changes.
 */

import { trendTableFull } from './trends'
import { whyChooseServiceSection } from './why-choose'
import { campaignsStartFrom, promotedTitles, regionalLanguages } from './promoted'
import { MEME_PRICE_LINE, MEME_PRICE_PLAIN } from './pricing'
import { brandBlockService } from './brand-block'

export type Faq = { q: string; a: string; cta?: { label: string; href: string } }

/**
 * Extra long-form block on a service page (hub pages such as Bigg Boss PR and X Trends).
 * Any mix of paragraphs, cards (optionally linked) and a table. A table with no rows is hidden.
 */
export type ServiceSection = {
  id: string
  eyebrow?: string
  title: string
  paragraphs?: string[]
  items?: { title: string; desc: string; href?: string; label?: string }[]
  table?: { caption: string; head: string[]; rows: string[][] }
  /** H3 + text blocks (support [links](/path)) */
  blocks?: { title: string; text: string }[]
  /** Checklist (supports [links](/path)) */
  list?: string[]
  note?: string
}

/**
 * Optional block order for one service page. Without it a page uses the default order in
 * app/services/[slug]/page.tsx. `section:<id>` places one long-form section; `sections` places the rest.
 */
export type ServiceBlock =
  | 'quick' | 'intro' | 'deliverables' | 'process' | 'midCta' | 'callout' | 'sections' | `section:${string}`
  | 'work' | 'realWork' | 'extra' | 'why' | 'season' | 'video' | 'faq' | 'reading' | 'cluster' | 'related' | 'who' | 'memePricing'

export type Service = {
  slug: string
  name: string
  icon: string
  group: 'Brands' | 'Entertainment' | 'Talent'
  short: string
  h1: string
  /** <title> before the "| PXR Infinity" suffix — keep it under ~45 characters */
  metaTitle: string
  metaDescription: string
  mainKeyword: string
  serviceType: string
  intro: string[]
  /** Optional in-text links shown under the intro */
  introLinks?: { label: string; href: string }[]
  deliverables: { title: string; desc: string }[]
  process: { title: string; desc: string }[]
  idealFor: string[]
  faqs: Faq[]
  related: string[]
  /** 2–3 blog slugs for the "Further reading" block */
  relatedPosts: string[]
  /** Long-form sections shown after "Our process" */
  sections?: ServiceSection[]
  updatedAt: string
  /** Show a visible "Last updated {updatedAt}" line and WebPage dateModified JSON-LD */
  showLastUpdated?: boolean
  /** CTA wording when lower-casing `name` would break a proper noun, e.g. 'Bigg Boss PR' */
  ctaName?: string
  /** Block order for this page only (see ServiceBlock). Default order when missing. */
  layout?: ServiceBlock[]
  /** Text and contact buttons shown inside the quick answer card */
  quickCta?: { text: string }
  /** A table (and note) shown under the process steps */
  processExtra?: { table?: { caption: string; head: string[]; rows: string[][] }; paragraphs?: string[]; list?: string[]; note?: string }
  /** Process heading; default "Our process" */
  processTitle?: string
  /** One guide list shown inside "Related services" */
  guideList?: { title: string; href: string; desc: string }[]
  guideTitle?: string
  /** "Related services" heading */
  relatedTitle?: string
}

export const services: Service[] = [
  {
    slug: 'pr-media-coverage',
    name: 'PR & Media Coverage',
    icon: 'Newspaper',
    group: 'Brands',
    short: 'News articles, entertainment portals, press releases and paps pages that put your name in front of the right people.',
    h1: 'PR agency in India for media coverage, digital PR and press releases',
    metaTitle: 'PR Agency in India for Media Coverage',
    metaDescription:
      'PR agency in India for brands, celebrities and creators: media coverage, press releases and paps pages. 73 news articles for one Rise & Fall winner.',
    mainKeyword: 'PR agency in India',
    serviceType: 'Public relations',
    intro: [
      'PXR Infinity is a public relations agency in India that gets brands, celebrities, creators and reality show contestants covered on news portals, entertainment websites and paparazzi pages. We find the story, place it, and send you a report with every live link.',
      'Coverage is still the fastest way to build trust. As a PR agency in India working across news, entertainment and social media, we make sure that when someone Googles you, what they find is strong, recent and on-message — because that decides whether they buy, book or follow.',
      'PXR Infinity is a digital PR agency in India. We plan and place stories across digital news portals, entertainment websites and high-reach paparazzi pages, and handle press release distribution in India — all timed with your launch, release, announcement or milestone, so every article does a job.',
    ],
    deliverables: [
      { title: 'Story angles & press releases', desc: 'We find the hook journalists and page admins actually want, then write the press note or release.' },
      { title: 'Press release distribution', desc: 'Your release sent to relevant national, regional and entertainment news desks.' },
      { title: 'Digital news placements', desc: 'Articles on national and regional news and business portals, matched to your audience.' },
      { title: 'Entertainment portal features', desc: 'Interviews, listicles and features for film, music, OTT and lifestyle audiences.' },
      { title: 'Paps & entertainment page coverage', desc: 'Photo and video posts on paparazzi and entertainment Instagram pages for instant visibility.' },
      { title: 'Coverage report', desc: 'Every live link, reach estimate and screenshot in one clean report.' },
    ],
    process: [
      { title: 'Story audit', desc: 'What is newsworthy about you right now, and what does search currently say?' },
      { title: 'Media plan', desc: 'A list of target outlets and pages with angles, formats and timing.' },
      { title: 'Placement', desc: 'Content is written, approved by you and published on schedule.' },
      { title: 'Amplify & report', desc: 'Articles are shared on social, then logged in your coverage report.' },
    ],
    idealFor: ['Startups and D2C brands', 'Celebrities and public figures', 'Film, OTT and music releases', 'Founders building authority'],
    faqs: [
      { q: 'PR agency kya karti hai?', a: 'PR agency aapki kahani dhoondhti hai, use news portals, entertainment websites aur paps pages pe publish karwati hai, aur har live link ki report deti hai. Earned aur sponsored, dono tarah ki coverage hoti hai.', cta: { label: 'Read: PR agency kya karti hai', href: '/blog/pr-agency-kya-karti-hai' } },
      { q: 'What does a PR agency in India actually do?', a: 'A PR agency finds the story in your brand or work, gets it published by news portals, entertainment sites and social media pages, and manages how you show up in search. We combine classic media coverage with digital PR, so your coverage also travels on Instagram and X.' },
      { q: 'Which publications can you get me featured in?', a: 'It depends on your story, timing and budget. After the brief we share a media list with options across news, business and entertainment portals and paps pages, so you know where you will appear before you commit.' },
      { q: 'Do you handle press release distribution in India?', a: 'Yes. We write the release, send it to the right national, regional and entertainment desks, and follow up. You get every live link in your coverage report.' },
      { q: 'Is the coverage paid or earned?', a: 'We do both. Some placements are earned through pitching, others are sponsored features. We are always transparent about which is which in your plan.' },
      { q: 'What PR services in India do you offer?', a: 'Story angles and press releases, press release distribution, news article publishing on digital portals, entertainment features and interviews, paps page coverage, and a coverage report with every link. Most plans mix earned and sponsored placements.' },
      { q: 'Are you an online PR agency or a traditional one?', a: 'Mostly online. As a digital PR agency in India, most of our coverage lives on news portals, entertainment websites and social media pages, because that is where people search and scroll. We plan print or TV only when the story calls for it.' },
      { q: 'What affects the price of a PR plan?', a: 'It depends on the number of placements, the outlets, whether coverage is earned or sponsored, and whether it is a one-off launch or a monthly retainer. Our guide to PR agency cost in India explains each factor.', cta: { label: 'Read: PR agency cost in India', href: '/blog/pr-agency-charges-in-india' } },
      { q: 'Do you have PR packages?', a: 'We build each plan around your story and dates rather than a fixed package, then share the scope and quote after a short brief. See our packages page for how plans are usually put together.', cta: { label: 'See packages', href: '/pricing' } },
    ],
    related: ['celebrity-pr', 'crisis-pr-reputation-management', 'personal-branding'],
    relatedPosts: ['how-to-get-media-coverage-in-india', 'what-is-digital-pr', 'pr-agency-charges-in-india'],
    sections: [
      whyChooseServiceSection(
        '/services/pr-media-coverage',
        'PXR Infinity is a results-led PR agency in India: we measure media coverage in articles, posts and outlets, not adjectives. For the Rise & Fall Season 2 winner alone, that meant 73 news articles across 35+ outlets. Every result below links to the work behind it.',
      ),
      {
        id: 'pr-firm',
        eyebrow: 'What you get from a PR firm',
        title: 'Media coverage services, from story to live link',
        paragraphs: [
          'A good PR firm in India does three things: finds the angle an editor or page admin will actually use, gets it published where your audience reads, and shows you the proof. Our media coverage services cover national, regional, business and entertainment portals, plus the paparazzi and entertainment pages that carry a story on Instagram.',
          'We also offer news article publishing services for sponsored features, and we always tell you which placements are earned and which are paid. For a launch or announcement, start with [press release distribution](/services/pr-media-coverage/press-release-distribution); for appearances and events, [paps page promotion](/services/pr-media-coverage/paps-page-promotion); for a young company, our page on [PR for startups and D2C brands](/pr-for-startups-and-d2c-brands).',
        ],
      },
      {
        id: 'pr-vs-advertising',
        eyebrow: 'Compare',
        title: 'PR vs advertising: which does your brand need?',
        paragraphs: [
          'PR earns attention through stories that other people publish about you; advertising buys space where you control the message. Most brands need both at different times: PR builds trust and search results, ads deliver a set number of impressions on a set date. Our guide to [PR vs advertising](/blog/pr-vs-advertising) goes deeper.',
        ],
        table: {
          caption: 'PR vs advertising compared',
          head: ['', 'PR', 'Advertising'],
          rows: [
            ['Who publishes it', 'News portals, entertainment sites and pages', 'You, on paid placements'],
            ['How you pay', 'A plan fee, plus sponsored placements where used', 'Per impression, click or slot'],
            ['How it reads', 'As news or a feature, so it earns more trust', 'As an ad, clearly marked'],
            ['Control over wording', 'Shared with the editor or page', 'Full control'],
            ['How long it lasts', 'Articles stay in search results for years', 'Stops when the spend stops'],
            ['Best for', 'Launches, credibility, reputation', 'Direct response and offers'],
          ],
        },
      },
      {
        id: 'hire-pr-agency',
        eyebrow: 'Hiring',
        title: 'How do you hire a PR team in India?',
        paragraphs: [
          'Start with a one-page brief: your story, goal, dates and the outlets your audience reads. Then ask each PR firm for linked coverage from the last few months, who will pitch your story, which placements are earned and which are sponsored, and what the coverage report includes. Our [checklist of questions to ask a PR agency](/blog/questions-to-ask-a-pr-agency) has the full list.',
          'PR company chunna hai aur Hinglish mein samajhna hai? Padho [PR agency kaise choose kare](/blog/pr-agency-kaise-choose-kare). For young companies, our page on [PR for startups](/pr-for-startups-and-d2c-brands) covers launch coverage and founder stories.',
        ],
      },
      {
        // TODO(Sid): add "Starting from ₹…" here only once you confirm a public starting price.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of PR and media coverage',
        paragraphs: [
          'There is no fixed price, because two PR plans can need very different work. These are the things that change the quote. We share it after a short brief.',
        ],
        table: {
          caption: 'What affects the cost of PR and media coverage',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Number of placements', 'Five articles around a launch is a different plan from a monthly run of coverage.'],
            ['Outlets', 'National news, business portals, entertainment sites and regional outlets each work differently.'],
            ['Earned or sponsored', 'Earned coverage takes pitching time; sponsored features have a fixed cost per outlet.'],
            ['Content', 'Press releases, interviews, features and paps coverage each need their own writing and coordination.'],
            ['Languages', 'Hindi, English and regional versions go to different desks.'],
            ['One-off or retainer', 'A single launch versus steady coverage every month.'],
          ],
        },
      },
      {
        id: 'pr-guides',
        eyebrow: 'Guides',
        title: 'PR agency guides from our team',
        items: [
          { label: 'Basics', title: 'PR Agency Meaning: What a PR Agency Does', desc: 'What a PR agency is, what it does day to day, and when you need one.', href: '/blog/pr-agency-meaning' },
          { label: 'Choosing', title: 'How to Choose a PR Agency in India', desc: 'A step-by-step way to compare agencies, with red flags.', href: '/blog/how-to-choose-a-pr-agency-in-india' },
          { label: 'Cost', title: 'PR Agency Cost in India', desc: 'What drives the price of a PR plan.', href: '/blog/pr-agency-charges-in-india' },
          { label: 'Checklist', title: 'Questions to Ask a PR Agency', desc: 'What to ask before you sign.', href: '/blog/questions-to-ask-a-pr-agency' },
          { label: 'Coverage', title: 'How to Get Media Coverage in India', desc: 'How stories get picked up, and what editors want.', href: '/blog/how-to-get-media-coverage-in-india' },
          { label: 'Digital PR', title: 'What Is Digital PR?', desc: 'PR for search, portals and social.', href: '/blog/what-is-digital-pr' },
          { label: 'Compare', title: 'PR vs Advertising', desc: 'Which one your brand needs, and when.', href: '/blog/pr-vs-advertising' },
          { label: 'Models', title: 'PR Retainer vs Project', desc: 'Monthly or one-off: which fits.', href: '/blog/pr-retainer-vs-project' },
        ],
      },
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'meme-marketing',
    name: 'Meme Marketing',
    icon: 'Laugh',
    group: 'Brands',
    short: 'Relatable, on-brand memes posted across India’s biggest meme pages.',
    h1: 'Meme marketing agency in India for brands, apps and films',
    metaTitle: 'Meme Marketing Agency in India: 25,000+ Meme Pages',
    metaDescription:
      'Meme marketing agency in India for brands, films and startups: original memes, Instagram meme page promotion and regional campaigns.',
    mainKeyword: 'meme marketing agency in India',
    serviceType: 'Meme marketing',
    intro: [
      'Meme marketing is getting your brand, film or launch into the memes people already share, through original memes posted on the meme pages your audience follows. PXR Infinity runs meme marketing services in Hindi, English and regional languages.',
      'Indians spend hours a day on meme pages. That is where culture moves first — and where ads are skipped fastest. As a meme marketing agency in India, we put your brand inside the content people already love, in a language they already speak.',
      'Our meme marketing team handles everything: we write the memes, pick the right pages for your audience — Hindi, English and regional — and run Instagram meme page promotion with scheduled posting across pages, so your campaign reaches audiences together. Funny when it should be, sharp when it needs to be, and always on-brand.',
    ],
    introLinks: [{ label: 'How much does meme marketing cost in India?', href: '/blog/how-much-does-meme-marketing-cost-in-india' }],
    deliverables: [
      { title: 'Meme strategy', desc: 'Formats, tone, topics and the lines your brand won’t cross, agreed before the first meme.' },
      { title: 'Memes, reels and carousels', desc: 'Original ideas built on your customer’s day, recut for the feed, Stories and reels so nothing looks copied.' },
      { title: 'Page selection', desc: 'A shortlist from our network of 25,000+ meme pages, by niche, language and recent engagement. You approve it before anything is booked.' },
      { title: 'Moment marketing', desc: 'Topical posts on cricket, festivals, film releases and whatever the country is joking about this week.' },
      { title: 'Regional memes', desc: 'Jokes written in Hindi, English and regional languages, not translated into them.' },
      { title: 'Waves and reporting', desc: 'Posts go out in planned waves. You get reach, views, saves, shares and comment sentiment page by page.' },
    ],
    process: [
      { title: 'Brief', desc: 'What you sell, who buys it, the dates and the topics you will never joke about.' },
      { title: 'Insight', desc: 'We read comments, pages and X to find what your customers already laugh about.' },
      { title: 'Concepts', desc: 'You get written ideas first. It is quicker to fix a line than a finished design.' },
      { title: 'Page shortlist', desc: 'Pages matched to the audience and checked for brand safety, sent for your approval.' },
      { title: 'Go live', desc: 'Posts go out in waves. We watch the comments and change the next wave if one format is working better.' },
      { title: 'Report', desc: 'Every post, what travelled, what didn’t, and what to make next.' },
    ],
    idealFor: ['D2C and consumer brands', 'Apps and startups', 'Film, OTT and music releases', 'Events and launches'],
    faqs: [
      { q: 'What is meme marketing for brands?', a: 'It is using memes, reels and carousels about your customer’s everyday life to get a brand noticed and shared, posted on meme pages your buyers follow. It works best for awareness and launches, alongside creators and X trends.', cta: { label: 'Read: meme marketing for brands in India', href: '/blog/meme-marketing-for-brands-india' } },
      { q: 'What does a meme marketing agency do?', a: 'It plans what your brand should joke about and what it should never touch, writes original memes, picks meme pages whose followers match your customers, schedules the posts in waves and reports reach, shares and comments page by page. PXR Infinity handles the ideas, design, page selection, posting and report in one team.' },
      { q: 'Which Indian brands use meme marketing?', a: 'Many well-known consumer brands in India post memes and topical content on their own handles, from food delivery apps to dairy and fintech brands. Our guide describes public examples (not our clients) and what each does well.', cta: { label: 'Read: meme marketing examples for brands', href: '/blog/meme-marketing-for-brands-india' } },
      // TODO(Sid): GST extra? Keep page, post and reach numbers out of this answer.
      { q: 'How much does meme marketing cost in India?', a: `${MEME_PRICE_PLAIN} Our meme marketing cost guide explains what changes the plan.` },
      { q: 'Will memes hurt a premium or serious brand?', a: 'Not if done right. We agree on tone and boundaries first, and the joke is about the customer’s situation, not the risk: a finance brand can joke about salary day, not about debt. Premium brands often use clever, self-aware humour rather than slapstick, and you approve every creative before it goes live.' },
      { q: 'Do I get to approve the memes?', a: 'Yes. You approve the written concept, the final design and the list of pages before anything goes live.' },
      { q: 'How do you choose meme pages?', a: 'By audience fit, engagement quality and past performance — not just follower count. We filter out pages with fake or inactive audiences.' },
      { q: 'How fast can a meme campaign start?', a: 'In as little as 48 hours after you approve the plan. Topical posts move faster once the approval steps are agreed in advance.' },
      { q: 'How is meme marketing measured?', a: 'By shares, saves, comments and reach, and by whether people mention the brand themselves. For apps and shops, tracked links or codes show visits and orders.' },
      { q: 'Do you do regional meme marketing?', a: 'Yes. Alongside Hindi and English pages, we run regional meme marketing on pages for specific languages and states, including Punjabi pages.' },
      { q: 'Is meme marketing only for Gen Z brands?', a: 'No. Gen Z spends the most time on meme pages, so brands that want them start here, but pages for parents, cricket fans, office workers, students and regional audiences reach very different people.' },
      { q: 'Can meme marketing make a brand go viral?', a: 'It can make a campaign spread much faster than an ad, because people share memes with friends. No honest agency can promise a post will go viral. We commit to original ideas, suitable real pages, agreed dates and a clear report, and plan for reach across many pages instead of betting on one.' },
      { q: 'How do I pick a meme marketing agency in India?', a: 'It depends on your audience. Ask each one for a sample idea for your product, the pages they would use and why, and a report from a past campaign. Compare those three things, not slogans or follower totals.' },
      { q: 'Do you make memes for movies and web series?', a: 'Yes. Meme marketing for movies uses scenes, dialogues and characters from the assets you approve, posted around the teaser, trailer, songs and release week.' },
    ],
    related: ['x-twitter-trends', 'influencer-marketing', 'brand-launch-campaigns'],
    relatedPosts: ['how-much-does-meme-marketing-cost-in-india', 'what-is-meme-marketing-in-india', 'meme-marketing-examples-india'],
    // One guide list: the cluster block. The old guide section and "Further reading" are left out.
    layout: ['quick', 'section:campaigns-run', 'realWork', 'deliverables', 'process', 'midCta', 'section:formats', 'section:who-it-suits', 'section:memes-vs-influencers-vs-ads', 'section:pricing', 'video', 'faq', 'cluster', 'related'],
    quickCta: { text: MEME_PRICE_LINE },
    processTitle: 'How a meme campaign runs, step by step',
    processExtra: {
      paragraphs: [
        'Many first messages ask us to make something go viral. Nobody can promise that, but parts of it can be planned, so we plan many posts on many pages in the same few days and give the campaign more than one chance to take off. For public Indian cases and what they share, see our [brand campaign examples](/blog/brand-campaign-examples-india).',
      ],
      list: [
        '**A reason to send it.** People share what says something about them or their friend. If we can’t finish the sentence “send this to the friend who…”, the idea isn’t ready.',
        '**Several attempts.** Five different ideas beat one expensive one, because nobody knows in advance which will travel.',
        '**The right first audience.** We place it where the joke is already understood, then widen.',
        '**Room to copy.** Templates and lines others can reuse go further than finished videos.',
        '**A second day.** When something catches, the follow-up is ready before the internet moves on.',
      ],
    },
    sections: [
      {
        id: 'campaigns-run',
        eyebrow: 'Proof',
        title: 'Meme campaigns we have run',
        paragraphs: [
          'PXR Infinity has delivered 63+ campaigns. Much of our meme work comes from reality TV, where a new moment breaks every day and a late meme is a dead meme.',
          'A good meme campaign needs two things that rarely sit together: people who can write a joke your customer will forward, and pages to put it in front of them. A meme marketing company that only makes the creative leaves it on your own handle, seen by people who already follow you. Our writers and the people who choose pages sit in one team, so each meme is written for the page it will live on.',
          'We have one test for every line: if you can remove your logo and the meme still works, the brand isn’t in the joke yet. Visuals are original, so there are no film stills, celebrity faces or other companies’ logos to worry about, and we would rather use fewer pages that fit than a long list that looks good in a deck.',
        ],
        items: [
          { label: 'Rise & Fall Season 2', title: 'Making a newcomer familiar in a celebrity-heavy cast', desc: 'A small-town contestant up against film and TV names. Her gameplay became memes on 450+ meme pages, with 143 media page posts, interviews, creator reels and paps on the same storyline.', href: '/work/niharika-tiwari-rise-and-fall-finalist' },
          { label: 'Bigg Boss 19', title: 'One message a week, on X and on meme pages', desc: 'Fan clubs carried one weekly message on X while meme and media pages carried it on Instagram. Several of the weekly trends reached #1 in India.', href: '/work/mridul-tiwari-bigg-boss-19-x-trends' },
          { label: 'Prime Video', title: 'The Alliance: a #1 finale-day trend in India', desc: 'An X campaign across all 42 daily episodes of a brand-new show.', href: '/work/the-alliance-prime-video-x-campaign' },
          { label: 'Bigg Boss 18', title: 'Rajat Dalal: 210K mentions for #RajatIsTheBoss', desc: 'Logged between 13 and 17 January 2025, with every fan club on one message.', href: '/work/rajat-dalal-bigg-boss-18-pr-campaign' },
          { label: 'Bigg Boss', title: 'Campaigns in Bigg Boss 17, 18, 19 and 20', desc: 'Season-long contestant PR, fan clubs and X trends in four straight seasons.', href: '/services/bigg-boss-pr' },
          { label: 'Lock Upp', title: 'Lock Upp campaigns in Season 1 and Season 2', desc: 'Contestant PR on Lock Upp since its first season.', href: '/services/reality-show-pr/lock-upp' },
        ],
      },
      {
        id: 'formats',
        eyebrow: 'Pick a format',
        title: 'Which meme format fits which goal?',
        paragraphs: [
          'The right format depends on what you want the viewer to do next. This is how we usually match the two, followed by ten starting points, one per industry. Each is about the customer, not the product; our guide to [meme marketing for brands](/blog/meme-marketing-for-brands-india) has more, with safety rules.',
        ],
        table: {
          caption: 'Meme formats matched to brand goals',
          head: ['Your goal', 'Format that fits', 'Why it works'],
          rows: [
            ['Get remembered', 'Relatable, everyday-life memes', 'People tag the friend it describes, and your product is in the description'],
            ['Join a conversation', 'Moment marketing', 'The audience is already there; you add a line'],
            ['Explain a feature', 'Carousel or before-and-after', 'There is room to set up a problem and solve it'],
            ['Drive installs or orders', 'Meme with a clear last-slide action', 'The joke earns attention, the last frame uses it'],
            ['Reach one state', 'Regional-language meme', 'Local references feel like an insider joke'],
          ],
        },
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
      {
        id: 'who-it-suits',
        eyebrow: 'Who it is for',
        title: 'Who meme marketing suits, and who it doesn’t',
        paragraphs: [
          'Meme marketing for brands works when the joke is about your customer’s life, not about your product. We find the everyday moment your product fits into and place memes on pages your buyers already follow, which is how D2C brands, apps and startups get noticed without feeling like an ad. Meme marketing for movies starts from the film itself: a dialogue people can use, a reaction shot, a character everyone recognises, planned around the teaser, trailer and release week, and our [movie promotion agency](/services/movie-web-series-promotion) team can add X trends and creators around them.',
          'Gen Z marketing in India happens on meme pages, reels and X more than anywhere else, so we write for those formats first. Our [meme page network](/network) lets us pick pages by audience, language and niche, from college and gaming pages to regional and cricket pages.',
          'We also run single bursts: a launch day, a sale, a match day. For a fast reaction to something the internet is talking about right now, see [moment marketing](/services/meme-marketing/moment-marketing); to place one post or reel on chosen pages, see [meme page promotion](/services/meme-marketing/meme-page-promotion). When memes are one part of a wider plan with creators and X trends, see our [brand campaign agency](/services/brand-campaigns) page.',
        ],
        list: [
          '**D2C and FMCG brands** that need people to remember a name at the shelf or in the cart',
          '**Apps and startups** with a young audience and a product people can joke about',
          '**Film and OTT producers** with scenes and dialogues worth sharing ([movie marketing](/movie-promotion-agency-india))',
          '**Music labels and creators** who want a hook or a character to spread',
          '**A poor fit:** sensitive health, legal or grief-related subjects, and brands that need several weeks to approve one line. We will tell you if that is you.',
        ],
      },
      {
        id: 'memes-vs-influencers-vs-ads',
        eyebrow: 'Compare',
        title: 'Meme pages vs influencers vs ads: which should a brand use?',
        paragraphs: [
          'Meme pages make a brand feel shared, influencers make it feel recommended, and ads buy a set placement but are easy to skip. Awareness campaigns often use meme pages and creators together, with ads for retargeting. Our guide compares [Instagram ads vs meme pages vs influencers](/blog/instagram-ads-vs-meme-pages-vs-influencers) in detail.',
        ],
        table: {
          caption: 'Meme pages vs influencers vs ads',
          head: ['', 'Meme pages', 'Influencers', 'Ads'],
          rows: [
            ['How it feels to the viewer', 'A post friends share', 'A recommendation', 'An ad'],
            ['Best for', 'Reach and sharing, launches, moments', 'Trust, demos, consideration', 'Offers with a link, retargeting'],
            ['Speed to go live', 'Hours to days', 'Days to weeks', 'Hours'],
            ['What to measure', 'Shares, saves, reach, comments', 'Views, engagement, link clicks', 'Impressions, clicks, conversions'],
          ],
        },
      },
      {
        // TODO(Sid): GST extra? Keep page, post and reach numbers out of the price sentence.
        id: 'pricing',
        eyebrow: 'Pricing',
        title: 'Pricing',
        paragraphs: [
          MEME_PRICE_LINE,
          'These are the things that change the plan; our guide on [meme marketing cost in India](/blog/how-much-does-meme-marketing-cost-in-india) explains each one.',
        ],
        table: {
          caption: 'What affects the cost of meme marketing',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Number of pages', 'A handful of pages for one post is a different plan from a large set of pages across a month.'],
            ['Page size and niche', 'Larger pages and specialist niches cost more per post.'],
            ['Who makes the memes', 'Original memes and reels written by us, or your own creative posted as-is.'],
            ['Format', 'Static memes, carousels and reels each take different work.'],
            ['Languages', 'Regional pages and regional writing for each language.'],
            ['Duration', 'A single burst versus waves over weeks.'],
          ],
        },
      },
    ],
    updatedAt: '2026-12-28',
    showLastUpdated: true,
  },
  {
    slug: 'x-twitter-trends',
    name: 'X / Twitter Trends',
    icon: 'Hash',
    group: 'Brands',
    short: 'Hashtag trend campaigns planned, timed and run to reach the trending list.',
    h1: 'Twitter trend agency in India — X trend campaigns that climb the list',
    metaTitle: 'Twitter Trend Agency in India: 650+ X Trends',
    metaDescription:
      'Twitter trend agency India with 650+ X trends run. Hashtag trend campaigns, X trend campaign planning and Twitter Spaces promotion for launches and fans.',
    mainKeyword: 'Twitter trend agency India',
    serviceType: 'Social media trend campaigns',
    intro: [
      'PXR Infinity is an X trends agency in India: we plan the hashtag, brief real fan communities and run the push live, so your launch, release or contestant reaches the trending list. Three trends for one Bigg Boss 19 contestant reached #1 in India.',
      'When a hashtag hits the trending list, fans, media and the algorithm all notice, and journalists often write about what’s trending. That is the moment a Twitter trend agency in India plans for.',
      'For every X trend campaign we plan the hashtag, write the content bank, brief fan clubs and communities, and run the hashtag trend campaign in the right time window so it climbs fast and holds. We also host and promote Twitter Spaces around the moment. Birthdays, releases, launches, finales — we have done them all.',
    ],
    deliverables: [
      { title: 'Hashtag & timing plan', desc: 'A hashtag that is unique, easy to type and launched in the best time window.' },
      { title: 'Content bank', desc: 'Tweets, images, GIFs and edits so participants post varied, quality content.' },
      { title: 'Fan club briefing', desc: 'Fan clubs and communities briefed with the hashtag, timing and content bank.' },
      { title: 'Twitter Spaces promotion', desc: 'Live X Spaces planned, promoted and hosted around your moment.' },
      { title: 'Live trend monitoring', desc: 'Real-time tracking, with our team adjusting the plan during the push.' },
      { title: 'Trend report', desc: 'Screenshots, peak position, duration and post volume.' },
    ],
    process: [
      { title: 'Brief', desc: 'Occasion, audience, preferred date and message.' },
      { title: 'Prep', desc: 'Hashtag, content bank and fan club briefing.' },
      { title: 'Go live', desc: 'The push starts at the chosen time and is monitored live.' },
      { title: 'Report', desc: 'Peak rank, duration and screenshots delivered.' },
    ],
    idealFor: ['Celebrity birthdays & announcements', 'Movie, trailer and song releases', 'Reality-show contestants', 'Brand launches'],
    faqs: [
      { q: 'How do you trend a hashtag on X in India?', a: 'Pick a unique, easy-to-type hashtag, build a content bank, brief real communities in advance, start the push in the best time window and monitor it live. Our step-by-step guide covers each step.', cta: { label: 'Read: how to plan an X trend', href: '/blog/how-to-plan-an-x-trend-campaign' } },
      { q: 'How does an X trend campaign work?', a: 'We pick a hashtag, prepare a content bank, brief fan clubs and active communities, and start the hashtag trend campaign at a set time. Our team watches the trend live and reports the peak rank, duration and post volume.' },
      { q: 'Can you promise a #1 trend?', a: 'No honest agency can promise a specific position, because trends depend on what else is happening that day. We share realistic targets in the plan based on your fanbase and budget, and plan the timing to give you the best possible shot.' },
      { q: 'Are the accounts real?', a: 'Yes. We work with real fan communities and active accounts. Fake activity gets filtered by X and can damage your reputation.' },
      { q: 'How much notice do you need?', a: 'A few days of preparation is ideal. For urgent moments we can turn a trend around in as little as 48 hours.' },
      { q: 'What makes a good hashtag for a trend?', a: 'Short, easy to spell, unique to your moment and not already in use. All-caps phrases work well for fan campaigns; a clean branded hashtag works better for launches. We check that nobody else is using it that day.' },
      { q: 'What time of day is best for an X trend?', a: 'It depends on your audience and on what else is happening that day. Evening slots usually suit fan campaigns and entertainment, while launches often go live with the announcement. We pick the window after checking the day’s calendar: matches, releases, big news.' },
      { q: 'Can you run a trend in a regional language?', a: 'Yes. Regional hashtags and content in the audience’s language often do better with regional fan bases. We brief communities that post in that language.' },
      { q: 'How long does a trend stay on the list?', a: 'It varies with how many people keep posting and what else is trending. A planned content bank and staggered posting help a trend hold longer. We report the real hours it stayed on the list.' },
      { q: 'Do you also host Twitter Spaces?', a: 'Yes. We plan, promote and host X Spaces around a launch, an episode or a finale. Our “BB TROPHY HAKDAAR RAJAT” Space for Rajat Dalal in Bigg Boss 18, on 7 January 2025, ran 2 hours 18 minutes with 77K people tuned in.' },
      { q: 'What do I get in the trend report?', a: 'Screenshots of the trending list, the peak position in India, how long the trend stayed on the list, the post count shown by X and notable posts from the push.' },
      { q: 'What do Twitter trending services include?', a: 'A checked hashtag and start time, a content bank of posts, images and edits, a briefing for fan clubs and active communities, live monitoring during the push, and a report with screenshots and the peak position in India.' },
      { q: 'Are you a Twitter marketing agency or only a trends team?', a: 'Trends are our core, but we also run Twitter Spaces, X campaigns across a release or a season, and X posts that work alongside meme pages, creators and media coverage. We don’t run paid X ads; we can work with your ads team.' },
      { q: 'How much does a Twitter trend cost in India?', a: 'It depends on how long the trend has to hold, national or regional reach, language, lead time and content volume. Our Twitter trend price guide explains each factor.', cta: { label: 'Read: Twitter trend price in India', href: '/blog/twitter-trend-price-india' } },
    ],
    related: ['meme-marketing', 'reality-show-pr', 'celebrity-pr'],
    relatedPosts: ['how-x-trends-are-created-for-celebrities', 'twitter-trend-price-india', 'how-to-plan-an-x-trend-campaign'],
    // One guide list: the cluster block. The old "Guides on X trends" section and "Further reading" are left out.
    layout: ['quick', 'section:trends-weve-run', 'intro', 'deliverables', 'midCta', 'section:how-it-works', 'section:trend-vs-ads', 'section:hire-trend-agency', 'section:cost', 'work', 'realWork', 'extra', 'why', 'video', 'faq', 'cluster', 'related', 'who'],
    sections: [
      {
        id: 'trends-weve-run',
        eyebrow: 'Trends we’ve run',
        title: 'Recent X trends we have run',
        paragraphs: [
          'Films, OTT shows, reality show contestants, music drops, brand launches: here are recent trends from our published case studies, with their peak position in India. Each row comes from [the Mridul Tiwari case study](/work/mridul-tiwari-bigg-boss-19-x-trends) or [The Alliance case study](/work/the-alliance-prime-video-x-campaign), and where the site has no figure, the table says so.',
          'Want to see trends from your category? Message us on WhatsApp and we’ll share screenshots.',
        ],
        table: trendTableFull,
      },
      {
        id: 'how-it-works',
        eyebrow: 'How a trend comes together',
        title: 'How an X trend campaign works',
        paragraphs: [
          'A trend is hundreds or thousands of people posting about the same thing in a short window, and that doesn’t happen by accident. First we work out what the trend is for: a release, a birthday, a finale vote, a launch. That decides the hashtag, the tone and the time.',
          'Then we build a content bank of lines, images, short clips, GIFs and fan edits, so the posts don’t all look the same. Fan clubs and communities get a brief with the hashtag, start time and content. During the push our team watches the list, keeps content going out and changes the plan if something bigger takes over. After that, you get the report: screenshots, peak position, how long it stayed and the post count.',
          'Most people looking for a Twitter trending company want the same three things: a trend that climbs, a team that tells the truth about what happened, and nothing that gets the account or the hashtag flagged. Our X trending services cover single trends and full campaigns: a birthday, a trailer, a launch day, or a trend every week through a reality show season. For bigger moments we add Twitter Spaces, meme pages on Instagram and media coverage, so it also reaches people who don’t use X.',
          'For one hashtag planned hour by hour, see our [hashtag campaign services](/services/x-twitter-trends/hashtag-campaigns); for live audio around the moment, [Twitter Spaces promotion](/services/x-twitter-trends/twitter-spaces). Planning a campaign across a whole release or season rather than one day? Our [Twitter campaign guide](/blog/twitter-campaign-guide) sets out the plan.',
          // TODO(Sid): trend screenshots. Add compressed images (WebP, ~1200px wide) of The Alliance finale-day trend and
          // Mridul Tiwari's #1 trends to /public/work/<case-study-slug>/, with alt text like "X trending list in India
          // showing BIGGBOSS USE MRIDUL at #1". Then list them in that case study's `gallery`. Nothing renders until then.
        ],
      },
      {
        id: 'trend-vs-ads',
        eyebrow: 'Compare',
        title: 'X trend vs X ads vs influencer posts: what is the difference?',
        paragraphs: [
          'An X trend puts a hashtag on India’s trending list for a few hours through many real people posting at once; X ads buy a set number of impressions; influencer posts borrow one creator’s audience. Trends suit launch days and fan moments, ads suit offers with a link, and creators suit recommendations. Our guide on [Twitter trends vs Twitter ads](/blog/twitter-trends-vs-ads) compares them in detail.',
        ],
        table: {
          caption: 'X trend vs X ads vs influencer posts',
          head: ['', 'X trend', 'X ads', 'Influencer posts'],
          rows: [
            ['What you get', 'A hashtag on the trending list', 'Paid impressions in the feed', 'Posts on a creator’s profile'],
            ['Who posts', 'Many real fans and communities', 'The brand', 'The creator'],
            ['Best for', 'Launch days, releases, fan moments', 'Offers with a link', 'Recommendations and demos'],
            ['How long it shows', 'Hours, while the push lasts', 'As long as the budget runs', 'Stays on the creator’s profile'],
            ['What to measure', 'Peak position, duration, post volume', 'Impressions, clicks, cost per click', 'Views, engagement, link clicks'],
          ],
        },
      },
      {
        id: 'hire-trend-agency',
        eyebrow: 'Hiring',
        title: 'How do you hire a team to trend your hashtag?',
        paragraphs: [
          'Send the occasion, the date and who the trend is for. Then ask the agency for screenshots of recent trends with their peak position, how the communities that post are briefed, and what the report includes. Our guide to [hiring help for an X trend](/blog/how-to-plan-an-x-trend-campaign) lists the red flags.',
          'We run trends for [movies and OTT releases](/blog/x-trends-for-film-and-ott-releases), [brands](/blog/x-trends-for-brands-india) and [reality show contestants](/blog/x-trends-for-reality-show-contestants). Hinglish mein samajhna hai? Padho [Twitter pe trend kaise karaye](/blog/twitter-pe-trend-kaise-karaye).',
        ],
      },
      {
        id: 'cost',
        eyebrow: 'Budget',
        title: 'What affects the cost of an X trend',
        paragraphs: [
          'We don’t have a fixed price, because two trends can need very different amounts of work. These are the things that change it. Tell us about your moment on WhatsApp and we’ll quote for your plan.',
        ],
        items: [
          { title: 'Duration', desc: 'A short push for one moment needs less than a trend that has to hold through a whole day, or a series of trends over a season.' },
          { title: 'National vs regional', desc: 'Reaching the all-India list takes more participation than a regional trend aimed at one language or state.' },
          { title: 'Language', desc: 'Hindi, English and regional-language trends need their own content banks and the right communities to post them.' },
          { title: 'Lead time', desc: 'A week of preparation lets us build content and brief communities properly. A 48-hour turnaround needs more hands at once.' },
          { title: 'Content volume', desc: 'Custom edits, images and clips for the content bank add production work, especially for film and brand campaigns.' },
          { title: 'Add-ons', desc: 'Twitter Spaces, meme pages on Instagram, creators and media coverage around the trend.' },
        ],
        note: 'Read more: Twitter Trend Price in India: What You Pay For.',
      },
    ],
    updatedAt: '2026-12-28',
    showLastUpdated: true,
  },
  {
    slug: 'influencer-marketing',
    name: 'Influencer Marketing',
    icon: 'Users',
    group: 'Brands',
    short: 'The right creators, the right briefs, the right price — nano to mega.',
    h1: 'Influencer marketing agency in India — creators picked on data, not vibes',
    metaTitle: 'Influencer Marketing Agency India',
    metaDescription:
      'Influencer marketing agency India for brands, films and songs: nano to macro creators, briefs, approvals and reports, from a team with 63+ campaigns.',
    mainKeyword: 'influencer marketing agency India',
    serviceType: 'Influencer marketing',
    intro: [
      'Influencer marketing services connect your brand, film or song with creators whose followers match your customers, then manage the whole campaign: shortlist, rates, briefs, approvals, posting and the report. PXR Infinity is an influencer marketing company in India working with nano, micro and macro creators on Instagram and YouTube.',
      'Influencer marketing works when the creator’s audience actually matches your customer. It fails when brands pick by follower count alone. As an influencer marketing agency in India, we pick by audience, engagement quality and content style — then manage everything end to end.',
      'From micro influencer marketing in India to celebrity creators, and from D2C launches to influencer marketing for movies and music, you get one team and one report instead of fifty WhatsApp chats: shortlisting, negotiation, briefs, approvals, posting and reporting.',
    ],
    deliverables: [
      { title: 'Creator discovery', desc: 'A shortlist with audience, engagement and past brand work for each creator.' },
      { title: 'Negotiation & contracts', desc: 'Fair rates, clear deliverables and usage rights.' },
      { title: 'Creative briefs', desc: 'Briefs that keep your message clear but let creators sound like themselves.' },
      { title: 'Approvals & scheduling', desc: 'Draft reviews and a posting calendar that builds momentum.' },
      { title: 'Barter & paid campaigns', desc: 'Product seeding, paid collabs or a mix that fits your budget.' },
      { title: 'Campaign reporting', desc: 'Views, reach, engagement and link clicks, creator by creator.' },
    ],
    process: [
      { title: 'Brief', desc: 'Product, audience, goal, budget and timeline.' },
      { title: 'Shortlist', desc: 'Creator options with costs for you to approve.' },
      { title: 'Execution', desc: 'Briefing, drafts, approvals and posting.' },
      { title: 'Report', desc: 'Results and learnings for the next campaign.' },
    ],
    idealFor: ['D2C and e-commerce brands', 'Apps and fintech', 'Beauty, fashion and food', 'Film and music promotions'],
    faqs: [
      { q: 'How do brands work with influencers in India?', a: 'Usually through a short brief, a shortlist of creators checked for audience fit and engagement, agreed deliverables and usage rights, draft approval, and a report after the posts go live. An agency handles the coordination so the brand deals with one team.' },
      { q: 'Is influencer marketing or meme marketing better for brand awareness?', a: 'They do different jobs. Creators make a brand feel recommended; meme pages make it feel shared. Many awareness campaigns use both in the same week.', cta: { label: 'Read: influencer vs meme marketing for brands', href: '/blog/influencer-vs-meme-marketing-for-brands' } },
      { q: 'Nano, micro or macro influencers — which is better?', a: 'It depends on the goal. Nano and micro creators usually give better engagement and trust for the cost; macro and celebrity creators give reach and instant credibility. Most of our plans mix both.' },
      { q: 'Do you run influencer marketing for movies?', a: 'Yes. For films and web series we line up creators for reactions, reviews, reel trends and cast collaborations, timed to the trailer, songs and release week.' },
      { q: 'Do you check that a creator’s followers are real?', a: 'Yes. We review engagement patterns, audience quality and past performance before a creator is shortlisted.' },
      { q: 'Can you run barter (product-only) campaigns?', a: 'Yes, especially with nano and micro creators. We will tell you honestly what to expect from barter versus paid.' },
      { q: 'What does an influencer marketing agency do?', a: 'It finds creators whose audience fits your goal, checks their engagement and audience quality, negotiates rates and usage rights, writes the brief, approves drafts, schedules posts and reports results creator by creator.' },
      { q: 'Do you run influencer marketing for song promotion?', a: 'Yes. For songs we brief dance, lip-sync, comedy and lifestyle creators to use the hook as reel audio in planned waves, so the track keeps showing up in feeds after release day.' },
      { q: 'Do you work with YouTube creators as well as Instagram?', a: 'Yes. Instagram creators suit reels, launches and quick reach; YouTube creators suit reviews, explainers and integrations that people watch in full. Many plans use both.' },
      { q: 'How much does influencer marketing cost in India?', a: 'It depends on the creators’ size and niche, the number of posts, usage rights and whether it is barter or paid. Our guide to influencer rates in India explains the ranges and what drives them.', cta: { label: 'Read: influencer marketing rates in India', href: '/blog/influencer-marketing-rates-india' } },
    ],
    related: ['meme-marketing', 'brand-launch-campaigns', 'social-media-management'],
    relatedPosts: ['influencer-marketing-rates-india', 'influencer-vs-meme-marketing-for-brands'],
    sections: [
      {
        id: 'campaign-management',
        eyebrow: 'Influencer campaign management',
        title: 'Influencer campaign management, platform by platform',
        paragraphs: [
          'As a micro influencer marketing agency, most of our plans lean on creators with smaller, closer audiences: they usually cost less per post and their followers trust their recommendations. We add macro creators when a launch needs reach in a short window. Our guide on [nano vs macro influencers](/blog/nano-vs-macro-influencers) explains the trade-off.',
          'As an Instagram influencer marketing agency, we run reels, collabs and stories around a launch or release. As a YouTube influencer marketing agency, we line up reviews, integrations and Shorts that send people to watch the full video, often alongside [YouTube promotion](/services/youtube-promotion).',
          'For films and songs, creators react to trailers, use the hook as reel audio and review on release day, timed with our [movie promotion](/services/movie-web-series-promotion) and [song promotion](/services/music-album-promotion) work.',
        ],
      },
      whyChooseServiceSection(
        '/services/influencer-marketing',
        'Our results speak for us. We run creators alongside meme pages, X trends and media, the same mix behind our reality show and OTT campaigns. Every result below links to the work behind it.',
      ),
      {
        id: 'creator-tiers',
        eyebrow: 'Compare',
        title: 'Nano, micro, macro or celebrity: which influencers should you use?',
        paragraphs: [
          'For awareness on a budget, many nano and micro creators usually reach further and feel more personal than one big name; macro and celebrity creators add scale and credibility for a launch. The follower bands below are common industry shorthand, not fixed rules. Read [nano vs macro influencers](/blog/nano-vs-macro-influencers) for more.',
        ],
        table: {
          caption: 'Influencer tiers compared',
          head: ['Tier', 'Typical followers', 'Best for', 'Watch out for'],
          rows: [
            ['Nano', 'Roughly 1K–10K', 'Trust, local reach, product seeding', 'Needs many creators to add up'],
            ['Micro', 'Roughly 10K–100K', 'Niche audiences and steady engagement', 'Audience quality varies a lot'],
            ['Macro', 'Roughly 100K–1M', 'Reach for a launch or release', 'Higher cost per post, less personal'],
            ['Celebrity', '1M and above', 'Scale and headlines', 'Cost, and the message can get lost'],
          ],
        },
      },
      {
        id: 'hire-influencer-agency',
        eyebrow: 'Hiring',
        title: 'How do you hire the right influencer team?',
        paragraphs: [
          'Share your product, audience and goal, then ask each agency for a sample creator shortlist with audience data, how they check audience quality, who owns the contracts and usage rights, and a past report. Our guide on [how to choose an influencer marketing agency](/blog/how-to-choose-influencer-marketing-agency) has a full checklist.',
          'Influencer marketing kya hai? Simple shabdon mein: aise creators ke saath kaam karna jinke followers aapke customers jaise hain, taaki woh aapke product ko apni awaaz mein recommend karein. Rates samajhne ke liye padho [influencer rates in India](/blog/influencer-marketing-rates-india).',
        ],
      },
      {
        // TODO(Sid): add "Starting from ₹…" only once you confirm a public starting price.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of influencer marketing',
        paragraphs: ['There is no fixed price. These are the things that change the quote.'],
        table: {
          caption: 'What affects the cost of influencer marketing',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Creator size', 'Nano, micro, macro and celebrity creators charge very differently.'],
            ['Niche', 'Finance, tech and beauty creators often charge more than general lifestyle.'],
            ['Number of creators and posts', 'Five creators for one post each, or twenty across a month.'],
            ['Format', 'Reels, stories, YouTube integrations and dedicated videos.'],
            ['Usage rights', 'Using creator content in your own ads costs extra.'],
            ['Barter or paid', 'Product-only deals suit nano creators; most others are paid.'],
          ],
        },
      },
      {
        id: 'influencer-guides',
        eyebrow: 'Guides',
        title: 'Influencer marketing guides from our team',
        items: [
          { label: 'Cost', title: 'Influencer Marketing Rates in India', desc: 'What creators charge and why.', href: '/blog/influencer-marketing-rates-india' },
          { label: 'Choosing', title: 'How to Choose an Influencer Marketing Agency', desc: 'What to check before you sign.', href: '/blog/how-to-choose-influencer-marketing-agency' },
          { label: 'Creators', title: 'Nano vs Macro Influencers', desc: 'Which to pick for your goal.', href: '/blog/nano-vs-macro-influencers' },
          { label: 'Vetting', title: 'Influencer Audience Quality Check', desc: 'How to vet a creator.', href: '/blog/influencer-audience-quality-check' },
          { label: 'Brief', title: 'Influencer Campaign Brief Template', desc: 'A brief you can copy.', href: '/blog/influencer-campaign-brief-template' },
          { label: 'Contract', title: 'Influencer Contract Checklist', desc: 'What to agree before content goes live.', href: '/blog/influencer-marketing-contract-checklist' },
          { label: 'ROI', title: 'Influencer Marketing ROI', desc: 'How to measure it properly.', href: '/blog/how-to-measure-influencer-roi' },
        ],
      },
          {
        id: 'for-brands',
        eyebrow: 'For brands',
        title: 'Influencer marketing for brands',
        paragraphs: [
          'For brands, influencer marketing works when the creator’s audience is your customer and the brief leaves room for the creator’s own voice. We shortlist creators by audience, engagement quality and past brand work, agree fair rates and usage rights, approve drafts and report every post.',
          'For awareness, a mix of a few larger creators and many micro and nano creators usually reaches further than one big name. We often run creators alongside meme pages and a launch-day X trend; see our [brand campaigns](/services/brand-campaigns) page for how the pieces fit.',
        ],
      },
      brandBlockService('/services/influencer-marketing'),
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'celebrity-pr',
    name: 'Celebrity PR',
    icon: 'Star',
    group: 'Talent',
    short: 'Image building, fandom management, media and trends for actors and public figures.',
    h1: 'Celebrity PR agency in India — PR for actors, TV stars and public figures',
    metaTitle: 'Celebrity PR Agency India for Actors & Stars',
    metaDescription:
      'Celebrity PR agency India for actors, TV stars and public figures: paps, media, fan clubs and X trends, from the PR team behind Rise & Fall S2’s winner.',
    mainKeyword: 'celebrity PR agency India',
    serviceType: 'Celebrity public relations',
    intro: [
      'Celebrity PR is managing how the public, the media and fans see an actor or public figure: coverage, paparazzi appearances, fan clubs, social media and trends, planned month by month. PXR Infinity is a PR agency for actors, TV stars, singers and reality show names across India.',
      'For a public figure, perception is the career. The right narrative brings better roles, better brand deals and a fanbase that defends you. As a celebrity PR agency in India, we build that narrative on purpose instead of leaving it to chance.',
      'We work as a Bollywood PR agency and offer PR for actors in India across film, OTT and TV — including PR for TV actors moving into film. That means consistent paparazzi coverage and media presence, organised fandoms, smart trends and a fast response when something goes wrong. Fully confidential, always.',
    ],
    deliverables: [
      { title: 'Image strategy', desc: 'A clear public persona and what you are known for — on purpose.' },
      { title: 'Paparazzi coverage', desc: 'Regular, positive visibility on paps pages and entertainment portals.' },
      { title: 'Fandom management', desc: 'Organised fan clubs and pages that show up for every moment.' },
      { title: 'Trends & moments', desc: 'Birthday, release and appreciation trends on X and Instagram.' },
      { title: 'Social profile growth', desc: 'Content guidance and distribution to grow real followers.' },
      { title: 'Crisis cover', desc: 'Rapid response if a controversy or rumour breaks.' },
    ],
    process: [
      { title: 'Private brief', desc: 'Goals, current perception and upcoming projects — under NDA if needed.' },
      { title: 'Narrative plan', desc: 'Monthly PR calendar across media, fans and social.' },
      { title: 'Always-on execution', desc: 'Coverage, trends and fan activity every month.' },
      { title: 'Monthly report', desc: 'Coverage, sentiment and growth in one document.' },
    ],
    idealFor: ['Film and Bollywood actors', 'TV and OTT actors', 'Singers and musicians', 'Influencers moving into mainstream'],
    faqs: [
      { q: 'What is a Bollywood PR agency?', a: 'A Bollywood PR agency manages media, paparazzi coverage, fan clubs and social media for film actors and other entertainment personalities, usually around releases, appearances and announcements. We do this for film, TV and OTT talent.' },
      { q: 'What is paid PR in Bollywood?', a: 'It usually means coverage a team pays for: sponsored articles, paid posts on entertainment pages or paid paparazzi coverage. It sits next to earned coverage, which media run because they find the story newsworthy.', cta: { label: 'Read: what PR means for actors', href: '/blog/what-does-pr-mean-for-actors' } },
      { q: 'Do you offer PR for TV actors as well as film actors?', a: 'Yes. We work with TV, OTT and film actors. TV actors often need help building a fan base and media presence that carries over to film and OTT roles.' },
      { q: 'Do you sign NDAs?', a: 'Yes. Confidentiality is standard for every celebrity and talent client, and we never name clients publicly without permission.' },
      { q: 'Is celebrity PR a monthly retainer?', a: 'Usually, yes — image is built consistently, not in one week. We also run one-off campaigns for releases and big moments.' },
      { q: 'Can you arrange paparazzi coverage?', a: 'Yes. We work with paparazzi photographers and entertainment pages to plan spottings and event coverage around your schedule and releases.' },
      { q: 'What does a PR team for actors do?', a: 'It plans what the actor is known for, gets them covered on portals and paps pages, organises fan clubs, runs trends around releases and birthdays, guides their social media and steps in fast if a controversy breaks.' },
      { q: 'Do actors need a PR manager or a PR agency?', a: 'A PR manager or publicist is one person handling media and appearances. An agency adds a team for paparazzi coverage, fan clubs, X trends, meme pages and crisis cover. Many actors start with an agency and add a personal manager as work grows.' },
      { q: 'How do I choose between PR companies for actors?', a: 'Ask for real results with links, who will actually run your account day to day, how they report, and what they will not do. Our checklist on how actors choose a PR agency covers the questions.', cta: { label: 'Read: how actors choose a PR agency', href: '/blog/how-actors-choose-a-pr-agency' } },
      { q: 'How much does celebrity PR cost in India?', a: 'It depends on how often you need coverage, the paps and media plan, fan club work, trends and whether it is a monthly retainer or a release campaign. Our celebrity PR cost guide explains each factor.', cta: { label: 'Read: celebrity PR cost in India', href: '/blog/celebrity-pr-cost-india' } },
    ],
    related: ['personal-branding', 'x-twitter-trends', 'crisis-pr-reputation-management'],
    relatedPosts: ['celebrity-pr-cost-india', 'how-x-trends-are-created-for-celebrities', 'crisis-pr-guide-for-indian-celebrities'],
    sections: [
      whyChooseServiceSection(
        '/services/celebrity-pr',
        'PXR Infinity is a results-led celebrity PR agency for actors, TV stars and reality show names. Our results speak for us, and every one below links to the work behind it.',
      ),
      {
        id: 'image-management',
        eyebrow: 'Actor PR management',
        title: 'Celebrity image management, month by month',
        paragraphs: [
          'Celebrity image management is deciding what a public figure should be known for, then making every appearance, post and story point the same way. For actors that means a monthly plan built around shoots, releases and quiet months, so the name stays in the conversation between projects.',
          'Our actor PR management covers film, OTT and TV. TV actors have their own page: [PR for TV actors](/pr-for-tv-actors). Creators moving into the mainstream, see [PR for YouTubers and creators](/pr-for-youtubers-and-creators). Fan clubs and paparazzi coverage have their own services too: [fan club management](/services/celebrity-pr/fan-club-management) and [paps page promotion](/services/pr-media-coverage/paps-page-promotion).',
          // TODO(Sid): name a celebrity client here only with their written OK. City line only if confirmed:
          // "We work with clients in Mumbai, Delhi and across India."
        ],
      },
      {
        id: 'celebrity-pr-full-form',
        eyebrow: 'Basics',
        title: 'What does PR stand for in celebrity PR?',
        paragraphs: [
          'PR stands for public relations: managing how the public sees a person through media, social media, fans and events. In celebrity PR, that means the stories, photos and conversations around an actor, singer or public figure, planned so they support the career. Read [what a celebrity PR agency does](/blog/what-does-a-celebrity-pr-agency-do) for the day-to-day work.',
        ],
      },
      {
        id: 'pr-vs-talent-management',
        eyebrow: 'Compare',
        title: 'Celebrity PR vs talent management vs social media management',
        paragraphs: [
          'They are three different jobs, and many actors need all three. A PR team manages public image and media; a talent manager finds and negotiates work; a social media team runs the actor’s own accounts. See [celebrity PR vs talent management](/blog/celebrity-pr-vs-talent-management).',
        ],
        table: {
          caption: 'Celebrity PR vs talent management vs social media management',
          head: ['', 'Celebrity PR', 'Talent management', 'Social media management'],
          rows: [
            ['Main job', 'Public image and media', 'Finding and negotiating work', 'Running the actor’s own accounts'],
            ['Typical work', 'Features, interviews, paps, fan clubs, crisis response', 'Auditions, brand deals, contracts, dates', 'Posts, stories, replies, content calendar'],
            ['Measured by', 'Coverage, sentiment, search results', 'Work booked and fees', 'Engagement and follower growth'],
            ['Usually paid as', 'Monthly retainer or per project', 'A share of earnings', 'Monthly fee'],
          ],
        },
      },
      {
        id: 'choose-celebrity-pr-agency',
        eyebrow: 'Hiring',
        title: 'How to pick a PR agency for celebrities and actors',
        paragraphs: [
          'Look for linked results with people at a similar stage of career, a clear plan for the next three months, honesty about what is paid and earned, and a team that will answer the phone on a bad news day. Our guide on [how actors choose a PR agency](/blog/how-actors-choose-a-pr-agency) walks through it.',
          'Celebrity PR kya hota hai? Ek team jo media, paps, fan clubs aur social media ke through decide karti hai ki log aapko kaise dekhte hain. For how “paid PR” works in Bollywood, read [what PR means for actors](/blog/what-does-pr-mean-for-actors).',
        ],
      },
      {
        // TODO(Sid): add "Starting from ₹…" only once you confirm a public starting price.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of celebrity PR',
        paragraphs: ['There is no fixed price. These are the things that change the quote; we share it after a private brief.'],
        table: {
          caption: 'What affects the cost of celebrity PR',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Retainer or campaign', 'A monthly image plan versus one release or one moment.'],
            ['Media and portals', 'How many features, interviews and portal stories each month.'],
            ['Paparazzi coverage', 'How many planned appearances and pages.'],
            ['Fan clubs and trends', 'Fan club coordination, birthday and release trends.'],
            ['Social media', 'Content guidance only, or full account management.'],
            ['Crisis cover', 'Standby support if something breaks.'],
          ],
        },
      },
      {
        id: 'celebrity-guides',
        eyebrow: 'Guides',
        title: 'Celebrity PR guides from our team',
        items: [
          { label: 'Basics', title: 'What Does a Celebrity PR Agency Do?', desc: 'The work, the team and the limits.', href: '/blog/what-does-a-celebrity-pr-agency-do' },
          { label: 'Cost', title: 'Celebrity PR Cost in India', desc: 'What drives the price.', href: '/blog/celebrity-pr-cost-india' },
          { label: 'Choosing', title: 'How Actors Choose a PR Agency', desc: 'A practical checklist.', href: '/blog/how-actors-choose-a-pr-agency' },
          { label: 'Team', title: 'Who Is on a Celebrity’s PR Team?', desc: 'Roles explained.', href: '/blog/who-is-on-a-celebrity-pr-team' },
          { label: 'Meaning', title: 'What Does PR Mean for an Actor?', desc: 'The team, the work and paid PR.', href: '/blog/what-does-pr-mean-for-actors' },
          { label: 'Compare', title: 'Publicist vs PR Agency', desc: 'Which one an actor needs.', href: '/blog/publicist-vs-pr-agency-for-actors' },
          { label: 'Debut', title: 'PR for Debut Actors', desc: 'A plan for a first release.', href: '/blog/celebrity-pr-for-debut-actors' },
          { label: 'Crisis', title: 'Crisis PR Guide for Indian Celebrities', desc: 'What to do when something breaks.', href: '/blog/crisis-pr-guide-for-indian-celebrities' },
        ],
      },
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'bigg-boss-pr',
    name: 'Bigg Boss PR',
    icon: 'Tv',
    group: 'Talent',
    short: 'Contestant PR, fan armies, voting appeals and finale trends for Bigg Boss contestants.',
    h1: 'Bigg Boss PR agency — contestant PR from entry day to finale',
    metaTitle: 'Bigg Boss PR Agency for Contestants',
    metaDescription:
      'Bigg Boss PR agency for contestants: a Bigg Boss PR team for fan armies, voting campaigns, X trends and the finale push. Bigg Boss 17 to 20.',
    mainKeyword: 'Bigg Boss PR agency',
    serviceType: 'Bigg Boss contestant public relations',
    intro: [
      'Bigg Boss PR is the work done outside the house for a contestant while they can’t speak for themselves: running their Instagram and X, organising fan clubs, sharing episode clips and memes, and planning X trends and voting reminders. PXR Infinity is a Bigg Boss PR agency in India, and our Bigg Boss PR team does this for contestants and their families from before entry day to the finale.',
      'Ghar ke andar aap, bahar hum. Inside the Bigg Boss house, a contestant can’t explain context, reply to trolls or ask for votes. Outside, a single clip can set the narrative for a whole week. That’s why Bigg Boss contestant PR matters: the contestants who go deep into the season almost always have a strong team outside.',
      'PXR Infinity is a Bigg Boss PR agency. Our Bigg Boss PR team has worked with contestants from Bigg Boss 17, 18, 19 and 20 — including Munawar Faruqui, Rajat Dalal, Mridul Tiwari and Qazi Touqeer — running their social media, Bigg Boss fan army, X trends and Bigg Boss voting campaign from entry day to the finale.',
      'Everything we do runs on real fans and real pages, with no fake votes or fake engagement — just a well-organised team that keeps your contestant visible, defended and in the conversation every single day.',
    ],
    deliverables: [
      { title: 'Pre-entry setup', desc: 'Profile clean-up, handover plan for the contestant’s accounts, fan page network and launch content ready for day one.' },
      { title: 'Contestant social media management', desc: 'Daily posts, stories and replies on the contestant’s own Instagram and X while they are inside the house.' },
      { title: 'Episode edits & memes', desc: 'Highlight clips, edits and memes from every episode, shared across meme pages and fan pages within hours.' },
      { title: 'Bigg Boss fan army', desc: 'Organised fan clubs and fan pages that grow all season and show up for every nomination and task.' },
      { title: 'Bigg Boss Twitter trends', desc: 'Weekly X trends for the contestant, plus a big finale-week trend push. 650+ trends run across our campaigns.' },
      { title: 'Voting campaigns & finale push', desc: 'Clear, repeated voting appeals each nomination week and maximum visibility in the final weeks.' },
    ],
    process: [
      { title: 'Family / team brief', desc: 'Contestant personality, strengths, risks and goals for the season.' },
      { title: 'Season plan', desc: 'Week-by-week PR, trend and voting calendar.' },
      { title: 'Live season ops', desc: 'Daily content, monitoring and quick narrative response after every episode.' },
      { title: 'Finale & after', desc: 'Finale trend and voting push, then post-show career momentum.' },
    ],
    idealFor: ['Bigg Boss contestants (Hindi and regional seasons)', 'Contestant families and managers', 'Wildcard entries joining mid-season', 'Ex-contestants building a career after the show'],
    faqs: [
      { q: 'When should a Bigg Boss contestant’s team contact a PR agency?', a: 'Ideally before entry, so profiles, fan pages and content are ready on day one. We can also join mid-season — many teams call us after the first nomination.' },
      { q: 'How do your Bigg Boss voting campaigns work?', a: 'We organise real fans: clear voting appeals on every platform, reminders through fan pages and meme pages, and trends during the voting window. We never use fake votes or fake accounts.' },
      { q: 'How do you build a Bigg Boss fan army?', a: 'We bring the contestant’s supporters into organised fan clubs with one shared message, a daily posting plan and live X Spaces, then grow those clubs through episode edits and meme pages all season.' },
      { q: 'Have you worked with Bigg Boss contestants before?', a: 'Yes — contestants from Bigg Boss 17, 18, 19 and 20, including Munawar Faruqui, Rajat Dalal, Mridul Tiwari and Qazi Touqeer. Read the Rajat Dalal and Mridul Tiwari case studies for details.' },
      { q: 'Can you promise a win?', a: 'No. Results depend on the show, the contestant’s journey and the public vote. What we commit to is consistent, professional support outside the house every day of the season.' },
      { q: 'Who runs the contestant’s Instagram and X while they are inside?', a: 'Usually the family or manager hands account access to a small trusted team. We run the accounts day to day, post in the contestant’s voice, and agree in advance what we will and won’t say on their behalf.' },
      { q: 'What happens when a clip from the house goes against the contestant?', a: 'We move fast with context: the full sequence, what happened before and after, and the contestant’s own past words where relevant. Fan clubs get one calm response line to use, so the reply sounds united instead of angry. We don’t attack other contestants or their families.' },
      { q: 'Do you work on regional Bigg Boss seasons?', a: 'Yes. The same approach works for regional seasons. We pick meme pages, media pages and creators that speak the season’s language.' },
      { q: 'Is it worth hiring a Bigg Boss PR team for a short stay in the house?', a: 'Even a contestant who leaves early benefits from a clean, active social presence and a steady narrative. Many careers are built on how people remember the contestant after the show, not on how long they stayed.' },
      { q: 'How much does Bigg Boss PR cost?', a: 'It depends on how early you start, how many weeks we cover, the size of the fan club operation and how many trends and media placements the plan needs. Read our guide on Bigg Boss PR cost, then WhatsApp us for a quote based on your plan.', cta: { label: 'Read: Bigg Boss PR cost', href: '/blog/bigg-boss-pr-cost' } },
      { q: 'Do Bigg Boss contestants have PR teams?', a: 'Many do. While a contestant is inside the house, someone outside has to run their accounts, answer fans and keep their supporters organised, and many families bring in a PR team to do that.' },
      { q: 'What does a Bigg Boss PR team actually do?', a: 'It runs the contestant’s Instagram and X, gets fan clubs behind one message, shares episode clips and memes within hours, plans X trends and voting reminders, and responds calmly when a clip goes against the contestant.' },
      { q: 'Can PR change Bigg Boss voting results?', a: 'PR can’t change how votes are counted. What it does is make sure people who already like a contestant see their best moments, know when voting is open and remember to vote. We only work with real fans, never fake votes or fake accounts.' },
      { q: 'Does Bigg Boss PR mean negative PR against other contestants?', a: 'Not with us. We don’t attack other contestants or their families. Every post is about supporting our contestant, because hate campaigns usually backfire on the person they’re meant to help.' },
      { q: 'How do I find a PR team for Bigg Boss?', a: 'Look for a team that can show real Bigg Boss results with links, tells you who will run the accounts every day, and says plainly what it won’t do. Our guide to choosing a reality show PR agency has a checklist and red flags.', cta: { label: 'Read: how to choose a reality show PR agency', href: '/blog/how-to-choose-the-best-reality-show-pr-agency' } },
      { q: 'How much does a PR agent cost for Bigg Boss?', a: 'There is no fixed rate. It depends on when you start, how many weeks are covered, how many fan clubs, trends and media placements the plan needs, and the language of the season. We share a quote after a short brief with the family or manager.', cta: { label: 'Read: Bigg Boss PR cost', href: '/blog/bigg-boss-pr-cost' } },
      { q: 'How do you get into Bigg Boss?', a: 'Contestants are chosen by the show’s casting team, usually from people already in the news or with a strong following. A PR team can’t get anyone selected, but an active, well-presented profile and recent coverage help you get noticed by casting teams.', cta: { label: 'Read: how to get into Bigg Boss', href: '/blog/how-to-get-into-bigg-boss-or-splitsvilla' } },
      { q: 'How do fans vote in Bigg Boss 20?', a: 'Fans vote for nominated contestants on the official platform the channel announces, during the window between the nomination episode and the eviction episode. Our voting guide has the step-by-step methods with official links.', cta: { label: 'Read: how Bigg Boss voting works', href: '/blog/how-does-bigg-boss-voting-work' } },
      { q: 'Do you have a Bigg Boss Tamil PR team?', a: 'We plan Tamil, Telugu and other regional seasons separately, with pages, creators and content in the season’s language. See our regional Bigg Boss PR page for how that works.', cta: { label: 'Regional Bigg Boss PR', href: '/services/reality-show-pr/regional-bigg-boss' } },
    ],
    related: ['reality-show-pr', 'x-twitter-trends', 'celebrity-pr'],
    relatedPosts: ['bigg-boss-pr-cost', 'how-to-become-popular-in-bigg-boss', 'how-does-bigg-boss-voting-work'],
    sections: [
      {
        id: 'what-is-bigg-boss-pr',
        eyebrow: 'Definition',
        title: 'What is Bigg Boss PR?',
        paragraphs: [
          'Bigg Boss PR is the public relations work done outside the house for a contestant who can’t post, reply or explain themselves while they are inside. It covers their Instagram and X, fan clubs, episode clips and memes, X trends, voting reminders and media coverage, and it starts before entry day and runs past the finale. The aim is simple: people who like the contestant see their best moments and know when to vote.',
          'At PXR Infinity we run it as a week-by-week season plan agreed with the family or manager: one message for fan clubs each week, clips out within hours of each episode, trends around nominations and big moments, and a calm, factual response when a clip goes against the contestant. For the meaning of the term itself, read [what PR means in Bigg Boss](/blog/what-is-pr-in-bigg-boss).',
        ],
      },
      {
        id: 'seasons',
        eyebrow: 'Season by season',
        title: 'Bigg Boss 17 to 20: contestants we’ve worked with',
        paragraphs: [
          'Every season brings new format twists, a new set of housemates and a different mood among fans. The work outside stays mostly the same: keep the contestant visible, explain their side when it’s needed, and keep their supporters organised.',
        ],
        items: [
          { label: 'Bigg Boss 17', title: 'Munawar Faruqui', desc: 'Contestant PR and fan support across the season.' },
          { label: 'Bigg Boss 18', title: 'Rajat Dalal', desc: 'One message across every fan club, daily posting, live X Spaces and the finale push. #RajatIsTheBoss logged 210K mentions in five days.', href: '/work/rajat-dalal-bigg-boss-18-pr-campaign' },
          { label: 'Bigg Boss 19', title: 'Mridul Tiwari', desc: 'One message a week and X trends around key moments. Three trends reached #1 in India.', href: '/work/mridul-tiwari-bigg-boss-19-x-trends' },
          { label: 'Bigg Boss 20', title: 'Qazi Touqeer', desc: 'Contestant PR, fan clubs and trends during the season.' },
        ],
      },
      {
        id: 'before-during-after',
        eyebrow: 'Before, during and after',
        title: 'What a Bigg Boss PR team does at each stage',
        items: [
          {
            label: 'Before entry',
            title: 'Get the ground ready',
            desc: 'Clean up the profiles, decide who runs the accounts, write the contestant’s story in three lines, collect family photos, line up fan pages, and plan the entry-day posts and first trend.',
          },
          {
            label: 'During the season',
            title: 'Run it every day',
            desc: 'Post after every episode, get clips and memes out within hours, give fan clubs one message a week, trend around nominations and big moments, and stay calm when a clip goes against the contestant.',
          },
          {
            label: 'After the show',
            title: 'Turn attention into a career',
            desc: 'Interviews, paps coverage, brand deals, music videos and creator collabs, while people still remember the contestant’s journey.',
          },
        ],
      },
      {
        id: 'why-different',
        eyebrow: 'Why Bigg Boss is different',
        title: 'Why Bigg Boss contestant PR is its own job',
        paragraphs: [
          'Bigg Boss runs every day for about three months, and the talk outside moves faster than the episodes. One clip can decide how people see a contestant for the rest of the week, and the contestant can’t reply, explain or even say thank you. Everything outside depends on the people they left behind.',
          'So the work looks different from regular celebrity PR. We plan week to week. Content goes out within hours of an episode. Fan clubs get one message a week, because twenty clubs saying twenty different things just cancel each other out. Voting reminders stay simple and go out on every platform. And when the house turns against a contestant, we respond quickly and calmly, with facts.',
          'There are also things we don’t do. We don’t go after other contestants or their families, we don’t use fake accounts, and we don’t promise a trophy. We make sure the people who already like a contestant can see them, understand them and get behind them properly.',
        ],
      },
      {
        id: 'bigg-boss-guides',
        eyebrow: 'Guides',
        title: 'Bigg Boss PR guides from our team',
        items: [
          { label: 'Cost', title: 'How Much Does Bigg Boss PR Cost?', desc: 'What goes into a Bigg Boss PR budget and how to plan one.', href: '/blog/bigg-boss-pr-cost' },
          { label: 'Voting', title: 'How Does Bigg Boss Voting Work?', desc: 'A simple guide to voting windows, nominations and appeals.', href: '/blog/how-does-bigg-boss-voting-work' },
          { label: 'Popularity', title: 'How to Become Popular in Bigg Boss', desc: 'What viewers connect with, and how the outside team helps.', href: '/blog/how-to-become-popular-in-bigg-boss' },
          { label: 'Fan armies', title: 'Bigg Boss PR: How Contestants Build Fan Armies', desc: 'How organised fan clubs form and grow during a season.', href: '/blog/bigg-boss-pr-how-contestants-build-fan-armies' },
          { label: 'Hinglish', title: 'Bigg Boss Mein Vote Kaise Badhaye?', desc: 'Votes badhane ke practical tareeke, Hinglish mein.', href: '/blog/bigg-boss-mein-vote-kaise-badhaye' },
          { label: 'Guide', title: 'How to Prepare PR Before Entering a Reality Show', desc: 'A pre-entry checklist for contestants and families.', href: '/blog/how-to-prepare-pr-before-entering-a-reality-show' },
          { label: 'Guide', title: 'Fan Club Guide for Contestants', desc: 'Roles, rules and a weekly plan for fan club admins.', href: '/blog/fan-club-guide-for-contestants' },
          { label: 'X trends', title: 'X Trends for Reality Show Contestants', desc: 'A week-by-week trend calendar for a season.', href: '/blog/x-trends-for-reality-show-contestants' },
          { label: 'Meaning', title: 'PR in Bigg Boss: Full Form and Meaning', desc: 'What PR means in Bigg Boss and what PR teams do.', href: '/blog/what-is-pr-in-bigg-boss' },
          { label: 'Team', title: 'Who Works on a Contestant’s PR?', desc: 'The roles on a Bigg Boss PR team.', href: '/blog/bigg-boss-contestant-team-roles' },
          { label: 'Telugu', title: 'Bigg Boss Voting Telugu', desc: 'How voting works in the Telugu season.', href: '/blog/bigg-boss-voting-telugu' },
          { label: 'Regional', title: 'Regional Bigg Boss PR', desc: 'Telugu, Tamil and other regional seasons.', href: '/services/reality-show-pr/regional-bigg-boss' },
          { label: 'Choosing', title: 'How to Choose a Reality Show PR Agency', desc: 'A checklist, red flags and how we measure up.', href: '/blog/how-to-choose-the-best-reality-show-pr-agency' },
          { label: 'Family', title: 'Bigg Boss Contestant Family Guide', desc: 'What to do while they’re inside.', href: '/blog/bigg-boss-contestant-family-guide' },
        ],
      },
      whyChooseServiceSection(
        '/services/bigg-boss-pr',
        'PXR Infinity is a results-led [reality show PR agency](/services/reality-show-pr), and one of the few agencies that has run Bigg Boss, Lock Upp and Rise & Fall campaigns. Every result below links to the work behind it.',
      ),
      {
        // TODO(Sid): add confirmed ₹ ranges here only if you want them public. No figures until then.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the price of Bigg Boss PR',
        paragraphs: [
          'There’s no fixed price for Bigg Boss PR, because every season plan is different. The quote depends on a few things you can usually decide before entry day. We share it after a short brief with the family or manager.',
        ],
        table: {
          caption: 'What affects the price of Bigg Boss PR',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['When you start', 'Starting before entry means profile prep, a content bank and fan page setup. Joining mid-season skips some of that but needs a faster ramp-up.'],
            ['How many weeks we cover', 'A full season runs for about three months; some families want only nomination weeks or the finale stretch.'],
            ['Size of the fan club work', 'More fan clubs and pages means more coordination every week.'],
            ['Number of X trends', 'Weekly trends, extra trends for big moments and a finale push add up differently.'],
            ['Media and meme page placements', 'How many portal features, meme pages and media pages the plan includes.'],
            ['Languages', 'Regional seasons need pages and creators in that language.'],
            ['After the show', 'Interviews, paps coverage and collabs after the finale are planned as a separate phase.'],
          ],
        },
      },
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'reality-show-pr',
    name: 'Reality Show PR',
    icon: 'Tv',
    group: 'Talent',
    short: 'Season PR, fan armies and voting campaigns for contestants of Rise & Fall, Lock Upp, Splitsvilla, Roadies and OTT reality shows.',
    h1: 'Reality show PR agency in India for Rise and Fall, Lock Upp, Splitsvilla and OTT shows',
    metaTitle: 'Reality Show PR Agency in India',
    metaDescription:
      'Reality show PR agency in India for contestant promotion: Rise and Fall PR, Lock Upp PR, fan club management, voting appeals and finale trends.',
    mainKeyword: 'reality show PR agency India',
    serviceType: 'Reality show public relations',
    intro: [
      'Reality show PR is the work done outside a show to keep a contestant visible and supported while they can’t speak for themselves: their accounts, fan clubs, episode content, X trends, media coverage and voting appeals. PXR Infinity is a reality show PR agency in India that runs this for contestants, families and producers on Rise and Fall, Lock Upp, Splitsvilla and OTT reality shows.',
      'Inside the house, contestants can’t defend themselves, explain context or ask for votes. Outside, narratives form in hours. As a reality show PR agency in India, we run reality show contestant promotion from the outside — so the story people hear is the right one.',
      // TODO(Sid): confirm real Roadies work before any Roadies contestant PR page or FAQ is added (Roadies is only named here).
      'PXR Infinity runs season-long PR for Rise & Fall, Lock Upp, Splitsvilla, Roadies, Khatron Ke Khiladi and OTT reality formats like The Alliance. Our Rise and Fall PR and Lock Upp PR work covers fan club management, episode content, media and voting appeals, and we work with families and managers from before entry to the finale and beyond. (For Bigg Boss, see our dedicated Bigg Boss PR page.)',
    ],
    introLinks: [{ label: 'Lock Upp PR for contestants', href: '/services/reality-show-pr/lock-upp' }],
    deliverables: [
      { title: 'Pre-entry setup', desc: 'Profile clean-up, social handover plan, fan page network and launch content.' },
      { title: 'Daily episode coverage', desc: 'Highlight clips, edits and memes from every episode, posted fast.' },
      { title: 'Fan club management', desc: 'Organised fan clubs and pages that grow and stay active all season.' },
      { title: 'X trends & media', desc: 'Weekly trends plus portal and paps coverage of key moments.' },
      { title: 'Voting campaigns', desc: 'Clear, consistent voting appeals across platforms each nomination week.' },
      { title: 'Finale push', desc: 'Maximum visibility in the final weeks when votes matter most.' },
    ],
    process: [
      { title: 'Family / team brief', desc: 'Contestant personality, strengths, risks and goals.' },
      { title: 'Season plan', desc: 'Week-by-week PR, trend and voting calendar.' },
      { title: 'Live season ops', desc: 'Daily content, monitoring and narrative response.' },
      { title: 'Finale & after', desc: 'Finale campaign and post-show career momentum.' },
    ],
    idealFor: ['Rise & Fall and Lock Upp contestants', 'Splitsvilla, Roadies and Khatron Ke Khiladi contestants', 'OTT reality show casts and producers', 'Contestant families and managers'],
    faqs: [
      { q: 'Do you handle Rise and Fall PR and Lock Upp PR?', a: 'Yes. Our reality show work includes Rise & Fall Season 2 and Lock Upp Seasons 1 and 2, alongside Bigg Boss and Prime Video’s The Alliance.' },
      { q: 'When should a contestant’s team contact you?', a: 'Ideally before the contestant enters the house, so profiles, fan pages and content are ready on day one. We can also join mid-season.' },
      { q: 'Who do you coordinate with while the contestant is inside?', a: 'Usually the family, manager or a trusted person holding the social media handover. All decisions are agreed with them.' },
      { q: 'Can you promise a win or a top finish?', a: 'No. Results depend on the show, the contestant’s journey and the public vote. What we commit to is consistent, professional work that gives the contestant the strongest possible support outside the house.' },
      { q: 'Is this confidential?', a: 'Yes. We never disclose which contestants we work with without permission.' },
      { q: 'What does a reality show PR agency do?', a: 'It handles everything outside the show for a contestant: setting up profiles before entry, running their accounts, posting episode clips and memes, organising fan clubs, planning X trends, getting media coverage, sharing voting appeals and planning the finale and the weeks after.' },
      { q: 'Do you also handle Bigg Boss?', a: 'Yes. Bigg Boss has its own season rhythm, so it has its own page: see our Bigg Boss PR service. This page covers the other reality formats.' },
      { q: 'Do you work on OTT reality shows?', a: 'Yes. For Prime Video’s The Alliance we ran a season-long X campaign covering all 42 daily episodes, ending with the #1 finale-day trend in India.' },
      { q: 'What happens after the contestant leaves the show?', a: 'The weeks after an exit are when interest peaks. We line up interviews, paps coverage, collabs and a steady posting plan so the attention from the season turns into a lasting audience.' },
      { q: 'How much do PR agencies charge for a reality show contestant?', a: 'PR agencies usually quote by scope, not a fixed rate: when you start, how many weeks are covered, the size of the fan club work, and how many trends and media placements the plan needs. We share ours after a short brief.', cta: { label: 'Read: PR agency cost in India', href: '/blog/pr-agency-charges-in-india' } },
      { q: 'Do reality show contestants get paid?', a: 'Contestants are generally paid under their contract with the production. The amount and structure are private and differ from person to person, so figures quoted online are usually guesses.', cta: { label: 'Read: do reality show contestants get paid?', href: '/blog/do-reality-show-contestants-get-paid' } },
      { q: 'Which PR team do reality show contestants use?', a: 'Most contestants’ families or managers hire a specialist reality show PR team rather than a general PR firm, because the work is daily and season-long. Ask for linked results from past seasons before you choose.', cta: { label: 'Read: how to choose a reality show PR agency', href: '/blog/how-to-choose-the-best-reality-show-pr-agency' } },
      { q: 'How much does reality show PR cost?', a: 'It depends on the show, when you start, how many weeks we cover and how many trends, pages and media placements the plan needs. We share a quote after a short brief.' },
    ],
    related: ['bigg-boss-pr', 'x-twitter-trends', 'celebrity-pr'],
    relatedPosts: ['how-to-build-a-fan-base-on-social-media', 'reality-show-fan-army-kaise-banaye', 'how-celebrities-manage-pr-in-reality-shows'],
    sections: [
      {
        id: 'proof',
        eyebrow: 'Real example',
        title: 'Reality show PR in practice: Niharika Tiwari, Rise and Fall Season 2',
        paragraphs: [
          'Niharika came to Rise and Fall Season 2 from Gidam in Bastar, up against film, TV and political names with far bigger fan bases. Over a seven-week campaign (19 September to 5 November 2026) we told her story as a small-town journey to national TV and turned her gameplay into posts people shared.',
        ],
        items: [
          { label: 'Meme pages', title: '450+', desc: 'Meme pages in the campaign.' },
          { label: 'Media pages', title: '143', desc: 'Posts on reality and entertainment media pages.' },
          { label: 'Interviews', title: '6', desc: 'Interviews with national outlets.' },
          { label: 'Case study', title: 'Read the full case study', desc: 'What we did, week by week, and what came of it.', href: '/work/niharika-tiwari-rise-and-fall-finalist' },
        ],
      },
      {
        id: 'shows',
        eyebrow: 'Reality show PR by show',
        title: 'Reality show PR for every show',
        paragraphs: ['Each show has its own rhythm, so each has its own page. Pick the show your contestant is on.'],
        items: [
          { label: 'Bigg Boss', title: 'Bigg Boss PR', desc: 'Contestant PR from entry day to finale, for Bigg Boss 17 to 20.', href: '/services/bigg-boss-pr' },
          { label: 'Lock Upp', title: 'Lock Upp PR', desc: 'Contestant PR for Lock Upp’s jail format, in Season 1 and Season 2.', href: '/services/reality-show-pr/lock-upp' },
          { label: 'Splitsvilla', title: 'Splitsvilla contestant PR', desc: 'Profiles, fan pages and trends for a dating reality show.', href: '/services/reality-show-pr/splitsvilla' },
          { label: 'Rise & Fall', title: 'Rise & Fall Season 2 winner', desc: 'The season-long campaign behind the winner: the case study.', href: '/work/shehzad-poonawalla-rise-and-fall-winner' },
          { label: 'Regional', title: 'Regional Bigg Boss PR', desc: 'Bigg Boss Telugu, Tamil and other regional seasons, in the audience’s language.', href: '/services/reality-show-pr/regional-bigg-boss' },
          { label: 'Contestants & families', title: 'Reality show contestant PR', desc: 'What we do for contestants and their families, on any show.', href: '/pr-for-reality-show-contestants' },
        ],
      },
      whyChooseServiceSection(
        '/services/reality-show-pr',
        'PXR Infinity is a results-led reality show PR agency: one of the few agencies that has run Bigg Boss, Lock Upp and Rise & Fall campaigns, and the team behind a Rise & Fall winner. Every result below links to the work behind it.',
      ),
      {
        // TODO(Sid): add confirmed ₹ ranges here only if you want them public. No figures until then.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the price of reality show PR',
        paragraphs: [
          'There’s no fixed price, because every show and every contestant’s plan is different. These are the things that change the quote. We share it after a short brief with the family, manager or production team.',
        ],
        table: {
          caption: 'What affects the price of reality show PR',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['The show and its format', 'A daily show with live voting needs more every week than a weekly one with no public vote.'],
            ['When you start', 'Starting before entry means profile prep, a content bank and fan page setup.'],
            ['How many weeks we cover', 'The full season, only the voting weeks, or the finale stretch.'],
            ['Fan club and page work', 'How many fan clubs, meme pages and media pages the plan needs.'],
            ['X trends', 'How many trends, and whether there’s a finale push.'],
            ['Media coverage', 'Interviews and portal features during and after the show.'],
            ['After the show', 'Interviews, paps coverage and collabs, planned as a separate phase.'],
          ],
        },
      },
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'movie-web-series-promotion',
    name: 'Movie & Web Series Promotion',
    icon: 'Clapperboard',
    group: 'Entertainment',
    short: 'Trailer buzz, meme campaigns and release-week hype for films and OTT shows.',
    h1: 'Movie promotion in India for films, web series and OTT',
    metaTitle: 'Movie Promotion in India for Films & OTT',
    metaDescription:
      'Movie promotion in India for films, web series and OTT: trailer day, meme pages, creators and X trends. A #1 finale-day trend for The Alliance.',
    mainKeyword: 'movie promotion',
    serviceType: 'Film and OTT promotion',
    intro: [
      'Movie promotion is getting people talking about a film or series before and during release: trailer-day buzz, memes from its scenes, X trends, creator reactions and media coverage, planned phase by phase. PXR Infinity handles film promotion for producers, studios and OTT platforms, and ran the X campaign behind Prime Video’s The Alliance.',
      'A release has one shot. If people aren’t talking about it in the first week, the algorithm and the audience move on. As a movie promotion agency in India, we build that first-week conversation — because digital buzz now decides footfalls and watch-time as much as posters ever did.',
      'From trailer promotion to release week, we handle web series promotion and work as an OTT promotion agency for platforms and producers: memes from your scenes, trending hashtags, creator reactions and constant media presence. For regional film promotion, we pick pages and creators that speak your audience’s language.',
    ],
    deliverables: [
      { title: 'Campaign roadmap', desc: 'Phase-wise plan: teaser, trailer, songs, release week, post-release.' },
      { title: 'Scene-based meme campaigns', desc: 'Memes and edits from your footage across meme pages.' },
      { title: 'Trailer promotion & release trends', desc: 'X trends and creator posts timed to trailer drops and release day.' },
      { title: 'Influencer reactions & reviews', desc: 'Creators reacting, reviewing and recommending.' },
      { title: 'Media & paps coverage', desc: 'Cast visibility, event coverage and portal features.' },
      { title: 'Post-release sustain', desc: 'Keep word-of-mouth going in week two and beyond.' },
    ],
    process: [
      { title: 'Asset review', desc: 'Footage, songs, cast availability and release dates.' },
      { title: 'Phase plan', desc: 'What goes live when, and on which platforms.' },
      { title: 'Campaign waves', desc: 'Memes, trends and creators in planned bursts.' },
      { title: 'Release report', desc: 'Reach, conversation volume and coverage by phase.' },
    ],
    idealFor: ['Film producers and studios', 'OTT platforms and production houses', 'Independent and regional films', 'Short films and digital series'],
    faqs: [
      { q: 'What is film promotion?', a: 'Film promotion is the work that makes audiences aware of a film and want to watch it: posters, trailers, interviews, events and online buzz from memes, X trends and creators. Movie promotion and film promotion mean the same thing. We handle the digital side.' },
      { q: 'What are good movie promotion ideas?', a: 'Scene memes from the teaser, a trailer-day X trend, creator reaction videos, cast appearances on paps pages, a song-led reels push and a release-week hashtag. Pick the ones that suit the film’s audience and phase.', cta: { label: 'Read: movie promotion strategy', href: '/blog/movie-promotion-strategy-india' } },
      { q: 'How early should movie promotion start?', a: 'Ideally from the first teaser, a few weeks before release. Shorter timelines are possible and work best with a bigger push in release week.' },
      { q: 'Do you promote OTT web series?', a: 'Yes. We’ve run a season-long X campaign for Prime Video’s The Alliance, covering all 42 daily episodes. Web series promotion follows the same idea: keep the conversation going episode by episode.' },
      { q: 'Do you work on regional films?', a: 'Yes. For regional film promotion we select meme pages, creators and portals that match the language and region of your audience.' },
      { q: 'Can you work alongside our main marketing agency?', a: 'Absolutely. Many producers bring us in specifically for memes, trends and creator buzz while another agency handles ATL.' },
      { q: 'What do you need from us to start?', a: 'Release dates, the assets you can share (posters, teaser, trailer, songs, stills, BTS), which cast members are available for interviews and appearances, and anything that must stay under embargo.' },
      { q: 'Can you make memes from our footage before release?', a: 'Yes, from the assets you approve. We share the meme plan and drafts for sign-off, and nothing from unreleased footage goes out without your OK.' },
      { q: 'How do you promote an OTT premiere differently from a theatrical release?', a: 'A theatrical release is about the first weekend’s footfalls. An OTT premiere is about getting people to press play and keep watching, so we keep the conversation going for longer: episode moments, character memes and weekly trends.' },
      { q: 'Do you handle trailer promotion only?', a: 'Yes, if that’s what you need. Trailer day is one of the best moments for an X trend, creator reactions and meme pages, and it can be run as a stand-alone campaign.' },
      { q: 'How do you measure a film campaign?', a: 'By phase: reach and engagement on meme and creator posts, X trend positions and post counts, media coverage links, and conversation volume around release. You get one report with every link and screenshot.' },
      { q: 'Can you promise box-office numbers or views?', a: 'No. Box office and views depend on the film, the competition and many things outside a campaign. We commit to a clear plan, on-time delivery and honest reporting.' },
      { q: 'What do film marketing companies in India do?', a: 'They plan how a film is seen before and during release: posters, trailers, media, digital buzz, creators and events. We focus on the digital side, meme pages, X trends, creators and portals, and often work alongside a film’s main marketing agency.', cta: { label: 'Read: what film marketing companies do', href: '/blog/film-marketing-companies-in-india-what-they-do' } },
      { q: 'Do you have a PR team for movies?', a: 'Yes. Our PR team for movies handles cast interviews, portal features and paps coverage around the trailer, songs and release, alongside the digital campaign.' },
      { q: 'Which movie promotion websites and pages do you use?', a: 'Entertainment news portals, film and OTT pages on Instagram, meme pages, YouTube creators and X. The mix depends on the film’s audience and language; we share the list in the plan before anything is booked.' },
    ],
    related: ['meme-marketing', 'x-twitter-trends', 'influencer-marketing'],
    relatedPosts: ['meme-marketing-examples-india', 'x-trends-for-film-and-ott-releases', 'influencer-vs-meme-marketing-for-brands'],
    sections: [
      {
        id: 'release-lifecycle',
        eyebrow: 'The release lifecycle',
        title: 'Movie promotion, phase by phase',
        paragraphs: [
          'Most releases go through the same five moments, and each one needs something different. We plan them together so each one sets up the next.',
        ],
        items: [
          { label: '01', title: 'Announcement', desc: 'First look and title reveal. This is about getting people to remember the name: media pages, a launch post plan and the first hashtag.' },
          { label: '02', title: 'Teaser', desc: 'Short and meant to make people curious. Meme pages, fan theories and creator reactions do most of the work here.' },
          { label: '03', title: 'Trailer day', desc: 'Usually the biggest online moment before release. An X trend, creator reactions, meme pages and portal coverage, all within a few hours.' },
          { label: '04', title: 'Release week', desc: 'Now it’s about getting people to buy a ticket or press play. Reviews, audience reactions, scene memes, paps coverage and a release-day trend.' },
          { label: '05', title: 'OTT premiere', desc: 'For streaming, it’s about getting people to start and keep watching. Episode and character memes, weekly trends and a finale push for series.' },
        ],
      },
      {
        id: 'scene-memes',
        eyebrow: 'Meme marketing for films',
        title: 'Turning your scenes into memes people share',
        paragraphs: [
          'Films and series spread fastest through their own moments: a dialogue that fits everyday life, a reaction shot that works for anything, a character people recognise. When meme pages pick those up, the film turns up in DMs and group chats before people have even seen a poster.',
          'We go through the assets you approve, pick the moments that would make good memes, and match them to pages whose followers fit the film, from Bollywood and OTT pages to college humour, cricket and regional pages. You see the plan and the drafts before anything goes live. Our post on meme marketing examples from India has formats that work.',
        ],
      },
      {
        id: 'measure',
        eyebrow: 'Reporting',
        title: 'How we measure a film promotion campaign',
        paragraphs: [
          'Each phase gets its own numbers, so you can see what it did. Meme pages and creators: posts, reach and engagement, with every link. X: peak position in India, how long each trend lasted and the post count X showed. Media: every coverage link with the outlet and date. Around release we also track how much people are talking about the title.',
          'You get a short update after each phase and a full report at the end. If something didn’t work, we’ll say so and change the next phase.',
        ],
      },
      {
        id: 'promoted',
        eyebrow: 'Work',
        title: 'Films and shows we’ve promoted',
        table: {
          caption: 'Films and shows promoted by PXR Infinity',
          head: ['Title', 'Type', 'Platform', 'What we did'],
          rows: promotedTitles.map((t) => [t.title, t.type, t.platform, t.work]),
        },
      },
      {
        id: 'trend-proof',
        eyebrow: 'X trend proof',
        title: 'X trends for releases',
        paragraphs: [
          'For Prime Video’s The Alliance we ran X coverage across all 42 daily episodes of the six-week season and planned a finale-day trend that reached #1 in India.',
          'For films and series we usually trend on trailer day, release day and the premiere, with meme pages and creators running alongside so it reaches Instagram too. There are more examples on our X trends page.',
        ],
      },
      ...(regionalLanguages.length
        ? [
            {
              id: 'regional',
              eyebrow: 'Regional film promotion',
              title: 'Languages we cover',
              paragraphs: [
                `We run film and series campaigns in ${regionalLanguages.join(', ')}, with meme pages, creators and portals that speak to each audience in its own language.`,
              ],
            },
          ]
        : []),
      {
        id: 'social-media',
        eyebrow: 'Digital movie promotion',
        title: 'Movie promotion on social media, campaign by campaign',
        paragraphs: [
          'Digital movie promotion now carries most of a film’s conversation: Instagram reels and meme pages, X trends, YouTube reactions and entertainment portals. A movie promotion campaign with us plans each of those around the release lifecycle above, so trailer day, songs and release week each have their own push.',
          'As a movie marketing agency we focus on earned and creator-led buzz rather than ad buying, and we work alongside your main agency if you have one. For trailer day on its own, see [trailer promotion services](/services/movie-web-series-promotion/trailer-promotion). For OTT shows and web series, see [PR for OTT shows](/pr-for-ott-shows). Our [movie promotion strategy](/blog/movie-promotion-strategy-india) guide sets out the full plan, and [movie promotion cost in India](/blog/movie-promotion-cost-india) covers the budget.',
        ],
      },
      {
        id: 'punjabi',
        eyebrow: 'Regional films',
        title: 'Punjabi movie promotion',
        paragraphs: [
          'Punjabi films travel through music, comedy and the diaspora as much as through trailers. For Punjabi movie promotion we plan around the songs first, use Punjabi meme and comedy pages and creators, and time posts for audiences in Punjab and abroad. Content is written in Punjabi, not translated from Hindi.',
          // TODO(Sid): name a Punjabi film here only if you have promoted one and can name it (add it to lib/data/promoted.ts).
        ],
      },
      {
        id: 'south',
        eyebrow: 'Regional films',
        title: 'South movie promotion: Telugu, Tamil, Kannada and Malayalam',
        paragraphs: [
          'South Indian films have some of the most organised fan bases in the country, so fan clubs, X trends and release-day celebrations matter as much as meme pages. A South movie promotion agency has to work in the film’s own language and with its star’s fan clubs; for pan-India releases, we plan a Hindi push alongside.',
          'We run X trends in regional languages and coordinate fan clubs the same way we do for [regional Bigg Boss seasons](/services/reality-show-pr/regional-bigg-boss).',
          // TODO(Sid): confirm the regional languages you have actually run film campaigns in (lib/data/promoted.ts → regionalLanguages).
        ],
      },
      {
        id: 'promotion-channels',
        eyebrow: 'Compare',
        title: 'Which channels work for digital movie promotion?',
        paragraphs: [
          'Each channel does one job well, so a release plan usually mixes them by phase. Meme pages make scenes shareable, X trends give release day one conversation, creators add recommendations, paps pages cover the cast, and portals carry interviews. Our [movie promotion strategy guide](/blog/movie-promotion-strategy-india) shows how to sequence them.',
        ],
        table: {
          caption: 'Digital movie promotion channels compared',
          head: ['Channel', 'What it does', 'Best phase'],
          rows: [
            ['Meme pages', 'Turns scenes and dialogues into posts people share', 'Teaser, songs, release week'],
            ['X trends', 'Gives the title one hashtag people talk about', 'Trailer day, release day'],
            ['Influencers and creators', 'Reactions, reviews and recommendations', 'Trailer and release week'],
            ['Paps and entertainment pages', 'Cast appearances, screenings and events', 'Promotions and premieres'],
            ['Media portals', 'Interviews, features and announcements', 'Announcement through release'],
          ],
        },
      },
      {
        id: 'hire-movie-agency',
        eyebrow: 'Hiring',
        title: 'How do you hire a team to promote a film?',
        paragraphs: [
          'Share the release date, platform, assets you can approve and the audience you want. Ask for linked campaigns for past titles, the page and creator list before you commit, and how release-week reporting works. See [what film marketing companies in India do](/blog/film-marketing-companies-in-india-what-they-do).',
          'Movie promotion kaise kare, budget kitna lage? Our guide to [movie promotion cost in India](/blog/movie-promotion-cost-india) explains what changes the quote.',
        ],
      },
      {
        // TODO(Sid): add "Starting from ₹…" only once you confirm a public starting price (or set campaignsStartFrom).
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of movie promotion',
        paragraphs: ['There is no fixed price. These are the things that change the quote.'],
        table: {
          caption: 'What affects the cost of movie promotion',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Phases covered', 'Trailer day only, or teaser to post-release.'],
            ['Meme pages', 'How many pages, which niches and how many waves.'],
            ['X trends', 'Trailer, songs, release day and premiere trends.'],
            ['Creators', 'Reactions, reviews and reel audio, by creator size.'],
            ['Media and paps', 'Cast interviews, portal features and event coverage.'],
            ['Languages', 'Pan-India or regional, and how many languages.'],
          ],
        },
      },
      {
        id: 'movie-guides',
        eyebrow: 'Guides',
        title: 'Film and OTT promotion guides from our team',
        items: [
          { label: 'Sub-service', title: 'Trailer Promotion Services', desc: 'Make trailer day the day people talk about you.', href: '/services/movie-web-series-promotion/trailer-promotion' },
          { label: 'OTT', title: 'PR for OTT Shows and Web Series', desc: 'From premiere to finale.', href: '/pr-for-ott-shows' },
          { label: 'Strategy', title: 'Movie Promotion Strategy', desc: 'A phase-by-phase plan.', href: '/blog/movie-promotion-strategy-india' },
          { label: 'Cost', title: 'Movie Promotion Cost in India', desc: 'How to plan a film budget.', href: '/blog/movie-promotion-cost-india' },
          { label: 'Web series', title: 'How to Promote a Web Series', desc: 'An episode-by-episode plan.', href: '/blog/how-to-promote-a-web-series' },
          { label: 'Industry', title: 'What Film Marketing Companies in India Do', desc: 'Who does what in a film campaign.', href: '/blog/film-marketing-companies-in-india-what-they-do' },
          { label: 'X trends', title: 'X Trends for Film and OTT Releases', desc: 'A release-week playbook.', href: '/blog/x-trends-for-film-and-ott-releases' },
          { label: 'Trailer', title: 'Teaser vs Trailer Promotion', desc: 'What to promote, when and how.', href: '/blog/teaser-vs-trailer-promotion' },
        ],
      },
      {
        id: 'more-services',
        eyebrow: 'Build the full campaign',
        title: 'Services that work with film promotion',
        paragraphs: campaignsStartFrom
          ? [`Film and series campaigns start from ${campaignsStartFrom}. The final quote depends on phases, pages and creators.`]
          : undefined,
        items: [
          { title: 'Meme marketing', desc: 'Scene memes and edits across meme pages, matched to your audience.', href: '/services/meme-marketing' },
          { title: 'X / Twitter trends', desc: 'Trends for trailer day, release day and premieres.', href: '/services/x-twitter-trends' },
          { title: 'Influencer marketing', desc: 'Creator reactions, reviews and recommendations.', href: '/services/influencer-marketing' },
        ],
      },
    ],
    updatedAt: '2026-12-28',
    showLastUpdated: true,
  },
  {
    slug: 'music-album-promotion',
    name: 'Music & Album Promotion',
    icon: 'Music',
    group: 'Entertainment',
    short: 'Reels, creator usage, meme edits and trends for songs, albums and artists.',
    h1: 'Song promotion in India — make your track the next reel audio',
    metaTitle: 'Song Promotion India for Artists and Labels',
    metaDescription:
      'Song promotion India for artists and labels: reel audio campaigns, meme pages, creators and release-day X trends, from a team with 650+ trends run.',
    mainKeyword: 'song promotion India',
    serviceType: 'Music promotion',
    intro: [
      'Song promotion services get a new track used, heard and shared: creators using the hook as reel audio, meme pages setting edits to it, X trends on drop day and coverage for the artist. PXR Infinity plans these in waves for independent artists, labels and film soundtracks.',
      'Songs blow up on reels first, then on streaming. If creators aren’t using your audio, the algorithm won’t push it. Song promotion in India today means getting your hook into culture fast.',
      'As a music promotion agency in India, we run creator and meme page campaigns built around your song’s best moment, plus trends and coverage around the artist — so streams, saves and searches all move together. We handle single releases, full album promotion and regional music, including Punjabi song promotion.',
    ],
    deliverables: [
      { title: 'Hook & audio strategy', desc: 'Pick the 10–15 seconds that will work as a reel audio.' },
      { title: 'Creator audio usage', desc: 'Dancers, lip-sync, comedy and lifestyle creators using your track.' },
      { title: 'Meme page edits', desc: 'Memes and edits set to your song for reach and recall.' },
      { title: 'Release-day trends', desc: 'X and Instagram buzz around the drop.' },
      { title: 'Artist media coverage', desc: 'Interviews and features on music and entertainment portals.' },
      { title: 'Audio usage report', desc: 'Reels created, views and engagement across the campaign.' },
    ],
    process: [
      { title: 'Listen & brief', desc: 'Track, artist story, release date and target audience.' },
      { title: 'Creator plan', desc: 'Creator mix and content ideas around the hook.' },
      { title: 'Seeding waves', desc: 'Creators and pages post in planned waves.' },
      { title: 'Report', desc: 'Reels count, views and coverage delivered.' },
    ],
    idealFor: ['Independent artists', 'Music labels', 'Film and album soundtracks', 'Regional and indie music'],
    faqs: [
      { q: 'Can you promise streams?', a: 'No. We drive awareness and creator usage, which are the biggest drivers of streams, but final numbers depend on the song and audience response.' },
      { q: 'Do you do Punjabi song promotion and other regional music?', a: 'Yes — Punjabi, Haryanvi, Bhojpuri, Marathi, South Indian and more, with creators and pages that fit each audience.' },
      { q: 'How is album promotion different from a single?', a: 'An album needs a longer plan: a lead single to build interest, then a focus track every few weeks so creators always have fresh audio to use.' },
      { q: 'How soon after release should we start?', a: 'Best is to plan before release and start creator seeding on release day, while interest is highest.' },
      { q: 'What does a music promotion agency do?', a: 'It picks the part of the song most likely to work as reel audio, gets creators and meme pages using it in planned waves, runs X buzz around the drop and the video, gets the artist covered, and reports reels created and views.' },
      { q: 'Do you do PR for singers as well as songs?', a: 'Yes. Song campaigns are about one release; artist PR builds the singer’s name between releases with interviews, paps coverage and fan clubs. See our page on PR for music labels and artists.', cta: { label: 'PR for music labels and artists', href: '/pr-for-music-labels-and-artists' } },
      { q: 'Can you promote a song on YouTube too?', a: 'Yes. We plan the video premiere, Shorts using the audio and creator usage around the release, alongside reels on Instagram.', cta: { label: 'YouTube promotion', href: '/services/youtube-promotion' } },
    ],
    related: ['movie-web-series-promotion', 'influencer-marketing', 'personal-branding'],
    relatedPosts: ['song-viral-kaise-kare', 'influencer-marketing-rates-india'],
    sections: [
      {
        id: 'how-songs-spread',
        eyebrow: 'Song promotion services in India',
        title: 'How a song campaign spreads, wave by wave',
        paragraphs: [
          'The first wave goes out on release day: a handful of creators whose audience fits the song post with the audio, and meme pages set edits to it. If people start using the audio themselves, the second and third waves add more creators and pages to keep it climbing. If a wave doesn’t land, we change the hook, the creator mix or the format before the next one.',
          'For artists, we add [X trends for music releases](/blog/x-trends-for-music-releases), [meme pages for song launches](/blog/meme-pages-for-song-launches) and interviews on music portals. For labels and artists who want help between releases, see [PR for music labels and artists](/pr-for-music-labels-and-artists). Our Hinglish guide [Song Viral Kaise Kare?](/blog/song-viral-kaise-kare) covers the basics.',
        ],
      },
      whyChooseServiceSection(
        '/services/music-album-promotion',
        'Our results speak for us: the same mix of meme pages, creators and X trends behind our reality show and OTT campaigns. Every result below links to the work behind it.',
        // TODO(Sid): add a music case study (song, label, reels created, views) once you have one you can publish.
      ),
      {
        id: 'song-channels',
        eyebrow: 'Compare',
        title: 'Which channels promote a song best?',
        paragraphs: [
          'Songs spread when people use them, so the strongest channels are the ones where the hook gets reused: creators and meme pages in reels, then X trends and media around release day. See how [meme pages work for song launches](/blog/meme-pages-for-song-launches).',
        ],
        table: {
          caption: 'Song promotion channels compared',
          head: ['Channel', 'What it does', 'When to use it'],
          rows: [
            ['Creators and reels', 'Gets the hook used in short videos', 'Release week and after'],
            ['Meme pages', 'Puts lyrics and visuals into shareable posts', 'Teaser and release week'],
            ['X trends', 'Gives fans one hashtag for release day', 'Release day'],
            ['Media and portals', 'Artist interviews and features', 'Around the release'],
            ['Fan communities', 'Keeps the song shared after the first week', 'Weeks after release'],
          ],
        },
      },
      {
        id: 'hire-music-agency',
        eyebrow: 'Hiring',
        title: 'How do you hire a team to promote a song?',
        paragraphs: [
          'Send the release date, the hook you want people to use, the language and the audience. Ask for past song campaigns with links, which creators and pages they would use, and what the report will show. Song viral kaise kare? Read our Hinglish guide, [song viral kaise kare](/blog/song-viral-kaise-kare). For labels and artists, see [PR for music labels and artists](/pr-for-music-labels-and-artists).',
        ],
      },
      {
        // TODO(Sid): add "Starting from ₹…" only once you confirm a public starting price.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of song promotion',
        paragraphs: ['There is no fixed price. These are the things that change the quote.'],
        table: {
          caption: 'What affects the cost of song promotion',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Number of creators', 'How many creators use the audio, and their size.'],
            ['Meme pages', 'How many pages post edits set to the song.'],
            ['Waves', 'One release-day push, or waves over several weeks.'],
            ['Single or album', 'An album needs a focus track every few weeks.'],
            ['Language', 'Hindi, Punjabi, Haryanvi, Bhojpuri or South Indian creators and pages.'],
            ['Add-ons', 'X trends, artist interviews and YouTube premiere support.'],
          ],
        },
      },
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'brand-launch-campaigns',
    name: 'Brand Launch Campaigns',
    icon: 'Rocket',
    group: 'Brands',
    short: 'Teasers, seeding and day-one noise so your launch doesn’t go unnoticed.',
    h1: 'Brand launch campaign agency — product launches that make day one loud',
    metaTitle: 'Product Launch Marketing Agency in India',
    metaDescription:
      'Product launch marketing agency in India: teasers, meme pages, creators, X trends and PR on day one, for D2C brands, apps and startups.',
    mainKeyword: 'product launch marketing agency',
    serviceType: 'Launch marketing',
    intro: [
      'A product launch marketing agency gets a new brand, product or app noticed by the people who should buy it, using teasers, meme pages, creators, X trends and media coverage that all go live together. PXR Infinity plans and runs brand launches for D2C brands, apps and startups across India.',
      'Most launches fail quietly. Not because the product is bad, but because nobody heard about it. As a brand launch campaign agency, we make sure every channel fires together: teasers, creators, memes, media and a moment people can talk about.',
      'We plan and run product launch marketing in India with one team and one calendar, so awareness builds before launch and peaks on the day. Startups use us as a startup marketing agency in India for launches, and as a moment marketing agency when they need to react to culture fast.',
    ],
    deliverables: [
      { title: 'Launch strategy', desc: 'Positioning, big idea and a day-by-day launch calendar.' },
      { title: 'Teaser campaign', desc: 'Mystery posts, countdowns and seeding to build curiosity.' },
      { title: 'Creator & meme waves', desc: 'Influencers and meme pages going live together on launch day.' },
      { title: 'Launch-day trend', desc: 'A hashtag push to own the conversation.' },
      { title: 'PR coverage', desc: 'Founder stories and launch news on relevant portals.' },
      { title: 'Moment marketing', desc: 'Quick posts on trends, matches and news moments after launch.' },
    ],
    process: [
      { title: 'Brief', desc: 'Product, audience, launch date and targets.' },
      { title: 'Big idea', desc: 'One launch concept every channel ladders up to.' },
      { title: 'Build-up & launch', desc: 'Teasers, then everything goes live together.' },
      { title: 'Sustain & report', desc: 'Keep momentum and measure what worked.' },
    ],
    idealFor: ['D2C and consumer brands', 'Apps and startups', 'New collections or product lines', 'Restaurants, events and stores'],
    faqs: [
      { q: 'What does a product launch marketing agency do?', a: 'It plans the weeks around a launch: teasers to build curiosity, meme pages, creators, a launch-day X trend and PR going live together, then sustain posts so the launch doesn’t fade after day one. We run all of it on one calendar with one report.' },
      { q: 'Is a launch campaign different from a brand awareness campaign?', a: 'A launch campaign has a fixed date and a clear call to action, such as download or buy. A brand awareness campaign can run at any time around a moment your audience cares about. Our brand campaigns page covers both.', cta: { label: 'See: brand campaigns', href: '/services/brand-campaigns' } },
      { q: 'How far in advance should we plan a launch?', a: 'Ideally a few weeks before launch, so creators, pages and media can be booked and teasers can run. Urgent launches can go live in as little as 48 hours.' },
      { q: 'Can you work with a small startup budget?', a: 'Yes. We’ll prioritise the channels with the best return for your category and scale up as you grow.' },
      { q: 'What is moment marketing?', a: 'Moment marketing means reacting to what the internet is talking about right now — a match, a release, a viral clip — with a quick, on-brand post. Done well, it puts your brand in the conversation for free.' },
      { q: 'Do you also handle ads?', a: 'Our focus is earned and creator-led buzz. We can work with your performance-marketing team so both run together.' },
      { q: 'What does a launch campaign include?', a: 'A launch plan and big idea, a teaser campaign, meme page and creator waves, a launch-day X trend, PR coverage and moment marketing after launch, with one calendar and one report.' },
      { q: 'Can you run app launch promotion?', a: 'Yes. For apps we use meme pages and creators that explain the app in one line, with a clear download link, and time a launch-day push so installs come in together.', cta: { label: 'Read: meme pages for app launches', href: '/blog/meme-marketing-for-brands-india' } },
      { q: 'Are you a full digital marketing agency?', a: 'No. We don’t run SEO, Google or Meta ads, or websites. We run the attention side: meme pages, creators, X trends, PR and launch campaigns, and we work alongside your digital marketing or performance team.' },
    ],
    related: ['meme-marketing', 'influencer-marketing', 'pr-media-coverage'],
    relatedPosts: ['how-to-market-a-startup-in-india', 'pr-vs-advertising'],
    sections: [
      {
        id: 'product-launch',
        eyebrow: 'Launch plan',
        title: 'Product launch marketing, built around launch day',
        paragraphs: [
          'As a product launch marketing agency, we plan backwards from launch day: what people should know a week before, what they should see on the day, and what keeps the conversation going after. Teasers build curiosity, meme pages and creators go live together, a launch-day hashtag gives people one place to talk, and PR gives the launch a story journalists can cover.',
          'App launch promotion follows the same plan with one difference: every post needs a clear reason to download now. Our guide to [meme pages for app launches](/blog/meme-marketing-for-brands-india) and our [trend campaign for a product launch](/blog/x-trends-for-brands-india) show how. For young companies, see [PR for startups and D2C brands](/pr-for-startups-and-d2c-brands).',
        ],
      },
      {
        id: 'what-we-dont-do',
        eyebrow: 'Honest scope',
        title: 'Are we a digital marketing agency in India?',
        paragraphs: [
          'Not in the full-service sense. A digital marketing agency in India usually runs SEO, paid ads, websites and email. We don’t. PXR Infinity runs the attention side of marketing: meme pages, creators, X trends, PR and launch campaigns. If you need ads or SEO, we work alongside your digital marketing or performance team so both run on the same calendar.',
          'That also applies to sectors we don’t specialise in, such as real estate lead generation. We can run a launch, PR or creator campaign for any brand, but we won’t claim performance marketing services we don’t provide.',
        ],
      },
      whyChooseServiceSection(
        '/services/brand-launch-campaigns',
        'Our results speak for us: the same team, meme page network and X trend playbook behind our reality show and OTT campaigns, including a #1 finale-day trend for Prime Video’s The Alliance. Every result below links to the work behind it.',
      ),
      {
        // TODO(Sid): add "Starting from ₹…" only once you confirm a public starting price.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of a brand launch campaign',
        paragraphs: ['There is no fixed price. These are the things that change the quote.'],
        table: {
          caption: 'What affects the cost of a brand launch campaign',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Channels', 'Meme pages, creators, X trends and PR, or only some of them.'],
            ['Scale', 'How many pages and creators go live on the day.'],
            ['Teaser period', 'A few days of teasers or a few weeks.'],
            ['Content', 'Who makes the creative: us, the creators or your team.'],
            ['Regions and languages', 'One city audience, one language or all of India.'],
            ['After launch', 'Moment marketing and sustain waves in the weeks after.'],
          ],
        },
      },
          brandBlockService('/services/brand-launch-campaigns'),
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'crisis-pr-reputation-management',
    name: 'Crisis PR & Reputation Management',
    icon: 'ShieldAlert',
    group: 'Talent',
    short: 'Fast response, narrative control and sentiment repair when things go sideways.',
    h1: 'Crisis PR agency in India — fast response and online reputation management',
    metaTitle: 'Crisis PR Agency India: Reputation Management',
    metaDescription:
      'Crisis PR agency India for celebrities, contestants and brands: rapid response and reputation management, from the team behind Bigg Boss 17–20 PR.',
    mainKeyword: 'crisis PR agency India',
    serviceType: 'Crisis communications',
    intro: [
      'Crisis PR is the response plan when something goes wrong in public: what to say, when, where and who says it, then how to rebuild trust and search results afterwards. PXR Infinity is a reputation management agency in India for celebrities, contestants, creators and brands, and everything shared with us stays confidential.',
      'A controversy moves in hours. The first response often decides the next six months of search results and comments. Silence, or the wrong statement, makes it worse. As a crisis PR agency in India, we help you get that first response right.',
      'We handle online reputation management in India for brands and public figures, and celebrity reputation management for actors, creators and contestants: assess the situation, shape the right message, shift the conversation with positive coverage, and build stronger results for what people find when they search.',
    ],
    deliverables: [
      { title: 'Rapid assessment', desc: 'What is being said, where, by whom and how fast it is spreading.' },
      { title: 'Response strategy', desc: 'Statement, timing and channels — or a deliberate decision not to respond.' },
      { title: 'Narrative shift', desc: 'Positive stories, supporter voices and coverage that change the conversation.' },
      { title: 'Fan & community briefing', desc: 'Keep supporters informed and aligned.' },
      { title: 'Search & profile clean-up', desc: 'Push stronger, accurate results higher over time.' },
      { title: 'Sentiment monitoring', desc: 'Daily tracking until things settle.' },
    ],
    process: [
      { title: 'Call us', desc: 'WhatsApp is fastest. Everything shared stays confidential.' },
      { title: 'Assess', desc: 'We map the situation within hours.' },
      { title: 'Respond', desc: 'Agreed message goes out on the right channels.' },
      { title: 'Recover', desc: 'Positive narrative and monitoring until sentiment recovers.' },
    ],
    idealFor: ['Celebrities and public figures', 'Brands facing backlash', 'Reality-show contestants', 'Founders and creators'],
    faqs: [
      { q: 'How quickly can you respond?', a: 'For active crises, WhatsApp us directly — we start assessing the situation as soon as you share the details.' },
      { q: 'Can you remove negative articles?', a: 'No, and we don’t promise removals. We can request corrections where facts are wrong, and build strong positive coverage so accurate results rank higher.' },
      { q: 'What does celebrity reputation management include?', a: 'Monitoring what is said about you, a clear response plan, positive coverage and interviews, fan community briefing, and a search presence that reflects your real work.' },
      { q: 'Is everything confidential?', a: 'Yes, completely. We can sign an NDA before you share any details.' },
      { q: 'What does a celebrity reputation management agency do?', a: 'It watches what is being said about the person, plans a response or a deliberate silence, briefs fan clubs to stay calm, gets accurate stories and interviews out, and works on what people find when they search the name.' },
      { q: 'Should we respond to every negative post?', a: 'No. Replying to every post can make a small story bigger. We look at who is saying it, how fast it is spreading and whether it is true, then decide whether to respond, correct the record or wait.' },
      { q: 'Can you push down negative results on Google?', a: 'Over time, yes, by building accurate, current coverage and profiles that deserve to rank higher. We don’t promise removals or a set timeline. See our online reputation management page for what is and isn’t possible.', cta: { label: 'Online reputation management', href: '/services/crisis-pr-reputation-management/online-reputation-management' } },
    ],
    related: ['celebrity-pr', 'pr-media-coverage', 'personal-branding'],
    relatedPosts: ['crisis-pr-guide-for-indian-celebrities', 'trolling-ka-jawab-kaise-de'],
    sections: [
      {
        id: 'reality-show-crisis',
        eyebrow: 'Celebrity reputation management',
        title: 'Crisis PR for reality show contestants and celebrities',
        paragraphs: [
          'Most of our crisis work starts with a clip: a fight on a reality show, an old post, an interview line taken out of context. The contestant or celebrity often can’t speak, so the response has to come from the team outside, quickly, calmly and with the full context. Our [24-hour plan for a bad contestant clip](/blog/how-celebrities-manage-pr-in-reality-shows) shows how that works.',
          'For long-term work on search results and profiles, see [online reputation management](/services/crisis-pr-reputation-management/online-reputation-management) and our explainer on [what ORM means](/blog/online-reputation-management-meaning). For celebrities, our [crisis PR guide for Indian celebrities](/blog/crisis-pr-guide-for-indian-celebrities) covers the first 48 hours.',
        ],
      },
      whyChooseServiceSection(
        '/services/crisis-pr-reputation-management',
        'Our results speak for us: the same team that keeps reality show contestants defended every day of a season, across Bigg Boss, Lock Upp and Rise & Fall. Every result below links to the work behind it.',
      ),
      {
        id: 'crisis-vs-orm',
        eyebrow: 'Compare',
        title: 'Crisis PR vs online reputation management: what is the difference?',
        paragraphs: [
          'Crisis PR is the fast response in the first hours and days after a story turns; online reputation management is the slower work of making sure accurate, current coverage is what people find later. Most cases need crisis PR first, then ORM. See [online reputation management](/services/crisis-pr-reputation-management/online-reputation-management).',
        ],
        table: {
          caption: 'Crisis PR vs online reputation management',
          head: ['', 'Crisis PR', 'Online reputation management'],
          rows: [
            ['When', 'Hours and days after a story breaks', 'Weeks and months after'],
            ['Main job', 'A calm, factual response and context', 'Accurate coverage and active profiles in search'],
            ['Typical work', 'Statements, media briefings, fan and team messaging', 'New coverage, profile updates, responses to old stories'],
            ['Measured by', 'Sentiment and how fast the story settles', 'What appears on the first page of search'],
          ],
        },
      },
      {
        id: 'negative-news',
        eyebrow: 'Search',
        title: 'Can negative news be removed from Google?',
        paragraphs: [
          'Usually not directly. A publisher can update or remove its own article, and some content can be reported through legal or platform channels, but no agency can delete a fair news story from Google. What works honestly is publishing accurate, current coverage so it appears first, and responding to old stories with facts. Read [what online reputation management means](/blog/online-reputation-management-meaning).',
          'Trolling ka jawab kaise dein bina baat badhaye? Padho [trolling ka jawab kaise de](/blog/trolling-ka-jawab-kaise-de).',
        ],
      },
      {
        // TODO(Sid): add "Starting from ₹…" only once you confirm a public starting price.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of crisis PR',
        paragraphs: ['There is no fixed price. These are the things that change the quote.'],
        table: {
          caption: 'What affects the cost of crisis PR',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['How big it is', 'A few angry posts, or national coverage.'],
            ['Speed needed', 'Same-day response versus a planned recovery.'],
            ['Channels', 'Social media only, or media and search as well.'],
            ['Duration', 'Days of monitoring, or months of reputation work.'],
            ['Search work', 'Building accurate content and profiles to rank over time.'],
          ],
        },
      },
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'social-media-management',
    name: 'Social Media Management',
    icon: 'LayoutGrid',
    group: 'Brands',
    short: 'Strategy, content and community for Instagram, X, YouTube and LinkedIn.',
    h1: 'Social media management agency in India that grows real, engaged audiences',
    metaTitle: 'Social Media Management Agency India',
    metaDescription:
      'Social media management agency India for brands, celebrities and small businesses: Instagram, X, YouTube and LinkedIn, run by a team with 650+ trends.',
    mainKeyword: 'social media management agency India',
    serviceType: 'Social media management',
    intro: [
      'Social media management services run your accounts for you: the content calendar, reels and posts, captions, community replies and a monthly report. PXR Infinity manages Instagram, X, YouTube and LinkedIn for brands, small businesses, celebrities and creators across India.',
      'Posting regularly isn’t a strategy. Growth comes from a clear content identity, formats that suit the platform, and showing up in culture when it matters. As a social media management agency in India, that’s what we build for you.',
      'We work as an Instagram marketing agency in India, managing your accounts end to end — content calendar, design, reels, captions, community replies and reporting — with the internet-native tone that comes from running trend and meme campaigns every day.',
    ],
    deliverables: [
      { title: 'Content strategy', desc: 'Pillars, formats and a monthly calendar.' },
      { title: 'Content creation', desc: 'Reels, carousels, statics and stories designed for each platform.' },
      { title: 'Trend-jacking', desc: 'Timely posts on trends and moments relevant to you.' },
      { title: 'Community management', desc: 'Replies, DMs and comment moderation.' },
      { title: 'Growth support', desc: 'Collabs, meme page shares and creator tie-ups.' },
      { title: 'Monthly reports', desc: 'Followers, reach, engagement and what to do next.' },
    ],
    process: [
      { title: 'Audit', desc: 'What works today and what is holding you back.' },
      { title: 'Plan', desc: 'Content pillars and a monthly calendar.' },
      { title: 'Create & post', desc: 'Content made, approved and published.' },
      { title: 'Review', desc: 'Monthly report and next month’s improvements.' },
    ],
    idealFor: ['Brands and startups', 'Celebrities and public figures', 'Creators who want to focus on creating', 'Restaurants and local businesses'],
    faqs: [
      { q: 'Social media management kya hota hai?', a: 'Aapke Instagram, YouTube, LinkedIn ya X accounts ko har mahine plan karna, content banana, post karna, comments ka jawab dena aur report dena. Hum yeh celebrities, creators aur brands ke liye karte hain.' },
      { q: 'Which platforms do you manage?', a: 'Instagram, X, YouTube (Shorts and community) and LinkedIn. We recommend focusing where your audience actually is.' },
      { q: 'Do you work with clients anywhere in India?', a: 'Yes. Social media work happens online, so we manage accounts for brands, celebrities and creators across India.' },
      { q: 'How many posts per month?', a: 'It depends on the package — see our packages page or ask for a custom plan.' },
      { q: 'Do I approve content before it goes live?', a: 'Yes. You approve the monthly calendar and individual posts.' },
      { q: 'Do you have social media management packages?', a: 'Yes, plans are built by platforms, posts per month and how much community work you need. See our packages page, or ask for a custom plan.', cta: { label: 'See packages', href: '/pricing' } },
      { q: 'How much does social media management cost in India?', a: 'It depends on the number of platforms, posts and reels per month, design and video work, and community replies. Our cost guide explains each factor.', cta: { label: 'Read: social media management cost in India', href: '/blog/social-media-management-cost-india' } },
      { q: 'Do you work with small businesses?', a: 'Yes. For a small business we usually start with one or two platforms and a realistic number of posts, then add more once the account is growing.' },
      { q: 'Can you be the PR team for our Instagram?', a: 'Yes. Many clients want a PR team for social media: someone who runs the account, replies to comments and DMs, and gets the account featured on meme and entertainment pages. We do both management and promotion.' },
    ],
    related: ['personal-branding', 'meme-marketing', 'influencer-marketing'],
    relatedPosts: ['reel-viral-kaise-kare', 'instagram-pe-famous-kaise-bane'],
    sections: [
      {
        id: 'platforms',
        eyebrow: 'Social media management services',
        title: 'Instagram, YouTube and LinkedIn management services',
        items: [
          { title: 'Instagram management services', desc: 'Calendar, reels, carousels, stories, captions, replies and DMs.' },
          { title: 'YouTube channel management services', desc: 'Upload schedule, titles, thumbnails, Shorts, community posts and comment replies.' },
          { title: 'LinkedIn management services in India', desc: 'Company pages and founder profiles: posts, articles and engagement.' },
          { title: 'X (Twitter) management', desc: 'Daily posts, replies and moments, with trends when they fit.' },
        ],
      },
      {
        id: 'who-for',
        eyebrow: 'Who we manage accounts for',
        title: 'A social media agency for celebrities, creators and small businesses',
        paragraphs: [
          'As a social media agency for celebrities, we run accounts in the person’s own voice, with approvals that fit a busy schedule and a clear line on what we never post. For reality show contestants, we run accounts while they are inside the house; see [Bigg Boss PR](/services/bigg-boss-pr).',
          'As a social media management agency for small business, we keep the plan realistic: one or two platforms done well, a posting rhythm you can keep up, and a monthly report that says what to change. Not sure whether to hire? Read [in-house vs agency social media](/blog/in-house-vs-agency-social-media) and [what social media management includes](/blog/social-media-management-scope).',
          'Social media marketing in India also means reach beyond your own followers. When you need that, we add [Instagram promotion](/services/instagram-promotion) and [meme marketing](/services/meme-marketing) to the plan.',
          // TODO(Sid): city line only if confirmed: "We work with clients in Mumbai, Delhi and across India."
        ],
      },
      whyChooseServiceSection(
        '/services/social-media-management',
        'Our results speak for us: the team that runs contestants’ accounts every day of a reality show season, and the meme page network and X trends behind our campaigns. Every result below links to the work behind it.',
      ),
      {
        id: 'in-house-vs-agency',
        eyebrow: 'Compare',
        title: 'In-house team, freelancer or agency: which should you hire?',
        paragraphs: [
          'An in-house team knows the brand best, a freelancer is cheapest for a single platform, and an agency brings a full team plus reach beyond your own accounts. Small businesses often start with a freelancer or agency and bring it in-house later. Read [in-house vs agency social media](/blog/in-house-vs-agency-social-media).',
        ],
        table: {
          caption: 'In-house vs freelancer vs agency for social media',
          head: ['', 'In-house team', 'Freelancer', 'Agency'],
          rows: [
            ['Cost', 'Salaries and tools', 'Lowest for one platform', 'Monthly fee for a whole team'],
            ['Skills', 'What you hire for', 'Usually one or two skills', 'Strategy, design, video, community'],
            ['Reach beyond your accounts', 'Limited', 'Limited', 'Meme pages, creators and trends when needed'],
            ['Best for', 'Large brands with steady output', 'Small, single-platform needs', 'Brands and public figures who want one team'],
          ],
        },
      },
      {
        id: 'hire-smm',
        eyebrow: 'Hiring',
        title: 'How do you hire a social media team?',
        paragraphs: [
          'Decide which platforms matter, how many posts you need each month and who approves them. Then ask agencies for sample calendars and reports, who writes and designs, and how fast they reply to comments. Our guide to [what social media management includes](/blog/social-media-management-scope) helps you compare scopes, and [social media management cost in India](/blog/social-media-management-cost-india) explains pricing.',
        ],
      },
      {
        // TODO(Sid): add "Starting from ₹…" only once you confirm a public starting price.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of social media management',
        paragraphs: ['There is no fixed price. These are the things that change the quote.'],
        table: {
          caption: 'What affects the cost of social media management',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Platforms', 'One platform, or Instagram, X, YouTube and LinkedIn together.'],
            ['Posts and reels per month', 'Reels and videos take more work than static posts.'],
            ['Design and shoots', 'Using your photos, or new design and video work.'],
            ['Community management', 'Replies and DMs every day, or a few times a week.'],
            ['Growth add-ons', 'Meme page shares, creators and promotion.'],
          ],
        },
      },
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  {
    slug: 'personal-branding',
    name: 'Personal Branding',
    icon: 'UserRound',
    group: 'Talent',
    short: 'Build a name people recognise and trust — for founders, YouTubers, creators and professionals.',
    h1: 'Personal branding agency in India for founders, YouTubers and creators',
    metaTitle: 'Personal Branding Agency India for Founders',
    metaDescription:
      'Personal branding agency India for founders, doctors and creators: positioning, LinkedIn, content and media features. 73 news articles for one TV debater.',
    mainKeyword: 'personal branding agency India',
    serviceType: 'Personal branding',
    intro: [
      'Personal branding is deciding what you want to be known for, then showing it consistently through your content, media features and search results. PXR Infinity is a personal branding agency in India for founders, doctors, consultants, YouTubers and creators.',
      'People trust people more than logos. A strong personal brand brings deals, talent, invitations and opportunities to you instead of you chasing them. As a personal branding agency in India, we help you build that on purpose.',
      'We run personal branding for founders and CXOs, PR for YouTubers, and PR for content creators who want mainstream recognition. We define what you should be known for, then build it consistently — content, media features, podcast and event opportunities, and a search presence that backs up your story.',
    ],
    deliverables: [
      { title: 'Positioning', desc: 'Your niche, story and the ideas you want to own.' },
      { title: 'Content system', desc: 'Posts, reels and articles in your voice, without taking your whole week.' },
      { title: 'Media features', desc: 'Interviews and stories on relevant portals.' },
      { title: 'Search presence', desc: 'What people find when they Google your name.' },
      { title: 'Profile optimisation', desc: 'Instagram, LinkedIn, YouTube and X profiles that convert visitors.' },
      { title: 'Growth reporting', desc: 'Reach, followers and opportunities generated.' },
    ],
    process: [
      { title: 'Discovery call', desc: 'Your goals, story and audience.' },
      { title: 'Positioning', desc: 'What you’ll be known for and where.' },
      { title: 'Build', desc: 'Content, features and profiles go live.' },
      { title: 'Compound', desc: 'Monthly consistency and reporting.' },
    ],
    idealFor: ['Founders and CXOs', 'YouTubers and content creators', 'Doctors, coaches and consultants', 'Reality-show alumni and new celebrities'],
    faqs: [
      { q: 'Do you offer PR for YouTubers and content creators?', a: 'Yes. We get creators featured in media, help them grow beyond one platform, and build the kind of recognition that brings bigger brand deals.' },
      { q: 'Do I have to create all the content myself?', a: 'No. We need some of your time for ideas and recordings, and we handle writing, editing and posting.' },
      { q: 'How long until a personal brand shows results?', a: 'You’ll see better profiles and first features within weeks; real authority builds over months of consistency.' },
      { q: 'Which platform is best for personal branding?', a: 'LinkedIn for B2B founders, Instagram for creators and public figures, YouTube for long-form experts, and X for opinions and news. We’ll pick based on your goals.' },
      { q: 'Do you offer LinkedIn personal branding services?', a: 'Yes. We write and schedule posts in your voice, shape your profile, and line up articles, podcasts and media features that point back to it.' },
      { q: 'Can doctors use personal branding?', a: 'Yes, carefully. Doctors can share health information, explain treatments and answer common questions, as long as content follows medical advertising rules. We don’t post patient stories without consent or make treatment claims.' },
      { q: 'What does personal branding mean in Hindi?', a: 'Personal branding ka matlab hai apni pehchaan banana: log aapko kis cheez ke liye jaanein, aur woh baat aapke posts, interviews aur Google results mein baar baar dikhe.', cta: { label: 'Read: Personal Branding Kya Hai?', href: '/blog/personal-branding-kya-hai' } },
    ],
    related: ['celebrity-pr', 'pr-media-coverage', 'social-media-management'],
    relatedPosts: ['instagram-pe-famous-kaise-bane', 'fan-following-kaise-badhaye', 'how-to-build-a-fan-base-on-social-media'],
    sections: [
      {
        id: 'founders',
        eyebrow: 'Personal branding for founders',
        title: 'Personal branding for founders and CXOs',
        paragraphs: [
          'A founder’s name often travels further than the company’s. Investors, hires and customers look you up before they meet you. Personal branding for founders means picking two or three topics you know better than most, posting about them every week on LinkedIn or X, and backing it up with interviews, podcasts and features on business portals.',
          'We write in your voice from short calls and voice notes, so it doesn’t take your week. For the company side, see [PR for startups and D2C brands](/pr-for-startups-and-d2c-brands).',
        ],
      },
      {
        id: 'doctors',
        eyebrow: 'Personal branding for doctors',
        title: 'Personal branding for doctors and professionals',
        paragraphs: [
          'For doctors, coaches, lawyers and consultants, personal branding is about trust before the first appointment. Explain what you treat or solve, answer the questions patients and clients actually ask, and show up when they search your name. For doctors, content also has to follow the rules on medical advertising: no treatment claims, no patient stories without consent.',
        ],
      },
      {
        id: 'examples',
        eyebrow: 'Personal branding examples',
        title: 'Personal branding examples: what good looks like',
        items: [
          { title: 'The founder who teaches', desc: 'Weekly posts on one topic, with real numbers and lessons from the business.' },
          { title: 'The doctor who explains', desc: 'Short videos answering the questions patients ask in the clinic.' },
          { title: 'The creator who goes mainstream', desc: 'Media features and collaborations beyond their own platform.' },
          { title: 'The reality show alumnus', desc: 'Turning a season’s attention into a steady audience and brand work.' },
        ],
      },
      whyChooseServiceSection(
        '/services/personal-branding',
        'Our results speak for us, including the Rise & Fall Season 2 winner, a TV debater whose campaign ran on 246 media and meme page posts and 73 news articles. Every result below links to the work behind it.',
      ),
      {
        id: 'branding-vs-pr',
        eyebrow: 'Compare',
        title: 'Personal branding vs PR vs social media management',
        paragraphs: [
          'Personal branding is the long-term story of who you are and why people should trust you; PR gets that story into the media; social media management runs your accounts day to day. A personal brand uses all three. Read [personal branding kya hai](/blog/personal-branding-kya-hai) for a Hinglish explainer.',
        ],
        table: {
          caption: 'Personal branding vs PR vs social media management',
          head: ['', 'Personal branding', 'PR', 'Social media management'],
          rows: [
            ['Main job', 'Define and build how people see you', 'Get your story published by others', 'Run your accounts every day'],
            ['Typical work', 'Positioning, content themes, profiles, talks', 'Features, interviews, press releases', 'Posts, replies, calendar, reports'],
            ['Time frame', 'Months to years', 'Around news and milestones', 'Ongoing, monthly'],
            ['Measured by', 'Inbound opportunities and search results', 'Coverage and reach', 'Engagement and growth'],
          ],
        },
      },
      {
        id: 'hire-personal-branding',
        eyebrow: 'Hiring',
        title: 'How do you hire someone to build your personal brand?',
        paragraphs: [
          'Be clear on what you want the brand to lead to: clients, speaking, hiring, investment or roles. Then ask agencies how much of your time they need, who writes in your voice, which platforms they recommend for your goal and what they will report each month. Our [PR for YouTubers and creators](/pr-for-youtubers-and-creators) page covers creators specifically.',
        ],
      },
      {
        // TODO(Sid): add "Starting from ₹…" only once you confirm a public starting price.
        id: 'cost',
        eyebrow: 'Cost',
        title: 'What affects the cost of personal branding',
        paragraphs: ['There is no fixed price. These are the things that change the quote.'],
        table: {
          caption: 'What affects the cost of personal branding',
          head: ['Factor', 'Why it changes the price'],
          rows: [
            ['Platforms', 'LinkedIn only, or LinkedIn, Instagram, YouTube and X.'],
            ['Content volume', 'Posts, reels and articles per month.'],
            ['Media features', 'How many interviews, podcasts and portal features.'],
            ['Video', 'Shooting and editing short videos adds production work.'],
            ['Search presence', 'Profiles and content that shape what people find on Google.'],
          ],
        },
      },
    ],
    updatedAt: '2026-12-19',
    showLastUpdated: true,
  },
  /* ------------------------------------------------------------------ */
  /*  Brand campaigns hub (owner of "brand campaign agency india",       */
  /*  "brand awareness campaign agency", "brand marketing agency india", */
  /*  "brand promotion agency", "brand promotion services india")        */
  /* ------------------------------------------------------------------ */
  {
    slug: 'brand-campaigns',
    name: 'Brand Campaigns',
    icon: 'Sparkles',
    group: 'Brands',
    short: 'Brand awareness campaigns built on memes, moments, X trends, creators and entertainment pages, run by one team on one calendar.',
    h1: 'Brand campaign agency in India for launches people talk about',
    metaTitle: 'Brand Campaign Agency in India: Memes & X Trends',
    metaDescription:
      'Brand awareness campaign agency in India: meme and moment marketing, X trends, creators and paps pages, planned as one campaign and reported with every link.',
    mainKeyword: 'brand campaign agency india',
    serviceType: 'Brand awareness campaigns',
    intro: [
      'A brand campaign team plans the idea, the content and the placements that get people talking about a brand, then runs them together and reports what happened. PXR Infinity is a brand campaign agency in India for D2C brands, startups, apps and entertainment brands. We build campaigns from the formats Indians already share: memes, topical posts, X trends, creator videos and entertainment page posts.',
      'Most brand marketing in India is split across vendors: one for creators, one for memes, one for PR. Each does its part, nobody owns the moment, and the brand pays for reach that never adds up. We run brand promotion services as one plan with one calendar, so the meme pages, the trend, the creators and the coverage land in the same few days and feel like one story.',
      'We are not a full-service digital marketing agency. We don’t run ads, SEO or websites. We run the attention side of brand marketing, and we work alongside your performance or media team so both run on the same dates.',
    ],
    deliverables: [
      { title: 'Campaign idea', desc: 'One idea every format ladders up to, written around a moment your audience already cares about.' },
      { title: 'Memes and topical posts', desc: 'Original memes, reels and carousels, plus fast moment marketing when culture moves.' },
      { title: 'Meme and entertainment page plan', desc: 'Pages picked by audience, language and engagement quality, posting in planned waves.' },
      { title: 'X trend', desc: 'A hashtag, a content bank and real communities briefed for a launch or campaign day.' },
      { title: 'Creators and paps pages', desc: 'Creator posts in their own voice and entertainment page coverage for events and launches.' },
      { title: 'One report', desc: 'Reach, engagement, trend peak and comment sentiment; you can ask for the links to every post in your campaign.' },
    ],
    process: [
      { title: 'Brief', desc: 'Goal, audience, product, dates, tone and the lines the brand won’t cross.' },
      { title: 'Idea and formats', desc: 'One campaign idea and sample creatives for your approval.' },
      { title: 'Creator and meme-page plan', desc: 'Shortlist of pages and creators by audience fit, with a posting calendar.' },
      { title: 'Launch day', desc: 'Pages, creators and the trend go live together; we monitor and adjust.' },
      { title: 'Report', desc: 'Links, reach, engagement, trend peak and what to repeat next time.' },
    ],
    idealFor: ['D2C and consumer brands', 'Apps and startups', 'Food and beverage brands', 'Fashion and beauty labels', 'OTT and entertainment brands'],
    faqs: [
      { q: 'What is a brand awareness campaign?', a: 'A brand awareness campaign is a planned burst of content that gets more of the right people to notice and remember a brand. In India that usually means memes, topical posts, creators, X trends and entertainment pages around one idea and one set of dates, measured by reach, engagement and conversation rather than sales alone.' },
      { q: 'What makes a good brand awareness campaign?', a: 'One simple idea, repeated in a few formats, seen by the same people more than once. Campaigns usually fail from trying to say five things, or from appearing once and vanishing.' },
      { q: 'How long does a brand campaign take?', a: 'Most campaigns need one to two weeks to plan and create, then run for a day, a week or a few waves over a month. A fast moment marketing post can go out within hours once tone and approvals are agreed.' },
      { q: 'Do memes work for serious brands?', a: 'Yes, when the humour is about the customer’s life rather than a joke at the brand’s expense. Finance, B2B and healthcare brands use clever, self-aware memes; we agree the tone and the no-go topics first, and you approve every post.' },
      { q: 'Can you run a campaign in regional languages?', a: 'Yes. We write and place content in Hindi, English and regional languages, using meme pages, creators and entertainment pages that speak to each state or language audience.' },
      { q: 'Do you work with startups?', a: 'Yes. Many of our brand campaigns are for startups and D2C brands. We start with the channels that give the most attention for the budget, often meme pages and one launch-day trend, and add creators and PR as you grow.' },
      { q: 'How do I hire the right agency for a brand campaign?', a: 'Ask for case studies with links, not only screenshots. Meet the people who will run your account, ask why each page and creator was chosen, check whether they can write in your audience’s language, and ask for a sample report before you sign. Be careful with anyone who promises virality, rankings or sales. Our guide lists the questions and red flags.', cta: { label: 'Read: how to choose an agency for brand campaigns', href: '/blog/how-to-choose-a-brand-campaign-agency-india' } },
      { q: 'How do I get brand promotion for my business?', a: 'Decide who you want to reach and one thing they should remember, then pick a single channel to test, such as meme pages or local creators. You can run it yourself or share a brief with an agency. With us it starts with a WhatsApp message and a written plan.', cta: { label: 'Read: how to launch and promote a brand', href: '/blog/how-to-launch-and-promote-a-brand-in-india' } },
    ],
    related: ['meme-marketing', 'x-twitter-trends', 'influencer-marketing'],
    relatedPosts: ['meme-marketing-for-brands-india', 'brand-awareness-campaign-ideas-india', 'how-to-choose-a-brand-campaign-agency-india'],
    layout: ['quick', 'section:proof', 'deliverables', 'callout', 'section:brand-awareness-campaigns', 'process', 'section:industries', 'section:pricing-approach', 'section:campaign-agency-vs-ad-agency', 'faq', 'related'],
    quickCta: { text: `${MEME_PRICE_LINE} Campaigns that add X trends, creators or PR are quoted from your brief.` },
    processTitle: 'How a brand campaign works, from brief to report',
    processExtra: {
      table: {
        caption: 'What a PXR Infinity brand campaign report includes',
        head: ['Metric', 'What it tells you'],
        rows: [
          ['Reach and views', 'How many people saw the campaign, post by post, with links.'],
          ['Engagement', 'Likes, shares, saves and comments, and which formats earned them.'],
          ['Comment sentiment', 'What people actually said about the brand.'],
          ['Trend peak position', 'How high the hashtag climbed on X in India, and for how long.'],
          ['Share of voice', 'How much of the conversation in your category the brand held during the campaign.'],
        ],
      },
      note: 'We report what happened, with links. We don’t promise outcomes we can’t control, such as sales or a set trend position.',
    },
    relatedTitle: 'Related services and guides',
    guideList: [
      { title: 'Brand campaign examples from India', desc: 'Fifteen public campaigns and what to borrow from each.', href: '/blog/brand-campaign-examples-india' },
      { title: 'How to choose a brand campaign agency', desc: 'The questions to ask and the red flags to watch for.', href: '/blog/how-to-choose-a-brand-campaign-agency-india' },
      { title: 'What a brand campaign costs in India', desc: 'What moves the price, and what to ask before paying.', href: '/blog/brand-campaign-cost-india' },
      { title: 'How to increase brand awareness', desc: 'Twenty methods, each with something to measure.', href: '/blog/how-to-increase-brand-awareness' },
      { title: 'Branding and marketing rules explained', desc: '3-7-27, 3-3-3 and 5-3-2 in plain words.', href: '/blog/branding-marketing-rules-explained' },
      { title: 'Brand promotion kaise kare', desc: 'The same advice in Hindi.', href: '/blog/brand-promotion-kaise-kare' },
    ],
    sections: [
      {
        id: 'proof',
        eyebrow: 'Proof',
        title: 'Brand campaign results you can check',
        paragraphs: [
          'Most brand campaigns lose energy in the gaps between vendors. The meme agency posts on Tuesday, the creators on Friday and the PR story lands the week after, so nobody sees one campaign. We plan memes, X trends, creators, entertainment pages and PR on one calendar with one team, so everything reaches people in the same few days.',
          'Our pace comes from entertainment. A reality show gives you one evening to react before the next episode changes the story, and the same team has run [Lock Upp campaigns in Season 1 and Season 2](/services/reality-show-pr/lock-upp) as well as the work below. Brands get the same habits: someone watching the conversation, creative ready early and quick decisions. Campaigns run in Hindi, English and regional languages, written for each audience rather than translated, through real pages, creators and communities, with post links when you ask.',
        ],
        items: [
          { label: 'Prime Video', title: 'The Alliance: a #1 finale-day trend in India', desc: 'A brand-new daily show with no fan base, covered on X across all 42 episodes.', href: '/work/the-alliance-prime-video-x-campaign' },
          { label: 'Track record', title: '63+ campaigns delivered', desc: 'Across Bigg Boss, Rise & Fall, Lock Upp and Prime Video’s The Alliance, by the team that would run yours.', href: '/work' },
          { label: 'X trends', title: '650+ X trends run', desc: 'The same trend team plans launch-day pushes for brands.', href: '/services/x-twitter-trends' },
          { label: 'Bigg Boss 19', title: 'Mridul Tiwari: three trends at #1 in India', desc: 'One message a week; three trends reached #1 in India.', href: '/work/mridul-tiwari-bigg-boss-19-x-trends' },
          { label: 'Bigg Boss 18', title: 'Rajat Dalal: 210K mentions for #RajatIsTheBoss', desc: 'Logged between 13 and 17 January 2025, with every fan club on one message.', href: '/work/rajat-dalal-bigg-boss-18-pr-campaign' },
          { label: 'Bigg Boss', title: 'Campaigns in Bigg Boss 17, 18, 19 and 20', desc: 'Season-long contestant PR, fan clubs and X trends in four straight seasons.', href: '/services/bigg-boss-pr' },
        ],
        // TODO(Sid): add a brand case study card here only with the brand's written OK. No placeholder card.
      },
      {
        id: 'brand-awareness-campaigns',
        eyebrow: 'Campaign types',
        title: 'Types of brand campaigns we run',
        paragraphs: [
          'Every brand awareness campaign starts from one idea tied to something your audience already talks about: a festival, a cricket series, exam season, a big release or an everyday frustration your product fixes. Each type below can run alone or on one calendar with the others, through a network of 25,000+ meme pages that has delivered up to 9B+ reach in a single month, while [social media and reels](/services/social-media-management) keep the brand visible between campaigns. For more formats, read [25 brand awareness campaign ideas](/blog/brand-awareness-campaign-ideas-india) and [18 types of brand awareness campaigns](/blog/types-of-brand-awareness-campaigns).',
        ],
        blocks: [
          { title: 'Memes and moment marketing', text: 'Original memes and reels about your customer’s everyday life, placed on pages whose followers match your buyers by niche, language and city. Moment marketing is the fast version, posted within hours, so the tone and approval path are agreed first. See [meme marketing](/services/meme-marketing), [moment marketing](/services/meme-marketing/moment-marketing) and our [guide to meme marketing for brands](/blog/meme-marketing-for-brands-india).' },
          { title: 'X (Twitter) trends', text: 'A unique, easy-to-type hashtag, a content bank, real communities briefed in advance and a push in the best time window, for a reveal, a giveaway with clear rules or a launch day. A trend alone lasts a few hours, so we pair it with meme pages and creators. See [X trend campaigns](/services/x-twitter-trends) and [Twitter hashtag campaign services](/services/x-twitter-trends/hashtag-campaigns).' },
          { title: 'Influencer campaigns', text: 'Creators whose audience matches your customer, checked for engagement quality and past brand work, with fair rates, usage rights and briefs that let them sound like themselves. A few larger creators plus many smaller ones usually reach further than one big name. See [influencer marketing](/services/influencer-marketing), the [influencer campaign guide](/blog/influencer-campaign-guide-india), [UGC campaigns](/blog/ugc-campaign-guide) and [celebrity endorsement](/blog/celebrity-endorsement-india).' },
          { title: 'Paps and entertainment pages', text: 'Paparazzi and entertainment pages on Instagram reach people who follow celebrities, films and lifestyle news every day. They work when there is something to see: a store launch, an event, a celebrity appearance or a collaboration, posted while it is still fresh. See [paps page promotion](/services/pr-media-coverage/paps-page-promotion) and [PR and media coverage](/services/pr-media-coverage), with ideas in our [PR campaign guide](/blog/pr-campaign-guide).' },
          { title: 'Product and app launches', text: 'We plan backwards from launch day: teasers first, then meme pages, creators, a launch-day trend and PR together, and sustain posts after so the launch doesn’t fade on day two. Apps need a clear reason to download now and a working link. See [product launch campaigns](/services/brand-launch-campaigns), a [brand launch plan](/blog/how-to-launch-and-promote-a-brand-in-india) you can copy and [PR for startups and D2C brands](/pr-for-startups-and-d2c-brands).' },
        ],
      },
      {
        id: 'industries',
        eyebrow: 'Industries',
        title: 'Brand campaigns by industry',
        blocks: [
          { title: 'D2C brands, apps and startups', text: 'D2C brands usually know their cost per order to the rupee and have no idea how many people have heard of them. We put the name in front of likely buyers through memes, creators and founder stories, keep links and codes tidy so you can see the effect, and plan around your stock. Apps get one-line explainers on meme pages and a launch-day trend with a clear link.' },
          { title: 'Food, restaurants and FMCG', text: 'Cravings, festivals and cricket evenings are where food brands belong. Restaurants and cloud kitchens start with city and neighbourhood pages and food creators who actually eat in the area. Packaged brands lean on moment marketing and regional memes, and launch a new flavour with a trend and everyday creators, only where the product can be bought.' },
          { title: 'Fashion and beauty', text: 'Creators do the showing: try-ons, fit checks and wear tests on different skin tones, body types and budgets, with paps and fashion pages for drops and store openings. Memes cover the feelings, like the outfit that arrives a day after the party. Wellness claims stay within what you can substantiate, and paid posts are clearly labelled. See how we choose creators on our [influencer marketing](/services/influencer-marketing) page.' },
          { title: 'Luxury brands', text: 'Restraint matters more than reach. We use a short list of creators whose taste is already trusted, entertainment and paps pages when a recognisable guest wears or visits the brand, and features about craft, people and place. Humour, if any, is dry and stays on the brand’s own handle, and success is who noticed rather than raw views.' },
          { title: 'Pet care, OTT and entertainment', text: 'Pet brands go to pet meme pages and pet-parent creators, where people already share every day. OTT and entertainment brands get scene memes, character trends and creator reactions around every release.' },
          { title: 'Small businesses', text: 'A small business needs one clear thing done well. We ask who buys from you now, pick a single channel to begin with, often meme pages in your city or language, and put the plan in writing before anything starts. There’s no long contract, and a real detail about your business, like a regular customer or a family recipe, is what people share.' },
        ],
      },
      {
        // TODO(Sid): GST extra? Keep page, post and reach numbers out of this section.
        id: 'pricing-approach',
        eyebrow: 'Pricing',
        title: 'How brand campaigns are priced',
        paragraphs: [
          'Every campaign is scoped to the brief; share yours on WhatsApp for a plan and quote.',
          MEME_PRICE_LINE,
        ],
      },
      {
        id: 'campaign-agency-vs-ad-agency',
        eyebrow: 'Compare',
        title: 'Brand campaign agency, ad agency or digital agency?',
        paragraphs: [
          'A brand campaign agency creates and runs the moment people talk about. An ad agency makes the ads and often buys the space. A digital agency looks after the always-on channels: search, performance ads, website and email. Plenty of brands use two of the three, and the question is which job you need done this quarter.',
          'Choose an advertising agency when you need a film, a brand identity or a media plan across television, print and outdoor. Choose a campaign agency like ours when the film already exists, or isn’t needed, and the problem is that nobody is talking about you. We don’t run ads, SEO or websites. If you already have an ad agency, we take its assets and dates and plan the conversation around them: the brand film cut into meme templates, an X trend timed to its launch and creators answering it in their own style. Planning happens over calls and WhatsApp, wherever your team sits.',
        ],
        table: {
          caption: 'Brand campaign agency vs ad agency vs digital agency',
          head: ['', 'Brand campaign agency', 'Ad agency', 'Digital agency'],
          rows: [
            ['Main job', 'Get people talking about the brand', 'Create ads and brand films', 'Bring traffic, leads and sales online'],
            ['Typical work', 'Memes, creators, X trends, entertainment pages, PR', 'TV, print, outdoor and video ads', 'Search, paid ads, website, email'],
            ['Timeframe', 'Bursts around a moment', 'Months per campaign', 'Always on'],
            ['Judged by', 'Reach, shares, sentiment, share of voice', 'Recall and brand scores', 'Cost per lead or sale'],
          ],
        },
      },
    ],
    updatedAt: '2026-12-28',
    showLastUpdated: true,
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)

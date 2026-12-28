/**
 * AGENCY HUBS: eight service hub pages rendered by components/sections/AgencyHubPage.tsx.
 *
 * Each one sits next to an existing service page and has its OWN main keyword, so the two never
 * compete (the existing page keeps "<service> agency India"):
 *   meme marketing company · influencer marketing services · social media management services ·
 *   personal branding consultant · brand promotion agency · twitter trending services ·
 *   movie marketing agency · bollywood pr agency
 *
 * Copy rules: only the four approved agency numbers; no price except the meme marketing line (shown by
 * MemePricing, away from any page count); no client names on the brand-facing hubs except the show
 * The Alliance; no reviews or ratings. FAQ answers are plain text (they are also the FAQPage JSON-LD).
 */
import type { Faq } from './services'

export type HubCard = { title: string; desc: string }
export type HubStory = { title: string; problem: string; did: string; result: string; href: string; linkText: string }

export type AgencyHub = {
  path: string
  /** Breadcrumb, eyebrow and link-card name */
  name: string
  /** One line used when another hub links here */
  oneLine: string
  /** Completes "I'm interested in …" and "Talk to us about …" */
  topic: string
  serviceType: string
  mainKeyword: string
  /** ≤ 45 characters: " | PXR Infinity" is added */
  metaTitle: string
  /** ≤ 155 characters */
  metaDescription: string
  h1: string
  /** 40–60 word direct answer, the first paragraph on the page */
  answer: string
  what: { title: string; paragraphs: string[]; items: HubCard[] }
  process: { title: string; lead: string; steps: HubCard[] }
  proof: { title: string; lead: string; stories: HubStory[] }
  why: { title: string; paragraphs: string[]; rows: string[][] }
  who: { title: string; items: string[]; notFor: string }
  depth: { eyebrow: string; title: string; paragraphs: string[]; table: { caption: string; head: string[]; rows: string[][] } }
  showMemePrice?: boolean
  /** Show the Proof section straight after the intro. Off by default; on for the movie hub only. */
  proofFirst?: boolean
  faqTitle: string
  faqs: Faq[]
  /** Blog slugs */
  guides: string[]
  linksLine: string
  /** Name of the matching service in the contact form */
  formService?: string
  ctaTitle: string
  updatedAt: string
}

const UPDATED = '2026-12-19'

export const HUB_ENTITY_LINE =
  'PXR Infinity is a PR, meme marketing and social media agency in India. One team runs X (Twitter) trends, meme marketing, movie and OTT promotion, celebrity PR, social media management, influencer marketing, personal branding and brand promotion.'

const QUOTE = 'It is a custom quote. Share your brief on WhatsApp or through the contact form and we reply with a plan and a price, usually within 24 hours.'

const ALLIANCE = '/work/the-alliance-prime-video-x-campaign'
const FINALIST = '/work/niharika-tiwari-rise-and-fall-finalist'
const MRIDUL = '/work/mridul-tiwari-bigg-boss-19-x-trends'
const RAJAT = '/work/rajat-dalal-bigg-boss-18-pr-campaign'

/* ------------------------------------------------------------------ */

export const memeHub: AgencyHub = {
  path: '/services/meme-marketing-agency-india',
  name: 'Meme marketing company',
  oneLine: 'Original memes for brands, placed on pages your customers already follow.',
  topic: 'meme marketing',
  serviceType: 'Meme marketing',
  mainKeyword: 'meme marketing company india',
  metaTitle: 'Meme Marketing Company in India for Brands',
  metaDescription: 'Meme marketing company in India that writes the meme and gets it seen: real pages, your approval on every post, one report. Send us your brief.',
  h1: 'Meme marketing company in India for brands, apps and films',
  answer:
    'PXR Infinity is an India-based meme marketing company with a network of 25,000+ meme pages. We write original memes about your brand, app or film, place them on pages your customers already follow, and report every post. It suits brands that want to be talked about, not just seen.',
  what: {
    title: 'What a meme marketing company does for you',
    paragraphs: [
      'A meme marketing company does two jobs: it makes the joke, and it gets the joke in front of the right people. Many agencies do only the first. They hand over a nice creative, it goes up on your own handle, and the people who see it are the ones who already follow you.',
      'We do both. The writers and the people who choose pages sit in one team, so a meme is written for the page it will live on.',
    ],
    items: [
      { title: 'Meme concepts', desc: 'Ideas built on your customer’s day, in formats India already shares: POV, Sharma ji, Mummy-Papa, Monday at work.' },
      { title: 'Page selection', desc: 'A shortlist by niche, language and recent engagement. You approve it before anything is booked.' },
      { title: 'Moment marketing', desc: 'Topical posts on cricket, festivals, film releases and whatever the country is joking about this week.' },
      { title: 'Reels and carousels', desc: 'The same idea recut for the feed, for Stories and for reels, so it doesn’t look copied.' },
      { title: 'Regional memes', desc: 'Jokes written in Hindi, English and regional languages, not translated into them.' },
      { title: 'Reporting', desc: 'Reach, shares, saves and comments, with the link to any post if you want to check it.' },
    ],
  },
  process: {
    title: 'How a meme campaign runs, step by step',
    lead: 'A meme campaign goes from brief to report in six steps, and can go live in as little as 48 hours after you approve the plan.',
    steps: [
      { title: 'Brief', desc: 'What you sell, who buys it, the dates and the topics you will never joke about. Our [brief template](/blog/meme-marketing-brief-template) helps.' },
      { title: 'Insight', desc: 'We read comments, pages and X to find what your customers already laugh about.' },
      { title: 'Concepts', desc: 'You get written ideas first. It is quicker to fix a line than a finished design.' },
      { title: 'Page shortlist', desc: 'Pages matched to the audience and checked for brand safety, sent for your approval.' },
      { title: 'Go live', desc: 'Posts go out in waves. We watch the comments and change the next wave if one format is working better.' },
      { title: 'Report', desc: 'Every post, what travelled, what didn’t, and what to make next.' },
    ],
  },
  proof: {
    title: 'Meme campaigns we have run',
    lead: 'PXR Infinity has delivered 63+ campaigns. Much of our meme work comes from reality TV, where a new moment breaks every day and a late meme is a dead meme.',
    stories: [
      {
        title: 'Making a newcomer familiar in a celebrity-heavy cast',
        problem: 'A Rise & Fall Season 2 contestant from a small town was up against film and TV names with far bigger followings.',
        did: 'We turned her gameplay into memes and posts for meme pages and reality TV pages, and ran interviews, creator reels and paparazzi coverage on the same storyline.',
        result: 'Media and meme pages picked up her gameplay through the season, and her interviews showed who she was outside the house.',
        href: FINALIST,
        linkText: 'Read the finalist case study',
      },
      {
        title: 'One message a week, on X and on meme pages',
        problem: 'A Bigg Boss 19 contestant’s fans felt he was not getting enough credit, and they were all saying so differently.',
        did: 'We chose one message for each week. Fan clubs carried it on X while meme and media pages carried it on Instagram.',
        result: 'Several of the weekly trends reached #1 in India, and people who never open X saw the same message in their feed.',
        href: MRIDUL,
        linkText: 'Read the weekly campaign case study',
      },
    ],
  },
  why: {
    title: 'Why brands pick us for meme marketing',
    paragraphs: [
      'We have one test for every line. If you can remove your logo and the meme still works, the brand isn’t in the joke yet. We write the product into the punchline instead of sticking it in a corner.',
      'We are also careful with your name. Visuals are original, so there are no film stills, celebrity faces or other companies’ logos to worry about. And we won’t promise you a viral post, because nobody can. We promise the writing, the pages, the dates and an honest report.',
    ],
    rows: [
      ['Distribution', 'Creates the meme, outsources the pages', 'Writers and page network in one team'],
      ['Creative', 'A template with the logo in a corner', 'Product written into the punchline'],
      ['Choosing pages', 'By follower count', 'By audience fit, recent engagement and brand safety'],
      ['Approvals', 'A finished post to accept or reject', 'You approve the line, the design and the page list'],
      ['Success is', 'Total views', 'Shares, saves and what people say in the comments'],
    ],
  },
  who: {
    title: 'Who should use meme marketing',
    items: [
      '**D2C and FMCG brands** that need people to remember a name at the shelf or in the cart',
      '**Apps and startups** with a young audience and a product people can joke about',
      '**Film and OTT producers** with scenes and dialogues worth sharing ([movie marketing](/movie-promotion-agency-india))',
      '**Music labels and creators** who want a hook or a character to spread',
    ],
    notFor: 'Meme marketing is a poor fit for sensitive health, legal or grief-related subjects, and for brands that need several weeks to approve one line. We will tell you if that is you.',
  },
  depth: {
    eyebrow: 'Pick a format',
    title: 'Which meme format should your brand use?',
    paragraphs: ['The right format depends on what you want the viewer to do next. This is how we usually match the two.'],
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
  },
  showMemePrice: true,
  faqTitle: 'Meme marketing company: FAQs',
  faqs: [
    { q: 'What does a meme marketing company do?', a: 'It writes memes about your brand, places them on meme pages your customers follow, and reports how people responded. PXR Infinity handles the ideas, design, page selection, posting and report in one team.' },
    { q: 'Which is the best meme marketing company in India?', a: 'It depends on your audience. Ask each one for a sample idea for your product, the pages they would use and why, and a report from a past campaign. Compare those three things, not slogans or follower totals.' },
    { q: 'Can memes help a serious brand?', a: 'Yes, if the joke is about the customer’s situation and not about the risk. A finance brand can joke about salary day. It shouldn’t joke about debt.' },
    { q: 'Do I get to approve the memes?', a: 'Yes. You approve the written concept, the final design and the list of pages before anything goes live.' },
    { q: 'How fast can a meme campaign start?', a: 'In as little as 48 hours after you approve the plan. Topical posts move faster once the approval steps are agreed in advance.' },
    { q: 'How is meme marketing measured?', a: 'By shares, saves, comments and reach, and by whether people mention the brand themselves. For apps and shops, tracked links or codes show visits and orders.' },
    { q: 'Do you promise that a meme will go viral?', a: 'No. Nobody honest can. We commit to original ideas, suitable real pages, agreed dates and a clear report.' },
  ],
  guides: ['how-to-choose-a-meme-marketing-agency', 'moment-marketing-examples-india', 'micro-influencer-marketing-india'],
  linksLine:
    'For the full service breakdown, see our main [meme marketing](/services/meme-marketing) page. If memes are one part of a bigger push, start with [brand campaigns](/services/brand-campaigns).',
  formService: 'Meme Marketing',
  ctaTitle: 'Give us one product. We’ll find the joke in it.',
  updatedAt: UPDATED,
}

export const influencerHub: AgencyHub = {
  path: '/services/influencer-marketing-agency-india',
  name: 'Influencer marketing services',
  oneLine: 'Creators matched to your buyers, briefed, approved and reported one by one.',
  topic: 'influencer marketing services',
  serviceType: 'Influencer marketing services',
  mainKeyword: 'influencer marketing services',
  metaTitle: 'Influencer Marketing Services in India',
  metaDescription: 'Influencer marketing services in India: creator shortlists with reasons, contracts, briefs, approvals and a report for each creator. Share your brief.',
  h1: 'Influencer marketing services in India, from shortlist to report',
  answer:
    'PXR Infinity is an India-based agency offering influencer marketing services to brands, films and music labels. We find creators whose followers match your buyers, agree terms, write the brief, manage approvals and report results for each creator. Meme pages and X trends can run in the same plan when you need wider reach.',
  what: {
    title: 'What our influencer marketing services include',
    paragraphs: [
      'Influencer marketing services cover everything between “we should work with creators” and a report you can take to your boss. Finding names is the easy part. The time goes into checking audiences, agreeing usage rights, chasing drafts and making sure everyone posts in the right week.',
      'You can hand us the whole job or only the parts your team has no hours for.',
    ],
    items: [
      { title: 'Creator shortlist', desc: 'Named creators with a reason for each: audience, language, past brand work and the quality of their comments.' },
      { title: 'Audience check', desc: 'We look at who comments and what they say, not only the number at the top of the profile.' },
      { title: 'Terms and contracts', desc: 'Deliverables, dates, exclusivity, usage rights and re-shoots, agreed in writing.' },
      { title: 'Briefs and scripts', desc: 'The message, the must-says and the don’ts, with room for creators to sound like themselves.' },
      { title: 'Approvals and disclosure', desc: 'You see every draft. Paid posts carry a clear paid-partnership label.' },
      { title: 'Creator-wise report', desc: 'Reach, saves, comments, clicks and codes for each person, so you know who to book again.' },
    ],
  },
  process: {
    title: 'How an influencer campaign works with us',
    lead: 'An influencer campaign runs in six steps, and most of the result is decided in the first two.',
    steps: [
      { title: 'Goal', desc: 'Awareness, trust, installs or sales. One main goal, because it decides who we book.' },
      { title: 'Shortlist', desc: 'You get names, reasons and formats. Cross out anyone you don’t like; we replace them.' },
      { title: 'Deal', desc: 'We agree fees, dates and rights with each creator before any product is sent.' },
      { title: 'Brief and drafts', desc: 'One page per creator. Drafts come to you with our notes already on them.' },
      { title: 'Posting week', desc: 'Posts are spaced so people see the brand more than once. Meme pages can run in the same days.' },
      { title: 'Report and rebook', desc: 'We compare creators on the goal you chose and suggest who deserves a second campaign.' },
    ],
  },
  proof: {
    title: 'Creators in campaigns we have run',
    lead: 'We have delivered 63+ campaigns, and creators usually work as one layer of a larger plan. These two show how that looks.',
    stories: [
      {
        title: 'Creator reels inside a full contestant campaign',
        problem: 'A Rise & Fall Season 2 contestant needed audiences to know her quickly, in a cast full of familiar faces.',
        did: 'Content creators made reels about her game while meme pages, media pages, interviews and paparazzi coverage told the same story.',
        result: 'Her gameplay was picked up by media and meme pages through the season, with the reels carrying the same story.',
        href: FINALIST,
        linkText: 'Read the case study',
      },
      {
        title: 'Building talk around a show nobody knew yet',
        problem: 'Prime Video’s The Alliance was a new format with no fan base, and a rival reality show launched the next day.',
        did: 'We ran the X campaign across the six-week season, covering every daily episode so viewers always had something to respond to.',
        result: 'The finale-day trend reached #1 in India.',
        href: ALLIANCE,
        linkText: 'Read The Alliance case study',
      },
    ],
  },
  why: {
    title: 'Why choose PXR Infinity for influencer marketing',
    paragraphs: [
      'A creator’s recommendation lands better when the viewer has already seen the brand somewhere. That is our advantage: the same team can put memes on pages from a network of 25,000+ and run an X trend in the week your creators post.',
      'We also say no. If a creator did three competing brands last month, or the comments are mostly emojis from strangers, they don’t make your list, however big the number looks.',
    ],
    rows: [
      ['Shortlist', 'A spreadsheet sorted by followers', 'Names with a written reason for each'],
      ['Brief', 'A script to read out', 'Key points, then the creator’s own words'],
      ['Reach beyond creators', 'A separate vendor', 'Meme pages and X trends from the same team'],
      ['Usage rights', 'Discussed after the post goes up', 'Agreed before booking'],
      ['Report', 'One total for the whole campaign', 'Results for each creator against your goal'],
    ],
  },
  who: {
    title: 'Who these services are for',
    items: [
      '**D2C, beauty, food and fashion brands** whose buyers want to see the product used',
      '**Apps and startups** that need someone to show how the thing works',
      '**Film, OTT and music teams** who want reactions, hooks and reels around a release',
      '**Regional brands** looking for creators who speak like their customers',
    ],
    notFor: 'If you have a tiny budget and one product, start by sending it to a few small creators yourself. Our guide on [barter vs paid deals](/blog/nano-vs-macro-influencers) explains how.',
  },
  depth: {
    eyebrow: 'Choose a tier',
    title: 'Which size of creator do you need?',
    paragraphs: ['Creator size should follow the job. Bigger is not better; it is only wider. The [nano vs macro guide](/blog/nano-vs-macro-influencers) goes deeper.'],
    table: {
      caption: 'Creator tiers and what each is good at',
      head: ['Tier', 'Good for', 'Watch out for'],
      rows: [
        ['Nano', 'Trust in a small niche, product seeding, honest feedback', 'Many people to manage for modest reach'],
        ['Micro', 'Category buyers: skincare, fitness, food, parenting', 'Past brand deals in the same category'],
        ['Macro', 'Launch-week reach with a recognisable face', 'Cost, and an audience that is broad rather than close'],
        ['Celebrity', 'Instant recognition and press interest', 'Little personal trust if the fit is forced'],
        ['Meme pages', 'Repetition and talk around the creator posts', 'They entertain; they don’t demonstrate'],
      ],
    },
  },
  faqTitle: 'Influencer marketing services: FAQs',
  faqs: [
    { q: 'What are influencer marketing services?', a: 'They are the work of finding creators, checking their audience, agreeing terms, briefing them, approving content, timing the posts and reporting results. An agency does this so your team doesn’t manage every creator separately.' },
    { q: 'How much do influencer agencies charge in India?', a: 'It depends on creator size, number of posts, usage rights, exclusivity and who pays for production. At PXR Infinity it is a custom quote: share your brief on WhatsApp or the contact form.' },
    { q: 'Is 10,000 followers enough to be an influencer?', a: 'Yes. Creators around that size are usually called nano or micro influencers. If their followers trust them on one subject, they can be more useful to a niche brand than a much bigger account.' },
    { q: 'How do you check that followers are real?', a: 'We read recent comments, compare views with follower count, look at where the audience is and watch for sudden jumps. Creators who fail that check are left off the list.' },
    { q: 'Can I reuse the creator’s video in my ads?', a: 'Only if usage rights are agreed. We settle where, how long and in which formats before booking, because it is harder to negotiate afterwards.' },
    { q: 'Should I use an influencer platform or an agency?', a: 'A platform suits teams with time to run campaigns themselves. An agency suits teams that want someone to plan, chase and answer for the result.' },
    { q: 'Do you work with regional creators?', a: 'Yes. We plan campaigns in Hindi, English and regional languages, and the brief is written for that audience rather than translated.' },
  ],
  guides: ['influencer-marketing-platform-vs-agency', 'micro-influencer-marketing-india', 'how-to-choose-influencer-marketing-agency'],
  linksLine:
    'Our main [influencer marketing](/services/influencer-marketing) page lists every deliverable. Planning creators, memes and trends together? See [brand campaigns](/services/brand-campaigns).',
  formService: 'Influencer Marketing',
  ctaTitle: 'Tell us who buys from you. We’ll find who they listen to.',
  updatedAt: UPDATED,
}

export const socialHub: AgencyHub = {
  path: '/services/social-media-management-agency-india',
  name: 'Social media management services',
  oneLine: 'Monthly content, replies and reporting by people who live online.',
  topic: 'social media management services',
  serviceType: 'Social media management services',
  mainKeyword: 'social media management services',
  metaTitle: 'Social Media Management Services in India',
  metaDescription: 'Social media management services in India: calendar, reels, posts, replies and a monthly report, by a team that works on live trends. Get a custom quote.',
  h1: 'Social media management services in India for brands and public faces',
  answer:
    'PXR Infinity provides social media management services in India for brands, startups, celebrities and creators. We plan your month, write and design posts and reels, reply to comments and report what worked. The same team runs meme pages and X trends, so a strong post can reach people who don’t follow you yet.',
  what: {
    title: 'What is included every month',
    paragraphs: [
      'Social media management means somebody owns your accounts properly: what goes up, when, in what voice, and what happens in the comments afterwards. It is a monthly job, not a batch of designs.',
      'Scope changes from client to client, so we agree it in writing first. These are the usual parts.',
    ],
    items: [
      { title: 'Strategy and pillars', desc: 'What you talk about, what you never post, and how the account should sound.' },
      { title: 'Monthly calendar', desc: 'Planned posts with gaps left open for trends and news.' },
      { title: 'Reels, posts and Stories', desc: 'Scripts, captions, design and editing for each platform.' },
      { title: 'Community replies', desc: 'Comments and DMs answered in your voice, with the tricky ones sent to you.' },
      { title: 'Reach beyond followers', desc: 'Meme pages, creators or an X trend when a post deserves more people.' },
      { title: 'Monthly report', desc: 'What grew, what flopped, and what changes next month, in plain words.' },
    ],
  },
  process: {
    title: 'How we take over an account',
    lead: 'Taking over an account takes six steps. The first two happen before we post anything.',
    steps: [
      { title: 'Audit', desc: 'We read your last few months of posts and comments. Try it yourself with our [audit checklist](/blog/social-media-audit-checklist).' },
      { title: 'Voice and pillars', desc: 'A short document with tone, topics, languages and no-go areas.' },
      { title: 'First calendar', desc: 'A month of ideas for you to approve, including a few we think are risky but worth trying.' },
      { title: 'Production', desc: 'Shoots or assets from you, scripts, design and edits from us.' },
      { title: 'Daily running', desc: 'Posting, replies and a watch on trends that suit you.' },
      { title: 'Review', desc: 'A monthly report and a call. Formats that don’t work get dropped.' },
    ],
  },
  proof: {
    title: 'Daily content under real pressure',
    lead: 'Our team learned social media in reality TV and OTT, where the account has to say something worth reading every single day. These are public examples.',
    stories: [
      {
        title: 'A fresh conversation for every episode',
        problem: 'The Alliance on Prime Video released an episode a day, so yesterday’s content was already old.',
        did: 'We covered every daily episode on X for the full six-week season and adjusted to what viewers were reacting to.',
        result: 'A show that started with no fans finished with a finale-day trend at #1 in India.',
        href: ALLIANCE,
        linkText: 'Read The Alliance case study',
      },
      {
        title: 'A quick, clear response in a bad week',
        problem: 'A Rise & Fall Season 2 contestant was caught in a controversy halfway through the season.',
        did: 'We shared her side of the story quickly across media pages, meme pages and X.',
        result: 'People heard her version while the discussion was still on, instead of days later.',
        href: FINALIST,
        linkText: 'Read the case study',
      },
    ],
  },
  why: {
    title: 'Why let PXR Infinity manage your social media',
    paragraphs: [
      'You have seen the usual managed account: festival greeting, quote card, product photo, repeat. We plan a steady base and leave space on purpose, so when a song or a match takes over the feed there is a slot and a writer ready.',
      'And growth doesn’t depend on your existing followers alone. With 25,000+ meme pages in our network and 650+ X trends run, we can carry a good post further without you hiring another agency.',
    ],
    rows: [
      ['Calendar', 'Fixed a month ahead', 'Planned base with open slots for trends'],
      ['Comments', 'Emoji or “please DM us”', 'Real replies in your voice'],
      ['Reaching new people', 'Boost the post', 'Meme pages, creators and X trends as well'],
      ['Bad day plan', 'Wait for the client to call', 'Agreed contact, holding line and posting pause'],
      ['Report', 'A page of rising graphs', 'What worked, what didn’t, what changes'],
    ],
  },
  who: {
    title: 'Who we manage social media for',
    items: [
      '**Brands and D2C companies** that post often but sound like everyone else',
      '**Startups** where the founder is still writing captions at midnight',
      '**Actors, singers and creators** who need a steady presence between projects',
      '**Films, shows and labels** with an account to build before release',
    ],
    notFor: 'If you only need scheduling, a tool is cheaper than an agency. If you post once a month and want to keep it that way, you don’t need us either.',
  },
  depth: {
    eyebrow: 'Which platform',
    title: 'Where should your brand be active?',
    paragraphs: ['Being good on two platforms beats being present on six. Pick by where your buyers spend time and what you can make every week.'],
    table: {
      caption: 'Social platforms compared for Indian brands',
      head: ['Platform', 'Best for', 'What it needs from you'],
      rows: [
        ['Instagram', 'Consumer brands, creators, entertainment', 'Reels every week and someone in the comments'],
        ['YouTube', 'Explaining, reviewing, long-term search traffic', 'A face or a strong format, and patience'],
        ['X', 'News, opinions, launches, fandoms', 'Speed, wit and a thick skin'],
        ['LinkedIn', 'B2B, hiring, founders', 'Real opinions from real people'],
        ['Facebook', 'Local services, older and regional audiences', 'Groups, offers and quick replies'],
      ],
    },
  },
  faqTitle: 'Social media management services: FAQs',
  faqs: [
    { q: 'What services are included in social media management?', a: 'Strategy, a monthly calendar, posts and reels, captions, community replies and a monthly report. Paid ads, shoots and influencer campaigns are usually quoted separately, so check the scope.' },
    { q: 'Can I pay someone to manage my social media?', a: 'Yes. You can hire a freelancer, an in-house person or an agency. An agency makes sense when you need writing, design, video and replies at once but not four full-time salaries.' },
    { q: 'What is the 30/30/30 rule for social media?', a: 'It is an informal guide to balance: roughly a third of posts about you, a third sharing useful or curated ideas, and a third for talking with people, with a little left over for fun. Treat it as a starting point, not a law.' },
    { q: 'How much do social media management services cost?', a: QUOTE },
    { q: 'Who owns the account and the content?', a: 'You do. We work through proper access, not shared passwords where it can be avoided, and the handover terms are written down at the start.' },
    { q: 'How long before we see results?', a: 'Better content and replies show within weeks. Steady growth usually takes a few months, and it depends on how much you can produce and approve.' },
    { q: 'Do you manage social media for celebrities?', a: 'Yes. We work with public figures as well as brands, and briefs, plans and budgets stay private.' },
  ],
  guides: ['social-media-audit-checklist', 'content-pillars-for-indian-brands', 'how-to-choose-a-social-media-management-company'],
  linksLine:
    'See the full [social media management](/services/social-media-management) service page for deliverables, or [brand campaigns](/services/brand-campaigns) if you need one big push rather than a monthly plan.',
  formService: 'Social Media Management',
  ctaTitle: 'Send us your handle. We’ll tell you what we’d change first.',
  updatedAt: UPDATED,
}

export const personalBrandingHub: AgencyHub = {
  path: '/services/personal-branding-agency-india',
  name: 'Personal branding consultants',
  oneLine: 'Your story, posts, media and search results, planned as one.',
  topic: 'personal branding',
  serviceType: 'Personal branding consulting',
  mainKeyword: 'personal branding consultant',
  metaTitle: 'Personal Branding Consultants in India',
  metaDescription: 'Personal branding consultants in India for founders, experts and creators: your story, posts, media features and search results in one plan. Let’s talk.',
  h1: 'Personal branding consultants in India for founders, experts and creators',
  answer:
    'PXR Infinity is a team of personal branding consultants in India. We help founders, professionals, actors and creators decide what they want to be known for, then build it through posts, short videos, media features and cleaner search results. You speak, we shape it, and nothing is published without your approval.',
  what: {
    title: 'What a personal branding consultant does',
    paragraphs: [
      'A personal branding consultant helps people describe you the way you would want to be described, when you are not in the room. That takes a clear position, proof behind it and enough repetition for strangers to remember.',
      'A consultant who only advises leaves you with a document. We write the plan and then do the work with you.',
    ],
    items: [
      { title: 'Positioning', desc: 'One sentence on what you are known for, who should care and what you leave out.' },
      { title: 'Story bank', desc: 'Your real stories, pulled out through conversation and kept ready for posts and interviews.' },
      { title: 'Profiles', desc: 'LinkedIn, Instagram, X and your bio, saying the same thing in each platform’s style.' },
      { title: 'Posts and video', desc: 'Written posts, carousels and short videos made from your own words.' },
      { title: 'Media and podcasts', desc: 'Features, quotes and interviews where your audience will notice them.' },
      { title: 'Search clean-up', desc: 'Accurate, current pages for people who look up your name before a meeting.' },
    ],
  },
  process: {
    title: 'How we build a personal brand',
    lead: 'Building a personal brand with us takes one long conversation, then a steady monthly rhythm.',
    steps: [
      { title: 'Conversation', desc: 'We ask about your work, your opinions and the stories you think are too small to tell.' },
      { title: 'Look-up test', desc: 'We search your name as a stranger would and note what is missing, old or wrong.' },
      { title: 'Position and topics', desc: 'One position and a few topics you can talk about for years without getting bored.' },
      { title: 'Content rhythm', desc: 'A monthly recording or call becomes posts and videos for your approval.' },
      { title: 'Outside proof', desc: 'Media features, podcasts and collaborations, so it isn’t only you praising you.' },
      { title: 'Review', desc: 'We check who is replying and what they ask for, not just follower count.' },
    ],
  },
  proof: {
    title: 'People we have helped the public get to know',
    lead: 'Personal branding and reality show PR share one hard problem: making strangers care about a person, quickly and honestly. That is work we have done in public.',
    stories: [
      {
        title: 'From a small town to a national audience',
        problem: 'A Rise & Fall Season 2 contestant entered with far less recognition than the film, TV and political names around her.',
        did: 'We told her real story, a journey from a small town in Bastar to national television, and lined up interviews that showed her as candid and confident.',
        result: 'National outlets ran interviews with her, and viewers had a clear idea of who she was outside the game.',
        href: FINALIST,
        linkText: 'Read the case study',
      },
      {
        title: 'Showing the other side of a strong image',
        problem: 'A Bigg Boss 18 contestant came in with a polarising image, and many viewers had already made up their minds.',
        did: 'We brought forward what people were missing, such as his respect for elders and his family moments, and kept supporters on one message.',
        result: 'His fan clubs carried one message through to the finale instead of several competing ones.',
        href: RAJAT,
        linkText: 'Read the Bigg Boss 18 case study',
      },
    ],
  },
  why: {
    title: 'Why work with us on your personal brand',
    paragraphs: [
      'Most personal branding advice leads to three LinkedIn posts a week that sound like everybody else’s. We come from entertainment, so we know that people remember a scene, an opinion or a line, and they forget a list of achievements.',
      'We also cover more than one feed. The same team handles media coverage, short video, X and, if it suits you, memes. And we keep it true. We don’t invent credentials, buy followers or write opinions you don’t hold.',
    ],
    rows: [
      ['Starting point', 'A content calendar', 'A conversation and one clear position'],
      ['Voice', 'Polished and interchangeable', 'Your own phrases, edited lightly'],
      ['Where you appear', 'One platform', 'Social, media, podcasts and search results'],
      ['Claims', 'Big titles and round numbers', 'Only what you can back up'],
      ['Your time', 'Constant requests', 'One monthly session plus approvals'],
    ],
  },
  who: {
    title: 'Who hires a personal branding consultant',
    items: [
      '**Founders and CEOs** whose name opens doors for the company',
      '**Doctors, lawyers, coaches and consultants** who win clients on trust, within their profession’s rules on publicity',
      '**Actors, singers and presenters** who want to be known for more than the last role ([celebrity PR](/celebrity-pr-agency-india))',
      '**Creators and YouTubers** turning an audience into a career',
    ],
    notFor: 'If you want to look like an expert in something you don’t do, we are the wrong team. Personal branding makes real work visible; it can’t replace it.',
  },
  depth: {
    eyebrow: 'Compare',
    title: 'Consultant, ghostwriter or PR agency?',
    paragraphs: ['All three can help with a personal brand, but they solve different problems. Choose by what is missing today.'],
    table: {
      caption: 'Personal branding consultant, ghostwriter and PR agency compared',
      head: ['If you need', 'Hire', 'You get'],
      rows: [
        ['A clear idea of what to be known for', 'Consultant', 'Position, topics and a plan'],
        ['Posts written in your voice', 'Ghostwriter', 'Regular content on one platform'],
        ['Features and interviews', 'PR agency', 'Media pitching and coverage'],
        ['All of it, coordinated', 'PXR Infinity', 'Plan, content, media and search in one team'],
      ],
    },
  },
  faqTitle: 'Personal branding: FAQs',
  faqs: [
    { q: 'What does a personal branding consultant do?', a: 'They help you decide what you want to be known for and then plan how people will learn it, through profiles, posts, video, media and search results. PXR Infinity also writes, produces and places that content.' },
    { q: 'How much does personal branding cost in India?', a: 'It depends on the number of platforms, how much video you want, and whether media coverage is included. Ours is a custom quote: share your goals on WhatsApp or the contact form.' },
    { q: 'How can I start my personal brand?', a: 'Write one sentence on what you want to be known for, fix your profiles so they say it, and publish one useful thing a week for three months. Hire help when time, not ideas, becomes the limit.' },
    { q: 'Will you write posts pretending to be me?', a: 'We draft from your own words, and you approve or change every post. We won’t publish an opinion you don’t hold.' },
    { q: 'Is personal branding only for LinkedIn?', a: 'No. LinkedIn suits founders and B2B professionals. Actors, coaches and creators often need Instagram, YouTube or media features more.' },
    { q: 'How long does it take to build a personal brand?', a: 'Profiles and positioning take weeks. Being recognised for something takes months of steady, similar signals. Anyone promising fame by next month is selling something else.' },
    { q: 'Can you remove negative results about me?', a: 'No one can honestly promise to delete news. We publish accurate, current material, ask for corrections where something is wrong, and build pages that represent you properly.' },
  ],
  guides: ['personal-branding-examples', 'linkedin-personal-branding-guide', 'personal-branding-cost-india'],
  linksLine:
    'Our [personal branding](/services/personal-branding) service page has the full deliverables. Promoting a company rather than a person? See [brand campaigns](/services/brand-campaigns).',
  formService: 'Personal Branding',
  ctaTitle: 'What do you want to be known for?',
  updatedAt: UPDATED,
}

export const brandPromotionHub: AgencyHub = {
  path: '/services/brand-promotion-agency-india',
  name: 'Brand promotion agency',
  oneLine: 'Launches and steady buzz through memes, creators, X and PR.',
  topic: 'brand promotion',
  serviceType: 'Brand promotion',
  mainKeyword: 'brand promotion',
  metaTitle: 'Brand Promotion Services in India',
  metaDescription: 'Brand promotion services in India for launches and everyday buzz: memes, creators, X trends, PR and social in one plan. Share your brief on WhatsApp.',
  h1: 'Brand promotion in India for launches and everyday buzz',
  answer:
    'Brand promotion gets people who don’t know your brand yet to notice it and remember it. PXR Infinity runs brand promotion in India through meme pages, creators, X trends, entertainment pages, PR and social media, planned on one calendar. It suits D2C brands, apps, startups and entertainment companies, at launch and after it.',
  what: {
    title: 'What our brand promotion services cover',
    paragraphs: [
      'A brand promotion agency gets your name in front of people who don’t know you yet, often enough that they remember it. That can happen on the ground, in malls and on roads, or online, where people spend their evenings. We do the online half.',
      'We are clear about this because the same phrase covers very different companies. If you need hoardings, sampling booths or a roadshow, hire an activation company. We can run the online side beside them.',
    ],
    items: [
      { title: 'Launch campaigns', desc: 'Teasers, launch day and a second wave for products, apps and stores.' },
      { title: 'Meme and moment marketing', desc: 'Your brand inside jokes people send each other.' },
      { title: 'Creator campaigns', desc: 'People your customers trust, using the product properly.' },
      { title: 'X trends', desc: 'A planned hashtag when you need one day to feel big.' },
      { title: 'PR and entertainment pages', desc: 'News features and page coverage when there is a real story.' },
      { title: 'Always-on social', desc: 'Accounts that stay interesting after launch week.' },
    ],
  },
  process: {
    title: 'How brand promotion works with us, from brief to report',
    lead: 'Brand promotion works best as one plan with a start date, not five activities that happen to share a logo.',
    steps: [
      { title: 'Find the bottleneck', desc: 'Do people not know you, not trust you, or not remember you? Each needs a different plan.' },
      { title: 'One idea', desc: 'A single line people can repeat. If it takes a paragraph, we keep working.' },
      { title: 'Channel mix', desc: 'Two or three channels done properly, chosen for your buyer and budget.' },
      { title: 'Build and approve', desc: 'Memes, scripts, posts and press material in one folder for one approval.' },
      { title: 'Launch', desc: 'Everything goes out in the same few days, so it feels like one event.' },
      { title: 'Report and sustain', desc: 'What worked gets a second wave. What didn’t gets dropped.' },
    ],
  },
  proof: {
    title: 'Promotion work you can look up',
    lead: 'PXR Infinity has delivered 63+ campaigns and run 650+ X trends. A new show is a product launch under a spotlight, so this one is the closest public comparison.',
    stories: [
      {
        title: 'Launching something nobody had heard of',
        problem: 'The Alliance was Prime Video’s new daily reality show: no fan base, an unfamiliar format and a rival launching the next day.',
        did: 'We planned a six-week X campaign, posted around every daily episode, and saved one big push for finale day.',
        result: 'The finale-day trend reached #1 in India.',
        href: ALLIANCE,
        linkText: 'Read The Alliance case study',
      },
      {
        title: 'Many channels, one story',
        problem: 'A reality show contestant needed wide recognition in a season lasting a few weeks.',
        did: 'Meme pages, X posts, interviews, creator reels and paparazzi coverage all carried the same storyline.',
        result: 'Media and meme pages picked up the story through the season. A brand launch needs that same repetition.',
        href: FINALIST,
        linkText: 'Read the multi-channel case study',
      },
    ],
  },
  why: {
    title: 'Why brands choose PXR Infinity for brand promotion',
    paragraphs: [
      'Most launches lose energy in the gaps between vendors. The meme agency posts on Tuesday, the creators on Friday and the article lands a week later, so nobody sees a campaign. We hold memes, creators, X, PR and social in one team, and everything reaches people in the same few days.',
      'We can also move quickly. A campaign can go live in as little as 48 hours after you approve the plan, because the pages and people are already in place.',
    ],
    rows: [
      ['Vendors', 'One each for memes, creators, X and PR', 'One team, one plan, one contact'],
      ['Distribution', 'Your own handle plus ads', 'Meme pages, creators, entertainment pages and X'],
      ['Speed', 'Weeks of back-and-forth', 'Live in as little as 48 hours after approval'],
      ['After launch', 'The campaign ends on day one', 'A second wave is planned from the start'],
      ['Reporting', 'A separate deck from each vendor', 'One report for the whole push'],
    ],
  },
  who: {
    title: 'Who we promote',
    items: [
      '**D2C and consumer brands** launching a product or entering a new city or state',
      '**Apps and startups** that need installs and a name people recognise',
      '**Films, shows and labels**, through our [movie marketing](/movie-promotion-agency-india) team',
      '**Established brands** that people know but have stopped talking about',
    ],
    notFor: 'We don’t run search ads, build websites or put up hoardings. If your problem is that visitors leave without buying, fix the page first and promote it second.',
  },
  depth: {
    eyebrow: 'Plan by stage',
    title: 'What kind of brand promotion do you need?',
    paragraphs: ['The right mix depends on how well people know you today. This is a starting point for a brief.'],
    table: {
      caption: 'Brand promotion mix by stage',
      head: ['Where you are', 'What to do first', 'What to measure'],
      rows: [
        ['New and unknown', 'Meme pages and small creators in one tight burst', 'Reach, brand-name searches, profile visits'],
        ['Launching a product', 'Teaser, creators, launch-day X push, PR', 'Launch-week mentions, visits, orders'],
        ['Known but not trusted', 'Creators, media features, customer content', 'Saves, comments, questions asked'],
        ['Known but forgotten', 'Moment marketing and always-on social', 'Shares and unprompted mentions'],
        ['Entering a region', 'Regional memes and local creators', 'Engagement from that state'],
      ],
    },
  },
  faqTitle: 'Brand promotion: FAQs',
  faqs: [
    { q: 'What is brand promotion?', a: 'Brand promotion is any activity that makes more people notice and remember a brand: ads, PR, social media, creators, memes, events or offers. Online brand promotion usually mixes two or three of these around a launch or a season.' },
    { q: 'What are some brand promotion ideas that work online?', a: 'A meme series about the problem your product solves, creators using the product in their normal videos, a launch-day X trend, a post on a big cricket or film day, founder posts from behind the scenes, and a regional version for one state. Pick two or three, not all of them.' },
    { q: 'What does a brand promotion agency do?', a: 'It plans and runs the activity that makes people aware of a brand: launches, memes, creators, PR, social media or on-ground events. PXR Infinity covers the digital side across India.' },
    { q: 'How can I get brand promotion for a small business?', a: 'Start with one clear message, a well-kept Instagram page and a short burst on pages or creators that reach your buyers. Measure it, then repeat what worked before adding channels.' },
    { q: 'What are the 7 types of promotion?', a: 'A common list is advertising, public relations, sales promotion, personal selling, direct marketing, digital or social media promotion, and events or sponsorship. Most brands need two or three at a time, not all seven.' },
    { q: 'How much does a brand promotion agency charge?', a: QUOTE },
    { q: 'What is the difference between branding and brand promotion?', a: 'Branding decides who you are: name, look, voice and promise. Promotion gets people to notice it. Promoting before that is clear usually wastes money.' },
    { q: 'Do you do on-ground brand activations?', a: 'No. We run the online side and can work beside your event or activation company, for example by getting the event onto entertainment pages and creators’ feeds.' },
    { q: 'How quickly can you start?', a: 'In as little as 48 hours after you approve the plan. A full launch with teasers is better with two to four weeks.' },
  ],
  guides: ['atl-btl-ttl-marketing', 'app-launch-marketing-plan', 'moment-marketing-examples-india'],
  linksLine:
    'Looking for campaign types in detail? Our [brand campaigns](/services/brand-campaigns) page explains each one, and [product launch campaigns](/services/brand-launch-campaigns) covers launch day.',
  formService: 'Brand Campaigns',
  ctaTitle: 'Let’s get people saying your brand’s name.',
  updatedAt: '2026-12-28',
}

export const twitterHub: AgencyHub = {
  path: '/twitter-trending-agency-india',
  name: 'Twitter trending services',
  oneLine: 'Hashtag trends planned and run with real communities on X.',
  topic: 'a Twitter (X) trend',
  serviceType: 'Twitter trending services',
  mainKeyword: 'twitter promotion',
  metaTitle: 'Twitter Promotion Services in India',
  metaDescription: 'Twitter promotion services in India from the team behind 650+ X trends: hashtag, timing, content bank, live push and report. Send us your date.',
  h1: 'Twitter promotion services in India, run with real communities',
  answer:
    'PXR Infinity offers Twitter promotion services in India and has run 650+ trends on X. We plan the hashtag, timing, content bank, community briefing, live push and report for trends and hashtag campaigns. Brands, film and OTT teams, celebrities and fan clubs hire us for launches, releases, birthdays and finales.',
  what: {
    title: 'What our Twitter promotion services include',
    paragraphs: [
      'Twitter promotion means getting the right people on X to see and talk about your launch, release or cause on the day it matters. Most of our Twitter promotion work is a planned trend or a hashtag campaign, run with real communities rather than ads.',
      'Twitter trending services help a hashtag or phrase rise on X’s trending list by getting many real people to post about it in the same short window. The list rewards a sudden rise, so preparation matters more than the push itself.',
      'You get a planned event with a script, not a tag and a hope.',
    ],
    items: [
      { title: 'Hashtag or keyword', desc: 'Short, unused, hard to misspell and safe when read out of context.' },
      { title: 'Time slot', desc: 'A window that avoids the big match, the trailer or the festival that would bury you.' },
      { title: 'Content bank', desc: 'Dozens of varied lines, images and clips, so posts don’t look copied.' },
      { title: 'Community briefing', desc: 'Fan clubs, X accounts and creators who know what to say and when.' },
      { title: 'Live control', desc: 'People watching the list during the push and changing what gets shared.' },
      { title: 'Trend report', desc: 'Peak position, time on the list, post volume and screenshots.' },
    ],
  },
  process: {
    title: 'How a Twitter trend campaign works',
    lead: 'A trend usually takes a few days to prepare and a few hours to run.',
    steps: [
      { title: 'Occasion', desc: 'Launch, trailer, birthday, finale or cause. A trend needs a reason people accept.' },
      { title: 'Hashtag check', desc: 'We look for past use, double meanings and spelling traps.' },
      { title: 'Content bank', desc: 'Written, designed and approved by you before the day.' },
      { title: 'Briefing', desc: 'Communities get the tag, the slot and the material in advance. No one is asked to post something untrue.' },
      { title: 'The push', desc: 'We start on time, track the list live and respond to what people enjoy.' },
      { title: 'Report', desc: 'You see where it peaked, how long it stayed and what we would change.' },
    ],
  },
  proof: {
    title: 'Trends we have run',
    lead: 'We have run 650+ trends on X. These three are published, with the campaign behind each one explained.',
    stories: [
      {
        title: 'The Alliance, Prime Video: #1 on finale day',
        problem: 'A new daily reality show with no existing fans and a rival launching a day later.',
        did: 'We covered every episode on X through the six-week season, then planned a single finale-day hashtag push.',
        result: 'The finale-day trend reached #1 in India.',
        href: ALLIANCE,
        linkText: 'Read The Alliance case study',
      },
      {
        title: 'Mridul Tiwari, Bigg Boss 19: one message a week',
        problem: 'His fans were active but scattered, each with a different complaint and a different hashtag.',
        did: 'One message each week, a set time, and quick trends around moments such as his captaincy.',
        result: 'Several of the weekly trends reached #1 in India, and the captaincy became a trend of its own.',
        href: MRIDUL,
        linkText: 'Read the Mridul Tiwari case study',
      },
      {
        title: 'Rajat Dalal, Bigg Boss 18: fan clubs and live Spaces',
        problem: 'Supporters were split across many fan clubs saying different things.',
        did: 'As part of his core digital team we set shared hashtags, a daily posting rhythm and live X Spaces where fans planned together.',
        result: 'The fan clubs moved as one group into the finale push.',
        href: RAJAT,
        linkText: 'Read the Rajat Dalal case study',
      },
    ],
  },
  why: {
    title: 'Why hire PXR Infinity for Twitter promotion',
    paragraphs: [
      'Practice. After 650+ trends we know which slots are crowded, which tags people mistype and when to stop pushing. The same team has meme pages and entertainment pages, so the trend also reaches people on Instagram who never open X.',
      'We are direct about the limit too. X decides what appears on its list. We promise the plan, the work and a truthful report. Nobody can honestly sell you a fixed rank.',
    ],
    rows: [
      ['What is sold', 'A rank for a number of hours', 'A planned campaign and an honest report'],
      ['Who posts', 'You are not told', 'Real fan clubs, communities and creators'],
      ['Content', 'One line, pasted many times', 'A varied bank that you approve'],
      ['Beyond X', 'Nothing', 'Meme and entertainment pages carry it to Instagram'],
      ['If it doesn’t chart', 'Silence', 'Numbers, reasons and what to change'],
    ],
  },
  who: {
    title: 'Who hires us for Twitter promotion',
    items: [
      '**Film, OTT and music teams** on trailer day, release day or finale day',
      '**Brands** with a launch, a sale or a cause worth talking about',
      '**Celebrities and their fan clubs** for birthdays, milestones and comebacks',
      '**Reality show contestants** during the season ([contestant PR](/services/reality-show-pr))',
    ],
    notFor: 'A trend is the wrong tool for steady sales or a small local shop. It creates one loud day; it doesn’t replace regular marketing.',
  },
  depth: {
    eyebrow: 'Which service',
    title: 'Trend, hashtag campaign, Space or ad?',
    paragraphs: ['Clients often ask for a trend when something else would serve them better. This table sorts it out.'],
    table: {
      caption: 'X (Twitter) services compared',
      head: ['Option', 'What it does', 'Choose it when'],
      rows: [
        ['One-day trend', 'A short burst that can reach the trending list', 'You have a date and a reason'],
        ['Hashtag campaign', 'One tag used across days or weeks', 'You want a running conversation'],
        ['X Space', 'A live audio room', 'You have people worth listening to'],
        ['Creator posts on X', 'Opinions from known accounts', 'You need explanation, not volume'],
        ['X ads', 'Paid reach to a chosen audience', 'You need clicks you can control'],
      ],
    },
  },
  faqTitle: 'Twitter promotion services: FAQs',
  faqs: [
    { q: 'What are Twitter promotion services?', a: 'They are services that get a brand, film, show or person talked about on X (Twitter). Ours are planned trends and hashtag campaigns: the tag, timing, content bank, community briefing, live monitoring and a report.' },
    { q: 'What are Twitter trending services?', a: 'They are services that plan and run a coordinated push so a hashtag or phrase can rise on X’s trending list. They cover the tag, timing, content, community briefing, live monitoring and a report.' },
    { q: 'How much does it cost to trend on Twitter in India?', a: 'It depends on the time slot, how much content is needed, how many communities are involved and whether it is one day or a series. Ours is a custom quote: share your date and brief on WhatsApp or the contact form.' },
    { q: 'Can you promise a #1 trend?', a: 'No. X’s system decides the list, and news can change it in minutes. We have reached #1 in India several times, but we promise the plan and an honest report, not a rank.' },
    { q: 'Are your trends run with bots?', a: 'No. We don’t use bots, fake accounts or purchased engagement. Trends run through real fan clubs, communities and creators who are briefed in advance.' },
    { q: 'How much notice do you need?', a: 'A few days is comfortable for one trend, because the content bank and briefing take time. If your moment is tomorrow, ask us and we will say honestly what is possible.' },
    { q: 'Is it Twitter or X?', a: 'The platform is now called X, but most people in India still search for Twitter trends. It is the same trending list.' },
    { q: 'Can a trend be used for a political or sensitive topic?', a: 'We look at each request and turn down anything misleading, hateful or aimed at harassing a person.' },
  ],
  guides: ['twitter-campaign-guide', 'how-long-does-a-twitter-trend-last', 'twitter-trend-price-india'],
  linksLine:
    'Our [X / Twitter trends](/services/x-twitter-trends) page lists recent trends and service options. If the trend is one part of a launch, see [brand campaigns](/services/brand-campaigns).',
  formService: 'X / Twitter Trends',
  ctaTitle: 'Got a date? Let’s plan the trend.',
  updatedAt: '2026-12-28',
}

export const movieHub: AgencyHub = {
  path: '/movie-promotion-agency-india',
  name: 'Movie marketing agency',
  oneLine: 'Films, web series and OTT shows, from first look to finale.',
  topic: 'film or OTT promotion',
  serviceType: 'Movie marketing',
  mainKeyword: 'movie marketing agency',
  metaTitle: 'Movie Marketing Agency in India: Film & OTT',
  metaDescription: 'Movie marketing agency in India for films, web series and OTT: trailer day, scene memes, X trends, creators and PR. Share your release date with us.',
  h1: 'Movie marketing agency in India for films, web series and OTT shows',
  proofFirst: true,
  answer:
    'PXR Infinity is a digital movie marketing agency in India for films, web series and OTT shows. We run trailer-day pushes, scene memes, X trends, creator reactions, entertainment page coverage and PR around a release. For Prime Video’s The Alliance, our finale-day trend reached #1 in India.',
  what: {
    title: 'What we do for a film or series',
    paragraphs: [
      'A movie marketing agency turns a release date into a conversation that people want to join. Posters and trailers announce a title. Memes, arguments, fan edits and reactions are what make somebody ask a friend, “Have you seen it?”',
      'We work on that second part, online. Theatre bookings, city tours and hoardings stay with your distribution or outdoor partner, and we time our work to theirs.',
    ],
    items: [
      { title: 'Teaser and trailer day', desc: 'A planned first day: pages, creators and X moving together. See [trailer promotion](/services/movie-web-series-promotion/trailer-promotion).' },
      { title: 'Scene and dialogue memes', desc: 'Cleared scenes turned into formats people will remake themselves.' },
      { title: 'X trends', desc: 'Hashtag pushes for trailer, release, big episodes and finale.' },
      { title: 'Creator reactions', desc: 'Film reviewers, comedy creators and fan editors who suit the genre.' },
      { title: 'Media and paps', desc: 'Entertainment pages, interviews and event coverage for the cast.' },
      { title: 'Post-release life', desc: 'Word-of-mouth posts, spoiler-safe debates and the OTT second wind.' },
    ],
  },
  process: {
    title: 'How a release campaign runs',
    lead: 'We plan backwards from the release date, with one calendar that the producer, platform and cast teams can all see.',
    steps: [
      { title: 'Watch and read', desc: 'A screening, script or rough cut, under whatever confidentiality you need.' },
      { title: 'Find the hook', desc: 'The character, line or question people will talk about. It isn’t always the one on the poster.' },
      { title: 'Asset bank', desc: 'Cleared stills, clips and songs, with spoiler rules written down.' },
      { title: 'Build-up', desc: 'Teaser, songs and trailer, each with its own pages, creators and X plan.' },
      { title: 'Release window', desc: 'Daily posts, live reactions and quick memes from what audiences quote.' },
      { title: 'Hold and report', desc: 'A second wave for weekend two or the OTT drop, then one report.' },
    ],
  },
  proof: {
    title: 'Release work we can show you',
    lead: 'Our published entertainment work is strongest in OTT and reality formats, so that is what we show here. Ask us on WhatsApp about work we can’t name publicly.',
    stories: [
      {
        title: 'The Alliance, Prime Video',
        problem: 'Prime Video’s first daily reality show had no fan base, an unfamiliar format and a rival show launching the very next day.',
        did: 'We ran X PR across the whole six-week season, covering all 42 daily episodes, and planned one hashtag push for finale day.',
        result: 'The finale-day trend reached #1 in India.',
        href: ALLIANCE,
        linkText: 'Read The Alliance case study',
      },
      {
        title: 'Niharika Tiwari, Rise & Fall Season 2',
        problem: 'A lesser-known face in a large, famous cast, which is the position of most supporting actors and new leads.',
        did: 'Meme pages, interviews, creator reels, paps coverage and X posts all told one story over seven weeks.',
        result: 'Her gameplay was picked up by media and meme pages through the season, and viewers could say who she was.',
        href: FINALIST,
        linkText: 'Read the Niharika Tiwari case study',
      },
    ],
  },
  why: {
    title: 'Why producers work with PXR Infinity',
    paragraphs: [
      'We work in entertainment every day, so we don’t need fandoms, spoilers or Friday explained to us. We have run 650+ X trends and have 25,000+ meme pages in our network, which means trailer-day reach isn’t something we have to go and buy from three other vendors.',
      'We also change the plan mid-run. If audiences fall for the sidekick and not the hero, the next day’s posts are about the sidekick.',
    ],
    rows: [
      ['Plan', 'Fixed at trailer stage', 'Adjusted daily to what audiences quote'],
      ['Memes', 'A few official templates', 'Scene memes written for each kind of page'],
      ['X', 'One post per asset', 'Trend plans for trailer, release and finale'],
      ['After Friday', 'Attention moves to the next film', 'Second wave for weekend two or OTT'],
      ['Spoilers', 'Handled when they leak', 'Rules and cleared clips agreed first'],
    ],
  },
  who: {
    title: 'Who we work with in entertainment',
    items: [
      '**Film producers and studios** with a theatrical date and a young audience to win',
      '**OTT platforms and web series makers** who need talk that lasts beyond the drop',
      '**Independent filmmakers** with one good film and no room for waste',
      '**Music labels** releasing a film song or album ([song promotion](/services/music-album-promotion))',
    ],
    notFor: 'If you need theatre bookings, print ads or outdoor media buying, hire a distribution or outdoor specialist. We will happily share a calendar with them.',
  },
  depth: {
    eyebrow: 'Film, series or OTT',
    title: 'What changes between a film, a web series and an OTT film?',
    paragraphs: ['The three need different calendars. A theatre film has to win one weekend. A series has to keep people for weeks.'],
    table: {
      caption: 'Promotion by release type',
      head: ['Release', 'Biggest risk', 'Where the effort goes'],
      rows: [
        ['Theatrical film', 'A quiet opening weekend', 'Trailer day, songs and the three days around release'],
        ['Web series, all episodes at once', 'Forgotten by the next Friday', 'Scene memes and character debates in the first ten days'],
        ['Weekly or daily show', 'Viewers drop off midway', 'Episode-day posts and one event finale'],
        ['Direct-to-OTT film', 'Lost in the app’s rows', 'Creator reviews and a clear “watch this tonight” reason'],
        ['Film arriving on OTT', 'Treated as old news', 'A second set of memes for people who missed it'],
      ],
    },
  },
  faqTitle: 'Movie marketing agency: FAQs',
  faqs: [
    { q: 'What does a movie marketing agency do?', a: 'It plans and runs the activity that makes people aware of a film and curious to watch it: trailer launches, social content, memes, X trends, creators and press. PXR Infinity handles the digital side for films, web series and OTT.' },
    { q: 'How do I get my movie promoted, and when should promotion start?', a: 'Fix the release date, pick one hook, clear a bank of clips and images, then brief an agency six to eight weeks before release, or earlier if songs are a big part. Small films can start with trailer day and release week only. For a series, plan the weeks after release as carefully as the weeks before.' },
    { q: 'How do you market an independent film?', a: 'Choose one clear audience, use two or three channels well, and put the director and cast to work in interviews and reels. A small loyal audience that recommends the film is worth more than thin reach everywhere.' },
    { q: 'How much does movie promotion cost in India?', a: 'It depends on the release type, language, number of phases, creators and trends. Ours is a custom quote: share your release date and brief on WhatsApp or the contact form.' },
    { q: 'Do you promote regional films?', a: 'We plan campaigns in Hindi, English and regional languages. Tell us the language and markets and we will say honestly which pages and creators we can offer there.' },
    { q: 'Will you keep the film confidential?', a: 'Yes. Scripts, cuts, budgets and plans stay private, and we only show work publicly with permission.' },
  ],
  guides: ['how-to-market-an-independent-film-india', 'ott-vs-theatrical-film-marketing', 'movie-promotion-strategy-india'],
  linksLine:
    'Our [movie and web series promotion](/services/movie-web-series-promotion) page has the phase-by-phase service list. Planning a brand tie-in with the release? See [brand campaigns](/services/brand-campaigns).',
  formService: 'Movie & Web Series Promotion',
  ctaTitle: 'What’s the release date?',
  updatedAt: '2026-12-28',
}

export const celebrityHub: AgencyHub = {
  path: '/celebrity-pr-agency-india',
  name: 'Bollywood and celebrity PR',
  oneLine: 'Image, media, paps and fan clubs for people in the public eye.',
  topic: 'celebrity PR',
  serviceType: 'Celebrity public relations',
  mainKeyword: 'bollywood pr agency',
  metaTitle: 'Bollywood PR Agency for Actors & Celebrities',
  metaDescription: 'Bollywood PR agency for film, TV and OTT actors, singers and influencers in India: media, paps, fan clubs, X and crisis help. Talk to us privately.',
  h1: 'Bollywood PR agency for actors, TV stars and influencers in India',
  answer:
    'PXR Infinity is a celebrity PR agency in India for film, TV and OTT actors, singers, reality stars and influencers. We handle interviews, entertainment and paparazzi pages, fan clubs, X trends and difficult news days in one plan, so people get a consistent picture of you before, during and after a project.',
  what: {
    title: 'What our Bollywood and celebrity PR covers',
    paragraphs: [
      'Celebrity PR is the work of deciding what the public sees about you, when they see it and how it fits the next thing you are doing. It is as much about leaving things out as putting things in.',
      'Our work sits where Indian audiences really form opinions: entertainment pages, paps videos, X, fan clubs and the comments below all of them, along with news features.',
    ],
    items: [
      { title: 'Image plan', desc: 'What you want to be known for this year, and which stories support it.' },
      { title: 'Media and interviews', desc: 'Pitches, preparation and questions you would rather not be asked.' },
      { title: 'Paps and entertainment pages', desc: 'Appearances covered with a caption that gets your name and project right.' },
      { title: 'Fan clubs', desc: 'Scattered pages brought round to one message, without telling fans how to feel.' },
      { title: 'X and meme support', desc: 'Birthday, release and milestone trends, and good-humoured memes.' },
      { title: 'Bad news days', desc: 'One senior contact, a calm draft and a clear decision on whether to reply at all.' },
    ],
  },
  process: {
    title: 'How celebrity PR works with us',
    lead: 'We start privately, agree what is off limits, and build the plan around your next release or appearance.',
    steps: [
      { title: 'Private call', desc: 'With you or your manager. Nothing is shared outside the team.' },
      { title: 'Image check', desc: 'What people see now: search, recent headlines, comments and fan pages.' },
      { title: 'The line', desc: 'One story for the next few months, plus the subjects we won’t touch.' },
      { title: 'Calendar', desc: 'Shoots, releases, birthdays and quiet weeks on one page.' },
      { title: 'Run it', desc: 'Media, paps, fan clubs and social working from the same note.' },
      { title: 'Review', desc: 'What was published, how people reacted and what to say less of.' },
    ],
  },
  proof: {
    title: 'Public figures we have worked with',
    lead: 'Our published celebrity work is mainly in television and reality shows, the toughest place to look after an image because an episode can change it overnight.',
    stories: [
      {
        title: 'Rajat Dalal, Bigg Boss 18',
        problem: 'He entered with a strong, polarising image, and his supporters were spread across many separate fan clubs.',
        did: 'As part of his core digital team we brought forward his family side, put shared hashtags and a daily rhythm in place, and hosted live X Spaces.',
        result: 'His fan clubs carried one message into the finale, and the Spaces gave them a place to gather.',
        href: RAJAT,
        linkText: 'Read the Rajat Dalal case study',
      },
      {
        title: 'Niharika Tiwari, Rise & Fall Season 2',
        problem: 'A newcomer among film, TV and political names, then a mid-season controversy.',
        did: 'We arranged interviews with national outlets, paparazzi coverage, creator reels and meme page stories, and put her side out quickly when the news turned.',
        result: 'Her interviews gave audiences a clear picture of who she is outside the show.',
        href: FINALIST,
        linkText: 'Read the Niharika Tiwari case study',
      },
    ],
  },
  why: {
    title: 'Why public figures choose PXR Infinity',
    paragraphs: [
      'A manager, a publicist, a social media person and three fan club admins often never speak to each other, and it shows. We put those pieces in one plan, so the airport photo, the interview and the fan page tell the same story.',
      'We are online natives rather than press-only publicists. With 63+ campaigns and 650+ X trends behind us, we know how a clip travels, how fast a rumour grows and when silence is the better answer.',
    ],
    rows: [
      ['Focus', 'Press coverage', 'Press, paps, fan clubs, X and memes together'],
      ['Fans', 'Left to organise themselves', 'Briefed, thanked and kept on one message'],
      ['A bad clip', 'A statement the next day', 'A decision and a draft while it is still spreading'],
      ['Between projects', 'Goes quiet', 'A light plan that keeps you present'],
      ['Privacy', 'Your name used to win other clients', 'Work shown only with permission'],
    ],
  },
  who: {
    title: 'Who we do celebrity PR for',
    items: [
      '**Film and OTT actors**, from a first release to a change of image',
      '**TV actors** between shows or moving to OTT ([PR for TV actors](/pr-for-tv-actors))',
      '**Singers and musicians** who want to be known beyond one song',
      '**Influencers and YouTubers** stepping into mainstream media',
      '**Reality show contestants** before, during and after a season',
    ],
    notFor: 'We are not a casting or booking agency: we don’t find roles, negotiate film contracts or sell event appearances. We also won’t run negative campaigns against another person.',
  },
  depth: {
    eyebrow: 'Know the roles',
    title: 'PR agency, talent manager or publicist: who does what?',
    paragraphs: ['New actors often hire one person and expect all three jobs. Here is how they usually split.'],
    table: {
      caption: 'Celebrity PR agency, talent manager and publicist compared',
      head: ['Role', 'Main job', 'Paid to'],
      rows: [
        ['PR agency', 'Public image, media, pages, fans, crisis', 'Shape what people think and read'],
        ['Talent manager', 'Roles, contracts, dates, brand deals', 'Grow income and career'],
        ['Publicist', 'One-to-one press handling', 'Get and manage interviews'],
        ['Social media manager', 'Daily posts and replies', 'Keep your own accounts active'],
      ],
    },
  },
  faqTitle: 'Bollywood and celebrity PR: FAQs',
  faqs: [
    { q: 'What does a Bollywood PR agency do?', a: 'It manages how actors and other film personalities appear in public: interviews, entertainment news, paparazzi pages, fan clubs, social media and responses when a story turns negative.' },
    { q: 'Do celebrities have a PR team?', a: 'Most active ones do, though size varies. A newcomer may have one person around a release. An established star can have a publicist, a digital team and separate film PR at the same time.' },
    { q: 'How much does celebrity PR cost in India?', a: 'It depends on whether it is one release or a monthly plan, and on how much media, paps, social and fan club work is involved. Ours is a custom quote, shared privately on WhatsApp or after the contact form.' },
    { q: 'Do you work with new actors?', a: 'Yes. A new actor usually needs a short plan around the first release: a proper media kit, a few good interviews and the right pages, not a big retainer.' },
    { q: 'Can you get me roles or brand deals?', a: 'No, that is a talent manager’s job. Good PR makes those conversations easier because casting teams and brands look you up first.' },
    { q: 'Will you tell people I am your client?', a: 'Only with your permission. Briefs, budgets and plans stay private.' },
    { q: 'Can you stop a negative story?', a: 'No honest agency can promise that. We can check the facts, ask for corrections, put your side out clearly and stop the team from making it worse.' },
  ],
  guides: ['celebrity-image-management-guide', 'pr-for-singers-india', 'what-does-a-celebrity-pr-agency-do'],
  linksLine:
    'For the full service list, see [celebrity PR](/services/celebrity-pr). If you are the face of a company as well, our [brand campaigns](/services/brand-campaigns) team can plan both together.',
  formService: 'Celebrity PR',
  ctaTitle: 'Talk to us privately about your next few months.',
  updatedAt: UPDATED,
}

/** Every hub, for the sitemap, tests and the cross-links between hubs. */
export const agencyHubs: AgencyHub[] = [
  twitterHub,
  memeHub,
  movieHub,
  celebrityHub,
  socialHub,
  influencerHub,
  personalBrandingHub,
  brandPromotionHub,
]

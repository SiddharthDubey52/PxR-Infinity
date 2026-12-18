/**
 * /faq hub: the most-asked questions across every service, each answered in 2–3 sentences with a
 * link to the page that holds the detail. Plus a short glossary. Text supports [link](/path) and
 * **bold**; the FAQPage JSON-LD uses the same text with the link marks stripped.
 * Keep answers short: the owner pages hold the long versions.
 */
import { MEME_PRICE_LINE } from './pricing'
import { REAL_WORK_TEXT } from './real-work'

export type HubFaq = { q: string; a: string }
export type HubGroup = { id: string; title: string; faqs: HubFaq[] }

export const FAQ_HUB_UPDATED = '2026-12-19'

export const faqGroups: HubGroup[] = [
  {
    id: 'memes-and-brands',
    title: 'Meme marketing and brand campaigns',
    faqs: [
      { q: 'What is meme marketing?', a: 'Meme marketing is getting a brand, film or launch into the memes people already share, through original memes posted on meme pages its audience follows. It works best for awareness and launches. See our [meme marketing agency](/services/meme-marketing) page.' },
      { q: 'How much does meme marketing cost?', a: MEME_PRICE_LINE },
      { q: 'What is meme page promotion?', a: 'It means placing your post or reel on meme pages chosen for your audience, by niche, language and engagement quality, and reporting every post with a link. See [meme page promotion](/services/meme-marketing/meme-page-promotion).' },
      { q: 'What is moment marketing?', a: 'A quick, on-brand post about something the internet is talking about right now, such as a match, a release or a festival, usually published within hours. See [moment marketing](/services/meme-marketing/moment-marketing).' },
      { q: 'What does a brand campaign agency do?', a: 'It plans one idea and runs it across the formats people share, such as memes, creators, X trends and entertainment pages, on one calendar, then reports what happened. See our [brand campaigns](/services/brand-campaigns) page.' },
      { q: 'Do memes work for serious brands?', a: 'Yes, when the joke is about the customer’s life rather than at the brand’s expense, and the tone and no-go topics are agreed first. Our [guide to meme marketing for brands in India](/blog/meme-marketing-for-brands-india) has examples and safety rules.' },
    ],
  },
  {
    id: 'x-trends-and-influencers',
    title: 'X trends and influencer marketing',
    faqs: [
      { q: 'How does an X (Twitter) trend campaign work?', a: 'We plan a unique hashtag, build a content bank, brief real fan communities and start the push at the best time window, then monitor it live and report its peak position. See [X trend campaigns](/services/x-twitter-trends).' },
      { q: 'What affects the cost of trending on X in India?', a: 'How long the trend has to hold, national versus regional reach, language, lead time and how much content is needed. Our guide to [Twitter trend price in India](/blog/twitter-trend-price-india) explains each factor.' },
      { q: 'Can an agency promise a #1 trend?', a: 'No. Trending depends on what else is happening on X at the same time. A good agency plans for a strong push and reports the real peak position and duration.' },
      { q: 'What does an influencer marketing agency do?', a: 'It finds creators whose audience matches your customers, agrees rates and usage rights, briefs them, approves drafts and reports results creator by creator. See our [influencer marketing agency](/services/influencer-marketing) page.' },
    ],
  },
  {
    id: 'reality-shows',
    title: 'Bigg Boss, Lock Upp and reality show PR',
    faqs: [
      { q: 'What does a Bigg Boss PR team do?', a: 'It runs everything outside the house while the contestant is inside: their Instagram and X, fan clubs, episode clips and memes, X trends and voting reminders. See [Bigg Boss PR](/services/bigg-boss-pr).' },
      { q: 'Who does PR for Bigg Boss contestants?', a: 'Usually a PR team hired by the contestant’s family or manager, separate from the show’s own promotion. PXR Infinity has worked with contestants in Bigg Boss 17, 18, 19 and 20.' },
      { q: 'How does Bigg Boss voting work?', a: 'Fans vote for nominated contestants on the official platform the channel announces, between the nomination episode and the eviction episode. Our [Bigg Boss voting guide](/blog/how-does-bigg-boss-voting-work) has the steps with official links.' },
      { q: 'What is a Lock Upp PR agency?', a: 'The team outside the jail that runs a Lock Upp contestant’s accounts, fan clubs, clips, memes, trends and media while they are inside. See [Lock Upp PR](/services/reality-show-pr/lock-upp).' },
      { q: 'How does Lock Upp voting work?', a: 'Eliminations happen on Judgement Days, with jailers’ critiques and, in some weeks, powers to save or sabotage. The show sets out the audience’s role each season; see [how Lock Upp voting works](/blog/how-does-lock-upp-voting-work).' },
      { q: 'When should a reality show contestant hire a PR team?', a: 'Before entry, so profiles, fan pages and content are ready on day one. Teams can also join mid-season. See [PR for reality show contestants](/pr-for-reality-show-contestants).' },
      { q: 'Can PR change voting results?', a: 'No. PR can’t change how votes are counted. It makes sure people who already like a contestant see their best moments and know when and how to vote.' },
    ],
  },
  {
    id: 'celebrity-film-music',
    title: 'Celebrity, film, OTT and music',
    faqs: [
      { q: 'What does a celebrity PR agency do?', a: 'It manages how the public sees an actor, singer or public figure: media features, paparazzi coverage, fan clubs, social media and quick responses when a story turns. See [celebrity PR](/services/celebrity-pr).' },
      { q: 'What is a paps page?', a: 'A paparazzi page is an Instagram account that posts photos and videos of celebrities at airports, events and launches. Brands and celebrities use them for fast visibility; see [paps page promotion](/services/pr-media-coverage/paps-page-promotion).' },
      { q: 'How do you promote a movie or web series online?', a: 'With memes from approved scenes, X trends on trailer and release days, creator reactions and entertainment page coverage, planned around each milestone. See [movie and web series promotion](/services/movie-web-series-promotion).' },
      { q: 'What is OTT show promotion?', a: 'Keeping a streaming series in the conversation from premiere to finale with trends, memes, creators and entertainment pages around every episode drop. See [PR for OTT shows](/pr-for-ott-shows).' },
      { q: 'How do you promote a song?', a: 'By getting creators and meme pages to use the hook in reels, trending on release day and getting media features, so people hear it more than once. See [music promotion](/services/music-album-promotion).' },
    ],
  },
  {
    id: 'pr-and-reputation',
    title: 'PR and reputation',
    faqs: [
      { q: 'What does a PR agency in India do?', a: 'It finds the story in your brand or work, gets it published on news portals, entertainment sites and paps pages, and reports every live link. See [PR and media coverage](/services/pr-media-coverage).' },
      { q: 'How much does a PR agency cost in India?', a: 'PR is usually priced by scope: number of placements, outlets, earned or sponsored coverage, and one-off or monthly. Our guide to [PR agency cost in India](/blog/pr-agency-charges-in-india) explains each factor.' },
      { q: 'What is online reputation management?', a: 'Making sure what people find when they search for you is accurate and current, by responding to negative stories and publishing strong coverage. See [online reputation management](/services/crisis-pr-reputation-management/online-reputation-management).' },
    ],
  },
  {
    id: 'working-with-us',
    title: 'Working with PXR Infinity',
    faqs: [
      { q: 'Is the reach real?', a: `Yes. ${REAL_WORK_TEXT}` },
      { q: 'PR team kaise hire karein?', a: 'Apna goal, dates aur budget WhatsApp pe bhejo. Hum ek short call ke baad plan aur quote share karte hain, aur kaam written plan approve hone ke baad hi start hota hai. Pehle compare karna hai? Padho [PR agency kaise choose kare](/blog/pr-agency-kaise-choose-kare).' },
      { q: 'Do you work across India?', a: 'Yes. We work with clients across India, in Hindi, English and regional languages, and plan everything remotely over WhatsApp, calls and email.' },
      { q: 'Do you work with startups?', a: 'Yes. We start with the channels that give the most attention for the budget, often meme pages and one launch-day trend. See [PR for startups and D2C brands](/pr-for-startups-and-d2c-brands).' },
      { q: 'What do I get in the report?', a: 'Reach, engagement, comment sentiment and, for X campaigns, the trend’s peak position and duration, and you can ask for the links to every post in your campaign. If something didn’t work, the report says so.' },
    ],
  },
]

/** Glossary: 2–3 sentence definitions, each linking to the page that owns the topic. */
export const glossary: { term: string; def: string }[] = [
  { term: 'PR team', def: 'A PR team manages how a person or brand is seen in public: media coverage, social media, fan communities and responses when a story turns. For a reality show contestant, it is the team outside the show that speaks for them. See [reality show PR](/services/reality-show-pr).' },
  { term: 'Paps page', def: 'A paparazzi (paps) page is an Instagram account that posts photos and videos of celebrities at airports, events and launches. Millions follow them for entertainment news. See [paps page promotion](/services/pr-media-coverage/paps-page-promotion).' },
  { term: 'X trend', def: 'An X trend is a hashtag or phrase that appears in X’s trending list because many people are posting about it at once. Brands, films and fans use trends to own a moment. See [X trend campaigns](/services/x-twitter-trends).' },
  { term: 'Hashtag trend vs keyword trend', def: 'A hashtag trend starts with # and is usually planned, such as a campaign tag. A keyword trend is a plain word or name that trends because people mention it, often after news or an episode. See [hashtag campaigns](/services/x-twitter-trends/hashtag-campaigns).' },
  { term: 'Moment marketing', def: 'Moment marketing is a quick, on-brand post about something people are talking about right now. It needs a pre-agreed tone and a fast approval path. See [moment marketing](/services/meme-marketing/moment-marketing).' },
  { term: 'Meme page promotion', def: 'Meme page promotion is placing a brand’s meme, reel or post on independent meme pages whose followers match its customers. Pages are chosen by niche, language and engagement quality. See [meme page promotion](/services/meme-marketing/meme-page-promotion).' },
  { term: 'Fan army', def: 'A fan army is an organised group of fan clubs and fan pages supporting one celebrity or contestant. It works best with one shared message and a posting plan. See [fan club management](/services/celebrity-pr/fan-club-management).' },
  { term: 'Voting appeal', def: 'A voting appeal is a clear post asking supporters to vote for a nominated contestant, with how and where to vote. Good appeals are simple, well timed and positive. See [Bigg Boss PR](/services/bigg-boss-pr).' },
  { term: 'Brand campaign', def: 'A brand campaign is a planned set of content built around one idea, over a set period, to change how many people know a brand or what they think of it. It is judged by attention and opinion more than by immediate sales. See our [brand campaign agency](/services/brand-campaigns) page.' },
  { term: 'Brand awareness', def: 'Brand awareness is how easily people recognise your brand and remember it when they need what you sell. It grows from recognition, to recall, to being the first name that comes to mind. See the [types of brand awareness campaigns](/blog/types-of-brand-awareness-campaigns).' },
  { term: 'Brand promotion', def: 'Brand promotion is everything you do to put a brand in front of the right people, from PR and memes to ads and events. It works best when every channel repeats the same message. See [how to launch and promote a brand](/blog/how-to-launch-and-promote-a-brand-in-india).' },
  { term: 'Social media campaign', def: 'A social media campaign is a themed series of posts with a goal, a start and an end, unlike everyday posting. It often mixes reels, creators and one clear action for followers. See [social media management](/services/social-media-management).' },
  { term: 'Viral marketing', def: 'Viral marketing is making content that people choose to pass on, so it spreads beyond the audience you placed it with. It can be planned for but never promised. See [meme marketing](/services/meme-marketing).' },
  { term: 'Meme marketing', def: 'Meme marketing uses jokes and formats people already share to get a brand, film or launch noticed. The joke is usually about the customer’s life, with the brand in a small role. See our [meme marketing agency](/services/meme-marketing) page.' },
  { term: 'UGC (user-generated content)', def: 'UGC is content about a brand made by its customers or fans, such as photos, reviews, videos and memes. Brands need permission before reusing it. See the [UGC campaign guide](/blog/ugc-campaign-guide).' },
  { term: 'Influencer campaign', def: 'An influencer campaign is a planned group of posts by creators, working towards one goal for a brand. It includes choosing creators, a brief, approvals, disclosure labels and a report. See the [influencer campaign guide](/blog/influencer-campaign-guide-india).' },
  { term: 'Hashtag campaign', def: 'A hashtag campaign asks many people to post with the same tag in the same period, usually on X or Instagram. The tag should be short, easy to say and not already in use. See the [hashtag campaign plan](/blog/hashtag-campaign-planning-template).' },
  { term: 'Teaser campaign', def: 'A teaser campaign gives hints about something new before it is revealed, to build curiosity for launch day. It suits products with a real surprise. See [brand launch campaigns](/services/brand-launch-campaigns).' },
  { term: 'Guerrilla marketing', def: 'Guerrilla marketing is an unexpected stunt or installation in a public place, done on a small budget to get people talking. Permissions and safety come first. See [types of brand awareness campaigns](/blog/types-of-brand-awareness-campaigns#15-guerrilla-marketing).' },
  { term: 'Experiential marketing', def: 'Experiential marketing lets people try a brand for themselves, through events, pop-ups, rides or workshops. It suits products that are better felt than described. See [types of brand awareness campaigns](/blog/types-of-brand-awareness-campaigns#16-experiential-marketing).' },
  { term: 'Cause marketing', def: 'Cause marketing is when a brand supports a social issue connected to what it does, usually with a partner organisation. It needs a long commitment to be believed. See [types of brand awareness campaigns](/blog/types-of-brand-awareness-campaigns#17-cause-marketing).' },
  { term: 'Co-branding', def: 'Co-branding is when two brands put both their names on one product or offer. It works when they share customers without competing. See [types of brand awareness campaigns](/blog/types-of-brand-awareness-campaigns#13-brand-collaborations-and-co-branding).' },
  { term: 'Celebrity endorsement', def: 'Celebrity endorsement is a well-known person publicly supporting a brand, normally under a paid contract. Endorsers should check the claims and disclose the paid link. See [celebrity endorsement in India](/blog/celebrity-endorsement-india).' },
]

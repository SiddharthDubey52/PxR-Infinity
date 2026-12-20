/**
 * Service pages added with the keyword clusters (20 Dec 2026). Same shape as lib/data/landing-pages.ts,
 * which imports them. Rules for this file: no client or person names, no links to /work pages, only the
 * approved agency numbers, no prices, and no office or address claims on the two city pages.
 */
import type { LandingPage } from './landing-pages'

const UPDATED = '2026-12-20'
const MOVIE = { name: 'Movie & Web Series Promotion', path: '/services/movie-web-series-promotion' }
const INFLUENCER = { name: 'Influencer Marketing', path: '/services/influencer-marketing' }
const SOCIAL = { name: 'Social Media Management', path: '/services/social-media-management' }
const PR = { name: 'PR & Media Coverage', path: '/services/pr-media-coverage' }

/* /services/movie-web-series-promotion/film-pr */
const filmPr: LandingPage = {
  path: '/services/movie-web-series-promotion/film-pr',
  parent: MOVIE,
  name: 'Film PR',
  ctaName: 'film PR',
  icon: 'Clapperboard',
  metaTitle: 'Film PR Companies in India: What You Get',
  metaDescription: 'What film PR companies in India do: press, paps, trailer launches, cast interviews, X trends and meme pages, with a release-week plan. Share your dates.',
  h1: 'Film PR for releases that need people talking before Friday',
  mainKeyword: 'film pr companies',
  serviceType: 'Film PR',
  promise: 'Press, paps, cast interviews, X trends and meme pages, planned on one release calendar.',
  whatIs: {
    title: 'What do film PR companies do?',
    paragraphs: [
      'Film PR companies get a film written about, photographed and discussed before and after it releases. PXR Infinity handles film PR as one part of our work as a [movie promotion agency](/services/movie-web-series-promotion), so the interview, the pap video and the meme all push the same story in the same week.',
      'That story is the real job. Every film has posters and a trailer. What journalists and audiences need is a reason to care: a comeback, a true incident, a small-town crew, a song everyone is humming, a villain who is better than the hero. We find that reason early, agree it with the producers, and repeat it in different ways until people say it back to us.',
      'Film PR is not the same as advertising. Nobody can buy a good review or promise a box office number, and you should walk away from anyone who does. What a PR team can control is how early it starts, how clear the story is, and how many of the right people hear it.',
    ],
  },
  included: [
    { title: 'Press and portals', desc: 'Announcements, features and interviews pitched to film desks, entertainment portals and regional media.' },
    { title: 'Trailer launch PR', desc: 'Invites, press notes, a run of show and follow-up stories so the trailer has a second day.' },
    { title: 'Cast interviews', desc: 'A schedule that mixes newspapers, portals, podcasts and creators, with briefing notes for each.' },
    { title: 'Paps and appearances', desc: 'Airport, event, promotion and screening appearances shared with paparazzi pages.' },
    { title: 'X trends', desc: 'A hashtag plan for trailer day, release morning and the first weekend.' },
    { title: 'Meme pages', desc: 'Dialogue, scene and song memes placed with pages that suit the film’s audience.' },
  ],
  process: [
    { title: 'Watch and listen', desc: 'We see the film or the cut you can share, and speak to the makers about what they are proud of.' },
    { title: 'Find the angle', desc: 'One main story and two backups, written in a line each.' },
    { title: 'Build the calendar', desc: 'Announcement, teaser, trailer, songs, interviews, premiere and release on one sheet.' },
    { title: 'Run the weeks', desc: 'Daily coordination with the cast’s managers, the studio team and the media.' },
    { title: 'Report and extend', desc: 'Coverage links, what travelled, and a plan for week two or the OTT premiere.' },
  ],
  whoFor: {
    title: 'Who film PR is for',
    items: ['Producers and studios with a theatrical date', 'OTT platforms launching a film or series', 'Independent filmmakers and festival titles', 'Regional films looking for a Hindi or national audience', 'Music labels with a film soundtrack'],
  },
  sections: [
    {
      id: 'release-calendar',
      eyebrow: 'Timeline',
      title: 'A film PR calendar, week by week',
      paragraphs: ['The dates move with every film, but the order rarely does. If you have less time than this, cut the early rows and keep the last four.'],
      table: {
        caption: 'A sample film PR calendar from announcement to week two',
        head: ['When', 'What happens', 'What PR is trying to do'],
        rows: [
          ['8 weeks out', 'Title and first look', 'Put the film on the list of things to watch for'],
          ['6 weeks out', 'Teaser and first feature stories', 'Make people curious about one character or question'],
          ['4 weeks out', 'Trailer launch', 'Get the trailer reported, reacted to and quoted'],
          ['3 weeks out', 'Songs and making-of stories', 'Give music and city pages a reason to post'],
          ['2 weeks out', 'Cast interviews', 'Let people meet the cast, not only the characters'],
          ['Release week', 'Paps, premiere, X trend, meme wave', 'Be the film people name when friends ask “kya dekhein?”'],
          ['Week two', 'Audience reactions and reviews', 'Use real praise to bring in those who were waiting'],
        ],
      },
    },
    {
      id: 'trailer-launch',
      eyebrow: 'Trailer day',
      title: 'What makes a trailer launch newsworthy',
      paragraphs: [
        'A trailer link is not a story. “Trailer out now” gets a post; a quote, a surprise or an unusual venue gets an article. We plan one thing at the launch that a reporter can put in a headline, then prepare short answers for the two questions the cast will certainly be asked.',
        'After that, the online push takes over. Reaction videos, scene memes and fan posts carry the trailer through the evening. That part has its own page: [trailer promotion](/services/movie-web-series-promotion/trailer-promotion).',
      ],
    },
    {
      id: 'interviews',
      eyebrow: 'Cast interviews',
      title: 'Planning interviews so every one isn’t the same',
      paragraphs: [
        'Ten interviews in one day usually produce one interview printed ten times. We spread them out and give each outlet a different door into the film: the director on the hardest scene, the lead on training for the part, the writer on the real place behind the script. A podcast gets the long story. A creator gets a game or a challenge.',
        'We also agree the no-go topics with each actor’s team before the first call. It’s much easier to say “we won’t discuss that” in advance than in front of a camera.',
      ],
    },
    {
      id: 'budget-sizes',
      eyebrow: 'Big and small films',
      title: 'Film PR for a studio release and for an independent film',
      items: [
        { title: 'Studio release', desc: 'Many stakeholders and a packed diary. The work is coordination: one approved message, one calendar and no surprise announcements.' },
        { title: 'Independent film', desc: 'Fewer names, so the story has to work harder. Festival selections, the making of the film and honest early viewers matter most.' },
        { title: 'Regional film', desc: 'Win the home audience first with local media and pages. Then take the proof of that love to Hindi and national desks.' },
      ],
    },
    {
      id: 'choose',
      eyebrow: 'Checklist',
      title: 'How to compare film PR companies',
      checklist: [
        'Ask who will call journalists and who will coordinate with your cast each day',
        'Ask for a sample calendar for a film of your size, not their biggest one',
        'Check that they can name the story of your film after one meeting',
        'Agree what counts as coverage: an article, an interview or a copied press note',
        'Ask what they will do if the trailer gets a poor response',
        'Be careful with guaranteed reviews, ratings or trends',
      ],
    },
    {
      id: 'bad-buzz',
      eyebrow: 'Difficult days',
      title: 'When the buzz turns the wrong way',
      paragraphs: [
        'A line from an interview gets clipped. A poster is compared to another film. A song upsets a community. Film PR includes the boring preparation for these days: one spokesperson, a fact sheet, and an agreement on who approves a statement within the hour.',
        'Most online anger fades if nobody feeds it. Some of it deserves a real answer or an apology. We tell you which one we think it is, and why, before anything goes out.',
      ],
    },
  ],
  pricing: {
    title: 'What film PR costs',
    paragraphs: ['Film PR is quoted after a short brief, because a six-week studio campaign and a two-week OTT launch are different jobs. Number of weeks, cast availability, cities, languages and whether you need X trends and meme pages make the biggest difference. Our guide to [movie promotion cost in India](/blog/movie-promotion-cost-india) explains each part.'],
    rows: [
      { scope: 'Trailer and release week', includes: 'Trailer launch PR, interviews, paps and a release-day push', range: '' },
      { scope: 'Full campaign', includes: 'Announcement to week two, across press, X and meme pages', range: '' },
      { scope: 'OTT premiere', includes: 'Stories and interviews around the premiere, with online buzz', range: '' },
    ],
  },
  faqs: [
    { q: 'What is the difference between film PR and film marketing?', a: 'Film PR works on stories, interviews, appearances and conversation. Film marketing is wider and also includes paid ads, posters, trailers, tie-ups and distribution plans. Most releases need both to follow one calendar.' },
    { q: 'When should film PR start?', a: 'Six to eight weeks before release gives enough time for a teaser, a trailer and proper interviews. An OTT title can work with less, as long as the assets and the cast are ready.' },
    { q: 'Can a film PR company guarantee good reviews?', a: 'No. Reviews are independent. A PR team can arrange screenings, share information and answer questions, but it cannot decide what a critic writes.' },
    { q: 'Do you work with small and independent films?', a: 'Yes. For a smaller film we usually pick one strong story, a few matching outlets and a focused online push instead of trying to be everywhere.' },
    { q: 'Do you handle paps at premieres and promotions?', a: 'Yes. We share the details with paparazzi and entertainment pages, agree the caption points and send you the links that go live.' },
    { q: 'Can film PR be done in regional languages?', a: 'Yes. We plan stories and posts for the language of the audience, instead of translating one Hindi or English note for everyone.' },
  ],
  related: [
    { title: 'X / Twitter Trends', desc: 'Trailer day and release-day hashtags.', href: '/services/x-twitter-trends' },
    { title: 'Paps Page Promotion', desc: 'Coverage for premieres and promotions.', href: '/services/pr-media-coverage/paps-page-promotion' },
    { title: 'PR for OTT Shows', desc: 'From premiere to finale.', href: '/pr-for-ott-shows' },
  ],
  updatedAt: UPDATED,
  showLastUpdated: true,
  uniqueLinks: true,
}

/* /services/influencer-marketing/instagram-influencer-marketing */
const instagramInfluencer: LandingPage = {
  path: '/services/influencer-marketing/instagram-influencer-marketing',
  parent: INFLUENCER,
  name: 'Instagram Influencer Marketing',
  ctaName: 'Instagram influencer',
  icon: 'Users',
  metaTitle: 'Instagram Influencer Marketing in India',
  metaDescription: 'Instagram influencer marketing in India: creators picked for your buyer, Reels briefed properly, nano to macro mixes and a creator-wise report.',
  h1: 'Instagram influencer marketing that looks like a recommendation, not an ad',
  mainKeyword: 'instagram influencer marketing',
  serviceType: 'Instagram influencer marketing',
  promise: 'The right creators, a brief they can have fun with, and a report that names who worked.',
  whatIs: {
    title: 'What is Instagram influencer marketing?',
    paragraphs: [
      'Instagram influencer marketing means paying or gifting creators to talk about your brand in their own Reels, Stories, carousels and Lives. At PXR Infinity it is run by the same team as our [influencer marketing agency](/services/influencer-marketing) work, with a plan built only around how Instagram behaves.',
      'And Instagram has its own habits. People discover through Reels, decide through comments, and check your profile before they buy. A creator can send you a thousand visitors, and an empty grid will lose them. So we look at both sides: who talks about you, and what people find when they arrive.',
      'It suits products that are easy to show: food, fashion, beauty, gadgets, travel, apps, films, songs and local places. It is harder for things that need a long explanation, although a patient creator with a loyal audience can still do it.',
    ],
  },
  included: [
    { title: 'Creator shortlist', desc: 'Names with audience city, language, age and recent brand work, for you to approve.' },
    { title: 'Audience check', desc: 'We read comments, view patterns and past partnerships before anyone is suggested.' },
    { title: 'Brief and hooks', desc: 'One message, must-say points and three opening ideas, with space for the creator’s style.' },
    { title: 'Rates and agreements', desc: 'Deliverables, dates, usage rights, exclusivity and revisions put in writing.' },
    { title: 'Approvals and posting', desc: 'Scripts or drafts checked for facts and labels, then posted in an agreed window.' },
    { title: 'Creator-wise report', desc: 'Reach, saves, shares, comments and clicks for each person, plus who to repeat.' },
  ],
  process: [
    { title: 'Goal', desc: 'Pick one: awareness, trial, installs, store visits or content you can reuse.' },
    { title: 'Mix', desc: 'Decide how many nano, micro and macro creators the goal needs.' },
    { title: 'Shortlist', desc: 'You see every name with the reason it is there.' },
    { title: 'Create', desc: 'Brief, drafts, approvals and disclosure labels.' },
    { title: 'Post and learn', desc: 'Posts go live together; comments and results shape the next round.' },
  ],
  whoFor: {
    title: 'A good fit for',
    items: ['D2C brands in beauty, food, fashion and home', 'Apps that can be shown in fifteen seconds', 'Films, series and songs that want Reels', 'Restaurants, events and local launches', 'Brands tired of one-post barter deals'],
  },
  sections: [
    {
      id: 'reels',
      eyebrow: 'Reels',
      title: 'Why Reels do most of the work',
      paragraphs: [
        'A Story reaches people who already follow the creator. A Reel can reach people who don’t. That is why most of our Instagram plans start with Reels and use Stories for the link, the poll or the reminder.',
        'The first two seconds decide everything. “Hi guys, today I’m partnering with…” is where thumbs move on. A half-eaten plate, a strange question, a before shot or a mother’s reaction keeps them there. We suggest openings, but the creator picks the one that sounds like them. Unki audience unko hum se zyada jaanti hai.',
      ],
    },
    {
      id: 'creator-sizes',
      eyebrow: 'Nano, micro, macro',
      title: 'Nano, micro or macro: which creators to choose',
      paragraphs: ['Labels vary between agencies, so treat the sizes as rough guides. What matters is the job each group does. There is a longer comparison in [nano vs macro influencers](/blog/nano-vs-macro-influencers).'],
      table: {
        caption: 'Nano, micro and macro Instagram creators compared',
        head: ['Creator type', 'Good for', 'Watch out for'],
        rows: [
          ['Nano: a few thousand followers', 'Local launches, honest trials, many different voices', 'More coordination, uneven video quality'],
          ['Micro: tens of thousands', 'Niche trust in skincare, food, finance or parenting', 'Popular ones may have promoted a rival last month'],
          ['Macro: lakhs of followers', 'Fast awareness and a face for the campaign', 'A higher fee on one post, and a broad audience'],
          ['Celebrity', 'National recall and press interest', 'Long approvals and less personal content'],
        ],
      },
    },
    {
      id: 'selection',
      eyebrow: 'Selection',
      title: 'How we pick creators for a campaign',
      paragraphs: ['Follower count is the last thing we look at. A fashion page with a huge following may be watched mostly by other creators. These are the checks that remove most wrong choices:'],
      checklist: [
        'Do the comments sound like buyers, or only fire emojis and other creators?',
        'Are views steady across recent Reels, or did one video do all the work?',
        'Does the audience live where you can deliver?',
        'Have they promoted a competitor in the last few months?',
        'Would this person use the product if nobody paid them?',
        'Is there anything in old posts that your brand can’t stand next to?',
      ],
    },
    {
      id: 'brief',
      eyebrow: 'The brief',
      title: 'What goes in a brief, and what should stay out',
      paragraphs: [
        'Put in: who the buyer is, the one thing they should remember, facts that must be correct, words you can’t legally use, the posting window, and the label. Leave out: a full script, five hashtags, three product benefits and a logo in the first frame.',
        'When ten creators read the same script, viewers notice by the second one. We give each person a separate situation instead. One uses the product on a bad Monday, one tests it with their father, one compares it with the thing they used before. Same message, ten different Reels.',
      ],
    },
    {
      id: 'disclosure',
      eyebrow: 'Rules',
      title: 'Labels, honesty and usage rights',
      paragraphs: [
        'Paid posts, barter and free products all need a clear label under India’s advertising code. ASCI’s guidance asks for labels such as #Ad, #Sponsored, #Collaboration or #Partnership placed where people can see them without scrolling. We check this before approval, every time.',
        'We also ask about usage early. If you plan to run a creator’s Reel as an ad or put it on your website, that belongs in the agreement, not in a WhatsApp message three weeks later.',
      ],
    },
    {
      id: 'reporting',
      eyebrow: 'Reporting',
      title: 'What you see in the report',
      paragraphs: [
        'Likes are the least useful number on the page. We report reach, average watch time where the creator can share it, saves, shares, profile visits, link taps or code use, and the questions people asked in the comments. Each creator gets a line: repeat, try a new format, or stop.',
        'One more thing we look for is search. If people start typing your name into Instagram after the campaign, the Reels did their job even when the link taps look modest.',
      ],
    },
  ],
  pricing: {
    title: 'What an Instagram influencer campaign costs',
    paragraphs: ['Creator fees depend on niche, format, demand, usage rights and dates, so a fixed rate card is rarely honest. We quote after the brief and show creator fees and our work clearly. For what moves the number, read [influencer marketing rates in India](/blog/influencer-marketing-rates-india).'],
    rows: [
      { scope: 'Trial round', includes: 'A small group of nano or micro creators and a learning report', range: '' },
      { scope: 'Launch burst', includes: 'Micro and macro creators posting in one window', range: '' },
      { scope: 'Always-on', includes: 'A steady monthly group with repeat creators', range: '' },
    ],
  },
  faqs: [
    { q: 'How many Instagram influencers do I need for a campaign?', a: 'Start with enough to compare, usually a small group with different styles. Once you know which angle works, add more creators of that type instead of booking a large list on day one.' },
    { q: 'Are Reels better than Stories for influencer marketing?', a: 'For reaching new people, usually yes. Stories are better for links, reminders and replies from loyal followers. Many campaigns use a Reel for discovery and a Story for action.' },
    { q: 'Can I work with influencers on barter?', a: 'Sometimes, mostly with nano creators and products that are worth having. Barter still counts as a material connection, so the post needs a disclosure label.' },
    { q: 'How do you check if an influencer’s followers are real?', a: 'We look at comment quality, steady views, sudden follower jumps, audience location and past campaign results. No single tool is enough, so a person reviews every name.' },
    { q: 'How long does an Instagram influencer campaign take?', a: 'A small round can often be planned and posted in two to four weeks, depending on product delivery and approvals. Larger launches need more time for agreements and drafts.' },
  ],
  related: [
    { title: 'Instagram Promotion', desc: 'Meme pages, entertainment pages and creators.', href: '/services/instagram-promotion' },
    { title: 'Meme Marketing', desc: 'When you need shares more than faces.', href: '/services/meme-marketing' },
    { title: 'PR for YouTubers and Creators', desc: 'If you are the creator.', href: '/pr-for-youtubers-and-creators' },
  ],
  updatedAt: UPDATED,
  showLastUpdated: true,
  uniqueLinks: true,
}

/* /services/social-media-management/instagram-management */
const instagramManagement: LandingPage = {
  path: '/services/social-media-management/instagram-management',
  parent: SOCIAL,
  name: 'Instagram Management',
  ctaName: 'Instagram',
  icon: 'LayoutGrid',
  metaTitle: 'Instagram Management Services in India',
  metaDescription: 'Instagram management for Indian brands and public figures: content plan, Reels, posting, comments, DMs and a clear monthly report. Share your handle.',
  h1: 'Instagram management for brands that can’t post properly every day',
  mainKeyword: 'instagram management',
  serviceType: 'Instagram management',
  promise: 'Planning, Reels, posting, replies and a monthly report, handled by one team that knows your brand.',
  whatIs: {
    title: 'What is Instagram management?',
    paragraphs: [
      'Instagram management means someone else plans, makes, posts and looks after your account, so it keeps moving when you are busy. PXR Infinity offers it on its own or as part of full [social media management](/services/social-media-management) across platforms.',
      'Good management is not the same as daily posting. Plenty of accounts post every day and say nothing. The job is to decide what the account is for, keep a few formats people recognise, reply like a human, and drop what isn’t working without getting attached to it.',
      'You stay in charge. Your team approves the calendar, we agree which replies need you, and the account always remains yours: the login, the content and the data.',
    ],
  },
  included: [
    { title: 'Profile setup', desc: 'Bio, name field, highlights, pinned posts and links that tell a new visitor what you do.' },
    { title: 'Monthly calendar', desc: 'Topics, formats and dates on one sheet, with room left for things nobody planned.' },
    { title: 'Reels and posts', desc: 'Scripts, editing, covers, carousels and captions in your brand’s voice.' },
    { title: 'Stories', desc: 'Polls, questions, reminders and everyday moments between the bigger posts.' },
    { title: 'Comments and DMs', desc: 'Replies within agreed hours, spam cleared, and important messages passed to you.' },
    { title: 'Monthly report', desc: 'What grew, what didn’t, why we think so, and what changes next month.' },
  ],
  process: [
    { title: 'Audit', desc: 'We read the last three months of posts, comments and competitors.' },
    { title: 'Direction', desc: 'One purpose, three or four content pillars and a tone everyone agrees on.' },
    { title: 'Batch', desc: 'Shoot and write in batches so a busy week doesn’t empty the calendar.' },
    { title: 'Publish', desc: 'Posts, Stories and replies run through the month.' },
    { title: 'Review', desc: 'A short call with the report and decisions for the next month.' },
  ],
  whoFor: {
    title: 'Who hires us for this',
    items: ['D2C and retail brands with a small marketing team', 'Restaurants, salons, clinics and studios', 'Founders whose customers check Instagram first', 'Actors, artists and public figures', 'Apps and startups that need steady content'],
  },
  sections: [
    {
      id: 'what-we-post',
      eyebrow: 'Content',
      title: 'What a balanced month looks like',
      paragraphs: ['The mix changes with the brand, but a feed made only of product photos or only of trending audio gets tired quickly. This is a starting point we adjust after the first report. If you want to build one yourself, use our [Instagram content calendar](/blog/instagram-content-calendar-india) guide.'],
      table: {
        caption: 'A balanced month of Instagram content',
        head: ['Type of post', 'Its job', 'Example'],
        rows: [
          ['Series Reels', 'Bring new people back for the next part', 'One customer question answered every Tuesday'],
          ['Relatable Reels', 'Get shared in DMs', 'The customer who says “bas dekh raha hoon”'],
          ['Carousels', 'Get saved', 'A size guide, checklist or comparison'],
          ['Proof', 'Help someone decide', 'A customer’s photo, used with permission'],
          ['Stories', 'Keep followers close', 'A poll between two new colours'],
          ['Topical posts', 'Join what people are talking about', 'First rain, match night, salary day'],
        ],
      },
    },
    {
      id: 'posting',
      eyebrow: 'Posting',
      title: 'How often should a brand post?',
      paragraphs: [
        'As often as you can be good. For most brands that is a few Reels a week, a carousel or two and Stories on most days. Three strong Reels beat seven weak ones, because a weak post teaches your followers to scroll past you.',
        'We use your own account data for timing. General “best time to post” charts average very different audiences together. A tiffin service and a nightclub do not share a best hour. After a few weeks your insights show when your people are actually online.',
      ],
    },
    {
      id: 'community',
      eyebrow: 'Community',
      title: 'Comments and DMs: the part most accounts ignore',
      paragraphs: [
        'A reply is public customer service. When someone asks for the price and gets silence for two days, every other visitor sees it. We agree reply hours, write answers for common questions, and make a list of messages that must reach you: complaints, press, bulk orders, and anything legal or medical.',
        'We also leave comments on other people’s posts, as you, when there is something worth saying. Small accounts grow a lot through good comments on bigger ones. It isn’t glamorous, but it works.',
      ],
    },
    {
      id: 'reporting',
      eyebrow: 'Reporting',
      title: 'Numbers we report every month',
      checklist: [
        'Reach from followers and from people who don’t follow you yet',
        'Saves and shares, because they show real interest',
        'Profile visits, link taps, calls and direction requests',
        'The three best and three weakest posts, with a reason for each',
        'Common questions from comments and DMs, useful for your product team',
        'What we will stop, continue and try next month',
      ],
    },
    {
      id: 'in-house',
      eyebrow: 'Us or your team',
      title: 'When you don’t need an agency',
      paragraphs: [
        'If you have someone who loves making videos, knows the product and has two free hours a day, keep it in-house and spend on better lighting. An agency makes sense when the account matters but nobody owns it, when approvals take weeks, or when one person is doing design, video, captions and replies alone.',
        'A mixed setup is common too. Your team sends daily clips from the shop or the set, and we turn them into a plan, edits and replies. Nobody can film your kitchen at 7 a.m. better than the people already standing in it.',
      ],
    },
    {
      id: 'safety',
      eyebrow: 'Access',
      title: 'Keeping the account safe',
      paragraphs: ['We ask for access through official tools where possible, keep two-factor login on, and list who can post. We don’t use follow-unfollow software, engagement pods or bought followers. They put the account at risk and fill your insights with people who will never buy. If you leave, access is removed and your files are handed over.'],
    },
  ],
  pricing: {
    title: 'What Instagram management costs',
    paragraphs: ['The quote depends on how many Reels and posts you need, who shoots them, whether we handle DMs, and how many languages you use. We share it after a short call. Our [social media management cost](/blog/social-media-management-cost-india) guide explains what to compare between two quotes.'],
    rows: [
      { scope: 'Plan and publish', includes: 'Calendar, captions, design, posting and report; you send the footage', range: '' },
      { scope: 'Full management', includes: 'Everything above, with Reels editing, comments and DMs', range: '' },
      { scope: 'Launch support', includes: 'A busy month around a new product, shop, film or song', range: '' },
    ],
  },
  faqs: [
    { q: 'What does an Instagram manager do?', a: 'They plan the calendar, write and design posts, edit Reels, publish on time, reply to comments and messages, and report what worked. They should also tell you what to stop doing.' },
    { q: 'Do I have to share my Instagram password?', a: 'Not always. Access can often be given through Meta’s business tools. If a login is needed, we keep two-factor authentication on and limit who can use it.' },
    { q: 'How long before Instagram management shows results?', a: 'You should see better quality and consistency in the first month. Growth usually needs a few months of testing formats, and nobody can honestly promise a follower number.' },
    { q: 'Will you write in Hindi or Hinglish?', a: 'Yes. We write in the language your customers use in the comments, which is often a mix of Hindi and English.' },
    { q: 'Do you run Instagram ads too?', a: 'Our work is content, community, creators and promotion through pages. If an ads team already works with you, we share the posts that are worth boosting.' },
  ],
  related: [
    { title: 'Instagram Promotion', desc: 'Extra reach through pages and creators.', href: '/services/instagram-promotion' },
    { title: 'Personal Branding', desc: 'For founders, actors and experts.', href: '/services/personal-branding' },
    { title: 'Influencer Marketing', desc: 'Creators who talk about your brand.', href: '/services/influencer-marketing' },
  ],
  updatedAt: UPDATED,
  showLastUpdated: true,
  uniqueLinks: true,
}

/* /pr-agency-in-delhi */
const delhi: LandingPage = {
  path: '/pr-agency-in-delhi',
  parent: PR,
  name: 'PR Agency in Delhi',
  ctaName: 'Delhi PR',
  icon: 'Newspaper',
  metaTitle: 'PR Agency in Delhi for Brands and Talent',
  metaDescription: 'Looking for a PR agency in Delhi? We plan national, Hindi and digital coverage for Delhi NCR brands, founders and talent. Share your brief on WhatsApp.',
  h1: 'PR agency in Delhi for brands, founders and talent across NCR',
  mainKeyword: 'pr agency in delhi',
  serviceType: 'Public relations',
  promise: 'National media, Hindi media and the internet, planned together for Delhi NCR clients.',
  whatIs: {
    title: 'A PR agency for Delhi NCR that plans beyond one press note',
    paragraphs: [
      'PXR Infinity is a [PR agency in India](/services/pr-media-coverage) that works with brands and people in Delhi, Gurugram, Noida, Ghaziabad and Faridabad. We work across the country over calls and WhatsApp and don’t list a Delhi office, so judge us on the plan, the media list and the people you will speak to.',
      'Delhi is a particular kind of news city. National desks, Hindi newsrooms, business media and policy reporters are all here, and each of them hears from hundreds of brands a week. A general note sent to everyone gets read by nobody. A specific story sent to eight right people has a chance.',
      'That is how we work. We choose the story first, then the desk, then the date. Around the coverage we can add creators, meme pages and X trends, so an article doesn’t sit alone on a website waiting to be found.',
    ],
  },
  included: [
    { title: 'Story and message', desc: 'The one thing you want to be known for, written so a reporter can use it.' },
    { title: 'National and business media', desc: 'Pitches for launches, funding, expansion, data and founder views.' },
    { title: 'Hindi media', desc: 'Stories written in Hindi for Hindi readers, not translated at the last minute.' },
    { title: 'Digital and lifestyle pages', desc: 'City guides, food, fashion and entertainment pages that suit the audience.' },
    { title: 'Spokesperson prep', desc: 'Practice questions, short answers and facts on one page before an interview.' },
    { title: 'Coverage report', desc: 'Links, reach where available, what was used and what we’d pitch next.' },
  ],
  process: [
    { title: 'Brief', desc: 'What is new, who should care, and what you can prove.' },
    { title: 'Story list', desc: 'Four to six angles, ranked honestly by how newsworthy they are.' },
    { title: 'Media plan', desc: 'Desks, pages, languages and dates for each angle.' },
    { title: 'Pitch', desc: 'Individual notes, follow-ups and interviews, not one mass email.' },
    { title: 'Report', desc: 'Coverage, feedback from reporters and the plan for next month.' },
  ],
  whoFor: {
    title: 'Who we help in Delhi NCR',
    items: ['Startups and D2C brands in Gurugram and Noida', 'Restaurants, cafés, hotels and nightlife', 'Education, health and real estate brands', 'Fashion and wedding labels', 'Actors, singers, creators and public figures'],
  },
  sections: [
    {
      id: 'media-mix',
      eyebrow: 'Media mix',
      title: 'National, Hindi or digital: where should your story go?',
      paragraphs: ['Most Delhi brands ask for an English national daily first. Sometimes that is right. Often the customer is reading something else.'],
      table: {
        caption: 'Choosing a media mix for a Delhi NCR brand',
        head: ['If you are…', 'Start with', 'Then add'],
        rows: [
          ['A startup raising money or hiring', 'Business and startup media', 'Founder posts and podcasts'],
          ['A coaching, health or housing brand', 'Hindi dailies and portals', 'Local pages and useful explainers'],
          ['A café, bar or restaurant', 'City and food pages', 'Nano creators and weekend listings'],
          ['A fashion or wedding label', 'Lifestyle media', 'Creators, paps and event coverage'],
          ['An actor, singer or creator', 'Entertainment portals', 'Fan pages, memes and an X trend'],
        ],
      },
    },
    {
      id: 'hindi-media',
      eyebrow: 'Hindi media',
      title: 'Why Hindi coverage deserves its own plan',
      paragraphs: [
        'Delhi speaks Hindi at home, and so do the cities around it. Yet most press notes arrive in English and get translated in a hurry, if they are used at all. Product names turn strange, the founder sounds like a textbook, and the one interesting line disappears.',
        'We write the Hindi story separately. The angle often changes too. An English business reporter may ask about your growth. A Hindi reader wants to know “isse mera kya fayda?” Answer that in the first two lines and the story travels further, including to WhatsApp groups you will never see.',
      ],
    },
    {
      id: 'what-is-news',
      eyebrow: 'Newsworthy',
      title: 'What counts as news, and what doesn’t',
      checklist: [
        'News: a first, a number you can prove, a problem solved for a group of people',
        'News: a local angle on something the country is already discussing',
        'News: a founder with an unusual route or a strong, polite disagreement',
        'Not news: a new logo, a website redesign or an award nobody has heard of',
        'Not news: “leading”, “innovative” and “revolutionary” without evidence',
        'Not yet news: a launch with no date, price, photo or customer',
      ],
    },
    {
      id: 'events',
      eyebrow: 'Events',
      title: 'Launches and events in Delhi',
      paragraphs: [
        'The capital has too many events on any evening, and traffic decides who turns up. Choose a venue reporters can reach, start when you said you would, and have a story ready for the people who couldn’t come. Good photos with correct captions, sent the same night, often bring more coverage than the event itself.',
        'Check the calendar as well. Big political days, exams, festivals and cricket can empty a room. If you’re planning a launch, our [startup launch press kit](/blog/startup-launch-press-kit) lists what to prepare. For a formal announcement, see [press release distribution](/services/pr-media-coverage/press-release-distribution).',
      ],
    },
    {
      id: 'choose',
      eyebrow: 'Choosing',
      title: 'Questions to ask any PR agency in Delhi, including us',
      paragraphs: [
        'Who will write my pitch, and can I meet them? Which of my stories would you not send? What did the last reporter say no to, and why? How do you count coverage: original articles or copied releases? What happens in a quiet month?',
        'The answers tell you more than a client logo slide. Avoid anyone who promises a fixed front page or asks you to call an advertisement “news”. Paid space is fine, as long as everybody calls it what it is.',
      ],
    },
  ],
  pricing: {
    title: 'What PR costs for a Delhi NCR brand',
    paragraphs: ['We don’t publish a rate card for PR. A one-time launch, a six-month retainer and an interview round for a founder need different amounts of work. Tell us the goal and dates, and we’ll send a plan with a quote. To understand the usual models first, read [PR agency charges in India](/blog/pr-agency-charges-in-india).'],
    rows: [
      { scope: 'Single launch', includes: 'Story, media list, pitching and event support', range: '' },
      { scope: 'Monthly PR', includes: 'Regular stories in English and Hindi, with a report', range: '' },
      { scope: 'PR plus buzz', includes: 'Coverage with creators, meme pages or an X trend', range: '' },
    ],
  },
  faqs: [
    { q: 'Do you have an office in Delhi?', a: 'We don’t list a Delhi office. We work with clients across India over calls, video meetings and WhatsApp. If your plan needs someone at an event, tell us in the brief and we’ll confirm what is possible before you commit.' },
    { q: 'Which areas of NCR do you work with?', a: 'We take briefs from Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad, and from brands elsewhere that want Delhi audiences.' },
    { q: 'Can you get coverage in Hindi newspapers?', a: 'We write and pitch stories for Hindi media as a separate part of the plan. The final decision always belongs to the editor, so no agency can guarantee a placement.' },
    { q: 'How soon can PR start?', a: 'Usually within days of an approved brief if your facts, photos and spokesperson are ready. Monthly features and interviews take longer than same-day news.' },
    { q: 'Is PR useful for a small Delhi business?', a: 'Yes, if there is a real story and you can handle the attention. A café may get more from food pages and local creators than from a national newspaper, and we will say so.' },
    { q: 'Do you handle political PR?', a: 'Our work is for brands, entertainment and public figures from those fields. Contact us with the details and we will tell you directly whether it is something we take on.' },
  ],
  related: [
    { title: 'PR for Startups and D2C Brands', desc: 'Founder stories, launches and attention.', href: '/pr-for-startups-and-d2c-brands' },
    { title: 'Crisis PR & Reputation', desc: 'When a story turns against you.', href: '/services/crisis-pr-reputation-management' },
    { title: 'Celebrity PR', desc: 'For actors, singers and public figures.', href: '/services/celebrity-pr' },
  ],
  updatedAt: UPDATED,
  showLastUpdated: true,
  uniqueLinks: true,
}

/* /pr-agency-in-mumbai */
const mumbai: LandingPage = {
  path: '/pr-agency-in-mumbai',
  parent: PR,
  name: 'PR Agency in Mumbai',
  ctaName: 'Mumbai PR',
  icon: 'Star',
  metaTitle: 'PR Agency in Mumbai for Films, OTT and TV',
  metaDescription: 'PR agency in Mumbai for the entertainment industry: films, OTT shows, TV actors and celebrities. Media, paps, X trends and memes on one calendar.',
  h1: 'PR agency in Mumbai for films, OTT, TV and the people in them',
  mainKeyword: 'pr agency in mumbai',
  serviceType: 'Entertainment public relations',
  promise: 'Media, paps, fan pages, X trends and memes for Mumbai’s entertainment industry.',
  whatIs: {
    title: 'Entertainment PR for a city that runs on Fridays',
    paragraphs: [
      'PXR Infinity is a [PR agency in India](/services/pr-media-coverage) with a strong entertainment focus, and we take on films, OTT shows, television talent and celebrities based in Mumbai. We plan with clients across India over calls and WhatsApp and don’t list a Mumbai office. What you get is a working team and a calendar.',
      'In Mumbai, everybody has a release, a screening or an announcement this week. Attention goes to the story that is easiest to repeat. Our job is to find yours, put it in front of entertainment desks and paps pages, and then make sure it keeps moving on Instagram and X after the article is published.',
      'We have delivered 63+ campaigns, and entertainment is where most of our habits come from: quick approvals, late evenings, and no panic when a clip goes viral at midnight.',
    ],
  },
  included: [
    { title: 'Entertainment media', desc: 'Features, interviews and announcements for film, TV and OTT desks.' },
    { title: 'Paparazzi coverage', desc: 'Airport, gym, set, dinner and event moments shared with paps pages.' },
    { title: 'Release PR', desc: 'Teaser, trailer, premiere and finale stories on one calendar.' },
    { title: 'Talent profiles', desc: 'Bios, photos, interview notes and a clear line on who you are.' },
    { title: 'Online buzz', desc: 'Scene memes, fan edits and X trends that follow the news.' },
    { title: 'Daily monitoring', desc: 'We read what is being said and tell you what needs an answer.' },
  ],
  process: [
    { title: 'Private call', desc: 'What’s coming up, what worries you and who must approve.' },
    { title: 'Image check', desc: 'What people see when they search your name or title today.' },
    { title: 'Calendar', desc: 'Releases, birthdays, events and quiet weeks planned together.' },
    { title: 'Run it', desc: 'Pitches, paps, posts and replies, coordinated daily.' },
    { title: 'Review', desc: 'Links, reactions and what we would change.' },
  ],
  whoFor: {
    title: 'Who we work with in Mumbai',
    items: ['Film producers and independent filmmakers', 'OTT platforms and production houses', 'TV actors between or during shows', 'Reality show contestants and their families', 'Singers, labels and creators', 'Brands working with celebrities'],
  },
  sections: [
    {
      id: 'by-format',
      eyebrow: 'By project',
      title: 'PR for films, OTT, television and celebrities',
      items: [
        { title: 'Films', desc: 'One opening weekend, so the build-up matters. We line up trailer stories, interviews and appearances to peak together.', href: '/services/movie-web-series-promotion/film-pr' },
        { title: 'OTT shows', desc: 'No Friday box office, but a homepage full of rivals. The weeks after the premiere are as important as the day itself.', href: '/pr-for-ott-shows' },
        { title: 'Television', desc: 'Viewers know the character. PR helps them remember the actor’s name before the show goes off air.', href: '/pr-for-tv-actors' },
      ],
    },
    {
      id: 'paps',
      eyebrow: 'Paps',
      title: 'How paps fit into a Mumbai PR plan',
      paragraphs: [
        'Pap culture is part of the city’s working day. An airport look can do more for a new face than a long interview, because it feels casual and gets shared in minutes. It works only when there is a reason to look: a film coming up, a new style, a friend nobody expected.',
        'Too much of it has the opposite effect. If someone is photographed at the same café every day with nothing to say, the comments notice first. We plan fewer appearances, with a purpose, and agree the caption points and name spelling in advance. The details are on our [paps page promotion](/services/pr-media-coverage/paps-page-promotion) page.',
      ],
    },
    {
      id: 'week',
      eyebrow: 'In practice',
      title: 'What a release week looks like',
      table: {
        caption: 'A sample release week for an entertainment title',
        head: ['Day', 'Media', 'Online'],
        rows: [
          ['Monday', 'Director or lead interview', 'Scene memes begin'],
          ['Tuesday', 'Making-of feature', 'Creator reactions'],
          ['Wednesday', 'Pap moment during promotions', 'Reels from the appearance'],
          ['Thursday', 'Premiere or screening', 'Red-carpet clips, first reactions'],
          ['Friday', 'Release-day stories', 'X trend in the evening'],
          ['Weekend', 'Audience response', 'Fan posts and second meme wave'],
        ],
      },
      note: 'A sample only. Theatrical, OTT and television launches each need their own version.',
    },
    {
      id: 'talent',
      eyebrow: 'Talent',
      title: 'For actors and celebrities: the months without a release',
      paragraphs: [
        'Anyone can get attention in release week. The difficult part is March, when nothing is out and the phone is quiet. That’s when casting teams and brands still search your name. A few good things should come up: a recent interview, a clean set of photos, a page that looks alive.',
        'We plan those months lightly. One honest conversation is better than five invented “spotted” stories. If you are a newcomer, start with a proper kit and one clear line about yourself. “Versatile actor” is what everybody says. Tell people something only you can say.',
      ],
    },
    {
      id: 'privacy',
      eyebrow: 'Privacy',
      title: 'Confidentiality and difficult stories',
      paragraphs: [
        'In this industry, information travels from a vanity van to a gossip page very quickly. We keep plans to a small group, don’t discuss one client with another, and don’t name who we work with unless they agree.',
        'When a rumour starts, we look at three things: is it true, is it growing, and will a reply make it bigger? Sometimes a short fact is enough. Sometimes silence is the better PR. If the matter is legal or personal, your lawyer and your family come before any statement.',
      ],
    },
    {
      id: 'brands',
      eyebrow: 'For brands',
      title: 'Not from the film industry?',
      paragraphs: ['Brands come to us in Mumbai for the same reason producers do: they want to be part of popular culture. A fashion launch with a known face, a restaurant opening with paps at the door, or a beauty brand around a web series can all borrow entertainment’s energy. If you need this with media stories, creators and memes together, we’ll build one plan and tell you which parts you can leave out.'],
    },
  ],
  pricing: {
    title: 'What entertainment PR costs in Mumbai',
    paragraphs: ['There is no single rate, and we don’t publish one. A film’s six weeks, an actor’s year and a brand’s one evening are very different. Cost depends on duration, appearances, number of interviews and how much online buzz you want. If you’re an actor or manager, [celebrity PR cost in India](/blog/celebrity-pr-cost-india) is a useful read before any meeting.'],
    rows: [
      { scope: 'Release or premiere', includes: 'Media, appearances and online buzz around a date', range: '' },
      { scope: 'Talent, monthly', includes: 'Interviews, paps, image and monitoring', range: '' },
      { scope: 'Event or brand evening', includes: 'Guest moments, paps and entertainment pages', range: '' },
    ],
  },
  faqs: [
    { q: 'Do you have an office in Mumbai?', a: 'We don’t list a Mumbai office. Our team works with clients across India over calls and WhatsApp. If your plan needs on-ground support, share the dates and we’ll confirm what can be arranged before you commit.' },
    { q: 'Do you only work with Bollywood?', a: 'No. We work on films, OTT, television, reality shows, music, creators and brands, in Hindi, English and regional languages.' },
    { q: 'Can a PR agency get me film roles?', a: 'No. Casting and talent management are separate jobs. PR helps people recognise you and find good, recent work when they look you up.' },
    { q: 'Can you arrange paparazzi coverage in Mumbai?', a: 'We plan appearances and share them with paps and entertainment pages. Each page decides what it posts, so we report what actually goes live instead of promising a number.' },
    { q: 'How early should we contact you before a release?', a: 'Six to eight weeks is comfortable for a film and about four to six for an OTT title. If you have less time, contact us anyway and we’ll tell you what can still be done well.' },
  ],
  related: [
    { title: 'Celebrity PR', desc: 'Long-term image and media for public figures.', href: '/services/celebrity-pr' },
    { title: 'X / Twitter Trends', desc: 'Premiere, finale and birthday trends.', href: '/services/x-twitter-trends' },
    { title: 'Music Promotion', desc: 'Songs and albums for labels and artists.', href: '/services/music-album-promotion' },
  ],
  updatedAt: UPDATED,
  showLastUpdated: true,
  uniqueLinks: true,
}

/** Sub-services at /services/<parent>/<sub> */
export const clusterSubServicePages: LandingPage[] = [filmPr, instagramInfluencer, instagramManagement]

/** City pages, each with its own route folder in app/ */
export const cityPages = { delhi, mumbai }

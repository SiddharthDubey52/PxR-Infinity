/**
 * "Quick answer" blocks: a 40–60 word direct answer under the hero of every owner page, written the
 * way someone would ask an AI assistant. Each names PXR Infinity once and gives one proof point
 * (an allowed stat or a linked case study). Plain sentences, no "best" claims.
 * TODO(Sid): approve wording. Keyed by page path; a page with no entry shows no block.
 */
export const quickAnswers: Record<string, string> = {
  /* ---------------- Services ---------------- */
  '/services/meme-marketing':
    'A meme marketing agency writes original memes about your brand, app or film, posts them on meme pages your audience follows and reports reach and comments page by page. PXR Infinity runs meme marketing across India in Hindi, English and regional languages; for a [Bigg Boss 19 contestant](/work/mridul-tiwari-bigg-boss-19-x-trends), one weekly message on X and meme pages reached #1 in India.',
  '/services/brand-campaigns':
    'A brand campaign agency plans and runs the content that gets a brand talked about: memes, X trends, creators and entertainment pages, timed to one moment. PXR Infinity runs brand campaigns across India for D2C brands, apps, startups and entertainment brands. One public example: a #1 finale-day trend in India for [Prime Video’s The Alliance](/work/the-alliance-prime-video-x-campaign).',
  '/services/x-twitter-trends':
    'A Twitter (X) trend agency plans a hashtag, builds a content bank, briefs real fan communities and runs the push at a chosen time so the hashtag climbs India’s trending list. PXR Infinity has run 650+ X trends, including a #1 finale-day trend for [Prime Video’s The Alliance](/work/the-alliance-prime-video-x-campaign).',
  '/services/influencer-marketing':
    'An influencer marketing agency finds creators whose audience matches your customers, agrees rates and deliverables, briefs them, approves drafts and reports results creator by creator. PXR Infinity runs influencer campaigns for brands, films and music across India, alongside meme pages and X trends. For [one Rise & Fall finalist](/work/niharika-tiwari-rise-and-fall-finalist), reels by 8 creators ran with 450+ meme pages.',
  '/services/celebrity-pr':
    'A celebrity PR agency manages how the public sees an actor, singer or public figure: media features, paparazzi coverage, fan clubs, social media and quick responses when a story turns. PXR Infinity does celebrity PR in India; for the [Rise & Fall Season 2 winner](/work/shehzad-poonawalla-rise-and-fall-winner) it placed 73 news articles across 35+ outlets.',
  '/services/bigg-boss-pr':
    'A Bigg Boss PR agency runs everything outside the house while a contestant is inside: their Instagram and X, fan clubs, episode clips and memes, X trends and voting reminders. PXR Infinity has worked with contestants in Bigg Boss 17, 18, 19 and 20; for [Rajat Dalal](/work/rajat-dalal-bigg-boss-18-pr-campaign), one hashtag logged 210K mentions.',
  '/services/reality-show-pr':
    'A reality show PR agency is the team outside the show for a contestant: it runs their accounts, organises fan clubs, shares episode clips and memes, plans X trends and voting appeals, and handles media. PXR Infinity was the PR team behind the [Rise & Fall Season 2 winner](/work/shehzad-poonawalla-rise-and-fall-winner) and has run Bigg Boss and Lock Upp campaigns.',
  '/services/movie-web-series-promotion':
    'Movie promotion, also called film promotion, gets a film or web series talked about online before and after release: meme pages, X trends, creators, entertainment pages and media coverage around the teaser, trailer and release week. PXR Infinity ran a six-week X campaign for [Prime Video’s The Alliance](/work/the-alliance-prime-video-x-campaign) that ended with a #1 finale-day trend in India.',
  '/services/music-album-promotion':
    'Music promotion gets a song heard and used: creators and meme pages using the hook in reels, X trends on release day, media features and fan communities sharing it. PXR Infinity promotes songs and albums for labels and independent artists in India, with the meme page network it uses for brands and the trend team behind [650+ X trends](/services/x-twitter-trends).',
  '/services/brand-launch-campaigns':
    'A product launch marketing agency plans backwards from launch day: teasers first, then meme pages, creators, a launch-day X trend and PR going live together, with sustain posts after. PXR Infinity runs launches for D2C brands, apps and startups in India with the trend team behind 650+ X trends, including [a #1 finale-day trend for Prime Video’s The Alliance](/work/the-alliance-prime-video-x-campaign).',
  '/services/crisis-pr-reputation-management':
    'Crisis PR and reputation management means responding quickly and calmly when a story turns against you, then making sure accurate, positive coverage is what people find later. PXR Infinity handles crisis PR for celebrities, contestants and brands in India, using the media and page network behind [63+ campaigns](/work).',
  '/services/social-media-management':
    'Social media management covers planning, creating and posting content, replying to comments and reporting what worked, every month. PXR Infinity manages social media for celebrities, creators and brands in India, and connects it to meme pages, creators and X trends when a moment needs more reach. The team has delivered [63+ campaigns](/work).',
  '/services/personal-branding':
    'Personal branding is building how people know you online: a clear story, consistent posts, media features and a search result you are happy with. PXR Infinity builds personal brands for founders, actors, professionals and creators in India, using the PR and media network that placed 73 news articles for one [Rise & Fall winner](/work/shehzad-poonawalla-rise-and-fall-winner).',
  '/services/pr-media-coverage':
    'A PR agency in India finds the story in your brand or work, gets it published on news portals, entertainment sites and paparazzi pages, and reports every live link. PXR Infinity does digital PR and media coverage for brands, celebrities and contestants; for one [Rise & Fall winner](/work/shehzad-poonawalla-rise-and-fall-winner) that meant 73 news articles across 35+ outlets.',

  /* ---------------- Landing and sub-service pages ---------------- */
  '/services/instagram-promotion':
    'Instagram promotion puts your post, reel or page in front of the right audience through meme pages, entertainment pages and creators they already follow, rather than only through ads. PXR Infinity runs Instagram promotion in India with a network of 25,000+ meme pages, chosen by niche, language and audience fit.',
  '/services/youtube-promotion':
    'YouTube promotion gets a video, Short or channel seen by sending viewers from where they already spend time: meme pages, creators, X and entertainment pages, timed around the upload. PXR Infinity promotes YouTube videos for creators, labels and brands in India and has delivered 63+ campaigns.',
  '/services/x-twitter-trends/hashtag-campaigns':
    'A Twitter hashtag campaign is one hashtag planned hour by hour: a unique tag, a content bank of posts and images, real fan communities briefed in advance, and a push at the best time window. PXR Infinity has run 650+ X trends, three of them #1 in India for [Mridul Tiwari](/work/mridul-tiwari-bigg-boss-19-x-trends).',
  '/services/meme-marketing/meme-page-promotion':
    'Meme page promotion means your post or reel goes live on meme pages your audience follows, chosen by niche, language and engagement quality, not follower count alone. PXR Infinity runs meme page promotion across India, from a network built over 63+ campaigns, and you can ask for the links to every post in your campaign.',
  '/services/pr-media-coverage/paps-page-promotion':
    'Paps page promotion gets photos and videos of an appearance, event or launch posted on paparazzi and entertainment Instagram pages the audience follows. PXR Infinity coordinates paps coverage for celebrities, contestants and brands in India; for the [Rise & Fall Season 2 winner](/work/shehzad-poonawalla-rise-and-fall-winner) it ran 246 media and meme page posts.',
  '/services/x-twitter-trends/twitter-spaces':
    'Twitter Spaces promotion means planning a live audio room on X, promoting it so fans show up, and hosting it smoothly around a launch, episode or birthday. PXR Infinity plans and hosts Spaces for fans, shows and brands, and used live Spaces in the [Rajat Dalal Bigg Boss 18 campaign](/work/rajat-dalal-bigg-boss-18-pr-campaign).',
  '/services/meme-marketing/moment-marketing':
    'Moment marketing is a quick, on-brand post about something the internet is talking about right now: a match, a release, a viral clip or a festival. PXR Infinity runs moment marketing for brands in India with an approval workflow that gets posts out in hours, backed by a team that has delivered 63+ campaigns.',
  '/services/movie-web-series-promotion/trailer-promotion':
    'Trailer promotion makes trailer day the day people talk about the film or series: reaction memes, X trends, creator reactions and entertainment page posts going live together. PXR Infinity ran an X campaign across all 42 episodes of [Prime Video’s The Alliance](/work/the-alliance-prime-video-x-campaign), ending with a #1 finale-day trend.',
  '/services/celebrity-pr/fan-club-management':
    'Fan club management means organising a celebrity’s or contestant’s fans into clubs with one message, one posting plan and clear admins, so they speak as one voice. PXR Infinity manages fan clubs across India; in [Rajat Dalal’s Bigg Boss 18 campaign](/work/rajat-dalal-bigg-boss-18-pr-campaign), #RajatIsTheBoss logged 210K mentions in five days from united fan clubs.',
  '/services/pr-media-coverage/press-release-distribution':
    'Press release distribution in India means writing a release editors can use, sending it to the right national, regional and entertainment desks, and following up until it is published. PXR Infinity distributes press releases for brands, celebrities and launches, and placed 73 news articles across 35+ outlets for one [Rise & Fall winner](/work/shehzad-poonawalla-rise-and-fall-winner).',
  '/services/crisis-pr-reputation-management/online-reputation-management':
    'Online reputation management is making sure what people find when they search for you is accurate and current: responding to negative stories, publishing strong coverage and keeping profiles active. PXR Infinity does ORM for celebrities, contestants and brands in India, honestly and without invented reviews, using the media network behind 63+ campaigns.',
  '/services/reality-show-pr/regional-bigg-boss':
    'Regional Bigg Boss PR is contestant PR for Telugu, Tamil, Kannada, Malayalam and other seasons, run with pages, creators and content in that language. PXR Infinity applies the playbook from Bigg Boss 17, 18, 19 and 20, where three of [Mridul Tiwari’s](/work/mridul-tiwari-bigg-boss-19-x-trends) trends reached #1 in India.',
  '/services/reality-show-pr/splitsvilla':
    'Splitsvilla contestant PR runs the contestant’s accounts, couple content, fan pages, memes and X trends while they are on the show, then turns attention into work after. PXR Infinity does Splitsvilla PR with the same team that ran PR for the [Rise & Fall Season 2 winner](/work/shehzad-poonawalla-rise-and-fall-winner).',
  '/services/reality-show-pr/lock-upp':
    'A Lock Upp PR agency runs everything outside the jail for a contestant: accounts, fan clubs, episode clips, memes, X trends and media, with calm responses after reveals. PXR Infinity has run Lock Upp campaigns in Season 1 and Season 2, and Bigg Boss campaigns in four straight seasons.',

  /* ---------------- Audience pages ---------------- */
  '/pr-for-tv-actors':
    'PR for TV actors builds recognition for the actor, not only the character: portal features, paparazzi coverage, fan clubs, scene memes and X trends while the show is on air and between shows. PXR Infinity does PR for TV actors in India, with a team that has delivered 63+ campaigns.',
  '/pr-for-youtubers-and-creators':
    'PR for YouTubers and creators gets them known beyond their own channel: media features, collaborations, meme pages, X trends and paps coverage that bring in new audiences and brand deals. PXR Infinity does creator PR in India with a network of 25,000+ meme pages.',
  '/pr-for-ott-shows':
    'OTT show promotion keeps a series in the conversation from premiere to finale: X trends, meme pages, creators and entertainment pages around every episode drop. PXR Infinity ran a six-week X campaign across all 42 episodes of [Prime Video’s The Alliance](/work/the-alliance-prime-video-x-campaign), ending with a #1 finale-day trend in India.',
  '/pr-for-music-labels-and-artists':
    'PR for music labels and artists is planned around the release: creators and meme pages using the hook, X trends on release day, media features and fan communities sharing the song. PXR Infinity promotes music in India with a network of 25,000+ meme pages and a trend team behind 650+ X trends.',
  '/pr-for-startups-and-d2c-brands':
    'PR for startups and D2C brands gets a young company noticed: founder stories in the media, launch-day meme pages and creators, and X trends when there is news. PXR Infinity works as a startup marketing partner for attention, not ads, with the meme page network (25,000+ pages) and trend team behind 63+ campaigns.',
  '/pr-for-reality-show-contestants':
    'Reality show contestant PR is the team outside the show: it runs the contestant’s accounts, organises fans, posts clips and memes, plans trends and voting appeals, and handles media. PXR Infinity was the PR team behind the [Rise & Fall Season 2 winner](/work/shehzad-poonawalla-rise-and-fall-winner) and has run Bigg Boss and Lock Upp campaigns.',
}

/** Pages that carry the "Real pages. Real people. Real conversations." block and its FAQ. */
export const realWorkPages = new Set([
  '/services/meme-marketing',
  '/services/x-twitter-trends',
  '/services/influencer-marketing',
  '/services/reality-show-pr',
])

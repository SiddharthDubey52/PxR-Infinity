/**
 * "Why choose PXR Infinity for <service>?" One entry per service, sub-service and audience page,
 * rendered by components/sections/ExtraSections.tsx just above the page's FAQ.
 *
 * Rules: every entry is written for its own page (no shared paragraphs); every bullet is an approved
 * fact or a published case study; no superlatives and no promised outcomes; no price in here, because
 * several entries mention the size of the network. Lock Upp Season 2 work stays unnamed.
 * Optional `table`: one comparison, only on pages that have no comparison table of their own.
 */
export type WhyPxrEntry = {
  /** Completes "Why choose PXR Infinity for …?" */
  service: string
  text: string[]
  points: string[]
  table?: { caption: string; head: string[]; rows: string[][] }
}

const RAJAT = '/work/rajat-dalal-bigg-boss-18-pr-campaign'
const MRIDUL = '/work/mridul-tiwari-bigg-boss-19-x-trends'
const ALLIANCE = '/work/the-alliance-prime-video-x-campaign'
const NIHARIKA = '/work/niharika-tiwari-rise-and-fall-finalist'
const WINNER = '/work/shehzad-poonawalla-rise-and-fall-winner'

export const whyPxr: Record<string, WhyPxrEntry> = {
  /* ------------------------------ Brands ------------------------------ */
  '/services/brand-campaigns': {
    service: 'brand campaigns',
    text: [
      'Most brand campaigns lose energy in the gaps between vendors. The meme agency posts on Tuesday, the creators on Friday, and the PR story lands the week after, so nobody sees one campaign. We plan memes, X trends, creators, entertainment pages and PR on a single calendar with a single team, which means everything reaches people in the same few days.',
      'We also learned our pace in entertainment. A reality show gives you one evening to react before the next episode changes the story, and our team has worked that way for several seasons. Brands get the same habits: someone watching the conversation, creative ready early, and quick decisions. Smaller brands don’t have to buy the whole plan, either. Many begin with memes alone and add creators or a trend once they know what their audience shares.',
    ],
    points: [
      '63+ campaigns delivered and 650+ X trends run by the same team that would run yours.',
      'A #1 finale-day trend in India for [Prime Video’s The Alliance](' + ALLIANCE + '), after an X campaign across all 42 episodes.',
      'Campaigns in Hindi, English and regional languages, written for each audience rather than translated.',
      'Reach through real pages, real creators and real communities, with post links available when you ask.',
    ],
  },
  '/services/brand-launch-campaigns': {
    service: 'launch campaigns',
    text: [
      'Launch day is a stacking problem. A hashtag alone gives you a few hours, a creator video alone gives you one audience, and a press note alone gives you a link to show investors. Put together on the same day, they feed each other: people see the meme, then the creator, then the trend, and start to wonder what they are missing.',
      'That stacking is what we do most often. Our calendar works backwards from your launch hour, with teasers first, the meme wave and creators lined up for the morning, the X push in the evening window and entertainment pages covering anything with a face or an event. Because one team holds every piece, a delayed product video or a last-minute date change is one phone call, not six. We then keep a smaller second wave ready, so the launch still has something to say in week two.',
    ],
    points: [
      '650+ X trends run, so the launch-day push is planned by people who do it regularly.',
      'The Alliance was a brand-new show when we started; its [finale-day trend reached #1 in India](' + ALLIANCE + ').',
      'One contestant launch we ran used [450+ meme pages and reels by 8 creators](' + NIHARIKA + ') in a single campaign.',
    ],
  },
  '/pr-for-startups-and-d2c-brands': {
    service: 'startup and D2C PR',
    text: [
      'Young brands don’t need a retainer full of meetings. They need the right people to hear the name, and they need to see whether it worked before they spend again. So we start small and specific: one audience, one message, usually meme marketing first because it is the easiest place to test a joke, a claim or a positioning line.',
      'Everything is built to be measured. You know before we start which numbers we’ll compare, such as shares, brand-name searches and site visits in the campaign week against an ordinary one. If a format works, the next round goes deeper; if it doesn’t, you have learned something cheaply. And because we plan in Hindi and regional languages as well as English, your first campaign can reach customers beyond the metros, where many D2C categories are still wide open.',
    ],
    points: [
      'A network of 25,000+ meme pages to choose from, filtered by niche, language and region.',
      '63+ campaigns delivered. Two to read first: [a brand-new show that reached #1 on finale day](' + ALLIANCE + ') and [a contestant who became a finalist](' + NIHARIKA + ').',
      'A clear scope: attention, PR, creators and trends. We say plainly that we don’t run ads or SEO.',
    ],
    table: {
      caption: 'PR and memes vs performance ads for a young brand',
      head: ['', 'PR, memes and creators', 'Performance ads'],
      rows: [
        ['What it builds', 'Name recognition and trust', 'Clicks and orders'],
        ['When it stops', 'Posts and articles stay searchable', 'Traffic ends with the budget'],
        ['Best moment', 'Launches, new categories, funding news', 'Scaling a product that already converts'],
        ['What to measure', 'Shares, brand searches, coverage', 'Cost per order, return on spend'],
      ],
    },
  },
  '/services/meme-marketing': {
    service: 'meme marketing',
    text: [
      'A good meme campaign needs two things that rarely sit in the same company: people who can write a joke your customer will forward, and enough meme pages to put it in front of them. We have both. Our writers start from your customer’s day, not your product sheet, and you see every line before it goes out, along with a written list of subjects the brand won’t touch.',
      'Then comes placement. With a large network we can be choosy: cricket pages for a match-week idea, college pages for an app, regional-language pages for a push in one state. We would rather use fewer pages that fit than a long list that looks good in a deck. When something breaks online, the same writers can turn around a topical post while people are still talking about it.',
    ],
    points: [
      '25,000+ meme pages in our [network](/network), sorted by niche, language and region.',
      'For [one Rise & Fall contestant](' + NIHARIKA + '), posts ran on 450+ meme pages in a single campaign.',
      'Original, brand-safe memes; we recreate scenes instead of lifting film stills.',
      'Real pages only, with no purchased engagement.',
    ],
  },
  '/services/meme-marketing/meme-page-promotion': {
    service: 'meme page promotion',
    text: [
      'Anyone can message a big page and ask for a rate. The harder part is knowing which pages your customers actually read, which ones have gone quiet, and which ones run so many paid posts that people scroll past. That knowledge comes from placing posts every week, and it is the main thing you get by working with us.',
      'You see the shortlist before anything is booked, with the reason each page is on it. We adapt the caption and format to how that page speaks, since a post that reads like a press release dies on a college meme page. Posting times are spread so the same person sees the idea more than once, without every page publishing at the same minute. Afterwards we compare pages with each other, so your next round keeps the ones that earned shares and drops the rest.',
    ],
    points: [
      'A network of 25,000+ meme pages, including Hindi, English and regional ones.',
      'Page selection by engagement and audience fit, never follower count alone.',
      '[450+ meme pages](' + NIHARIKA + ') used for one reality show contestant, alongside media pages.',
    ],
  },
  '/services/meme-marketing/moment-marketing': {
    service: 'moment marketing',
    text: [
      'Moment marketing rewards teams that are already online when the moment happens. Ours is, because reality shows, trailers and cricket nights are our normal working hours. We notice a clip climbing before it reaches the news, and we know the difference between a joke that has just started and one that everyone is tired of.',
      'Speed without rules is how brands end up apologising, so we do the slow work first. Before the first post we agree your tone, your no-go subjects and the one or two people who can say yes. After that, a surprise moment needs a short message and a quick approval, not a meeting. We will also tell you to sit one out. A brand that joins every trend becomes wallpaper, and skipping a sensitive or worn-out moment is part of the job.',
    ],
    points: [
      'A planned monthly calendar for known dates, plus a fast path for surprises.',
      'The best posts can travel further through our 25,000+ meme page network.',
      'The same habits ran [episode-by-episode content for The Alliance](' + ALLIANCE + ') across 42 daily episodes.',
    ],
  },
  '/services/influencer-marketing': {
    service: 'influencer marketing',
    text: [
      'We pick creators the way a customer would: do I trust this person on this subject? A home cook with a small, loyal following can sell a spice mix better than a famous face who posted three other brands that week. So our shortlists begin with audience, language and past brand work, and follower count comes last.',
      'The second difference is what surrounds the creators. A recommendation works harder when people have already seen the brand somewhere else, so we often run meme pages in the same week. Memes give the campaign reach; creators give it a reason to be believed. You deal with one team for both, and the creators deal with one brief. We leave them room to say it in their own words, because their followers notice instantly when they don’t.',
    ],
    points: [
      'Creators matched by audience and engagement quality, with the reasoning shown to you.',
      'Creators, meme pages and X trends planned together when the campaign needs reach as well as trust.',
      'For one [Rise & Fall finalist](' + NIHARIKA + '), 8 creators made reels alongside meme and media pages.',
      '63+ campaigns delivered across brands, films, music and talent.',
    ],
  },
  '/services/social-media-management': {
    service: 'social media management',
    text: [
      'A lot of managed accounts look the same: a festival greeting, a quote card, a product photo, repeat. Our team comes from entertainment, where an account has to say something worth reading every single day of a season, and that changes how we plan a calendar.',
      'We set a base of useful, on-brand posts for the month and deliberately leave space in it. When a song, a match or a meme takes over the feed, there is a slot and a writer ready, instead of a calendar that can’t move. Replies get the same attention as posts, because comments are where a brand’s personality is really judged. And if one post deserves more than your own followers, we can carry it to meme pages and creators without you hiring someone else.',
    ],
    points: [
      'Daily content for a live show: our [The Alliance campaign](' + ALLIANCE + ') covered all 42 episodes.',
      'Trend-led calendars in Hindi, English and regional languages.',
      'Meme pages, creators and X trends available from the same team when a post needs more reach.',
    ],
  },

  /* ------------------------------ X trends ------------------------------ */
  '/services/x-twitter-trends': {
    service: 'X trends',
    text: [
      'Trending looks simple from outside and is mostly preparation. The tag has to be short, unused and impossible to misspell. The communities need the brief the day before. The content bank must be varied enough that hundreds of people aren’t posting the same image. And the start time has to dodge the match, the trailer or the festival that would swallow it.',
      'We have made those calls hundreds of times, for hashtags and for plain keyword trends, for fans, shows and brands. That practice shows on the day: our team watches the list live, changes which posts get pushed and knows when to hold back. We are just as direct about the limits. X decides what appears on its list, so we promise the plan, the work and an honest report of the peak position, never the rank itself.',
    ],
    points: [
      '650+ X trends run, both hashtag and keyword.',
      'Three trends at #1 in India for [Mridul Tiwari in Bigg Boss 19](' + MRIDUL + ').',
      '[#RajatIsTheBoss](' + RAJAT + ') logged 210K mentions between 13 and 17 January 2025.',
      'A #1 finale-day trend for [Prime Video’s The Alliance](' + ALLIANCE + ').',
    ],
  },
  '/services/x-twitter-trends/hashtag-campaigns': {
    service: 'hashtag campaigns',
    text: [
      'A hashtag campaign is won in the planning sheet. We check whether the tag has been used before, whether it reads badly in another language, whether people can type it on a phone without looking twice. Only then do we write the content bank, and we write it in many voices so the conversation feels like a conversation.',
      'Our run sheets are hour by hour because that is how the list moves. One person leads, community admins know exactly when to begin, and there is fresh material ready for the second hour, when most amateur pushes go quiet. If the campaign runs over weeks, each day gets its own angle, so supporters aren’t asked to repeat themselves. At the end you get the peak, how long it held, the best-performing posts and what we’d change next time.',
    ],
    points: [
      'One message a week for [Mridul Tiwari](' + MRIDUL + '), with three trends reaching #1 in India.',
      'One tag across every fan club for [Rajat Dalal](' + RAJAT + '): 210K mentions in five days.',
      '650+ X trends run in total by the same team.',
    ],
  },
  '/services/x-twitter-trends/twitter-spaces': {
    service: 'Twitter Spaces',
    text: [
      'An empty Space is worse than no Space. The audio room itself is the easy part; getting the right people into it at 9 pm and giving them a reason to stay is the work. We treat it as a small live event, with a guest list, a running order, reminder posts and a host who can fill a silence.',
      'Our experience is with fandoms, which are the toughest rooms to run: everyone wants the mic and emotions run high. So we set speaking rules, keep a co-host on moderation and prepare questions for the quiet patches. We also plan what happens around the room. A Space works best tied to an episode, a release or an X trend, and the strongest two minutes become clips for the people who missed it. Without that, an hour of good talk disappears when the room closes.',
    ],
    points: [
      'Live Spaces were part of our [Rajat Dalal campaign in Bigg Boss 18](' + RAJAT + ').',
      'Spaces can be paired with a trend, like the one that took [The Alliance](' + ALLIANCE + ') to #1 in India on finale day.',
      'Hosting in Hindi, English or a mix, depending on who is listening.',
    ],
  },

  /* ------------------------------ Reality shows ------------------------------ */
  '/services/bigg-boss-pr': {
    service: 'Bigg Boss PR',
    text: [
      'A Bigg Boss season is long, and it changes shape every week. A contestant can be the house favourite on Monday and the villain by the weekend episode. We have worked through four straight seasons of that, so the rhythm is familiar: what to prepare before the premiere, how nominations change the week, when a fan base gets tired, and what a finale push needs.',
      'We plan week by week instead of writing one strategy in October and hoping. Each week has one message, one clear ask for supporters and a decision about what not to respond to. Fan clubs get the same brief at the same time, which stops them arguing with each other in public. Families get regular, honest updates, including bad news. Votes are cast by viewers and counted by the channel; our part is making sure people who like the contestant see their best moments and know how to vote.',
    ],
    points: [
      'Campaigns for contestants in Bigg Boss 17, 18, 19 and 20.',
      '[Rajat Dalal, Bigg Boss 18](' + RAJAT + '): one hashtag across all fan clubs, 210K mentions.',
      '[Mridul Tiwari, Bigg Boss 19](' + MRIDUL + '): three trends at #1 in India.',
    ],
  },
  '/services/reality-show-pr': {
    service: 'reality show PR',
    text: [
      'Every reality format rewards something different. Bigg Boss runs on daily conflict and public votes, Lock Upp on secrets and confessions, Rise & Fall on power and alliances, dating shows on pairs. A team that treats them all as “post clips and ask for votes” misses the point of each. We have run campaigns across several of these formats, so we plan around how viewers actually judge people on that show.',
      'The other thing experience gives you is calm. Bad edits happen, a clip goes round without context, two fan groups start fighting. We’ve learned which of those need an answer within the hour and which disappear if you leave them alone. Contestants can’t see any of this from inside, so their families need a team that keeps them informed and doesn’t panic.',
    ],
    points: [
      'The PR team behind the [Rise & Fall Season 2 winner](' + WINNER + '): 246 media and meme page posts and 73 news articles.',
      'Bigg Boss seasons 17 to 20, and Lock Upp Seasons 1 and 2.',
      'Show-side experience too, with an X campaign for [Prime Video’s The Alliance](' + ALLIANCE + ').',
      'Voting appeals, fan club briefing, clips and media handled by one team.',
    ],
  },
  '/pr-for-reality-show-contestants': {
    service: 'contestant PR',
    text: [
      'If you are the contestant, you will be without a phone while strangers decide what kind of person you are. If you are the family, you will be reading those opinions at midnight. We work with both, and the arrangement is simple: before entry we agree what your account will say and what it will never say, and then we keep to it while you are away.',
      'What happens after you leave matters as much. Screen time fades quickly, and the weeks after an eviction or finale are when interviews, brand work and new followers are won or lost. We plan for that from the start instead of treating the last episode as the end of the job. You’ll hear the truth from us throughout, including when a week went badly and what we suggest doing about it.',
    ],
    points: [
      'We ran PR for the [Rise & Fall Season 2 winner](' + WINNER + ') and for [finalist Niharika Tiwari](' + NIHARIKA + ').',
      'Contestants in four straight Bigg Boss seasons, 17 to 20.',
      'Fan clubs briefed together, so support reads as one voice instead of ten.',
    ],
    table: {
      caption: 'Family-run accounts vs a contestant PR team',
      head: ['', 'Family or friends', 'Contestant PR team'],
      rows: [
        ['Daily clips and posts', 'When someone is free', 'A set schedule after every episode'],
        ['Fan clubs', 'Many groups, many messages', 'One brief shared with every admin'],
        ['A bad episode', 'Emotional replies', 'An agreed response plan'],
        ['Media requests', 'Answered one by one', 'Handled with one story and one contact'],
      ],
    },
  },
  '/services/reality-show-pr/lock-upp': {
    service: 'Lock Upp PR',
    text: [
      'Lock Upp is built on reveals. A contestant can trade a secret for safety, and the internet will discuss that secret long after the episode ends. Planning for the show therefore starts with an uncomfortable conversation about what could come out, how the person wants it told, and who speaks for them while they are locked in.',
      'We know this format from both of its seasons, and we are ready to plan for Season 3. The work outside the jail is specific: context posted soon after a confession, so it isn’t left to rumour; clips that show humour and kindness, not only fights; and supporters who know what the next Judgement Day means. We keep the tone steady when the show is trying hard to be dramatic. That contrast is often what makes viewers take a second look at somebody.',
    ],
    points: [
      'Lock Upp campaigns in Season 1 and Season 2.',
      'Bigg Boss campaigns in four straight seasons, 17 to 20, for contestants on a similar daily schedule.',
      'Fan clubs, meme pages, X trends and media run by one team, in Hindi, English and regional languages.',
    ],
  },
  '/services/reality-show-pr/regional-bigg-boss': {
    service: 'regional Bigg Boss PR',
    text: [
      'A Telugu or Tamil season isn’t a dubbed version of the Hindi one. The humour is different, the film references are different, and the pages that shape opinion are ones a Hindi-market team may never have heard of. Copying a Hindi plan and translating the captions is the fastest way to look like an outsider.',
      'We bring the season discipline and build the voice locally. Content is written in the language by people who speak it, placed on pages that audience already follows, and timed to that channel’s own episode and voting hours. The parts that do carry over are the ones learned the hard way: prepare fan club admins before entry, keep one message a week, and never let a rumour sit for a night. Contestants with a following outside the state get a second, smaller plan for that audience.',
    ],
    points: [
      'A season playbook from Bigg Boss 17, 18, 19 and 20.',
      'Regional pages within a network of 25,000+ meme pages.',
      'Weekly X trends proven in the Hindi season: [three at #1 in India](' + MRIDUL + ') for one contestant.',
    ],
  },
  '/services/reality-show-pr/splitsvilla': {
    service: 'Splitsvilla PR',
    text: [
      'Dating shows are watched for pairs, so your image is tied to someone you met a week ago. Viewers pick a couple, defend it fiercely and turn just as quickly. PR for Splitsvilla has to protect you as an individual while making the most of the pairing people enjoy, and it needs a plan for the day the two of you split.',
      'Our team thinks about that from the first episode. We make the couple edits fans want, and we keep posting about who you are outside the villa: your work, your humour, your people. Most viewers of this show are young and live on Instagram, so reels and memes lead, with X used for big episodes. When the season ends, you should have followers who came for a ship and stayed for you. That is what brand work and the next show are built on.',
    ],
    points: [
      'Reality PR from the team behind the [Rise & Fall Season 2 winner](' + WINNER + ').',
      'Meme-led campaigns at scale, such as [450+ meme pages for one finalist](' + NIHARIKA + ').',
      'Clear boundaries: no invented romance and no attacks on other contestants.',
    ],
  },

  /* ------------------------------ Celebrities ------------------------------ */
  '/services/celebrity-pr': {
    service: 'celebrity PR',
    text: [
      'Public figures usually end up with a manager, a publicist, a social media person and a few fan club admins who have never spoken to each other. The airport photo says one thing, the interview another and the fan page a third. We put those pieces in one plan: paps and entertainment pages, news features, fan clubs, and X on the days that deserve it.',
      'Image management is mostly choosing. Which appearance is worth covering, which question to leave alone, which story to tell this month so that next month’s film or show lands better. We think in those terms and not in number of posts. We also keep things private. You will not find us listing clients we aren’t free to name, and when something goes wrong, you get one senior contact and a calm draft instead of a panic.',
    ],
    points: [
      '73 news articles across 35+ outlets for one [Rise & Fall winner](' + WINNER + ').',
      'Fan clubs moved as one for [Rajat Dalal](' + RAJAT + '), with 210K mentions of one hashtag.',
      'Paps pages, entertainment pages, fan clubs and X planned together.',
    ],
  },
  '/services/celebrity-pr/fan-club-management': {
    service: 'fan club management',
    text: [
      'Fans don’t need to be told to care. They need somewhere to put that energy, and somebody to stop two admins from splitting the group over a logo. We organise fan communities with respect for the people who built them: the original admins stay in charge of their pages, and we bring the calendar, the content and the shared message.',
      'The difference shows on big days. With one brief sent to every club, a birthday or a finale feels like a single celebration, not ten competing ones. Between big days we keep things alive with small, regular activities and early access to photos or clips, so people feel closer to the person they support. We set ground rules too, above all that no one attacks rival fandoms in the star’s name, because that always comes back to the star.',
    ],
    points: [
      'Every fan club on one message for [Rajat Dalal in Bigg Boss 18](' + RAJAT + '): 210K mentions.',
      'Weekly themes for [Mridul Tiwari’s supporters](' + MRIDUL + '), three of which reached #1 in India.',
      'Real fans only. We organise communities that already exist and help them grow.',
    ],
  },
  '/pr-for-tv-actors': {
    service: 'TV actor PR',
    text: [
      'Television gives an actor daily visibility and, oddly, very little recognition. Viewers know the character’s name and struggle with yours. Our work with TV actors is about moving that affection across: behind-the-scenes clips, scene memes that use your timing, features about your life and not the plot, and paps photos where you look like yourself.',
      'We plan around shooting hours, since twelve-hour days leave no time for content. A short monthly session gives us enough to work with, and we take it from there. We also plan for the gap between shows, which is when many actors vanish from public view just as casting decisions are made. And if a reality show is the next step, you are already talking to a team that has run those campaigns season after season.',
    ],
    points: [
      'Paps pages, entertainment pages, fan clubs and X in one plan.',
      'Reality show experience across Bigg Boss 17 to 20, Lock Upp and [Rise & Fall](' + WINNER + ').',
      'Meme pages in the languages your viewers use, from a 25,000+ page network.',
    ],
    table: {
      caption: 'Channel publicity vs personal PR for a TV actor',
      head: ['', 'The channel’s publicity team', 'Your own PR team'],
      rows: [
        ['Who it promotes', 'The show and its characters', 'You, across every project'],
        ['When it works', 'While the show is on air', 'On air and between shows'],
        ['Main material', 'Promos, scenes, set visits', 'Interviews, paps photos, scene memes, fan clubs'],
        ['What remains after', 'Show recall', 'Your name, followers and press'],
      ],
    },
  },
  '/pr-for-youtubers-and-creators': {
    service: 'creator PR',
    text: [
      'Creators already know how to make content, so we don’t try to teach them. What most are missing is everything outside the channel: a news feature that a brand manager’s boss will recognise, a place in conversations where their audience isn’t, and a team that answers when a video is taken out of context at 11 pm.',
      'We treat a creator like public talent. That means a story about who you are and not just subscriber milestones, introductions to entertainment pages, and collaborations chosen for audience overlap. Meme pages are especially useful here, because a good moment from a long video often travels better as a ten-second clip on someone else’s page. If you’re weighing up a reality show, we can give you an honest picture of what it does for a creator and what it costs in time.',
    ],
    points: [
      'Our Bigg Boss 18 and 19 campaigns, for [Rajat Dalal](' + RAJAT + ') and [Mridul Tiwari](' + MRIDUL + '), were for people who built their names online.',
      '25,000+ meme pages to carry clips to new viewers.',
      'Media features, X trends and paps coverage from the same team.',
    ],
    table: {
      caption: 'Talent management vs creator PR',
      head: ['', 'Talent manager', 'Creator PR team'],
      rows: [
        ['Main job', 'Finding and closing brand deals', 'Building the reputation that attracts them'],
        ['Works with', 'Brands and agencies', 'Media, pages, fan communities'],
        ['In a controversy', 'Protects the contract', 'Handles the public response'],
        ['What you see', 'Deal flow', 'Coverage, reach, search results for your name'],
      ],
    },
  },
  '/services/personal-branding': {
    service: 'personal branding',
    text: [
      'Most personal branding advice ends in the same place: three LinkedIn posts a week that sound like everybody else’s. That suits some people. But founders, doctors, actors and creators are also judged on Instagram, in a podcast clip, in a headline, and in what appears when somebody searches their name before a meeting.',
      'We build for all of those. A long conversation gives us your real stories, including the ones you think are too small, and we turn them into the formats people finish: short videos, a carousel, a sharp post, sometimes a self-aware meme. Then we place some of them where strangers will find them, through media features and pages and not only your own feed. You approve everything, and it sounds like you, because it started as you talking.',
    ],
    points: [
      'A media team that placed [73 news articles across 35+ outlets](' + WINNER + ') for one person in one season.',
      'Formats borrowed from memes and creators, so a founder’s story doesn’t read like a press release.',
      'Work in Hindi, English and regional languages.',
    ],
    table: {
      caption: 'Doing it yourself vs a ghostwriter vs a personal branding team',
      head: ['', 'Yourself', 'Ghostwriter', 'Personal branding team'],
      rows: [
        ['Covers', 'One platform, when you have time', 'Posts and articles', 'Posts, video, media and search results'],
        ['Your time', 'Several hours a week', 'A call a week', 'A monthly session and approvals'],
        ['Reach', 'Your own followers', 'Your own followers', 'Followers plus media, pages and creators'],
        ['Best for', 'Starting out', 'Busy writers on LinkedIn', 'People whose name is part of the business'],
      ],
    },
  },

  /* ------------------------------ Film, OTT, music ------------------------------ */
  '/services/movie-web-series-promotion': {
    service: 'movie promotion',
    text: [
      'A release has one or two weeks to become a conversation, and the poster has done its job long before that. We work on the part where audiences take over: which line becomes a meme, which character gets fan edits, what people argue about after the first show. Then we make sure that conversation is visible, on X, on meme pages and on entertainment pages.',
      'We have done this for a brand-new title with no existing fans, posting through every daily episode until it had some. That taught us to read what viewers respond to and change the plan mid-run, rather than sticking to assets chosen months earlier. Production houses keep control of spoilers and approvals; we keep a bank of cleared scenes ready. For small films we pick two or three channels and do those properly.',
    ],
    points: [
      '[The Alliance on Prime Video](' + ALLIANCE + '): all 42 episodes covered, with a #1 finale-day trend in India.',
      '650+ X trends run, so a trailer-day or release-day push is planned by a practised team.',
      '25,000+ meme pages for scene memes, in Hindi, English and regional languages.',
      '63+ campaigns delivered, with [each published result linked to the work behind it](/work).',
    ],
  },
  '/services/movie-web-series-promotion/trailer-promotion': {
    service: 'trailer promotion',
    text: [
      'A trailer is judged in its first hour. If the comments are lively and clips are already moving, people who missed it will look it up; if the replies are quiet, even a big cast can’t rescue the day. Our job is that first hour and the two days after it.',
      'We ask for the trailer early, under embargo, and watch it the way a meme page would. Usually three or four seconds stand out: a look, a line, an odd cut. Those become templates before the trailer is public, so pages have something to post within minutes. The X push, creator reactions and entertainment pages are timed around the drop, and we hold back a second set of material for day two, when most trailer plans have nothing left. You also learn which moments people picked, which helps the release campaign.',
    ],
    points: [
      'An X campaign that ended in a #1 finale-day trend for [Prime Video’s The Alliance](' + ALLIANCE + ').',
      'Meme pages at scale: [450+ used for one reality show finalist](' + NIHARIKA + ').',
      'Network of 25,000+ meme pages, with film and fan pages among them.',
    ],
  },
  '/pr-for-ott-shows': {
    service: 'OTT show PR',
    text: [
      'Streaming shows have a strange problem: everyone can watch, so nobody has to watch tonight. Without a shared moment, a series can be good and still go undiscussed. We create those moments around episode drops, cliffhangers and finales, so viewers feel they’ll miss the conversation if they wait.',
      'The plan also has to last. Premiere week is easy to fill; week three is where attention goes missing. We map the season in advance and hold back characters, clips and questions for the slow stretch, then build again towards the finale. Daily shows need an even tighter loop, with something new going out after each episode. We have run exactly that schedule for six weeks, and we know how much content it takes and how the team has to be set up for it.',
    ],
    points: [
      'Six weeks and 42 episodes on X for [The Alliance, Prime Video](' + ALLIANCE + '), finishing at #1 in India on finale day.',
      'Contestant-side work on reality titles including [Rise & Fall](' + NIHARIKA + ').',
      'Regional-language pages and creators for shows that travel beyond Hindi.',
    ],
    table: {
      caption: 'Binge release vs weekly or daily episodes: how promotion changes',
      head: ['', 'All episodes at once', 'Weekly or daily episodes'],
      rows: [
        ['Where the effort goes', 'Trailer and first weekend', 'Every episode drop, building to the finale'],
        ['Main risk', 'The talk ends in a few days', 'Mid-season silence'],
        ['Content needed', 'A large bank on day one', 'Fresh clips and memes after each episode'],
        ['X trends', 'Release day', 'Key episodes and finale day'],
      ],
    },
  },
  '/services/music-album-promotion': {
    service: 'music promotion',
    text: [
      'Songs don’t spread because people are told to listen. They spread when somebody finds a use for eight seconds of them. So we start by finding those eight seconds: the hook, the drop or the lyric that fits a gym clip, a wedding entry or a heartbreak meme. Everything else in the plan exists to put that moment in many hands at once.',
      'Creators and meme pages go first, in waves and not on a single day, because an audio needs to be seen repeatedly before anyone saves it. X and entertainment pages handle release day, when the artist has news to share. We keep watching which version of the idea people copy, then make more of that one. Independent artists get the same thinking at a smaller scale, with effort put behind one strong hook instead of five average ideas.',
    ],
    points: [
      '25,000+ meme pages, including music, dance and regional pages.',
      'Release-day trends from a team that has run 650+ on X.',
      'Week-after-week momentum is familiar ground: see [The Alliance](' + ALLIANCE + '), 42 episodes without a break.',
    ],
    table: {
      caption: 'Ways to promote a song compared',
      head: ['', 'Meme pages and creators', 'Playlists', 'Ads'],
      rows: [
        ['How people hear it', 'Inside a reel or meme', 'While listening to similar songs', 'As a skippable placement'],
        ['Best for', 'Making a hook familiar', 'Steady plays', 'A fixed reach target'],
        ['Speed', 'Days', 'Depends on the curator', 'Hours'],
        ['What to measure', 'Reels using the audio, saves', 'Streams, skips', 'Views, clicks'],
      ],
    },
  },
  '/pr-for-music-labels-and-artists': {
    service: 'label and artist PR',
    text: [
      'A label has a release every week or two; an artist has one song they have lived with for a year. They need different things. For labels we set up a repeatable plan that each release can drop into, with room to push harder when a track starts to move. For artists we spend more time on the person, because listeners follow a singer they feel they know.',
      'In both cases we connect the song to the story. An interview about where the lyric came from gives entertainment pages something to run, and gives fans a reason to share beyond the audio. Fan communities are invited in early, with first listens and release-day roles. We won’t hand you a chart promise, since nobody outside the platforms controls those. We’ll show you how many people used the song, what they made with it and where it travelled.',
    ],
    points: [
      'Creators and meme pages run together, as in [this reality show campaign](' + NIHARIKA + ') with reels by 8 creators.',
      'Fan community experience from campaigns such as [#RajatIsTheBoss](' + RAJAT + '), with 210K mentions.',
      'Hindi, Punjabi and other regional-language pages in our network.',
    ],
    table: {
      caption: 'PR for a label vs an independent artist',
      head: ['', 'Music label', 'Independent artist'],
      rows: [
        ['Rhythm', 'A plan every release can reuse', 'One focused push per song'],
        ['Story', 'The song and the line-up', 'The artist behind it'],
        ['First channel', 'Meme pages and creators in waves', 'One strong hook with niche creators'],
        ['What to track', 'Usage across releases', 'New followers and saves'],
      ],
    },
  },

  /* ------------------------------ PR and reputation ------------------------------ */
  '/services/pr-media-coverage': {
    service: 'PR and media coverage',
    text: [
      'Getting an article published is half the job. The other half is getting it seen, and that is where a lot of PR quietly fails: a link goes into a report, and no customer ever comes across it. Since we also run meme pages, creators and X, we can give a story a second life on the day it appears. The headline becomes a carousel, the quote becomes a post, and people who would never open that portal still hear the news.',
      'We are careful with the story itself. Editors get pitches all day, so we look for the number, conflict or human detail that makes yours worth their time, and we tell you if there isn’t one yet. You’ll know which placements were earned and which were paid, because mixing the two up damages trust on both sides.',
    ],
    points: [
      '73 news articles across 35+ outlets for the [Rise & Fall Season 2 winner](' + WINNER + ').',
      '[143 media page posts](' + NIHARIKA + ') for another contestant in the same season.',
      'Coverage and social buzz planned for the same day.',
    ],
  },
  '/services/pr-media-coverage/press-release-distribution': {
    service: 'press release distribution',
    text: [
      'Wire services will send your release to a long list, and most of that list will never read it. We work the other way round. First we make sure there is news in the first two lines, then we choose desks that cover your subject, then a person follows up. It takes longer than pressing a button, and it is the reason a release turns into a story with a journalist’s own words in it.',
      'Our background in entertainment helps with timing and headlines, which matter for business news too. We know not to send a launch note on Budget day or during a final. Regional desks get a version in their language with a local angle, not a translation of the national one. If the release is weak, we’ll say so and suggest what would make it stronger: a figure, a customer, a better quote.',
    ],
    points: [
      'Real placements to look at: [73 articles across 35+ outlets](' + WINNER + ') in one campaign.',
      'Hindi, English and regional-language releases.',
      'A list of live links at the end, with earned and paid placements marked.',
    ],
  },
  '/services/pr-media-coverage/paps-page-promotion': {
    service: 'paps page promotion',
    text: [
      'Paps pages look spontaneous, and the good coverage is usually well prepared. Photographers need to know where to stand and when; pages need a caption they can use and a reason their followers will care. We arrange those details quietly, so the final post feels like a moment somebody happened to catch.',
      'We’re also honest about what suits these pages. A celebrity arrival, a couple, a fan moment or a striking outfit will travel. A ribbon being cut usually won’t. If your event has no natural picture, we’ll help you create one, like a guest, a gesture or a pop-up people want to film. Then we choose pages by audience, since an entertainment-news page and a fashion page want different frames from the same evening. The strongest shot can go on to meme pages and X the next day.',
    ],
    points: [
      '246 media and meme page posts for one [Rise & Fall winner](' + WINNER + ').',
      '143 media page posts for [finalist Niharika Tiwari](' + NIHARIKA + ').',
      'Coverage connected to news, memes and X by one team.',
    ],
  },
  '/services/crisis-pr-reputation-management': {
    service: 'crisis PR',
    text: [
      'Reality television is crisis training. Arguments are broadcast, clips lose their context within minutes, and thousands of people have an opinion before breakfast. Our team has handled that pressure live, season after season, for people who couldn’t pick up a phone to explain themselves. A brand complaint or a celebrity rumour follows the same pattern, usually at a slower pace.',
      'In the first hour we establish what actually happened, who is talking, and whether the story is growing or only loud. Sometimes the right move is a short, human statement. Sometimes it is silence, and it takes experience to recommend that. We never invent support or attack critics, as both tend to become the second scandal. Once it settles, we work on what people will find next month, so the worst day isn’t the whole story. Names and details stay confidential.',
    ],
    points: [
      'Narrative work across Bigg Boss 17 to 20, Lock Upp and Rise & Fall, where every episode can start a new story.',
      'Media, pages, fan communities and X handled together, so the response is consistent.',
      'Statements drafted in Hindi and English, and approved by you before anything goes out.',
    ],
  },
  '/services/crisis-pr-reputation-management/online-reputation-management': {
    service: 'online reputation management',
    text: [
      'Someone is going to search your name before they hire you, cast you or buy from you. What they find is often an accident: one old article, an abandoned profile, a review from three years ago. Reputation work replaces that accident with an accurate picture, and it has to be done with real material, because invented praise is easy to spot and hard to live down.',
      'So we start by listing what appears today and sorting it into three groups: true and fair, true but outdated, and wrong. Each needs a different approach, from an honest reply to fresh coverage to a correction request with evidence. We don’t claim we can delete the internet, and you should be wary of anyone who does. What we can do is publish strong, truthful work consistently, through news outlets, profiles and social content, until it is what people see first.',
    ],
    points: [
      'News placement experience, including [73 articles across 35+ outlets](' + WINNER + ') for one public figure.',
      'Social, media and community work from one team, so the picture matches everywhere.',
      'Honest methods only, with every step explained to you.',
    ],
  },

  /* ------------------------------ Platforms ------------------------------ */
  '/services/instagram-promotion': {
    service: 'Instagram promotion',
    text: [
      'Boosting a post is easy, and you don’t need an agency to press the button. We’re useful for the other kind of reach, where people meet your reel on a page they already like. A meme page, an entertainment page or a creator brings an audience with some goodwill attached, and that tends to show in shares and saves.',
      'Before spending anything we look at the post itself. If the first two seconds don’t hold attention, we’ll suggest a re-edit, because promotion only makes a weak reel fail in front of more people. Then we match pages to the goal. A song needs repetition, a clothing drop needs creators who wear it, a local café needs pages from its own city. You get a plain summary of what each placement did, and a suggestion for the next one.',
    ],
    points: [
      'A 25,000+ meme page network, plus entertainment and paps pages.',
      'Reels by creators alongside page posts, as in [one Rise & Fall finalist’s campaign](' + NIHARIKA + ').',
      'Real audiences. We don’t sell followers or likes.',
    ],
  },
  '/services/youtube-promotion': {
    service: 'YouTube promotion',
    text: [
      'YouTube is good at finding viewers for videos people already finish. Our role is to bring the first few thousand who will, by meeting them where they spend the rest of their day. A ten-second moment on a meme page, a creator’s reaction or a thread on X can make someone curious enough to open a fifteen-minute video.',
      'That only works if the cut is right, so we look through the video for moments that stand alone and end on a question. Each one is shaped for where it will live. We also think about the next upload, not just this one: viewers who arrive from a clip are asked to do one clear thing, and the channel page has to give them a reason to stay. If your titles or openings are losing people, you’ll hear that from us before we promote anything.',
    ],
    points: [
      'Clips placed through a network of 25,000+ meme pages.',
      'Creator and trend work you can check: [reels by 8 creators](' + NIHARIKA + ') for one finalist and [42 episodes on X](' + ALLIANCE + ') for a Prime Video show.',
      'Genuine viewers only. We don’t sell views, subscribers or watch time.',
    ],
  },
}

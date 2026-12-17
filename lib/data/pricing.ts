/**
 * The ONE approved public price on the site (Sid, Dec 2026): meme marketing starts from ₹10,000.
 * Rules: never put a number of pages, posts, reels, followers, reach or views in the same sentence,
 * card, table row or FAQ answer; never "per post / per page / per month / package / all-inclusive".
 * No other service shows a price.
 * TODO(Sid): GST extra? Confirm how taxes are shown before changing this wording.
 */
export const MEME_PRICE_LINE =
  '**Meme marketing campaigns start from ₹10,000.** The final plan (formats, number of posts, which pages, timeline) is built around your brief and confirmed in writing before the campaign starts.'

/** Same sentence without the bold marks (FAQ answers, JSON-LD, llms.txt). */
export const MEME_PRICE_PLAIN = MEME_PRICE_LINE.replace(/\*\*/g, '')

/** Schema.org Offer for the meme marketing Service. No fixed `price`, no rating. */
export const memeOffer = {
  '@type': 'Offer',
  priceCurrency: 'INR',
  priceSpecification: { '@type': 'PriceSpecification', minPrice: 10000, priceCurrency: 'INR' },
  description: 'Meme marketing campaigns start from ₹10,000. Final scope is set from the brief.',
}

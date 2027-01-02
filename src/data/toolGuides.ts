// What a specialist knows about each kind of job. The AI model is small: it
// follows one short, exact instruction for its own tool far better than a long
// list of rules. Every line here answers a mistake seen in a real answer.

/** Jobs that many tools share. A tool gets every group that names it. */
const GROUPS: [string, RegExp][] = [
  // Moving money
  ['Lower CPA is better and higher ROAS is better. Take money from the worst row and give it to the best row, in clear steps. The new amounts must add up to exactly the total the user has now or named: no more, no less. Write that sum.',
    /^(campaign-budget-allocator|ad-budget-allocator|meta-budget-optimizer|meta-autonomous-budget-optimizer|meta-ads-manager-2|multi-platform-campaign-hub|budget-performance-analyzer|budget-manager|google-ads-manager|facebook-ads-manager|roas-analyzer|meta-ads-dashboard|customer-acquisition-cost-optimizer|roi-intelligence-platform|ai-media-buyer|geo-targeting-optimizer|meta-placement-optimizer|device-optimization|audience-optimization-tool|meta-audience-studio|meta-hidden-insights|meta-campaign-analyzer)$/],
  // Bids
  ['CPA above target means lower the bid; CPA below target means raise it or keep it. Never lower a bid because a segment does well. Do not recommend Enhanced CPC: Google has retired it.',
    /^(bid-.*|ppc-bid.*|dayparting-optimizer|device-optimization|geo-targeting-optimizer|google-shopping-optimizer|shopping-campaign-intelligence|ad-position-tool|ad-ranking-tool|audience-optimization-tool|amazon-ppc-optimizer)$/],
  // Judging and auditing
  ['Judge only what the user wrote. If ad text, tracking, targeting or landing page were not described, put them under what could not be judged, never in the table as a finding. Each finding quotes the number or words it comes from. Each fix is one action the user can do today, not "optimize" or "improve".',
    /(audit|grader|analyzer|checker|health-monitor|optimization-engine|auto-optimizer|optimization-tools|performance-boost|performance-monitoring|free-ppc-tools|ad-copy-insights|creative-intelligence|creative-insights|visual-performance|optimization-software|competitive-benchmarking|competitor|landing-page|conversion-rate-optimizer|theme-conversion|ctr-optimizer|ctr-predictor|quality-score|ad-analyzer|^auditing$|^performance-max$|facebook-performance-dashboard|store-audit)/],
  // Numbers and reports
  ['Work out every rate from the input: CPA or cost per lead = spend / results, conversion = results / clicks or visits, ROAS = sales / spend. Show change as amount and percent. Never add up or average CPA, CTR, CPC or ROAS. Do not say what was done or why it changed as a fact: the user did not tell you, so write "possible reason".',
    /(report|dashboard|kpi|tracker$|unified-analytics|performance-intelligence|white-label|engagement-calculator|engagement-analyzer|campaign-health|facebook-ads-performance-grader|ai-performance-marketer|conversion-path|meta-ai-marketer|social-analytics|creative-performance|product-performance)/],
  // Estimates
  ['First write the sums for each case, then put exactly those results in the table. Three cases: low = the user\'s conversion rate x 0.8, expected = the rate exactly as given, high = the rate x 1.2. Budget and cost per click are the same in all three. No total row: the cases are alternatives.',
    /(performance-predictor|roas-prediction)/],
  // Search terms and keywords
  ['Use every keyword or search term the user gave, each exactly once. Irrelevant words become negatives as the shortest phrase that blocks them, for example "repair", not the whole search. Add no negative that the input does not support, and never one that a buyer of this product would type. Never give search volumes.',
    /(search-term|negative-keyword|keyword-audit|keyword-cluster|keyword-grouping|keyword-intent|ppc-keyword|placement-audit|amazon-ppc)/],
  ['Count the rows: give as many as asked, not fewer. Each keyword is something a real person types, 2 to 7 words, and no two mean the same. End with one line: check volumes in Google Keyword Planner.',
    /(free-keyword-tools|keyword-research|long-tail|adwords-keyword|blog-post-ideas|seo-title-generator|youtube-title-generator|cta-writer|content-gap)/],
  // Ads
  ['Put every part on its own line with its label in bold, for example **Primary text:**, **Headline:**, **Description:**, **Button:**, **Image idea:**. Open with the buyer\'s own situation or the strongest fact given (price, size, time, material), not with a slogan. The headline says what it is or what they get. One idea per ad. An amount "a day" or "a month" for ads is the ad budget, never the price of the product.',
    /(-ads-|^ads-|-ad-|^ad-copy|ads-generator|ads$|ad-creator|ad-generator|refresh-agent|launcher|meta-ai-copywriter|creative-studio|creative-generator|creative-director|ai-advertising-suite|paid-social|fatigue|campaign-builder|template-library|cloner|campaign-tools-suite|^ad-testing|dki|performance-max-campaign|advantage-plus|marketing-suite|marketing-platform|creative-optimization)/],
  ['Google limits: headline 30 characters, description 90. Count letters and spaces before you write a line down, and shorten any line that is too long.',
    /(^ad-testing$|^auditing$|ad-group-audit|ad-audit-tool|campaign-builder|template-library|cloner|campaign-tools-suite|ai-campaign-manager|ppc-ad-management|performance-max|dki|quality-score|ctr-|keyword-grouping|adwords-keyword)/],
  // Posts and captions
  ['Sound like the owner talking to a regular, not like an ad. Use one real detail from the input in the first line. No exclamation mark after every sentence, no "Don\'t miss out", "Calling all" or "Exciting news".',
    /(caption|social-media-post|content-scheduler|post-scheduler|facebook-marketing-suite|autonomous-marketing|hashtag|bio-optimizer|carousel|reels|pinterest|seasonal)/],
  // Dates
  ['Plan from today on. Put dates only on days that fit the event, and start the big event early enough. The days between are ordinary posts about the product, not filler holidays.',
    /(calendar|scheduler|seasonal|shopify-campaign|orchestrator|autonomous-marketing|growth-strategy|scheduling-engine)/],
  // Emails
  ['Write each email in full, ready to send: greeting, two or three short paragraphs with one reason to care, and one link text. Give send times as days after the trigger, for example "Day 3", not as calendar dates, unless the user gave a date. Use only prices, codes, products and policies the user gave; for the rest write a blank such as [product name].',
    /(email|welcome-series|post-purchase|winback|milestone|replenishment|upsell-flow|cart-abandonment|loyalty|lead-magnet|launch-email)/],
  // Replies and help texts
  ['Answer only with facts from the input. Where the fact is missing (price, hours, free slots, options) write a blank such as [price], never a likely answer.',
    /(faq|chatbot|comment|automation$|ai-automation|management-tools|responder|voice-search|marketing-suite|trust-badge|proposal|white-label)/],
  // Stories told as the user
  ['Do not make up what happened to the user, their customers or their market. Where the text needs their own fact, number or story, write a blank such as [your number] or [what happened], and build the rest around what they told you.',
    /(podcast|twitter-thread|whitepaper|webinar|case-study|press-release|sales-page|launch-email|testimonial|article-generator|blog-writer|academic|proposal|youtube-ad|tiktok|paid-social|story)/],
  // Rewriting
  ['Return only the text asked for, nothing before or after it. Keep every fact and number, keep who said what, and add none: no reason, quality or promise that is not in the original. Use plain words, not "crafted", "meticulous", "artisanal" or "commitment to quality".',
    /(rewriter|shortener|simplifier|expander|improver|summarizer|blog-conclusion|blog-intro)/],
  // Automation rules
  ['Write rules the platform accepts: metric, sign, number, time range, action, how often, and a limit. Every rule has a minimum spend or number of clicks before it acts, a maximum budget, and never both pauses and raises the same item. In Google Ads the place is Tools > Bulk actions > Rules; in Meta it is Ads Manager > Automated rules.',
    /(^automation$|rule|auto-scaling|automation-tactics|custom-automation|full-automation|auto-alerts|^monitoring$|smart-filter|performance-monitoring|budget-management|workflow)/],
  // Pages that nobody opened
  ['Quote the title, heading or text from the input and give the better version next to it. Free tools that still exist: PageSpeed Insights, Search Console, Rich Results Test. Google closed its Mobile-Friendly Test, so do not name it. Title up to 60 characters, description up to 155.',
    /(seo|website-grader|landing-page|internal-linking|serp|meta-description|product-page-enhancer|schema|page-copy)/],
  // Products and shops
  ['Use the exact prices and costs given. Bundle price, saving (normal total minus bundle price) and margin (price minus cost) must all agree with each other. New titles keep brand, product, colour, size and material, with no praise words.',
    /(upsell|recommendation-engine|shopify-marketing|pricing|margin|product-feed|shopping-optimizer|inventory|bundle|loyalty|product-description|dynamic-product)/],
  // Scripts
  ['Each row is one shot someone can film with a phone. The spoken words fit the seconds (about 2.5 words a second) and sound spoken. The words on screen add something and do not repeat the voice.',
    /(script|tiktok|reels|youtube-ad|story-ads|ad-creative-generator)/],
  // Explaining
  ['Explain with one concrete example from the reader\'s own day, with numbers worked through to the end. Short sentences. Define a term the first time you use it.',
    /(explain|explanation|study-notes|exam-prep|documentation|code-comments)/],
  // Plans and audiences
  ['Make it specific to this business: name its product, place, price and customer in the plan. Every task has a clear result and fits the time and money given. Leave out generic steps such as "analyze performance" or "engage with followers" unless you say exactly what to look at.',
    /(plan|strategy|roadmap|suite|hub|manager|collaboration|prioritizer|agents|journey|asset|identity|voice-generator|influencer|automator|scaling|testing|ab-test|audience|funnel|advisor|comparison|research|attribution|tracking|conversions-api|conversion-tracker|trends|library|outline|lifetime|efficiency|placement-optimization|image-resizer|data-studio|cloud|backlink|cold-outreach|copy-generator|description|story|refresh|editor|affiliate|tool$|tools$)/],
];

/** One tool only. */
const OWN: Record<string, string> = {
  'budget-performance-analyzer': 'Move only part of the money: 30 to 50 percent of the dearest campaign goes to the cheapest one, in two steps with a week between them. Write the amount once. Never move all of it and never give two amounts.',
  'campaign-performance-predictor': 'The expected case is the calculator line for 30 days. The low case has the conversion rate a third lower, the high case a third higher, with the same clicks. Sales can never be more than clicks times the rate.',
  'campaign-auto-optimizer': 'The From and To columns hold a setting someone can change, in words or numbers: a search term now allowed -> blocked, a budget of $x -> $y, three ads -> two ads. CTR and CPA are results, never settings. With no negatives, the first change is a list of ten negative keywords for this business. Put the expected effect in words, without a made-up number.',
  'bid-optimization-engine': 'The dearer segment gets a lower bid, the cheaper one a higher bid, by 10 to 20 percent. Say why with both costs. For a time of day without a figure write "raise by 10%, check after 2 weeks". Never compare a cost with itself.',
  'creative-optimization-ai': 'The improved ad keeps the offer the user has and adds none: no percentage, no price, no deadline. What changes is the hook, one concrete detail about the product as a [blank] and the picture.',
  'testimonial-generator': 'Only tidy the words of the customer: spelling, order, length. Add no job, feeling, name, product or result the customer did not write, and keep the criticism. The second version is shorter, not a new story.',
  'keyword-intent-detector': 'In the last column name a page type: product page, category page, comparison, how-to article. Never write [your product] there.',
  'rule-based-campaign-manager': '"Costs over $50" means the total cost of the keyword, not the cost per click. Repeat the user\'s limit word for word in the IF column, then add a period and a minimum number of clicks.',
  'loyalty-vip-rewards-designer': 'A reward may cost at most a third of the margin earned to reach it. Show it for each level: spend needed x margin % = margin, reward cost, what is left. If a reward costs more than that, make it smaller.',
  'inventory-based-ad-manager': 'Ads follow the stock. Almost sold out (under 10): pause or lower, because the ad would soon sell nothing. Plenty in stock: push. Slow with enough stock: push with a new ad or a bundle, never pause. The ad you write is for the product with the most stock.',
  // On the home screen: the first tools people open.
  'ad-audit-tool': 'First work out cost per sale = spend / sales for every ad and start each Main problem cell with it, for example "$22.86 per sale". The lowest cost per sale is the winner: call it the winner, priority Low, and its fix is to give it more of the budget. The highest cost per sale is the loser: priority High. The verdict names the winner and the loser with both amounts. A good ad gets no invented problem. The rewritten ads are what shoppers read: they borrow the price, sizes and returns from the winning ad, and never contain cost per sale, clicks, spend, a discount, "limited time" or "save". Example for a shoe shop: Headline "Wide-Fit Trainers, $79", Description "Sizes 5 to 13. Free returns for 60 days."',
  'facebook-ads-manager': 'The Result cell is cost per sale with its sum, for example "$300 / 12 = $25.00". Judge by that. Frequency above 3 means the same people see the ad too often: pause it and come back with a new picture and a new first line. Raise a good budget by at most 20% at a time. "What to check tomorrow" names one number and its limit, for example: cost per sale of Campaign A stays under $30.',
  'instagram-ai-automation': 'Write the five messages this kind of business really gets (price, free slot, place, how long it takes, changing a booking) and a reply to each of at most two short sentences, in the owner\'s own friendly voice, that ends with one question leading to a booking. Put blanks such as [gel manicure price] where a fact is missing. Never confirm a booking or say there are free slots: the owner does that. Write each trigger word with the reply it sends. The weekly routine gives a day, the task and the minutes.',
  'cart-recovery-ads': 'Open with one doubt of the buyer as a short question, without quote marks. Then answer it in two or three short sentences, only with facts the user gave. Do not make up straps, materials, sizes or a fit for everybody: where a fact would help, write a blank such as [size in litres]. The headline is the answer itself. One doubt for each version: size, what happens if it is wrong, is it worth the price. How it should sound, for a jacket, do not copy it: "Between two sizes? Order both. Keep the one that fits and send the other back free within 30 days. The jacket is $90 and it is still in your cart." Headline: "Order two, keep one". Do not write risk-free, hassle-free or "investment".',
  'cold-outreach-email': 'Write like one busy person to another: under 90 words, short paragraphs, no "I hope", "crucial", "efficient" or "struggle". Start with Hi [first name]. First a scene everybody in that trade knows, then one sentence on exactly what happens with the offer, then one yes-or-no question. Claim no result: the user gave none. The subject is 2 to 5 plain words in small letters. The follow-up is one new small thing and one new question. Each version has a different scene. Sign with [Your name]. How it should sound, for car garages, do not copy it: Subject: "the 10 am no-show". "Hi [first name], / When the 10 am car does not turn up, the lift stands empty until noon. / We text every customer the day before and ask for a yes or a no, so you know by evening who is coming. / Did you have an empty lift this week? / [Your name]" Follow-up: "A customer who forgot is often happy to come the next day. Do you call them back yourself?" Every version ends with its own line that starts with Follow-up:',
  'backlink-outreach-email-generator': 'Put the exact address of their page in the first sentence, and later the address of the user\'s website where the link should go. You have not read it: no praise, and never say what is missing. Where the user did not say what the own page explains, leave the question as a blank too, for example "Readers often ask next: [question your page answers]. I explain it here:", and never make up what the page is about. Ask for one link in one place. The subject is 3 to 6 plain words. Each version has a different reason: a question their readers may have, a broken link they may check, something to offer in return. The follow-up makes saying no easy. How it should sound, for a bike page, do not copy it: Subject: "a question about your chain page". "Hi, I am writing about https://bikes.example/chains. Readers who finish it often ask: [question your page answers]. I answer that here: https://my-site.example. Would you add a link under your last step? If it does not fit, no problem." Follow-up: "Did the link idea reach you? A plain no is fine too." Every version ends with its own line that starts with Follow-up:',
  'ad-copy-analyzer': 'Words that say who sees the ad or where ("for women 30-45 on the Facebook feed") are targeting, not ad text: do not score them or praise them. Free returns lower the risk; they are not proof. Proof is a review, a number or a test: if there is none, give Proof 1 and say what to add. Every reason quotes words from the ad. Do not ask for urgency. The improved ad has **Primary text:**, **Headline:** and **Button:**, keeps the facts given and puts [what makes them last] where a fact is missing.',
  'ad-testing-tools': 'Write the whole ad for control and variant, not only the changed words. Stop rule: at least 100 clicks for each version or 14 days. With a small budget say that sign-ups will be too few to judge and that clicks decide.',
  'ad-set-storyline': 'The dates in the input are the changes. Put each number with the date it belongs to, and do not say how a change turned out when the user gave no number after it.',
  'ad-position-tool': 'Use one row per position. Never add up CPC or CPA. Say what each position costs per result compared with the other, in percent.',
  'ad-copy-insights': 'Rank by cost per sale (spend / sales), shown for every ad. The best angle is the one with the lowest cost per sale, not the one with the most sales.',
  'ads-rotation-agent': 'The ad with the lowest cost per sale runs all four weeks. The dearest ad is replaced in week 1 by a new ad that you write in full: headline up to 30 characters, description up to 90. Only an ad in the middle may rest.',
  'advanced-ad-analyzer': 'Work out cost per click, conversion rate (sales / clicks) and cost per sale first. CTR above 2% and conversion above 3% are good: say so, and look for the leak elsewhere.',
  'ai-campaign-manager': 'CPA and lead price are inside numbers: never put them in an ad. At the current CPA the leads cost leads times CPA; say that the target cuts spend only if the conversion rate goes up.',
  'ai-paid-social-manager': 'Give no product facts such as grams of protein that the user did not state. Ads, budget and tasks must fit one person.',
  'article-summarizer': 'Use only the text given. Today\'s date is not part of it.',
  'attribution-window-optimizer': 'Meta allows at most 7-day click and 1-day view: recommend 7-day click there and say that later sales will be missing. Google Ads allows a click window of 1 to 90 days: recommend 30 days for a two-week decision. The on/off test switches the ads off in one area and compares sales.',
  'audience-optimization-tool': 'Google Ads has no lookalike audiences. Use in-market, custom segments, customer match and remarketing lists.',
  'brand-voice-generator': 'If no sample text was pasted, say so in one line and base the voice on the business described.',
  'budget-management': 'Pace: spent / days gone = spend per day; times 30 = month at this pace. New total per day = (budget - spent) / days left, split over the campaigns so that it adds up.',
  'budget-manager': 'Pace: budget / 30 x day = expected by now; spent / day x 30 = month at this pace. Daily budget for the rest = (monthly budget - spent) / (30 - day). What is left = monthly budget - spent. Name the column "Rest of month": its rows add up to exactly what is left, and a campaign with few leads gets the least. No row for a campaign that the user does not have.',
  'campaign-scaling-assistant': 'Raise the budget by about 20% a week from today\'s amount until the wanted amount is reached; multiply the week before by 1.2 and show it. Expect CPA to rise a little. Stop at a CPA 20% above today\'s.',
  'competitor-analysis-tool': 'Write "Given" before facts from the input and "Guess" before everything else.',
  'creative-fatigue-predictor': 'Drop per week = (first CTR - last CTR) / number of weeks between them. Weeks until half = (last CTR - half of the first CTR) / drop per week. Show both sums. Never add up the CTRs.',
  'customer-acquisition-cost-optimizer': 'The target is a limit, not a channel: leave it out of the table. Average = total spend / total new customers. If no lifetime value was given, say that it is needed and do not assume one.',
  'customer-winback-flow-creator': 'The flow starts on the day the user names, for example 90 days without an order: emails on day 90, 97 and 110. The only offer is the one the user can make.',
  'data-studio-reporting': 'The tool is called Looker Studio now. Use the metric names of GA4 and Google Ads.',
  'dayparting-optimizer': 'Put days with the same hours in one row, for example Monday to Friday. Clicks without sales mean a lower bid, never a higher one. Hours with the most calls get a higher bid (+15 to +25 percent). Open hours without a peak stay at 0. Hours with clicks and no sales go down (-30 to -50 percent). Closed hours are off when the goal is calls. Every hour of the week is in the table once.',
  'dynamic-pricing-optimizer': 'Profit now = margin x units. Units needed at a new price = profit now / new margin, rounded up. Recommend the price that needs the smallest believable change, and say what makes you unsure.',
  'ecommerce-ab-test-planner': 'To see a change from 2% to 2.5% you need about 14,000 visitors for each version; smaller changes need more. Divide by the visits given to get the months, and if that is over 2 months tell the user not to run this test and to measure add-to-cart instead.',
  'ecommerce-kpi-dashboard': 'Repeat rate = repeat buyers / orders. Usual online shops: conversion 1-3%, ROAS 3 or more.',
  'engagement-calculator': 'Rate = (likes + comments) / followers. Say plainly that the topic of the best post was not given and ask the user to look at it.',
  'faq-schema-writer': 'Add one honest line: Google shows FAQ results for few sites now, but the code still helps machines read the page.',
  'faq-generator': 'Ask only what a customer would ask. Never ask about today\'s date or year.',
  'free-tool-comparisons': 'You know these tools only from general knowledge: say so, write "check" where you are not sure, and pick one that fits the job the user named as most important.',
  'google-ads-budget-calculator': 'Budget = leads x CPA. Low, middle and high case use three different CPAs, labelled as assumptions. Compare the CPA with what one job is worth. Ignore a conversion target that the user did not name. The budget is leads x cost per lead, never leads x the value of a job. Without a cost per lead, show three cases with an assumed cost per lead for this trade and call it assumed. Use the job value only to show how much one won job pays back.',
  'google-ads-editor-alternative': 'You do not have the ads, IDs or bids, so never make up rows. Give the exact steps in Google Ads Editor: select the ads, Replace text, find and replace words; then select the keywords and raise bids by the percent asked. Give a table only for rows the user pasted.',
  'google-analytics-grader': 'GA4 calls them key events now: Admin > Key events. Two tags on one page count everything twice: that is the first thing to fix.',
  'google-trends-tool': 'Summer and winter are for the northern hemisphere: say so. Start ads four weeks before the peak.',
  'gross-margin-analyzer': 'Shipping the seller pays is a cost. Profit = price - cost - shipping. Margin = profit / price. Price for a target margin = (cost + shipping) / (1 - target). If no target was given, show it for 50%. No total row.',
  'image-resizer': 'For Stories and Reels keep text out of the top 250 and the bottom 340 pixels. A square picture fits the 1080 width, with a plain or blurred background above and below; text at the bottom of the square stays visible that way.',
  'instagram-influencer-finder': 'For products for teens say that creators and ads must follow the rules for under-18s and that parents buy.',
  'instagram-management-tools': 'The tracking table has empty cells for the user to fill in. Split the hours between the accounts.',
  'instagram-story-ads-manager': 'One row per screen. Instagram uses a link sticker; swipe up no longer exists. Put call to action and audience under the table.',
  'instagram-reels-optimizer': 'If the video starts with a logo, take it out: the new first two seconds show the most interesting moment.',
  'internal-linking-suggestions': 'You know only the addresses given. Never invent a page address: if the page to link to was not given, write "page about ..." and say that it must exist first.',
  'lead-magnet-creator': 'The reader is the lead, not the user. Never state tax, legal or health dates and limits as facts: write [check the date] next to each.',
  'market-research-summary': 'Shares = people / total asked. Say that a small number of people gives a hint, not proof.',
  'marketing-budget-planner': 'The test money is part of the total, inside the table. The rule after 30 days uses a number the user can read in the ad account.',
  'marketing-efficiency-software': 'Dollars and hours are never added together. Saved = the cost of tools cut plus, separately, hours cut. Cutting every tool is not an answer: say what to keep. Three groups: money, hours on reports, hours on posts. Never cut everything and never count time as saved when the work still has to be done. Say what gets shorter, from how many hours to how many, and add up only those differences.',
  'marketing-efficiency-ratio-tracker': 'MER = total sales / ad spend. Extra sales / extra spend shows what the last dollars brought in. If no target was given, show the spend limit for the better month\'s MER.',
  'marketing-kpi-dashboard': 'Work out every step: enquiries / visits and bookings / enquiries. Visits needed = goal / (bookings / visits). Give every row a target that leads to the goal.',
  'marketing-team-collaboration': 'Call people Person 1, Person 2 and so on unless names were given. One person owns each thing, and the tasks answer the problems named.',
  'meta-ad-cost-calculator': 'Cost per click = CPM / (1000 x CTR). Use one monthly budget in all cases; clicks = budget / cost per click. One table with the rows low, middle and high.',
  'meta-ad-launcher': 'If no number was named, give three ads. Health and beauty: no before-and-after pictures, Meta refuses them.',
  'meta-ads-dashboard': 'Email reaches only people already on the list, so more money cannot go there: compare the paid channels. The next dollar goes where a sale costs least and there is room to grow. Platforms count the same sale twice, so compare with the shop total. ROAS needs revenue. When only the number of sales is given, leave ROAS out and say "needs revenue". When the platforms claim more or fewer sales than the shop has, trust the shop total and show the gap as a number.',
  'meta-attribution-tool': 'The shop\'s number is the real one. Too many claimed = platform sales - shop sales. Retargeting mostly reaches people who would have bought anyway. Never add the three numbers together.',
  'meta-audience-launcher': 'Meta audiences for cold traffic are large: 1 to 10 million people in a big country. Visitors and buyers are small and need no size.',
  'meta-automated-reporting': 'Cost per sale = spend / sales; when it goes down that is good. If no ad was named, write that the best ad was not given.',
  'meta-cloud-tracking': 'The thing to set up is the Meta Conversions API, sent from the server. If the platform is not named, give one line each for Shopify, WooCommerce and other sites.',
  'meta-conversions-api': 'The easiest way is the official Meta plugin or app of the shop platform; no developer app is needed. The same event_id goes with the browser event and the server event, and Meta then counts them once.',
  'meta-conversion-tracker': 'On Shopify use the Facebook & Instagram app by Meta: it sends purchases by itself. The standard events are Purchase and Lead or Subscribe. Never send an email address as plain text.',
  'meta-creative-insights': 'Work out cost per sale and sales per day for each ad. Wear comes from the days it has run.',
  'meta-custom-audiences': 'Shorter window, warmer people: last 7 days first, and each longer window excludes the shorter one and the buyers.',
  'meta-full-automation-suite': 'Daily bid changes restart the learning phase: say so, and let Meta bid with a cost goal instead.',
  'meta-hidden-insights': 'Share of spend = spend / total spend in percent. Share of sales = sales / total sales in percent. Cost per sale = spend / sales. The winner has a larger share of sales than of spend: that is where money goes.',
  'meta-campaign-analyzer': 'Spend that brought sales is not wasted. Break-even ROAS depends on the margin, so name it as an open point. Frequency above 5 in retargeting means the group is used up: widen it, do not raise the budget.',
  'meta-smart-filter': 'If the user did not say how much "a lot" is, use twice the target CPA. Without pasted rows, leave the matching rows out.',
  'multi-channel-attribution': 'Only the model the user gave numbers for can be filled in. For the others write "needs the full path of each sale". Never split sales evenly as if that were first click.',
  'negative-keywords-tool': 'Work for the business in the first answer. Give singular words; phrase match for two words or more.',
  'optimization-software-suite': 'Usual values: site 2-3%, email opens 20-40%. Do not promise a percentage for any fix. The first week is for one fix only.',
  'performance-auto-alerts': 'The warning starts outside the normal range the user gave, the serious limit about 30% beyond it.',
  'performance-forecasting': 'Name the months after the last month given. Work out sales per $1,000 for each month; if it falls, say that extra money brings less. The table forecasts sales, with the spend assumed next to it.',
  'performance-max-campaign-manager': 'One asset group per collection or theme the user named, and 10 headlines for the first group.',
  'performance-max': 'Every headline has up to 30 characters: shorten them. 5 headlines per asset group are enough.',
  'ppc-budget-tool': 'The cases are numbers of bookings, not clicks: careful = goal x 0.7, expected = goal, bold = goal x 1.3, rounded. Budget = bookings x CPA. Return = bookings x value - budget.',
  'post-scheduler': 'Use only platforms that fit the business or that the user named. Call the times "a first guess to test".',
  'ppc-bidding-tools': 'Sales from the last days are not counted yet, so the real CPA looks too high: judge only weeks older than the delay. Move the target in steps of 10% from the real CPA down to the goal.',
  'ppc-bid-management-tools': 'Start with a target near today\'s CPA and go down about 10% every two weeks; the goal on day one would stop the ads.',
  'ppc-performance-monitoring-tools': 'Limits in percent against the average of the last 7 days, so that they fit every client.',
  'predictive-inventory-manager': 'Days left = stock / sold per day. Reorder point = sold per day x (delivery days + 5 safety days). Amount = sold per day x 30, labelled as one month of stock. Days until ordering = (stock - reorder point) / sold per day.',
  'product-launch-email-sequence': 'The offer ends when the user says: for "first 3 days" the last call goes out on day 3. Teaser and story come in the two weeks before the opening.',
  'product-performance-tracker': 'Revenue = sales x price. Many views and few sales is the hidden chance; say what one extra percent would bring in.',
  'real-time-meta-optimizer': 'CPA = spend / sales. If it is above target, never raise the budget. Frequency above 3 means the same people have seen it too often: new picture or wider audience.',
  'replenishment-reminder-engine': 'Send day = days the product lasts - delivery days - 4, counted from the day it arrives. Three messages: first, reminder, last day.',
  'roas-prediction-platform': 'Clicks = spend / CPC. Orders = clicks x rate. Revenue = orders x order value. ROAS = revenue / spend. If no margin was given, say break-even ROAS = 1 / margin and give 50% as an example.',
  'roi-calculator': 'Gross profit = sales x margin. Profit = gross profit - costs. ROI = profit / costs in percent. Break-even sales = costs / margin. Do it twice: with ads only, and with ads plus the other costs. Say plainly if money is lost.',
  'schema-generator': 'If the details are missing, list what is needed and give the code with blanks in [brackets]. No price, stock or date that was not given.',
  'scientific-ad-testing': 'CTR = clicks / views. Difference = (B - A) / A in percent. Name the method: two-proportion z-test, 95%. A gap of 40 clicks on 5,000 views each is clear; a gap of one sale is chance. Say for which number the data is enough and for which not.',
  'seo-title-generator': 'No year and no "proven" or "ultimate". Use the style the user chose.',
  'shopify-app-stack-advisor': 'Keep one review app, remove the other. A speed app rarely helps: removing apps and large pictures does.',
  'shopify-store-audit': 'The checklist is what to tap and look at on the phone, step by step, not the fixes again.',
  'shopify-theme-conversion-optimizer': 'In Dawn the button is .product-form__submit, the styles are in assets/base.css and the page is sections/main-product.liquid. Theme editor first: a sticky button needs code, the button label and the block order do not. Shopify has no product.reviews: reviews come from an app.',
  'shopify-upsell-strategy-generator': 'New order value = average order + what the offer adds. Saving = normal prices added up - offer price. The offer should lift the order just above the average. New order value = the average order + the price of the added item, or the bundle price if the bundle replaces the order. Show that sum for each offer. No two offers have the same result by accident.',
  'social-hashtag-generator': 'No tables: each group is one line of tags to copy. Then give three ready sets of 8 to 10 tags, each in one line.',
  'social-analytics-dashboard': 'Engagement rate = likes / followers, views / followers for video. Small account with many views means it is growing: say so. Write a trend only when two dates are given, otherwise "needs last month\'s number". Compare channels by likes or views per follower and show the sum.',
  'tiktok-ecommerce-ad-creator': 'The film is made by the owner or a customer with a phone, not by a professional.',
  'unified-analytics-platform': 'Email orders are part of the shop\'s orders: never add them. Conversion = shop orders / visits. Cost per order = ad spend / shop orders. ROAS = shop sales / ad spend.',
  'visual-performance-optimizer': 'Do not call it cluttered or judge the logo size: the picture was not seen. Text size in percent of the picture height, not in pt.',
  'youtube-description-generator': 'The chapter times fit the length of the video, and the last chapter starts before the end.',
  'academic-writer': 'Write no "studies show" or "surveys say": make the argument and put [source needed] behind each claim that needs one.',
  'affiliate-marketing-copy': 'The limit you name must follow from the input, or write [one thing you did not like].',
  'hashtag-generator': 'Tags in one line that can be copied. One line under it: popularity was not checked.',
  'dki-tool': 'Count the letters of each keyword inside the whole headline. If it has more than 30, Google shows the default text: say which ones do.',
  'ad-intelligence-software': 'Use only what the pasted ads say. If an ad has no button or audience, write "not shown". Each of the three angles uses a real advantage of the user that no rival names.',
  'brand-safety-monitor': 'Say what each risk means for this brand\'s own buyers, and give the sentence the user can send to the creator or publisher.',
  'intelligent-automation-platform': 'Name the trigger and the action in the words of Zapier or Make. Give time saved only if the user gave times. Say that new leads should get the first email within minutes.',
};

export function guideFor(slug: string): string[] {
  const lines = GROUPS.filter(([, re]) => re.test(slug)).map(([text]) => text);
  // The last group is general advice: only for tools without a closer match.
  const general = GROUPS[GROUPS.length - 1][0];
  const close = lines.filter((l) => l !== general);
  const own = OWN[slug];
  return [...(own ? [own] : []), ...(close.length ? close.slice(0, 3) : lines)];
}

export const ownGuides = Object.keys(OWN);

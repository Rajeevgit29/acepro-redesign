export const firm = {
  legal: 'Acepro Advisors Private Limited',
  sebi: 'INP000004854',
  email: 'support@acepro.in',
  investorEmail: 'investor@acepro.in',
  login: 'https://www.orbisonline.in',
};

export const offices = [
  { city: 'Mumbai', note: 'Registered office', lines: ['401, 4th Floor, Manek Plaza', '167 Vidyanagari Marg, Kalina', 'Santacruz (East)', 'Mumbai\u00a0400098'], phones: [['022-26528671', '+912226528671'], ['022-26528672', '+912226528672']], fax: '022-26528673', map: 'https://www.google.com/maps/search/?api=1&query=Manek+Plaza+167+Vidyanagari+Marg+Kalina+Santacruz+East+Mumbai+400098' },
  { city: 'New Delhi', note: '', lines: ['411, Pratap Bhawan', '5 Bahadurshah Zafar Marg', 'New\u00a0Delhi\u00a0110002'], phones: [['011-23739426', '+911123739426'], ['011-23739427', '+911123739427']], fax: '011-23739424', map: 'https://www.google.com/maps/search/?api=1&query=Pratap+Bhawan+Bahadurshah+Zafar+Marg+New+Delhi+110002' },
];

// Limits and benchmarks follow the Disclosure Document (21 August 2025) where it
// differs from the old website. A bar is [label, highest share in %, text override].
const pms = [
  { slug: 'large-cap', name: 'Large Cap', line: 'Mainly large, established companies.',
    objective: 'To grow your capital over time by investing in listed shares.',
    approach: ['The portfolio is mainly in shares of large companies, often called blue chips, with some room for mid and small companies.', 'We look for a good financial record, or a clear reason to expect one to improve. The strategy is built for investors with a longer horizon.'],
    holds: 'Up to 50 stocks, across sectors', bars: [['Any one stock', 20], ['Any one sector', 100, 'No limit']],
    benchmark: 'Nifty 50 TRI', horizon: '3 to 4 years', risk: 'Low to moderate', award: true },
  { slug: 'galaxy', name: 'Galaxy', line: 'Around 20 stocks, large, mid and small.',
    objective: 'To grow your capital over time by investing in listed shares.',
    approach: ['A concentrated portfolio drawn from every sector and company size. The number of stocks can move above or below 20 as opportunities and market conditions change.', 'Sectors are chosen on expected growth and valuation, and rotate as those change.'],
    holds: 'Around 20 stocks, across company sizes', bars: [['Large cap', 50], ['Mid cap', 50], ['Small cap', 60]],
    benchmark: 'Nifty 50 TRI', horizon: '4 to 5 years', risk: 'Moderate to high' },
  { slug: 'midcap-small-cap', name: 'Midcap and Small Cap', line: 'Growing companies at reasonable prices.',
    objective: 'To invest mostly in mid cap and small cap shares.',
    approach: ['We buy mid-sized and smaller companies when the price is reasonable against our own estimate of fair value.', 'It is designed for investors who actively want a high growth approach. Sectors rotate with fundamentals and valuation.'],
    holds: 'Mid cap and small cap stocks, across sectors', bars: [['Any one stock', 20], ['Any one sector', 40]],
    benchmark: 'BSE 400 MidSmallCap', horizon: 'More than 3 years', risk: null },
  { slug: 'emerging-businesses', name: 'Emerging Businesses', line: 'Young companies, including SME listings.',
    objective: 'To grow your capital across market cycles with a concentrated set of emerging businesses.',
    approach: ['The portfolio invests in emerging companies on the SME exchange and the main board, including IPOs, when valuations are reasonable.', 'It holds few stocks by design, so each one matters more.'],
    holds: 'Up to 15 stocks', bars: [['Emerging businesses', 100], ['Any one stock', 25]],
    benchmark: 'S&P BSE SmallCap', horizon: '4 to 5 years', risk: 'Moderate to high' },
  { slug: 'wealth-builder', name: 'Wealth Builder', line: 'Six to ten steady, low-debt companies.',
    objective: 'To grow your capital across market cycles with growing, fundamentally strong and reliable businesses.',
    approach: ['We pick from companies that do not depend on the economic cycle, carry little or no debt, and have grown volumes steadily.', 'We also look for shares that have fallen less in weak markets and recovered faster.'],
    holds: '6 to 10 stocks, spread across sectors', bars: [['Nifty 500 companies', 100], ['Any one stock', 100, 'No limit']],
    benchmark: 'Nifty 500', horizon: '4 to 5 years', risk: 'Moderate to high' },
  { slug: 'c3b', name: 'C3B Consumption', line: 'Companies that sell to Indian households.',
    objective: 'To grow your capital over time through companies tied to consumption.',
    approach: ['The portfolio invests in businesses that serve everyday spending: consumer goods, food, personal products, appliances, furniture, fittings and similar.', 'We look for a good financial record, or a clear reason to expect one to improve.'],
    holds: 'Up to 20 stocks, across company sizes', bars: [['Any one stock', 10], ['Any one sector', 100, 'No limit']],
    benchmark: 'BSE FMCG, BSE CD, Nifty FMCG and Nifty Consumption', horizon: '4 to 5 years', risk: 'Moderate to high' },
];

const fof = [
  { slug: 'core-equity', name: 'Core Equity', line: 'Led by large company funds.',
    objective: 'To earn returns mostly from mutual funds, with less volatility than holding only shares.',
    approach: ['The fund manager decides how much goes to each mutual fund, based on their outlook.', 'Of the three equity strategies, it can hold the most in large company funds. It suits investors with a longer horizon.'],
    holds: 'Equity mutual funds', bars: [['Large cap funds', 100], ['Mid cap funds', 50], ['Small cap funds', 50]],
    benchmark: 'Nifty 50 TRI', horizon: 'More than 3 years', risk: null },
  { slug: 'dynamic-equity', name: 'Dynamic Equity', line: 'Led by mid-sized company funds.',
    objective: 'To earn stable, good returns over the medium to long term from high-quality equity funds.',
    approach: ['The mix leans towards mid cap funds, with large cap and small cap funds alongside.', 'Weights follow the fund manager’s outlook. It suits investors building wealth over the long term.'],
    holds: 'Equity mutual funds', bars: [['Large cap funds', 50], ['Mid cap funds', 100], ['Small cap funds', 25]],
    benchmark: 'S&P BSE 500', horizon: 'More than 3 years', risk: null },
  { slug: 'high-growth-equity', name: 'High Growth Equity', line: 'Led by smaller company funds.',
    objective: 'To grow your capital over the long term with a spread of equity funds across company sizes.',
    approach: ['A blend of growth and value investing that looks for opportunities across sectors and market cycles, while watching risk and liquidity.', 'It can hold the most in small and micro cap funds, so expect the largest swings.'],
    holds: 'Equity mutual funds', bars: [['Mid cap funds', 50], ['Small and micro cap funds', 100]],
    benchmark: 'S&P BSE 500', horizon: 'More than 3 years', risk: null },
  { slug: 'short-term-debt', name: 'Short Term Debt', line: 'For cash you may need this year.',
    objective: 'To protect capital and keep money easy to reach, with moderate risk.',
    approach: ['The portfolio holds overnight and liquid funds, with an average duration of 3 to 6 months.', 'It suits surplus cash that you may need soon.'],
    holds: 'Debt mutual funds', bars: [['Overnight funds', 100], ['Liquid funds', 100]],
    benchmark: 'CRISIL Composite Bond Fund', horizon: 'Up to 6 months', risk: 'Moderate' },
  { slug: 'medium-term-debt', name: 'Medium Term Debt', line: 'For steadier income over a few years.',
    objective: 'To earn regular income and stable returns over the medium term, balanced with protecting capital.',
    approach: ['The portfolio is spread across short and medium duration debt funds, with an average duration of 1 to 3 years.', 'It suits investors who want stable income with less volatility than shares.'],
    holds: 'Debt mutual funds', bars: [['Short and low duration funds', 100], ['Liquid funds', 50]],
    benchmark: 'CRISIL Composite Bond Fund', horizon: '1 to 3 years', risk: 'Relatively low' },
  { slug: 'long-term-debt', name: 'Long Term Debt', line: 'For money that can wait.',
    objective: 'To earn steady income and preserve capital over the long term.',
    approach: ['The portfolio holds long duration debt funds and gilt funds, with an average duration of more than 3 years.', 'It can gain when interest rates fall, and lose value when they rise.'],
    holds: 'Debt mutual funds', bars: [['Long term and gilt funds', 100], ['Short duration funds', 50], ['Liquid funds', 50]],
    benchmark: 'CRISIL Composite Bond Fund', horizon: 'More than 3 years', risk: 'Low to moderate' },
];

export const products = [
  { slug: 'portfolio-management-services', name: 'Portfolio Management Services', short: 'PMS', photo: 'cables', line: 'Shares held in your own name, chosen by us.', strategies: pms },
  { slug: 'fund-of-funds', name: 'Fund of Funds', short: 'FOF', photo: 'coastal-road', line: 'Many mutual funds, run as one portfolio.', strategies: fof },
  { slug: 'alternative-investment-fund', name: 'Alternative Investment Fund', short: 'AIF', photo: 'skyline-ember', line: 'A pooled fund for growing SMEs.', strategies: [] },
];

export const people = [
  { id: 'deepak-sharma', name: 'Deepak Sharma', role: 'Founder', quals: 'B.Com (Hons), CWA', bio: ['Founder and Group Managing Director of Sarthi Group. He has worked for and led businesses at IL&FS and the Tata group, with almost 30 years in financial services.', 'His experience covers capital markets, corporate finance, investment banking, private equity, business modelling and investment management. In his last role he was Chief Operating Officer of IL&FS Investsmart, and Principal Officer of its portfolio management service.', 'He has been recognised for his professional work by CNBC, BSE and Rotary, among others, and has sat on capital markets and SME panels for professional bodies, chambers and business associations.'] },
  { id: 'sachin-shridhar', name: 'Sachin Shridhar', role: 'Director', quals: 'BA Economics (Hons), MBA, LLB', bio: ['Studied at St Stephen’s College, FMS and Delhi University, then served 15 years as an IPS officer in senior positions in Kolkata and Delhi.', 'He took voluntary retirement to start one of India’s earliest cyber security companies. Since then he has set up, invested in and mentored companies in hospitality, real estate technology and electric mobility.', 'He has studied and invested in Indian markets since 1983, with a special interest in option writing and in finding gaps between price and value. His articles have appeared in the Indian Express, Financial Chronicle, Outlook and Dainik Jagran.'] },
  { id: 'vineet-sharma', name: 'Vineet Sharma', role: 'Director', quals: 'B.Tech, PGDM (IIM Bangalore), LLB', bio: ['Holds a marine engineering degree from Tolani Maritime Institute, a postgraduate diploma in management from IIM Bangalore with a focus on finance, and a law degree.', 'He has worked across capital markets, corporate finance and strategic planning with Procter & Gamble, Mitsui OSK Lines and Solstad Shipping, including assignments in the United States and the Middle East.', 'He helps structure equity and debt transactions and manages relationships with investors.'] },
  { id: 'rajesh-kumar', name: 'Rajesh Kumar', role: 'Principal Officer', quals: 'B.Com (Hons), CFA (Domestic)', bio: ['Over 9 years in capital markets, investment banking, business valuation and financial modelling.', 'Before AcePro he worked as a research analyst in portfolio management, with Kotak Securities, Kredent Capital and Majortrend Capital.'] },
];

export const docs = [
  ['Disclosure Document', '21 August 2025', '/docs/disclosure-document-2025-08-21.pdf'],
  ['Investor Charter', 'Your rights and our duties', '/docs/investor-charter.pdf'],
  ['Investor complaints data', 'November 2026', '/docs/investor-complaints-2026-11.pdf'],
  ['Fund of Funds presentation', 'July 2026', '/docs/fund-of-funds-presentation.pdf'],
];

export const footNav = [
  ['About', [['About us', '/about-us'], ['Founder', '/founder'], ['Advisory board', '/advisory-board'], ['Awards and accolades', '/awards-accolades'], ['Contact us', '/contact-us']]],
  ['Products', [['Portfolio Management Services', '/portfolio-management-services'], ['Fund of Funds', '/fund-of-funds'], ['Alternative Investment Fund', '/alternative-investment-fund']]],
  ['Investors', [['Investor’s corner', '/investors-corner'], ['Market review', '/market-review'], ['FAQs', '/faqs'], ['Grievance redressal', '/grievance-redressal'], ['Privacy policy', '/privacy-policy']]],
];

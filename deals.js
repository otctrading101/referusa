/* ReferUSA deals
 *
 * To add a new deal, copy an object into the array below.
 * To publish a pending deal: set status to "live" and put the affiliate URL in url.
 * Leave url as null and status as "coming_soon" until the program is approved.
 * Set investment to true for gold, IRA, or other investment offers (adds a short disclaimer).
 */
window.REFERUSA_DEALS = [
  {
    id: "tradingview",
    name: "TradingView",
    category: "Charting",
    offer: "Up to $15 off your next plan",
    blurb: "Charting and market tools used by traders. New users who sign up through this link can get up to $15 off their next plan.",
    url: "https://www.tradingview.com/black-friday/?utm_source=partner_link&aff_id=1176393",
    status: "live",
    investment: false
  },
  {
    id: "goldco",
    name: "Goldco",
    category: "Gold IRA",
    offer: null,
    blurb: "A precious-metals IRA company. The affiliate link will be posted here once the program is approved.",
    url: null,
    status: "coming_soon",
    investment: true
  },
  {
    id: "trendspider",
    name: "TrendSpider",
    category: "Charting",
    offer: null,
    blurb: "Automated technical analysis and charting software for traders. Link coming once the affiliate account is approved.",
    url: null,
    status: "coming_soon",
    investment: false
  },
  {
    id: "seeking-alpha",
    name: "Seeking Alpha",
    category: "Research",
    offer: null,
    blurb: "Investment research and market analysis. Link coming once the affiliate account is approved.",
    url: null,
    status: "coming_soon",
    investment: true
  },
  {
    id: "optionstrat",
    name: "OptionStrat",
    category: "Options tools",
    offer: null,
    blurb: "Options strategy and risk visualization tools. Link coming once the affiliate account is approved.",
    url: null,
    status: "coming_soon",
    investment: false
  },
  {
    id: "nordvpn",
    name: "NordVPN",
    category: "VPN",
    offer: null,
    blurb: "Private internet access and online privacy tools. Link coming once the affiliate account is approved.",
    url: null,
    status: "coming_soon",
    investment: false
  },
  {
    id: "birch-gold",
    name: "Birch Gold Group",
    category: "Gold & silver IRA",
    offer: null,
    blurb: "A gold and silver IRA company. The affiliate link will be posted here once the program is approved.",
    url: null,
    status: "coming_soon",
    investment: true
  }
];

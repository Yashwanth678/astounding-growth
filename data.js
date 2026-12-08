/* SAMPLE DATA for the public showcase. All companies, prices and articles below are fictional. */
window.SITE_DATA = {
  "version": 1,
  "investors": [
    {
      "id": "inv1",
      "name": "Warren Buffett",
      "role": "Value investor",
      "photo": "assets/Warren_Buffett.jpeg",
      "quote": "Be fearful when others are greedy, and greedy when others are fearful.",
      "why": "I try to stay calm when the crowd isn't. Great prices usually show up when the news feels worst."
    },
    {
      "id": "inv2",
      "name": "Charlie Munger",
      "role": "Investor and thinker",
      "photo": "assets/Charlie_Munger.jpeg",
      "quote": "The big money is not in the buying and selling, but in the waiting.",
      "why": "Patience is the most underrated skill. I'd rather own a few great businesses for years than trade daily."
    },
    {
      "id": "inv3",
      "name": "Benjamin Graham",
      "role": "Father of value investing",
      "photo": "assets/Benjamin_Graham.jpeg",
      "quote": "In the short run, the market is a voting machine, but in the long run it is a weighing machine.",
      "why": "Prices swing with mood, but business value grows with earnings. I focus on what a company is really worth."
    }
  ],
  "calls": [
    {
      "id": "c1",
      "isDemo": true,
      "category": "short",
      "name": "Sample Steel Ltd",
      "symbol": "SAMPLESTL",
      "currency": "₹",
      "price": "412",
      "target": "470",
      "stopLoss": "385",
      "status": "Active",
      "createdAt": "2026-12-05T10:30:00",
      "fundamentals": {
        "pe": "11.2", "pb": "1.6", "marketCap": "₹28,000 Cr", "de": "0.5",
        "profitGrowth": "18%", "salesGrowth": "9%", "divYield": "1.8%", "return1y": "22%"
      },
      "opinion": "This is sample text showing how a short-term idea looks.\nThe stock is bouncing off a support level, and demand for the sector is improving. The stop-loss limits the downside if the view is wrong."
    },
    {
      "id": "c2",
      "isDemo": true,
      "category": "short",
      "name": "Demo Pharma Ltd",
      "symbol": "DEMOPHARMA",
      "currency": "₹",
      "price": "865",
      "target": "940",
      "stopLoss": "820",
      "status": "Target hit",
      "createdAt": "2026-11-12T09:45:00",
      "fundamentals": {
        "pe": "24.5", "pb": "4.1", "marketCap": "₹41,500 Cr", "de": "0.1",
        "profitGrowth": "14%", "salesGrowth": "11%", "divYield": "0.9%", "return1y": "31%"
      },
      "opinion": "Sample text. This idea reached its target after a strong quarterly result. It stays in the history so visitors can see past calls."
    },
    {
      "id": "c3",
      "isDemo": true,
      "category": "short",
      "name": "Example Textiles Ltd",
      "symbol": "EXTEXTILE",
      "currency": "₹",
      "price": "238",
      "target": "275",
      "stopLoss": "220",
      "status": "Stopped out",
      "createdAt": "2026-10-20T11:15:00",
      "fundamentals": {
        "pe": "15.8", "pb": "2.2", "marketCap": "₹6,200 Cr", "de": "0.9",
        "profitGrowth": "-4%", "salesGrowth": "3%", "divYield": "1.1%", "return1y": "-6%"
      },
      "opinion": "Sample text. Not every call works. This one hit its stop-loss when export orders weakened, and the loss was kept small on purpose."
    },
    {
      "id": "c4",
      "isDemo": true,
      "category": "long",
      "name": "Sample Consumer Co",
      "symbol": "SAMPLECONS",
      "currency": "₹",
      "price": "2,340",
      "target": "3,300",
      "stopLoss": "",
      "status": "Active",
      "createdAt": "2026-12-01T08:00:00",
      "fundamentals": {
        "pe": "46.0", "pb": "11.5", "marketCap": "₹1,10,000 Cr", "de": "0.0",
        "profitGrowth": "16%", "salesGrowth": "13%", "divYield": "1.4%", "return1y": "19%"
      },
      "opinion": "This is sample text showing how a long-term idea looks.\nStrong brand, no debt and steady growth. I would hold this for several years and let compounding do the work."
    },
    {
      "id": "c5",
      "isDemo": true,
      "category": "long",
      "name": "Demo Bank Ltd",
      "symbol": "DEMOBANK",
      "currency": "₹",
      "price": "1,180",
      "target": "1,600",
      "stopLoss": "",
      "status": "Active",
      "createdAt": "2026-11-18T12:00:00",
      "fundamentals": {
        "pe": "16.3", "pb": "2.4", "marketCap": "₹2,05,000 Cr", "de": "-",
        "profitGrowth": "20%", "salesGrowth": "17%", "divYield": "1.0%", "return1y": "12%"
      },
      "opinion": "Sample text. A well-run lender with clean asset quality and a growing deposit base. Banks have a different debt structure, so Debt/Equity is not meaningful here."
    },
    {
      "id": "c6",
      "isDemo": true,
      "category": "long",
      "name": "Example Infra Ltd",
      "symbol": "EXINFRA",
      "currency": "₹",
      "price": "590",
      "target": "820",
      "stopLoss": "",
      "status": "Closed",
      "createdAt": "2026-08-10T10:00:00",
      "fundamentals": {
        "pe": "19.7", "pb": "2.9", "marketCap": "₹15,300 Cr", "de": "0.7",
        "profitGrowth": "10%", "salesGrowth": "15%", "divYield": "0.6%", "return1y": "27%"
      },
      "opinion": "Sample text. This idea was closed after the price rose faster than the business, so the margin of safety was gone."
    },
    {
      "id": "c7",
      "isDemo": true,
      "category": "us",
      "name": "Sample Tech Inc",
      "symbol": "SMPL",
      "currency": "$",
      "price": "186.40",
      "target": "230",
      "stopLoss": "165",
      "status": "Active",
      "createdAt": "2026-12-03T14:20:00",
      "fundamentals": {
        "pe": "28.4", "pb": "8.2", "marketCap": "$1.4T", "de": "0.4",
        "profitGrowth": "21%", "salesGrowth": "14%", "divYield": "0.5%", "return1y": "34%"
      },
      "opinion": "This is sample text showing how a US stock idea looks.\nStrong cash flow and growing cloud revenue. Prices are in US dollars."
    },
    {
      "id": "c8",
      "isDemo": true,
      "category": "us",
      "name": "Demo Health Corp",
      "symbol": "DMHC",
      "currency": "$",
      "price": "112.75",
      "target": "140",
      "stopLoss": "100",
      "status": "Target hit",
      "createdAt": "2026-09-25T16:00:00",
      "fundamentals": {
        "pe": "18.9", "pb": "3.3", "marketCap": "$85B", "de": "0.6",
        "profitGrowth": "9%", "salesGrowth": "7%", "divYield": "2.1%", "return1y": "15%"
      },
      "opinion": "Sample text. A defensive healthcare name that reached its target during a market dip, which shows how steady businesses can hold up."
    }
  ],
  "news": [
    {
      "id": "n1",
      "isDemo": true,
      "headline": "Sample: Central bank holds interest rates steady",
      "source": "Sample News Daily",
      "sourceUrl": "",
      "image": "",
      "createdAt": "2026-12-06T09:00:00",
      "details": "This is a sample article. The central bank kept its policy rate unchanged and said inflation is moving toward its target. It added that it will watch global oil prices and food costs closely.",
      "views": "Sample point of view. Steady rates are good for borrowers and for sectors that depend on loans, such as housing and autos. I would watch banks' margins in the next quarter."
    },
    {
      "id": "n2",
      "isDemo": true,
      "headline": "Sample: Manufacturing output grows for the fifth month",
      "source": "Example Business Times",
      "sourceUrl": "",
      "image": "",
      "createdAt": "2026-11-28T10:30:00",
      "details": "Sample article text. Factory output rose again as new orders increased, led by capital goods and consumer durables.",
      "views": "Sample point of view. Rising factory output supports companies in steel, machinery and logistics. It is a trend worth following, not a reason to rush into a stock."
    },
    {
      "id": "n3",
      "isDemo": true,
      "headline": "Sample: US tech earnings beat expectations",
      "source": "Demo Markets Weekly",
      "sourceUrl": "",
      "image": "",
      "createdAt": "2026-11-15T18:00:00",
      "details": "Sample article text. Several large US technology companies reported earnings above forecasts, driven by cloud and AI spending.",
      "views": "Sample point of view. Strong results are already partly in the price. I prefer to wait for a calmer moment before adding to US tech."
    }
  ]
};

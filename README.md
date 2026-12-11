# AstoundingGrowth

A simple website where I share stock ideas and my views on the economy.
Built with plain HTML, CSS and JavaScript. No framework and no database.

### [See the live site](https://astounding-growth.netlify.app/)

> The data in this repo is **sample data**. Nothing here is investment advice.

---

## Screenshots

| Home | Recommendations |
|---|---|
| ![Home](screenshot/home.png) | ![Recommendations](screenshot/recommendations.png) |

---

## Features

- **Latest ideas:** a card strip you can drag, swipe or scroll with arrows
- **Idea details:** price, target, stop-loss, 8 key numbers (like P/E and debt/equity) and my reasoning
- **Recommendations page:** Short term, Long term and US stocks, with a status for each call (Active, Target hit, Stopped out, Closed)
- **News and my views:** economic news with my own opinion
- **Investor quotes:** three investors who inspire me
- **Contact:** email link and a UPI QR code for voluntary thank-yous
- **Admin panel:** I add and edit ideas and news, preview them as a draft, then publish

---

## Built with

- HTML5, CSS3
- JavaScript (no libraries, except a small QR code library)
- `localStorage` for admin drafts
- Hosted free on Netlify

---

## Run it on your computer

1. Download or clone this repo.
2. Double-click `index.html`.

To try the admin panel, open `admin.html` and use the demo password `demo123`.

---

## How it works

- All content is stored in one file, `data.js`.
- The admin panel saves changes as a **draft in my browser**.
- To publish, I download a new `data.js` and upload it to the site.
- Visitors can only read the site. They can't change it.

---

## What I learned

- Building a multi-page site with shared, reusable code
- Creating a draft, preview and publish flow without a server
- Making popups, carousels and tabs by hand
- Deploying a site and keeping private details out of a public repo

---

## Disclaimer

This is my personal opinion, shared for education only. It is not investment advice, and I am not a SEBI-registered adviser. Investing carries risk and you can lose money.

---

## Contact

Built by **Yashwanth**
- [astounding-growth.netlify.app](https://astounding-growth.netlify.app/)
- LinkedIn: https://www.linkedin.com/in/yashwanth-b-493b4436a/
- GitHub: https://github.com/Yashwanth678

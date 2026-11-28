[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Rizaltri13/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Rizaltri13/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Deal Beacon — Black Friday 2026 deal finder

A static deal finder for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01): 27 real Black Friday and Cyber Monday deals, each checked at its store on 28 November 2026, with an honest verdict on whether it is really a deal.

## What it does

- **27 verified deals** across Amazon, Walmart, Best Buy and Target — TVs, audio, gaming, laptops, phones, wearables, home, kitchen and toys.
- **Every deal shows** its product, store, sale price, usual price, discount, dollars saved, a link to the store, the time its price was checked, and the source that showed the price.
- **An honest verdict on each deal** — NEW LOW, STRONG DEAL, GOOD DEAL or ROUTINE SALE — with the evidence in one line, so a small cut is never dressed up as a bargain.
- **Search and filters that work** — free-text search plus category, store and minimum-discount filters, and sorting by biggest discount, most dollars saved, or price.
- **Best of the board** — the three deepest cuts, up top.
- **A page per deal** (`#/deal/<id>`) with the full facts: verdict, check time, source, sale end date, and more deals in the same category.
- **Works on desktop and on a phone**, from static files with no build step and no network request.

## How the deals were checked

Each price was read on 28 November 2026 from a deals source that names the store: The Shortcut's Black Friday deals list (prices checked Friday afternoon), TradingView/Benzinga's tech-deals roundup, Hunt4Freebies' live list, beebulletin.com's store-by-store table, and a live price check on the stores' own pages. Every deal card names its source and the time it was checked. Prices move fast on Black Friday weekend — the site says so, and tells shoppers to confirm at checkout.

## Run it

```sh
node serve.ts        # app/ on http://localhost:8080
```

Or open `app/index.html` directly — the site is plain static files.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged).

## License

MIT — see [LICENSE](LICENSE). Deal Beacon is independent and not affiliated with Amazon, Walmart, Best Buy, Target, or any brand named here.

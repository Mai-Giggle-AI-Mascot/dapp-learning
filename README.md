<div align="center">

<img src="assets/mai-180.png" width="120" alt="MAI, a little yellow bunny">

# MAI — Your Giggle Companion

**AI × Education × BNB Chain** · Built on BNB Chain · #BNB

**English** · [简体中文](README.zh-CN.md) · [Tiếng Việt](README.vi.md)

[Website](https://maimascot.online/) · [X @maimascotbsc](https://x.com/maimascotbsc) · [Flap](https://flap.sh/bnb/0x46d67deb8333ece606b57eb2b68b0576b2db7777) · [BscScan](https://bscscan.com/token/0x46d67deb8333ece606b57eb2b68b0576b2db7777)

A fan-made, kid-friendly word game and mascot dApp with a live on-chain donation tracker, built on **BNB Smart Chain (BSC)**.

</div>

> MAI is a **fan-made** community project. It is not affiliated with, issued or endorsed by Giggle Academy, Binance or BNB Chain.

![MAI landing page](docs/screenshots/hero.png)

## Vision

Learning should feel like play, and doing good should be easy to see.

- **Make learning joyful.** A friendly mascot turns first words and big ideas into small games that children and grown-ups can enjoy together.
- **Stay curious.** MAI stands for four habits: be curious, explore, create and share.
- **Give in the open.** Part of the $MAI trading tax goes to the Giggle wallet, and anyone can check it on BNB Chain.
- **Explain Web3 simply.** Turn hard topics into short, clear lessons in three languages.

These are the project's goals. This repository holds the first step: the MAI landing dapp.

## Technology Stack

- **Blockchain**: BNB Smart Chain (BSC)
- **Smart contracts**: the $MAI tax token and its companion contracts, deployed through Flap (their source is not part of this repository)
- **Frontend**: HTML, CSS and vanilla JavaScript; BSC is read with JSON-RPC `eth_call`
- **Hosting**: Caddy in Docker, on Railway
- **Configuration**: [`bsc.config.json`](bsc.config.json) lists the network, RPC nodes and contract addresses that `script.js` uses

## Supported Networks

- **BNB Smart Chain Mainnet** (Chain ID: 56)

There is no testnet deployment.

## Contract Addresses

| Network | Token Contract | Tax Processor | Dividend Contract |
| --- | --- | --- | --- |
| BNB Mainnet | `0x46d67deb8333ece606b57eb2b68b0576b2db7777` | `0xd7d575c749a6bd9a42146e57fd9555d808b61adb` | `0xcb4463b415d4c707d8530aa6678b1bdd24dc099e` |

## Features

| Feature | Description |
| --- | --- |
| Meet MAI | An animated, tappable mascot |
| Guess the word | A small English picture-word game with five stars to collect |
| Adventure path | MAI's learning journey |
| $MAI | Contract address with copy button, tax split and a **live donation tracker** |
| Posts | Posts from [@maimascotbsc](https://x.com/maimascotbsc), embedded from X |
| Languages | English, Tiếng Việt, 简体中文 |
| Mobile first | Responsive layout with a bottom tab bar |

## Screenshots

### Play and learn
![Guess the word with MAI](docs/screenshots/play.png)

### $MAI and the live donation tracker
![$MAI token section](docs/screenshots/token.png)

*Figures in the screenshot are from the moment it was taken. See the website for the current value.*

### Mobile
<img src="docs/screenshots/mobile.png" width="300" alt="MAI on a phone">

## $MAI on BNB Chain

**Contract address (CA)**

```
0x46d67deb8333ece606b57eb2b68b0576b2db7777
```

| Item | Detail |
| --- | --- |
| Chain | BNB Smart Chain (chain ID 56) |
| Launch | Fair launch on a Flap bonding curve |
| Tax | 3% on every buy and sell |
| 70% of the tax | Rewards in BNB to wallets holding more than 10,000 $MAI |
| 30% of the tax | Sent to the donation wallet, automatically once it reaches about $4 |
| Donation wallet | [`0xC7f501D25Ea088aeFCa8B4b3ebD936aAe12bF4A4`](https://bscscan.com/address/0xC7f501D25Ea088aeFCa8B4b3ebD936aAe12bF4A4) (labelled "giggle fund" on Flap) |
| Tax processor | [`0xd7d575c749a6bd9a42146e57fd9555d808b61adb`](https://bscscan.com/address/0xd7d575c749a6bd9a42146e57fd9555d808b61adb) |

Always compare the contract address character by character before you do anything with it.

### How the live tracker works

The page reads BNB Chain directly from the browser through public RPC nodes. There is no backend and no API key.

- It reads the total BNB that the $MAI tax processor has sent to the donation wallet (the same figure Flap shows on its [vault page](https://flap.sh/bnb/0x46d67deb8333ece606b57eb2b68b0576b2db7777/taxinfo)).
- It does not use the wallet balance, because that wallet also receives funds from other sources.
- The USD value is an estimate from the current PancakeSwap USDT/WBNB price.
- It refreshes every 30 seconds while the page is open.

```
index.html        page content
style.css         styles and animations
script.js         translations, mini game, live tracker, X posts
assets/           mascot images
Dockerfile        Caddy image
bsc.config.json   BSC network and contract addresses
Caddyfile         server and cache rules
```

## Run it locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

With Docker:

```bash
docker build -t mai-dapp . && docker run --rm -p 8080:8080 mai-dapp
```

## Risk warning

For adults 18+ only. Crypto tokens are very volatile and you can lose all the money you put in. Nothing here is financial advice.

---

<div align="center">

**Built on BNB Chain** 💛 #BNB #BNBChain #BuiltOnBNBChain

</div>

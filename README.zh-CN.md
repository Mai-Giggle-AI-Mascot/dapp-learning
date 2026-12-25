<div align="center">

<img src="assets/mai-180.png" width="120" alt="MAI，一只黄色小兔子">

# MAI — 你的 Giggle 学习伙伴

**AI × 教育 × BNB Chain** · Built on BNB Chain · #BNB

[English](README.md) · **简体中文** · [Tiếng Việt](README.vi.md)

[官网](https://maimascot.online/) · [X @maimascotbsc](https://x.com/maimascotbsc) · [Flap](https://flap.sh/bnb/0x46d67deb8333ece606b57eb2b68b0576b2db7777) · [BscScan](https://bscscan.com/token/0x46d67deb8333ece606b57eb2b68b0576b2db7777)

一个粉丝自制、适合儿童的猜词游戏与吉祥物 dApp，带链上实时捐赠追踪，构建于 **BNB Smart Chain (BSC)**。

</div>

> MAI 是**粉丝自制**的社区项目，与 Giggle Academy、Binance 或 BNB Chain 没有任何关联，并非由其发行或认可。

![MAI 首页](docs/screenshots/hero.png)

## 愿景

让学习像游戏一样快乐，让善意清清楚楚地看得见。

- **让学习充满乐趣。** 可爱的吉祥物把最初的单词和大大的想法变成小游戏，孩子和大人可以一起玩。
- **保持好奇。** MAI 代表四个习惯：好奇、探索、创造、分享。
- **公开透明地捐赠。** $MAI 交易税的一部分进入 Giggle 钱包，任何人都可以在 BNB Chain 上核对。
- **用简单的话讲 Web3。** 用三种语言把难懂的话题变成简短清晰的小课堂。

以上是项目的目标。本仓库是第一步：MAI 落地页 dapp。

## 技术栈 (Technology Stack)

- **区块链**：BNB Smart Chain (BSC)
- **智能合约**：$MAI 税收代币及其配套合约，通过 Flap 部署（合约源码不在本仓库）
- **前端**：HTML、CSS 和原生 JavaScript，通过 JSON-RPC `eth_call` 读取 BSC
- **托管**：Docker 中的 Caddy，部署于 Railway
- **配置**：[`bsc.config.json`](bsc.config.json) 列出 `script.js` 使用的网络、RPC 节点和合约地址

## 支持的网络 (Supported Networks)

- **BNB Smart Chain 主网**（链 ID：56）

没有测试网部署。

## 合约地址 (Contract Addresses)

| 网络 | 代币合约 | 税务处理合约 | 分红合约 |
| --- | --- | --- | --- |
| BNB 主网 | `0x46d67deb8333ece606b57eb2b68b0576b2db7777` | `0xd7d575c749a6bd9a42146e57fd9555d808b61adb` | `0xcb4463b415d4c707d8530aa6678b1bdd24dc099e` |

## 功能 (Features)

| 功能 | 说明 |
| --- | --- |
| 认识 MAI | 会动、可以点击互动的吉祥物 |
| 猜单词 | 看图猜英文单词的小游戏，集齐五颗星 |
| 冒险之路 | MAI 的学习旅程 |
| $MAI | 合约地址一键复制、税收分配和**实时捐赠追踪** |
| 动态 | 嵌入来自 [@maimascotbsc](https://x.com/maimascotbsc) 的 X 帖子 |
| 语言 | English、Tiếng Việt、简体中文 |
| 移动优先 | 响应式布局，底部导航栏 |

## 页面演示

### 边玩边学
![和 MAI 一起猜单词](docs/screenshots/play.png)

### $MAI 与实时捐赠追踪
![$MAI 代币板块](docs/screenshots/token.png)

*截图中的数字为截图时的数值，最新数值请查看官网。*

### 手机端
<img src="docs/screenshots/mobile.png" width="300" alt="手机上的 MAI">

## BNB Chain 上的 $MAI

**合约地址（CA）**

```
0x46d67deb8333ece606b57eb2b68b0576b2db7777
```

| 项目 | 内容 |
| --- | --- |
| 链 | BNB Smart Chain（链 ID 56） |
| 发行方式 | 在 Flap 联合曲线上公平发射 |
| 税率 | 每笔买入和卖出收取 3% |
| 税收的 70% | 以 BNB 奖励持有超过 10,000 枚 $MAI 的钱包 |
| 税收的 30% | 转入捐赠钱包，累计约 4 美元时自动发送 |
| 捐赠钱包 | [`0xC7f501D25Ea088aeFCa8B4b3ebD936aAe12bF4A4`](https://bscscan.com/address/0xC7f501D25Ea088aeFCa8B4b3ebD936aAe12bF4A4)（Flap 标注为 “giggle fund”） |
| 税务处理合约 | [`0xd7d575c749a6bd9a42146e57fd9555d808b61adb`](https://bscscan.com/address/0xd7d575c749a6bd9a42146e57fd9555d808b61adb) |

进行任何操作前，请逐字核对合约地址。

### 实时追踪的原理

网页在浏览器中通过公共 RPC 节点直接读取 BNB Chain，没有后端，也不需要 API key。

- 读取 $MAI 税务处理合约已发送到捐赠钱包的 BNB 总量（与 Flap [金库页面](https://flap.sh/bnb/0x46d67deb8333ece606b57eb2b68b0576b2db7777/taxinfo)显示的数字一致）。
- 不使用钱包余额，因为该钱包还会收到其他来源的资金。
- 美元价值按 PancakeSwap USDT/WBNB 当前价格估算。
- 页面打开时每 30 秒刷新一次。

```
index.html        页面内容
style.css         样式与动画
script.js         多语言、小游戏、实时追踪、X 帖子
assets/           吉祥物图片
Dockerfile        Caddy 镜像
bsc.config.json   BSC 网络与合约地址
Caddyfile         服务器与缓存规则
```

## 本地运行

```bash
python3 -m http.server 4173
```

然后打开 http://localhost:4173。

使用 Docker：

```bash
docker build -t mai-dapp . && docker run --rm -p 8080:8080 mai-dapp
```

## 风险提示

仅限 18 岁以上成年人。加密代币波动极大，你可能损失投入的全部资金。本页内容不构成任何投资建议。

---

<div align="center">

**Built on BNB Chain** 💛 #BNB #BNBChain #BuiltOnBNBChain

</div>

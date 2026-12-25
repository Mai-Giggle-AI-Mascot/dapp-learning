(() => {
  document.documentElement.classList.add("js");
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mascot (SVG, drawn after the original MAI art) ---------- */
  const mascotSVG = (extra, id) => `
  <svg class="mai ${extra}" viewBox="0 0 300 390" role="img" aria-label="MAI the yellow bunny">
    <defs>
      <radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="120" cy="120" r="270">
        <stop offset="0" stop-color="#ffec7a"/><stop offset=".5" stop-color="#ffd41f"/><stop offset="1" stop-color="#f6b900"/>
      </radialGradient>
    </defs>
    <ellipse cx="150" cy="370" rx="92" ry="12" fill="#000" opacity=".12"/>
    <g fill="url(#${id})">
      <path class="ear-l" d="M92 140C62 100 55 18 92 12s56 66 52 122Z"/>
      <path class="ear-r" d="M208 140c30-40 37-122 0-128s-56 66-52 122Z"/>
      <path d="M105 262c-20 25-24 68-18 90 4 16 52 18 56 0l4-24h6l4 24c4 18 52 16 56 0 6-22 2-65-18-90Z"/>
      <path d="M104 254c-24 10-46 44-46 62 0 15 21 18 29 5l30-44Z"/>
      <path class="arm-r" d="M196 254c24 10 46 44 46 62 0 15-21 18-29 5l-30-44Z"/>
      <path fill="#e9ad00" opacity=".35" d="M100 262h100c-14 22-86 22-100 0Z"/>
      <path d="M150 98c68 0 108 34 108 92 0 56-42 84-108 84S42 246 42 190c0-58 40-92 108-92Z"/>
    </g>
    <g class="eyes">
      <circle cx="112" cy="178" r="35" fill="#fff"/>
      <circle cx="188" cy="178" r="35" fill="#fff"/>
      <g class="pupil"><circle cx="114" cy="180" r="19" fill="#5a3208"/><circle cx="121" cy="172" r="7" fill="#fff"/><circle cx="107" cy="189" r="3.5" fill="#fff"/></g>
      <g class="pupil"><circle cx="186" cy="180" r="19" fill="#5a3208"/><circle cx="193" cy="172" r="7" fill="#fff"/><circle cx="179" cy="189" r="3.5" fill="#fff"/></g>
    </g>
    <g class="joy-eyes" fill="none" stroke="#5a3208" stroke-width="11" stroke-linecap="round">
      <path d="M90 188q22-34 44 0"/><path d="M166 188q22-34 44 0"/>
    </g>
    <ellipse cx="76" cy="221" rx="19" ry="11" fill="#ff7a8a" opacity=".5"/>
    <ellipse cx="224" cy="221" rx="19" ry="11" fill="#ff7a8a" opacity=".5"/>
    <path class="smile" d="M129 222q21 22 42 0" fill="none" stroke="#6b3d0a" stroke-width="8" stroke-linecap="round"/>
    <g class="joy-mouth"><path d="M124 217h52c0 20-12 34-26 34s-26-14-26-34Z" fill="#6b3d0a"/><path d="M135 243q15-14 30 0q-15 14-30 0Z" fill="#ff7a8a"/></g>
  </svg>`;

  $$("[data-mascot]").forEach((el, i) => { el.innerHTML = mascotSVG(el.dataset.mascot, `fur${i}`); });

  let joyTimer = 0;
  const rejoice = (root) => {
    const svg = root.querySelector(".mai");
    svg.classList.add("happy");
    clearTimeout(joyTimer);
    joyTimer = setTimeout(() => { $$(".mai.happy").forEach((m) => m.classList.remove("happy")); }, 1300);
  };

  /* ---------- eyes follow the pointer ---------- */
  if (!calm) {
    let frame = 0;
    addEventListener("pointermove", (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        $$(".mai").forEach((svg) => {
          const r = svg.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) return;
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height * 0.46);
          const a = Math.atan2(dy, dx);
          const d = Math.min(Math.hypot(dx, dy) / 25, 11);
          svg.querySelectorAll(".pupil").forEach((p) => {
            p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`;
          });
        });
      });
    });
  }

  /* ---------- language ---------- */
  const vi = {
    tabAbout: "MAI", tabLove: "Thích", tabPlay: "Chơi", tabPath: "Bản đồ",
    navPosts: "Bài viết", tabPosts: "Bài viết",
    tokEyebrow: "Token cộng đồng", tokText: "Fair launch theo bonding curve trên Flap, mạng BNB Chain. Minh bạch 100%: mọi con số ở đây đều kiểm tra được on-chain.",
    tokCa: "Địa chỉ hợp đồng (BNB Chain)", tokCopy: "Sao chép", tokCopied: "Đã sao chép ✓", tokTax: "thuế trên mỗi lệnh mua và bán",
    tokHold: "Thưởng cho người nắm giữ", tokHoldNote: "Tính trên tiền thuế, trả bằng BNB cho ví giữ hơn 10.000 $MAI.",
    tokGive: "Quyên góp vào ví Giggle", tokGiveNote: "Tính trên tiền thuế, tự động chuyển khi gom đủ khoảng 4 USD.",
    raisedLabel: "$MAI đã gửi cho Giggle Academy", raisedLoading: "Đang đọc BNB Chain…", raisedLive: "Trực tiếp từ BNB Chain · cập nhật", raisedFail: "Chưa lấy được dữ liệu. Đang thử lại…", raisedVerify: "Kiểm tra trên Flap",
    tokWallet: "Ví nhận quyên góp (Flap gắn nhãn “giggle fund”)", tokFlap: "Xem trên Flap", tokVault: "Kiểm tra vault",
    tokRisk: "⚠️ Chỉ dành cho người từ 18 tuổi. Token crypto biến động rất mạnh và bạn có thể mất toàn bộ số tiền bỏ ra. Đây không phải lời khuyên tài chính. $MAI là token cộng đồng, không do Giggle Academy, Binance hay BNB Chain phát hành hay bảo trợ.",
    postsEyebrow: "Từ X", postsTitle: "Bài viết mới của MAI", postsText: "Tin mới, tranh vẽ và những tràng cười, trực tiếp từ tài khoản X của MAI.",
    postsLoading: "Đang tải bài viết…", postsAll: "Xem tất cả bài viết trên X",
    postsOpen: "Xem bài viết này trên X ↗",
    postsFail: "Bài viết sẽ hiện ở đây khi MAI đăng, hoặc trình duyệt của bạn đang chặn X. Ghé X để xem tất cả nhé!",
    navAbout: "Gặp MAI", navPillars: "Điều MAI thích", navPlay: "Chơi", navPath: "Phiêu lưu",
    chip: "Mascot do fan tạo · AI × Giáo dục × BNB Chain",
    h1a: "Chào, mình là", h1b: "bạn đồng hành Giggle!",
    lead: "Một chú thỏ vàng nhỏ với đôi mắt to tò mò. Mình biến việc học thành trò chơi, ý tưởng thành sản phẩm, và điều hay thành điều để sẻ chia.",
    ctaPlay: "Chơi cùng MAI", ctaFollow: "Theo dõi trên X", bubbleHello: "Chạm vào mình đi! 👋",
    polaroid: "Mình đó! 🐰", aboutEyebrow: "Gặp MAI", aboutTitle: "Thỏ nhỏ, tò mò lớn",
    aboutText: "MAI là mascot cộng đồng lấy cảm hứng từ niềm vui học tập miễn phí. MAI hỏi thật nhiều, không sợ sai và luôn cổ vũ bạn bè.",
    t1: "Tò mò", t1d: "“Tại sao?” là câu mình thích nhất.",
    t2: "Dũng cảm", t2d: "Làm sai chỉ là một lần luyện tập.",
    t3: "Tốt bụng", t3d: "Học cùng nhau thì vui hơn.",
    pillEyebrow: "Điều MAI thích", pillTitle: "Học · Sáng tạo · Đóng góp",
    c1: "Học", c1d: "Khám phá từng chút một, có AI làm bạn học kiên nhẫn. Mỗi ngày một từ mới, một ý mới.",
    c2: "Sáng tạo", c2d: "Vẽ, lập trình, tự tay làm. Chơi với công cụ AI để biến “Liệu có được không…” thành “Mình làm được rồi!”",
    c3: "Đóng góp", c3d: "Chia sẻ điều bạn biết và giúp người bạn tiếp theo. Cộng đồng của MAI tụ họp quanh BNB Chain.",
    gameEyebrow: "Giờ chơi", gameTitle: "Đoán từ cùng MAI",
    gameText: "Nhìn hình và chọn từ tiếng Anh đúng. Gom đủ 5 ngôi sao nhé!", again: "Chơi lại",
    pathEyebrow: "Bản đồ phiêu lưu", pathTitle: "Nhảy cùng MAI nào",
    p1: "Thắc mắc", p1d: "Đặt câu hỏi về bất cứ điều gì.",
    p2: "Khám phá", p2d: "Tìm câu trả lời qua trò chơi.",
    p3: "Sáng tạo", p3d: "Làm ra thứ của riêng bạn.",
    p4: "Sẻ chia", p4d: "Chỉ cho bạn bè và cùng cười vang.",
    joinTitle: "Cười cùng tụi mình nhé!", joinText: "Theo dõi MAI để xem thêm chuyến phiêu lưu, tranh vẽ và những phút học vui.",
    visitGA: "Ghé Giggle Academy",
    disclaimer: "MAI là dự án fan độc lập, không liên kết, không được bảo trợ và không do Giggle Academy, Binance hay BNB Chain vận hành. Nội dung trang này không phải lời khuyên tài chính.",
  };
  const zh = {
    tabAbout: "MAI", tabLove: "最爱", tabPlay: "游戏", tabPath: "地图",
    navPosts: "帖子", tabPosts: "帖子",
    tokEyebrow: "社区代币", tokText: "在 BNB Chain 的 Flap 上以联合曲线公平发射。100% 透明：这里的每个数字都可以在链上核实。",
    tokCa: "合约地址（BNB Chain）", tokCopy: "复制", tokCopied: "已复制 ✓", tokTax: "每笔买卖收取的税",
    tokHold: "分红给持币者", tokHoldNote: "占税收的比例，以 BNB 发放给持有超过 10,000 $MAI 的钱包。",
    tokGive: "捐赠至 Giggle 钱包", tokGiveNote: "占税收的比例，累积到约 4 美元时自动发送。",
    raisedLabel: "$MAI 已捐给 Giggle Academy", raisedLoading: "正在读取 BNB Chain…", raisedLive: "BNB Chain 实时数据 · 更新于", raisedFail: "暂时无法获取数据，正在重试…", raisedVerify: "在 Flap 上核对",
    tokWallet: "捐赠钱包（Flap 标注为 “giggle fund”）", tokFlap: "在 Flap 查看", tokVault: "查看金库",
    tokRisk: "⚠️ 仅限 18 岁以上成年人。加密代币价格波动极大，您可能损失全部投入资金。本内容不构成财务建议。$MAI 是社区代币，并非由 Giggle Academy、Binance 或 BNB Chain 发行或认可。",
    postsEyebrow: "来自 X", postsTitle: "MAI 的最新帖子", postsText: "最新消息、小画作和欢笑，直接来自 MAI 的 X 账号。",
    postsLoading: "正在加载帖子…", postsAll: "在 X 上查看全部帖子",
    postsOpen: "在 X 上查看这条帖子 ↗",
    postsFail: "MAI 发布后帖子会显示在这里，也可能是浏览器拦截了 X。请到 X 查看全部内容吧！",
    navAbout: "认识 MAI", navPillars: "MAI 的最爱", navPlay: "游戏", navPath: "冒险",
    chip: "粉丝原创吉祥物 · AI × 教育 × BNB Chain",
    h1a: "你好，我是", h1b: "你的 Giggle 小伙伴！",
    lead: "一只有着好奇大眼睛的小黄兔。我把学习变成游戏，把想法变成作品，把美好的事物分享给大家。",
    ctaPlay: "和 MAI 一起玩", ctaFollow: "在 X 上关注", bubbleHello: "点点我！👋",
    polaroid: "这就是我！🐰", aboutEyebrow: "认识 MAI", aboutTitle: "小小兔子，大大好奇",
    aboutText: "MAI 是一个社区吉祥物，灵感来自免费学习的快乐。MAI 爱提问，不怕犯错，总是为朋友加油。",
    t1: "好奇", t1d: "“为什么？”是我最喜欢说的话。",
    t2: "勇敢", t2d: "犯错只是另一种练习。",
    t3: "善良", t3d: "一起学习更有趣。",
    pillEyebrow: "MAI 的最爱", pillTitle: "学习 · 创造 · 贡献",
    c1: "学习", c1d: "有 AI 做耐心的学习伙伴，一点一点去发现。每天一个新单词、一个新想法。",
    c2: "创造", c2d: "画一画、写代码、动手做。玩转 AI 工具，把“我想知道……”变成“我做到了！”",
    c3: "贡献", c3d: "分享你的知识，帮助下一位朋友。我们的社区相聚在 BNB Chain。",
    gameEyebrow: "游戏时间", gameTitle: "和 MAI 一起猜单词",
    gameText: "看图片，选出正确的英文单词。集齐 5 颗星星吧！", again: "再玩一次",
    pathEyebrow: "冒险地图", pathTitle: "跟着 MAI 蹦蹦跳",
    p1: "好奇", p1d: "对任何事情提出问题。",
    p2: "探索", p2d: "在游戏中寻找答案。",
    p3: "创作", p3d: "做出属于你自己的作品。",
    p4: "分享", p4d: "教教朋友，一起开怀大笑。",
    joinTitle: "和我们一起欢笑吧！", joinText: "关注 MAI，看更多新冒险、小画作和快乐的学习时刻。",
    visitGA: "访问 Giggle Academy",
    disclaimer: "MAI 是独立的粉丝项目，与 Giggle Academy、Binance 或 BNB Chain 没有任何关联，未获其认可，也不由其运营。本页面内容不构成任何财务建议。",
  };
  const en = {};
  $$("[data-i18n]").forEach((el) => { en[el.dataset.i18n] = el.textContent; });
  en.tokCopied = "Copied ✓";
  en.raisedLive = "Live from BNB Chain · updated";
  en.raisedFail = "Live data is unavailable right now. Retrying…";
  en.postsOpen = "View this post on X ↗";
  en.postsFail = "Posts will show up here once MAI shares them, or your browser may be blocking X. Visit X to see everything!";

  const words = {
    en: {
      say: ["Hehe, that tickles!", "Let's learn something new! 📚", "You're doing great! ⭐", "Giggle giggle! 😄", "Ask me “why?”"],
      yes: "Yay! Correct! 🎉", no: "Almost! Try again 💪", win: "5 stars! You're a superstar! 🏆",
    },
    vi: {
      say: ["Hihi, nhột quá!", "Học điều mới nào! 📚", "Bạn giỏi lắm! ⭐", "Khúc khích! 😄", "Hỏi mình “tại sao?” đi"],
      yes: "Hoan hô! Đúng rồi! 🎉", no: "Gần đúng rồi! Thử lại nhé 💪", win: "5 sao! Bạn là siêu sao! 🏆",
    },
    zh: {
      say: ["嘻嘻，好痒呀！", "一起学点新东西吧！📚", "你真棒！⭐", "咯咯咯！😄", "问我“为什么”吧"],
      yes: "耶！答对啦！🎉", no: "差一点！再试试 💪", win: "5 颗星！你是超级明星！🏆",
    },
  };
  const dicts = { en, vi, zh };
  let lang = "en";
  // the Chinese display font is only downloaded when someone asks for Chinese
  const loadZhFont = () => {
    if ($("#zhFont")) return;
    const link = document.createElement("link");
    link.id = "zhFont"; link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=ZCOOL+KuaiLe&display=swap";
    document.head.append(link);
  };
  const setLang = (next) => {
    lang = next;
    if (lang === "zh") loadZhFont();
    if (postsShown) renderPosts();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = dicts[lang][el.dataset.i18n]; });
    $$("#lang [data-lang]").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.setAttribute("aria-pressed", String(on));
      if (!on) return;
      const name = b.textContent.trim();
      $("#langFlag").replaceChildren(b.querySelector(".flag").cloneNode(true));
      $("#langCode").textContent = lang === "zh" ? "中文" : lang.toUpperCase();
      $("#langToggle").setAttribute("aria-label", `Language: ${name}`);
    });
    $("#feedback").textContent = score === 5 ? words[lang].win : "";
    try { localStorage.setItem("mai-lang", lang); } catch {}
  };

  const langToggle = $("#langToggle");
  const openMenu = (open) => {
    $("#langMenu").hidden = !open;
    langToggle.setAttribute("aria-expanded", String(open));
  };
  langToggle.addEventListener("click", () => openMenu($("#langMenu").hidden));
  $$("#lang [data-lang]").forEach((b) => b.addEventListener("click", () => {
    setLang(b.dataset.lang);
    openMenu(false);
    langToggle.focus();
  }));
  // close on a tap outside, on Escape, or when keyboard focus moves away
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#lang")) openMenu(false); });
  $("#lang").addEventListener("keydown", (e) => { if (e.key === "Escape") { openMenu(false); langToggle.focus(); } });
  $("#lang").addEventListener("focusout", (e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) openMenu(false); });

  /* ---------- helpers ---------- */
  const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  let bits = [];
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits = bits.filter((b) => b.y < canvas.height + 20);
    for (const b of bits) {
      b.x += b.vx; b.y += b.vy; b.vy += 0.25; b.vx *= 0.99; b.r += b.vr;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r);
      ctx.fillStyle = b.c; ctx.font = `${b.s}px sans-serif`; ctx.textAlign = "center"; ctx.fillText(b.t, 0, 0); ctx.restore();
    }
    if (bits.length) requestAnimationFrame(tick);
  };
  const confetti = (x, y, n = 60) => {
    if (calm) return;
    canvas.width = innerWidth; canvas.height = innerHeight;
    const idle = !bits.length;
    const colors = ["#ffd41f", "#1596f3", "#ff6f9c", "#7ed957", "#ff9f43"];
    const shapes = ["♥", "★", "●", "♥", "✿"];
    for (let i = 0; i < n; i++) {
      bits.push({ x, y, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 11 - 2, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: colors[i % colors.length], t: shapes[i % shapes.length], s: 14 + Math.random() * 16 });
    }
    if (idle) tick();
  };
  const centerOf = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  /* ---------- copy the contract address ---------- */
  // Live total that the $MAI tax contract has sent to the donation wallet, read straight from BNB Chain.
  (() => {
    const RPCS = ["https://bsc-dataseed.bnbchain.org", "https://bsc-rpc.publicnode.com"];
    const TAX_PROCESSOR = "0xd7d575c749a6bd9a42146e57fd9555d808b61adb";
    const SENT_TOTAL = "0x209d2b04"; // the figure Flap shows as "Quote sent to funds recipient"
    const PRICE_PAIR = "0x16b9a82891338f9bA80E2D6970FddA79D1eb0daE"; // PancakeSwap USDT/WBNB
    const RESERVES = "0x0902f1ac";

    const call = async (to, data) => {
      for (const url of RPCS) {
        try {
          const res = await fetch(url, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to, data }, "latest"] }),
            signal: AbortSignal.timeout(8000),
          });
          const { result } = await res.json();
          if (result && result.length > 2) return result.slice(2);
        } catch { /* try the next node */ }
      }
      throw new Error("BNB Chain unreachable");
    };

    const word = (hex, i) => Number(BigInt("0x" + hex.slice(i * 64, (i + 1) * 64))) / 1e18;
    const status = $("#raisedStatus");
    const show = (key) => {
      status.dataset.i18n = key;
      status.textContent = dicts[lang][key];
    };

    const update = async () => {
      try {
        const bnb = word(await call(TAX_PROCESSOR, SENT_TOTAL), 0);
        $("#raisedBnb").textContent = bnb.toFixed(4);
        $("#raisedTime").textContent = new Date().toLocaleTimeString("en-GB");
        show("raisedLive");
        try {
          const pair = await call(PRICE_PAIR, RESERVES);
          const usd = bnb * (word(pair, 0) / word(pair, 1));
          $("#raisedUsd").textContent = "≈ $" + usd.toLocaleString("en-US", { maximumFractionDigits: 0 });
        } catch { $("#raisedUsd").textContent = ""; }
      } catch {
        $("#raisedTime").textContent = "";
        show("raisedFail");
      }
    };

    update();
    setInterval(() => { if (!document.hidden) update(); }, 30000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) update(); });
  })();

  let copyTimer;
  $("#copyCa").addEventListener("click", async (e) => {
    const button = e.currentTarget;
    try { await navigator.clipboard.writeText($("#ca").textContent); }
    catch { getSelection().selectAllChildren($("#ca")); return; } // no clipboard access: select it for manual copy
    button.textContent = dicts[lang].tokCopied;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { button.textContent = dicts[lang].tokCopy; }, 2000);
  });

  /* ---------- dots under the swipeable cards (phones) ---------- */
  const cards = $(".cards");
  cards.addEventListener("scroll", () => {
    const max = cards.scrollWidth - cards.clientWidth;
    const current = max > 0 ? Math.round((cards.scrollLeft / max) * (cards.children.length - 1)) : 0;
    $$(".dots i").forEach((dot, i) => dot.classList.toggle("on", i === current));
  }, { passive: true });

  /* ---------- tap the hero mascot ---------- */
  let line = 0;
  $("#heroMascot").addEventListener("click", (e) => {
    const bubble = $("#bubble");
    bubble.textContent = words[lang].say[line++ % words[lang].say.length];
    replay(bubble, "pop");
    replay(e.currentTarget, "jump");
    rejoice(e.currentTarget);
    confetti(...centerOf(e.currentTarget), 35);
  });
  $("#heroMascot").addEventListener("animationend", (e) => {
    if (e.animationName === "jump") e.currentTarget.classList.remove("jump");
  });

  /* ---------- guess-the-word game ---------- */
  const deck = [
    ["🍎", "Apple"], ["🐱", "Cat"], ["🌞", "Sun"], ["🐟", "Fish"], ["🚗", "Car"], ["📖", "Book"],
    ["🐘", "Elephant"], ["🌸", "Flower"], ["🍌", "Banana"], ["🐶", "Dog"], ["🌙", "Moon"], ["🏠", "House"],
  ];
  const shuffle = (a) => {
    const c = [...a];
    for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
    return c;
  };
  let score = 0, queue = [];
  const drawStars = () => {
    $("#stars").textContent = "★".repeat(score) + "☆".repeat(5 - score);
    $("#stars").setAttribute("aria-label", `${score} of 5 stars`);
  };
  const round = () => {
    const [emoji, answer] = queue.pop();
    $("#picture").textContent = emoji;
    replay($("#picture"), "pop");
    $("#feedback").textContent = "";
    const others = shuffle(deck.filter((d) => d[1] !== answer)).slice(0, 2).map((d) => d[1]);
    $("#choices").replaceChildren(...shuffle([answer, ...others]).map((word) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "choice"; b.textContent = word;
      b.addEventListener("click", () => pick(b, word === answer));
      return b;
    }));
  };
  const pick = (button, right) => {
    const mai = $("#gameMai");
    mai.classList.remove("jump", "shake");
    if (!right) {
      button.classList.add("bad"); button.disabled = true;
      $("#feedback").textContent = words[lang].no;
      replay(mai, "shake");
      return;
    }
    button.classList.add("good");
    $$(".choice").forEach((c) => { c.disabled = true; });
    score++; drawStars();
    replay(mai, "jump");
    rejoice(mai);
    confetti(...centerOf(button), score === 5 ? 160 : 45);
    $("#feedback").textContent = score === 5 ? words[lang].win : words[lang].yes;
    if (score === 5) $("#again").hidden = false;
    else setTimeout(round, 1100);
  };
  const start = () => {
    score = 0; queue = shuffle(deck); drawStars();
    $("#again").hidden = true;
    round();
  };
  $("#again").addEventListener("click", start);
  start();

  /* ---------- decoration ---------- */
  const sparkles = $("#sparkles");
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.className = "spark"; s.textContent = "✦";
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 70}%;font-size:${10 + Math.random() * 16}px;animation-delay:${-Math.random() * 3}s`;
    sparkles.append(s);
  }
  // repeat the marquee words so the -50% loop is seamless on wide screens
  const track = $("#track");
  track.innerHTML = track.innerHTML.repeat(6);

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- posts embedded from X ---------- */
  // To show specific posts, paste their links (or just the numeric IDs) between the brackets, e.g.
  //   "https://x.com/maimascotbsc/status/1234567890123456789"
  // While the list is empty, the page embeds the account's timeline instead.
  const POSTS = [
    "https://x.com/maimascotbsc/status/2131579127329337776",
  ];
  const PROFILE = "maimascotbsc";
  const xLang = { en: "en", vi: "vi", zh: "zh-cn" };
  let widgets, watch;
  const loadWidgets = () => widgets ||= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://platform.twitter.com/widgets.js"; s.async = true;
    s.onload = () => resolve(window.twttr); s.onerror = reject;
    document.head.append(s);
  });
  const embedFor = (item) => {
    const el = document.createElement("blockquote");
    const a = document.createElement("a");
    el.className = "twitter-tweet";
    Object.assign(el.dataset, { dnt: "true", theme: "light", conversation: "none", lang: xLang[lang] });
    const url = /^\d+$/.test(item) ? `https://twitter.com/i/status/${item}` : item.replace("//x.com/", "//twitter.com/");
    a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = dicts[lang].postsOpen;
    el.append(a);
    return el;
  };
  const timelineEmbed = () => {
    const a = document.createElement("a");
    a.className = "twitter-timeline"; a.href = `https://twitter.com/${PROFILE}`;
    Object.assign(a.dataset, { dnt: "true", theme: "light", height: "640", chrome: "noheader nofooter transparent", lang: xLang[lang] });
    a.textContent = `Posts by @${PROFILE}`;
    return a;
  };
  const renderPosts = async () => {
    const box = $("#posts-list");
    clearInterval(watch);
    const note = document.createElement("p");
    note.className = "posts-note"; note.dataset.i18n = "postsLoading"; note.textContent = dicts[lang].postsLoading;
    box.classList.remove("failed");
    box.classList.toggle("timeline", !POSTS.length);
    box.classList.toggle("single", POSTS.length === 1);
    box.replaceChildren(note, ...(POSTS.length ? POSTS.filter((p) => /^\d+$|^https:\/\/(x|twitter)\.com\//.test(p)).map(embedFor) : [timelineEmbed()]));
    const fail = () => { if (POSTS.length) { note.remove(); return; } box.classList.add("failed"); note.dataset.i18n = "postsFail"; note.textContent = dicts[lang].postsFail; };
    // an embed counts as shown once X has filled an iframe with content
    const shown = () => [...box.querySelectorAll("iframe")].some((f) => f.offsetHeight > 60);
    try { (await loadWidgets()).widgets.load(box); } catch { fail(); return; } // not awaited: X only resolves it once something rendered
    let ticks = 0;
    watch = setInterval(() => {
      ticks++;
      if (shown()) { clearInterval(watch); box.classList.remove("failed"); note.remove(); }
      else if (ticks === 6) fail();
      else if (ticks > 40) clearInterval(watch);
    }, 1500);
  };
  let postsShown = false;
  new IntersectionObserver((entries, obs) => {
    if (entries.some((e) => e.isIntersecting)) { postsShown = true; obs.disconnect(); renderPosts(); }
  }, { rootMargin: "500px 0px" }).observe($("#posts"));

  // stop hero animations while it is off screen (saves battery on phones)
  new IntersectionObserver(([entry]) => { entry.target.classList.toggle("paused", !entry.isIntersecting); }).observe($(".hero"));

  // highlight the section being read in the bottom tab bar
  const tabs = $$("#tabbar a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const tab = tabs.find((t) => t.hash === `#${entry.target.id}`);
      if (tab) tab.classList.toggle("on", entry.isIntersecting);
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  tabs.forEach((t) => spy.observe($(t.hash)));

  let saved;
  try { saved = localStorage.getItem("mai-lang"); } catch {}
  if (saved === "vi" || saved === "zh") setLang(saved);
})();

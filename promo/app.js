/* ============================================================
   CatGPT · 整活放映室 — player, TTS narration, interactive demo
   No dependencies. No network requests for content.
   ============================================================ */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const pad = (n) => String(n).padStart(2, '0');
  const fmt = (sec) => {
    const s = Math.max(0, Math.floor(sec + 0.0001));
    return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  };

  /* ---------- the cat mark (an editorial take on the house cat) ---------- */
  const CAT_MARK = [
    '<svg class="cat-mark cat" viewBox="0 0 100 92" aria-hidden="true">',
    '<path fill="currentColor" d="M13.5 40 17.6 4.5l23.1 18.7c6.1-2.4 12.6-2.4 18.6 0l23.1-18.7L86.5 40c8 11.8 8.3 27.7-.6 38.1C78.5 87 67.7 90 50 90s-28.5-3-35.9-11.9C5.2 67.7 5.5 51.8 13.5 40Z"/>',
    '<ellipse cx="34" cy="51.5" rx="4.8" ry="7.4" fill="var(--cat-eye,#f7f4ec)"/>',
    '<ellipse cx="66" cy="51.5" rx="4.8" ry="7.4" fill="var(--cat-eye,#f7f4ec)"/>',
    '<circle cx="34.7" cy="52.3" r="2.15" fill="#26251f"/><circle cx="65.3" cy="52.3" r="2.15" fill="#26251f"/>',
    '<path d="M50 61.2c-4 0-7.1 2.6-7.1 5.1 0 3.7 7.1 8.1 7.1 8.1s7.1-4.4 7.1-8.1c0-2.5-3.1-5.1-7.1-5.1Z" fill="var(--cat-nose,#c0533a)"/>',
    '</svg>'
  ].join('');

  /* ---------- tiny markup helpers for animated text ---------- */
  const chars = (text, start = 0, step = 0.16) =>
    Array.from(text).map((ch, i) =>
      `<span class="ch" style="--d:${(start + i * step).toFixed(3)}s">${ch === ' ' ? '&nbsp;' : ch}</span>`
    ).join('');

  const typed = (text) =>
    Array.from(text).map((ch, i) => `<span class="t-ch" style="--i:${i}">${ch}</span>`).join('');

  const dots = '<span class="dots"><i></i><i></i><i></i></span>';

  /* ============================================================
     THE FILM — ten scenes, timed to a ~02:13 runtime
     ============================================================ */
  const scenes = [
    /* 01 — cold open: one hundred million */
    {
      duration: 7.0, voice: 'rounded', rate: 0.93,
      narration: '人工智能，正在改变世界。至少，它是这么说的。',
      html: `
        <div class="s1-prompt">
          <div class="s1-prompt-label">深 夜 · 一 个 亿 的 野 心</div>
          <div class="s1-prompt-text">${typed('帮我写一份能融资一个亿的商业计划书')}<span class="caret"></span></div>
        </div>
        <div class="s1-chat">
          <div class="s1-head">
            ${CAT_MARK}<strong>CatGPT</strong>
            <span class="tag">0.1.0-dev.1 · 在线，且只会喵</span>
          </div>
          <div class="s1-body">
            <div class="s1-user"><div class="bubble">帮我写一份能融资一个亿的商业计划书</div></div>
            <div class="s1-think">
              <div class="avatar">${CAT_MARK}</div>
              <div class="bubble">本喵正在思考${dots}</div>
            </div>
            <div class="s1-reply">
              <div class="avatar">${CAT_MARK}</div>
              <div class="bubble">${chars('喵喵喵喵哦', 4.36, 0.18)}</div>
            </div>
          </div>
          <div class="s1-stamp">估值：一个喵</div>
        </div>`
    },

    /* 02 — title card: the warm-paper editorial reveal */
    {
      duration: 7.8, voice: 'rounded', rate: 1.05,
      narration: 'CatGPT，一个不管你说什么，都只会喵喵叫的聊天页面。',
      html: `
        <div class="s2-copy">
          <div class="s2-eyebrow a-fade" style="--d:.08s">CATGPT · 0.1.0-dev.1 / 整活发布会</div>
          <h1 class="s2-title a-rise" style="--d:.18s">CATGPT<span class="dot">.</span></h1>
          <div class="s2-sub a-rise" style="--d:.58s">一个不管你说什么，都只会<mark>喵喵叫</mark>的聊天页面。</div>
          <div class="s2-chips">
            <span class="chip a-rise" style="--d:.86s">纯前端</span>
            <span class="chip a-rise" style="--d:.94s">不发任何网络请求</span>
            <span class="chip a-rise" style="--d:1.02s">五种语言</span>
            <span class="chip a-rise" style="--d:1.10s">一码三端</span>
          </div>
        </div>
        <div class="s2-app-wrap">
          <div class="s2-app">
            <div class="s2-side">
              <div class="s2-sbrand">CatGPT</div>
              <div class="s2-new">＋ 新建对话</div>
              <div class="s2-slist">
                <div class="s2-sitem on">给我讲个笑话</div>
                <div class="s2-sitem">写一首诗</div>
                <div class="s2-sitem">明天会更好吗</div>
                <div class="s2-sitem">帮我做个决定</div>
              </div>
              <div class="s2-sfoot">CatGPT · 纯前端<br>不发任何网络请求</div>
            </div>
            <div class="s2-main">
              <div class="s2-mhead">${CAT_MARK}<strong>CatGPT</strong><span>本喵在线</span></div>
              <div class="s2-msg u"><div class="who">你</div><div class="bb">给我讲个笑话</div></div>
              <div class="s2-msg c"><div class="who">喵</div><div class="bb">喵喵喵喵喵喵喵~</div></div>
              <div class="s2-composer">说点什么吧，本喵会认真喵……<span class="sbtn">↑</span></div>
            </div>
          </div>
        </div>`
    },

    /* 03 — rapid fire Q&A */
    {
      duration: 10.5, voice: 'rounded', rate: 1.06,
      narration: '写一首诗？喵。做一个决定？喵。问它量子力学？它用英文回你两声：Meow Meow。',
      html: `
        <div class="s3-qmark" aria-hidden="true">?</div>
        <div class="s3-head">
          <span class="s3-kicker">ROUND 03 · 快问快答</span>
          <h2>它到底会什么？</h2>
          <span class="side">三连问，现场翻车</span>
        </div>
        <div class="s3-cards">
          <div class="q-card c1" style="--d:.25s;--accent:var(--forest)">
            <div class="q-meta"><span>测试 <span class="num">01</span> / 文学</span><span>～</span></div>
            <div class="q-user">写一首诗</div>
            <div class="q-answer">
              <div class="q-awho">${CAT_MARK}CatGPT 回复</div>
              <div class="q-reply c1">${chars('喵喵喵喵喵呀', 0.64, 0.13)}</div>
              <div class="q-note">情绪饱满，平仄随缘。</div>
            </div>
          </div>
          <div class="q-card c2" style="--d:2.45s;--accent:var(--clay)">
            <div class="q-meta"><span>测试 <span class="num">02</span> / 人生</span><span>～</span></div>
            <div class="q-user">帮我做个决定</div>
            <div class="q-answer">
              <div class="q-awho">${CAT_MARK}CatGPT 回复</div>
              <div class="q-reply c2">${chars('喵喵喵喵喵喵喵！', 2.84, 0.145)}</div>
              <div class="q-note">建议：听喵的，别做决定。</div>
            </div>
          </div>
          <div class="q-card c3" style="--d:4.95s;--accent:var(--forest)">
            <div class="q-meta"><span>测试 <span class="num">03</span> / 物理</span><span>～</span></div>
            <div class="q-user">Explain quantum physics</div>
            <div class="q-answer">
              <div class="q-awho">${CAT_MARK}CatGPT 回复</div>
              <div class="q-reply c3">${chars('Meow Meow.', 5.34, 0.14)}</div>
              <div class="q-note">两喵。多一声都算加班。</div>
            </div>
          </div>
        </div>`
    },

    /* 04 — the "secret sauce": modulo */
    {
      duration: 20.6, voice: 'rounded', rate: 1.18,
      narration: '你以为它背后是千亿参数、海量数据、算力集群？都没有。它没有模型，没有后端，连一个网络请求都不发。全部的智能，就藏在这几行代码里：你输入的字数，对 7 取余，决定它喵几声。所以，它不是懂你。它只是数了数你打了几个字。',
      html: `
        <div class="s4-hype">
          <div class="s4-hype-label a-fade" style="--d:.2s">你 以 为 它 背 后 是</div>
          <div class="s4-hype-words">
            <span class="w1 a-rise" style="--d:.32s">千亿参数</span>
            <span class="w2 a-rise" style="--d:.52s">海量数据</span>
            <span class="w3 a-rise" style="--d:.72s">算力集群</span>
          </div>
          <div class="s4-none">都没有。</div>
        </div>
        <div class="s4-reveal">
          <div class="s4-code">
            <div class="s4-code-head"><i></i><i></i><i></i><span>core/src/domain/meow.ts</span></div>
            <div class="s4-code-body"><span class="cl"><span class="tok-c">/** 喵叫生成器 —— 本项目的全部“智能”所在。 */</span></span>
<span class="cl"></span>
<span class="cl"><span class="tok-k">export function</span> <span class="tok-f">generateMeow</span>(input: <span class="tok-p">string</span>, locale: <span class="tok-p">MeowLocale</span>, seed = <span class="tok-n">0</span>): <span class="tok-p">string</span> {</span>
<span class="cl hl" style="--hd:12.3s">  <span class="tok-k">const</span> length = Array.from(input.trim()).length;</span>
<span class="cl"><span class="tok-c">  // 用 7 取余决定喵的次数（1~7 声）</span></span>
<span class="cl hl" style="--hd:14.85s">  <span class="tok-k">const</span> count = Math.max(<span class="tok-n">1</span>, Math.min(<span class="tok-n">7</span>, (length % <span class="tok-n">7</span>) + (seed % <span class="tok-n">3</span>)));</span>
<span class="cl">  <span class="tok-k">const</span> unit = UNIT[locale];</span>
<span class="cl">  <span class="tok-k">const</span> tails = TAIL[locale];</span>
<span class="cl">  <span class="tok-k">const</span> tail = tails[(length + seed) % TAIL[locale].length];</span>
<span class="cl"><span class="tok-dim">  ...</span></span></div>
          </div>
          <div class="s4-side">
            <div class="s4-counters">
              <div class="s4-spec-title">配置清单 / SPEC</div>
              <div class="s4-row" style="--d:5.45s"><div class="label">模型参数<small>PARAMETERS</small></div><div class="zero">0</div></div>
              <div class="s4-row" style="--d:5.85s"><div class="label">训练数据<small>TRAINING DATA</small></div><div class="zero">0</div></div>
              <div class="s4-row" style="--d:6.25s"><div class="label">后端服务器<small>SERVERS</small></div><div class="zero">0</div></div>
              <div class="s4-row" style="--d:6.65s"><div class="label">网络请求<small>NETWORK CALLS</small></div><div class="zero">0</div></div>
            </div>
            <div class="s4-calc">
              <div class="s4-calc-k">以开场那句为例 / LIVE CALC</div>
              <div class="s4-calc-q">「<b>帮我写一份能融资一个亿的商业计划书</b>」</div>
              <div class="s4-equation">
                <div class="s4-eq"><span>字数 length</span><b>17</b></div>
                <div class="s4-eq"><span>17 % 7</span><b>3</b></div>
                <div class="s4-eq hot"><span>3 + 种子 1</span><b>4</b></div>
              </div>
              <div class="s4-ans"><span class="k">结果</span><span class="v">喵喵喵喵<em>哦</em></span></div>
              <div class="s4-calc-note">// 内容不参与语义，只影响喵的数量。</div>
            </div>
          </div>
        </div>`
    },

    /* 05 — it thinks (for 0.5–1.2 seconds) */
    {
      duration: 12.4, voice: 'rounded', rate: 1.1,
      narration: '更感人的是，它还会思考。每次回复前，本喵都要沉思零点五到一点二秒。虽然它思考的唯一问题是：这次，该喵几声。',
      html: `
        <div class="s5-head">
          <div class="s5-kicker a-fade" style="--d:.06s">SCENE 05 / 深度思考（物理意义）</div>
          <h2 class="a-rise" style="--d:.12s">它真的，会思考。</h2>
        </div>
        <div class="s5-composer">
          <div class="s5-typed">${chars('老板画的饼能吃吗', 0.78, 0.085)}<span class="caret"></span></div>
          <div class="s5-send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 20.4 21.8 12 3.4 3.6l.02 6.5L16 12 3.42 13.9z"/></svg></div>
        </div>
        <div class="s5-think">
          <div class="avatar">${CAT_MARK}</div>
          <div class="bubble">本喵正在思考${dots}</div>
        </div>
        <div class="s5-reply">
          <div class="avatar">${CAT_MARK}</div>
          <div class="bubble">${chars('喵喵～', 6.38, 0.15)}</div>
        </div>
        <div class="s5-toast"><span class="tick">✓</span>已复制 · 去发给老板吧</div>
        <div class="s5-ghost"><i></i>本题真实耗时 896 ms · 多出来的时间是在想要不要多喵一声</div>
        <div class="s5-clock">
          <div class="s5-clock-k">思考耗时公式<span>THINK()</span></div>
          <div class="s5-formula"><span class="k">think</span> = 500 +<br><span class="indent">(字数 × 137) % 700</span><br><span class="op">// 单位：毫秒</span></div>
          <div class="s5-divider"></div>
          <div class="s5-range"><span class="big">0.5–1.2</span><span class="unit">秒</span></div>
          <div class="s5-range-label">每次回复前的“深思熟虑”</div>
          <div class="s5-this">本题：8 个字 → 896 ms</div>
        </div>`
    },

    /* 06 — five languages, one meow */
    {
      duration: 14.0, voice: 'rounded', rate: 1.06,
      narration: '格局打开。CatGPT 支持中、繁、英、日、韩五种语言，还能自动识别系统语言。不管你用哪国话问它，它都坚持用同一种方式回答：喵。',
      html: `
        <div class="s6-head">
          <div>
            <div class="s6-kicker">FIVE LOCALES / 五语同声</div>
            <h2>格局，打开。</h2>
          </div>
          <div class="s6-note"><b></b>自动识别系统语言<br>手动选择会被记住</div>
        </div>
        <div class="lang-row">
          <div class="lang-card clay" style="--d:.35s">
            <div class="lang-glyph">喵</div>
            <div class="lang-code">ZH-CN / 01</div>
            <div class="lang-name">简体中文</div>
            <div class="lang-rule"></div>
            <div class="lang-tag">不管你说什么，本喵只会喵喵叫。</div>
            <div class="lang-wave"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
          <div class="lang-card" style="--d:1.25s">
            <div class="lang-glyph">喵</div>
            <div class="lang-code">ZH-TW / 02</div>
            <div class="lang-name">繁體中文</div>
            <div class="lang-rule"></div>
            <div class="lang-tag">不管你說什麼，本喵只會喵喵叫。</div>
            <div class="lang-wave"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
          <div class="lang-card en clay" style="--d:2.05s">
            <div class="lang-glyph">Meow</div>
            <div class="lang-code">EN-US / 03</div>
            <div class="lang-name">English</div>
            <div class="lang-rule"></div>
            <div class="lang-tag">No matter what you say, I only meow.</div>
            <div class="lang-wave"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
          <div class="lang-card ja" style="--d:2.85s">
            <div class="lang-glyph">ニャ</div>
            <div class="lang-code">JA-JP / 04</div>
            <div class="lang-name">日本語</div>
            <div class="lang-rule"></div>
            <div class="lang-tag">何を言っても、ニャーとしか言いません。</div>
            <div class="lang-wave"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
          <div class="lang-card ko clay" style="--d:3.65s">
            <div class="lang-glyph">야옹</div>
            <div class="lang-code">KO-KR / 05</div>
            <div class="lang-name">한국어</div>
            <div class="lang-rule"></div>
            <div class="lang-tag">뭐를 말해도, 야옹만 합니다.</div>
            <div class="lang-wave"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
        </div>
        <div class="s6-foot">
          <div class="left"><i></i>FIVE LANGUAGES · ONE MEOW · 自动识别 / 手动切换</div>
          <div class="right">国际化，但只国际化了一个字。</div>
        </div>`
    },

    /* 07 — one codebase, three platforms */
    {
      duration: 15.8, voice: 'rounded', rate: 1.14,
      narration: '更离谱的是，这么个只会喵的页面，我们还做了一码三端：网页、uTools、ZTools 全都能用。别的 AI 帮你写代码；CatGPT 只负责在你代码跑不通的时候，陪你一起喵。',
      html: `
        <div class="s7-left">
          <div class="s7-kicker">ONE CODE · THREE PLATFORMS</div>
          <h2 class="a-rise" style="--d:.12s">一码三端<span class="dot">。</span></h2>
          <div class="s7-sub a-rise" style="--d:.26s">同一个喵，三个地方让你被喵。</div>
          <div class="s7-platforms">
            <div class="s7-platform" style="--d:.42s">
              <div class="pk"><span>01 / WEB</span><b>✓</b></div>
              <div class="pname">网页版</div>
              <div class="pdesc">浏览器打开即喵</div>
            </div>
            <div class="s7-platform" style="--d:.62s">
              <div class="pk"><span>02 / PLUGIN</span><b>✓</b></div>
              <div class="pname">uTools</div>
              <div class="pdesc">桌面插件形态</div>
            </div>
            <div class="s7-platform" style="--d:.82s">
              <div class="pk"><span>03 / PLUGIN</span><b>✓</b></div>
              <div class="pname">ZTools</div>
              <div class="pdesc">桌面插件形态</div>
            </div>
          </div>
          <div class="s7-foot"><i></i>ONE CODE · THREE PLATFORMS · ZERO PROBLEMS SOLVED</div>
        </div>
        <div class="s7-right">
          <div class="s7-term">
            <div class="s7-term-head"><i></i><i></i><i></i><span>终端 — 你的代码</span></div>
            <div class="s7-term-body"><span class="cmd">$ pnpm build</span>
<span class="err">✖ ERROR  编译失败</span>
TypeError: Cannot read properties of undefined
<span class="dim">    at 你的代码.ts:42:13</span></div>
          </div>
          <div class="s7-cat">
            <div class="s7-cat-head">${CAT_MARK}<strong>CatGPT</strong><span>在线，但帮不上忙</span></div>
            <div class="s7-cat-body">
              <div class="u-msg">代码又跑不通了</div>
              <div class="c-msg">${chars('喵喵～', 12.06, 0.28)}</div>
            </div>
          </div>
        </div>`
    },

    /* 08 — rigorous testing */
    {
      duration: 16.2, voice: 'rounded', rate: 1.13,
      narration: '再做个严谨的测试。问它在吗？它回：喵喵喵……很敷衍。让它改简历？它回：喵！态度很明确。问它男朋友为什么不回消息？它听完，哭了。',
      html: `
        <div class="s8-head a-fade" style="--d:.08s">
          <span class="s8-kicker">LAB TEST / 实测现场</span>
          <h2>它到底是不是人工智能？</h2>
        </div>
        <div class="s8-stamp">经鉴定：是一只猫</div>
        <div class="s8-rows">
          <div class="s8-row" style="--d:2.2s">
            <div class="s8-idx">01</div>
            <div class="s8-q"><span class="bb">在吗</span></div>
            <div class="s8-arrow">→</div>
            <div class="s8-a">
              <div class="who">${CAT_MARK}CatGPT · 本喵</div>
              <div class="s8-reply">${chars('喵喵喵…', 2.74, 0.15)}</div>
            </div>
          </div>
          <div class="s8-row" style="--d:6.25s">
            <div class="s8-idx">02</div>
            <div class="s8-q"><span class="bb">帮我改一下简历</span></div>
            <div class="s8-arrow">→</div>
            <div class="s8-a">
              <div class="who">${CAT_MARK}CatGPT · 本喵</div>
              <div class="s8-reply">${chars('喵！', 6.84, 0.2)}</div>
            </div>
          </div>
          <div class="s8-row sad" style="--d:10.25s">
            <div class="s8-idx">03</div>
            <div class="s8-q"><span class="bb">我男朋友为什么不回我消息</span></div>
            <div class="s8-arrow">→</div>
            <div class="s8-a">
              <div class="who">${CAT_MARK}CatGPT · 本喵</div>
              <div class="s8-reply">${chars('喵喵喵喵喵喵呜', 10.88, 0.17)}</div>
            </div>
          </div>
        </div>`
    },

    /* 09 — the quiet one */
    {
      duration: 16.0, voice: 'rounded', rate: 0.92,
      narration: '在所有 AI 都在努力变聪明的时候，CatGPT 什么都没学。它不会写方案，不会做 PPT，也不会替你回消息。但它会安安静静听你说完，然后认真地回你一声：喵。',
      html: `
        <div class="mote m1"></div><div class="mote m2"></div><div class="mote m3"></div><div class="mote m4"></div>
        <div class="s9-wm">${CAT_MARK}</div>
        <div class="s9-inner">
          <div class="s9-top">
            <div class="k">在所有 AI 都在努力变聪明的时候</div>
            <h2>它什么都没学。</h2>
          </div>
          <div class="s9-thread">
            <div class="s9-user">
              <div class="who">你 · 凌晨 1:47</div>
              <div class="bb">${chars('我好累', 0.78, 0.24)}<span class="s9-caret"></span></div>
            </div>
            <div class="s9-replies">
              <div class="s9-think">
                <div class="av">${CAT_MARK}</div>
                <div class="tx">本喵正在思考${dots}</div>
              </div>
              <div class="s9-cat">
                <div class="av">${CAT_MARK}</div>
                <div class="col">
                  <div class="who">CatGPT · 本喵</div>
                  <div class="bb">${chars('喵喵喵喵哦', 8.05, 0.5)}</div>
                </div>
              </div>
            </div>
            <div class="s9-line"><span class="mark">——</span>它不一定懂你。但它真的，只会喵。<span class="mark">——</span></div>
          </div>
        </div>`
    },

    /* 10 — call to action, then credits roll */
    {
      duration: 13.0, voice: 'rounded', rate: 1.14,
      narration: 'CatGPT，喵一下。纯前端，免登录，打开就能被喵。网页版、uTools、ZTools 都已上线，链接在简介和评论区，代码开源于 GitHub。喜欢的话记得三连；不点也行，反正本喵也只会喵。',
      html: `
        <div class="s10-grid"></div>
        <div class="s10-catwm">${CAT_MARK}</div>
        <div class="s10-copy">
          <div class="s10-kicker a-fade" style="--d:.08s">CATGPT · 0.1.0-dev.1 · 全球整活首发</div>
          <div class="s10-title a-rise" style="--d:.16s">CatGPT<span class="dot">.</span></div>
          <div class="s10-slogan a-rise" style="--d:.3s">喵一下<span class="dot">。</span></div>
          <div class="s10-sub a-rise" style="--d:.48s">纯前端 · 免登录 · 打开就能被喵。</div>
          <div class="s10-chips">
            <span style="--d:.96s">网页版</span>
            <span style="--d:1.06s">uTools 插件</span>
            <span style="--d:1.16s">ZTools 插件</span>
            <span style="--d:1.26s">MIT 开源</span>
          </div>
        </div>
        <div class="s10-ticket">
          <div class="s10-tk-head"><span class="k">ADMIT ONE CAT · 入场券</span>${CAT_MARK}</div>
          <div class="s10-tk-title">网页版，现已上线。</div>
          <a class="s10-url" href="https://app.catgpt.moruteaven.com/" target="_blank" rel="noopener noreferrer">app.catgpt.moruteaven.com</a>
          <div class="s10-tk-divider"></div>
          <div class="s10-tk-row"><span>uTools 插件</span><span>已上线</span></div>
          <div class="s10-tk-row"><span>ZTools 插件</span><span>已上线</span></div>
          <div class="s10-tk-row"><span>源代码</span><span>GitHub · MIT</span></div>
          <div class="s10-barcode"></div>
          <div class="s10-barcode-no">NO. 000000<br>仅供整活</div>
        </div>
        <div class="s10-seal">记得<br>三连</div>`
    }
  ];

  const DURATION_TOTAL = scenes.reduce((a, s) => a + s.duration, 0);
  const sceneStart = [];
  scenes.reduce((acc, s, i) => { sceneStart[i] = acc; return acc + s.duration; }, 0);

  /* ============================================================
     DOM hooks
     ============================================================ */
  const stage = $('#stage');
  const screenEl = $('#screen');
  const poster = $('#poster');
  const film = $('#film');
  const captionBand = $('#captionBand');
  const subtitle = $('#subtitle');
  const endOverlay = $('#endOverlay');
  const playBtn = $('#playBtn');
  const replayBtn = $('#replayBtn');
  const speedBtn = $('#speedBtn');
  const soundBtn = $('#soundBtn');
  const soundLabel = $('#soundLabel');
  const progressFill = $('#progressFill');
  const ctrlMarks = $('#ctrlMarks');
  const timeLabel = $('#timeLabel');
  const posterPlay = $('#posterPlay');
  const endReplay = $('#endReplay');

  // static cat marks
  $('#brandCat').innerHTML = CAT_MARK;
  $('#posterCat').innerHTML = CAT_MARK;
  $('#pcAvatar').innerHTML = CAT_MARK;
  $('#endCat').innerHTML = CAT_MARK;
  $('#demoBrandCat').innerHTML = CAT_MARK;
  $('#rollCat').innerHTML = CAT_MARK;
  poster.style.setProperty('--cat-eye', 'var(--paper)');

  // The film is art-directed at 1280×720; scale that whole stage to the player width.
  function fitStage() {
    const scale = screenEl.clientWidth / 1280;
    stage.style.transform = `scale(${scale})`;
  }
  fitStage();
  window.addEventListener('resize', fitStage);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fitStage).observe(screenEl);

  /* ============================================================
     Player
     ============================================================ */
  const state = {
    scene: 0,
    elapsed: 0,
    playing: false,
    ended: false,
    started: false,
    speed: 1,
    lastTs: 0,
    raf: 0
  };

  let tts = null;
  let ttsReady = false;
  let voiceOn = false;

  const clampRate = (r) => Math.min(1.5, Math.max(0.7, r));

  function setAllAnimationsRate() {
    if (!film.firstElementChild) return;
    film.getAnimations({ subtree: true }).forEach((a) => { a.playbackRate = state.speed; });
  }

  function pauseAnimations() {
    if (!film.firstElementChild) return;
    film.getAnimations({ subtree: true }).forEach((a) => { try { a.pause(); } catch (e) {} });
  }

  function playAnimations() {
    if (!film.firstElementChild) return;
    film.getAnimations({ subtree: true }).forEach((a) => { a.playbackRate = state.speed; try { a.play(); } catch (e) {} });
  }

  function speakScene(i) {
    if (!tts || !voiceOn || !state.playing) return;
    const sc = scenes[i];
    try {
      const p = tts.speak(sc.narration, { voice: sc.voice || 'rounded', rate: clampRate(sc.rate * state.speed) });
      if (p && p.catch) p.catch((err) => {
        if (err && err.code === 'unavailable') {
          voiceOn = false;
          soundBtn.disabled = true;
          soundBtn.classList.add('is-off');
          soundLabel.textContent = '字幕版（无音轨）';
        }
      });
    } catch (e) {}
  }

  async function initTts() {
    try {
      if (window.claude && typeof window.claude.use === 'function') {
        tts = await window.claude.use('tts');
      }
    } catch (e) { tts = null; }
    ttsReady = true;
    if (tts) {
      voiceOn = true;
      soundBtn.disabled = false;
      soundBtn.classList.remove('is-off');
      soundLabel.textContent = '旁白 · AI 实验音轨';
      soundBtn.title = '开关旁白（AI 实验音轨，点击开关）';
      if (state.playing) speakScene(state.scene);
    } else {
      voiceOn = false;
      soundBtn.disabled = true;
      soundBtn.classList.add('is-off');
      soundLabel.textContent = '字幕版';
      soundBtn.title = '当前环境未提供旁白音轨，已自动切换为字幕版';
    }
  }

  function showScene(i) {
    const sc = scenes[i];
    state.scene = i;
    state.elapsed = 0;
    film.innerHTML = `<div class="scene s${i + 1}">${sc.html}</div>`;
    subtitle.textContent = sc.narration;
    subtitle.classList.toggle('is-long', sc.narration.length > 42);
    subtitle.classList.toggle('is-very-long', sc.narration.length > 82);
    captionBand.classList.remove('is-hidden');
    requestAnimationFrame(() => {
      if (state.playing) playAnimations(); else { pauseAnimations(); setAllAnimationsRate(); }
    });
    updateProgress();
    if (state.playing) speakScene(i);
  }

  function updateProgress() {
    const before = sceneStart[state.scene] || 0;
    const total = state.ended ? DURATION_TOTAL : Math.min(DURATION_TOTAL, before + state.elapsed);
    const pct = DURATION_TOTAL ? (total / DURATION_TOTAL) * 100 : 0;
    progressFill.style.width = pct.toFixed(2) + '%';
    timeLabel.textContent = `${fmt(total)} / ${fmt(DURATION_TOTAL)}`;
  }

  function setPlayingUI() {
    playBtn.classList.toggle('is-playing', state.playing);
    playBtn.setAttribute('aria-label', state.playing ? '暂停' : '播放');
    if (state.playing) playBtn.title = '暂停（空格）'; else playBtn.title = '播放（空格）';
  }

  function tick(ts) {
    if (!state.playing) return;
    if (!state.lastTs) state.lastTs = ts;
    let dt = (ts - state.lastTs) / 1000;
    state.lastTs = ts;
    if (dt > 0.2) dt = 0.2;
    if (dt < 0) dt = 0;
    state.elapsed += dt * state.speed;
    const sc = scenes[state.scene];
    if (state.elapsed >= sc.duration) {
      const carry = state.elapsed - sc.duration;
      if (state.scene < scenes.length - 1) {
        state.scene += 1;
        state.elapsed = 0;
        showScene(state.scene);
      } else {
        finishFilm();
        return;
      }
    }
    updateProgress();
    state.raf = requestAnimationFrame(tick);
  }

  function startFilm() {
    cancelAnimationFrame(state.raf);
    if (tts) { try { tts.stop && tts.stop().catch(() => {}); } catch (e) {} }
    state.ended = false;
    state.started = true;
    state.playing = true;
    state.speed = 1;
    speedBtn.textContent = '1×';
    state.lastTs = 0;
    endOverlay.classList.remove('show');
    endOverlay.setAttribute('aria-hidden', 'true');
    poster.classList.add('hidden');
    poster.style.display = 'none';
    captionBand.classList.remove('is-hidden');
    setPlayingUI();
    showScene(0);
    state.raf = requestAnimationFrame(tick);
  }

  function pauseFilm() {
    if (!state.playing) return;
    state.playing = false;
    cancelAnimationFrame(state.raf);
    state.lastTs = 0;
    pauseAnimations();
    if (tts) { try { tts.pause && tts.pause().catch(() => {}); } catch (e) {} }
    setPlayingUI();
  }

  function resumeFilm() {
    if (state.ending) return;
    if (state.ended) { startFilm(); return; }
    if (!state.started) { startFilm(); return; }
    state.playing = true;
    state.lastTs = 0;
    playAnimations();
    if (tts) {
      try {
        const p = tts.resume ? tts.resume() : null;
        if (p && p.catch) p.catch(() => { speakScene(state.scene); });
      } catch (e) { speakScene(state.scene); }
    }
    setPlayingUI();
    state.raf = requestAnimationFrame(tick);
  }

  function togglePlay() {
    if (state.ended) { startFilm(); return; }
    if (state.playing) pauseFilm(); else resumeFilm();
  }

  function finishFilm() {
    state.playing = false;
    state.ended = true;
    cancelAnimationFrame(state.raf);
    progressFill.style.width = '100%';
    timeLabel.textContent = `${fmt(DURATION_TOTAL)} / ${fmt(DURATION_TOTAL)}`;
    setPlayingUI();
    if (tts) { try { tts.stop && tts.stop().catch(() => {}); } catch (e) {} }
    endOverlay.classList.add('show');
    endOverlay.setAttribute('aria-hidden', 'false');
  }

  posterPlay.addEventListener('click', startFilm);
  endReplay.addEventListener('click', startFilm);
  replayBtn.addEventListener('click', startFilm);
  playBtn.addEventListener('click', togglePlay);

  speedBtn.addEventListener('click', () => {
    // 1.25× is the fastest narration the voice engine can read while staying in sync
    state.speed = state.speed === 1 ? 1.25 : 1;
    speedBtn.textContent = state.speed === 1 ? '1×' : '1.25×';
    setAllAnimationsRate();
    if (tts && state.playing) {
      try {
        const sc = scenes[state.scene];
        if (tts.setRate) tts.setRate(clampRate(sc.rate * state.speed)).catch(() => {});
      } catch (e) {}
    }
  });

  soundBtn.addEventListener('click', () => {
    if (!tts) return;
    voiceOn = !voiceOn;
    soundBtn.classList.toggle('is-off', !voiceOn);
    soundLabel.textContent = voiceOn ? '旁白 · AI 实验音轨' : '旁白 · 已关';
    if (!voiceOn) {
      try { tts.stop && tts.stop().catch(() => {}); } catch (e) {}
    } else if (state.playing) {
      speakScene(state.scene);
    }
  });

  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, button, a')) return;
    if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); togglePlay(); }
    else if (e.key === 'r' || e.key === 'R') { startFilm(); }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.playing) pauseFilm();
  });

  // chapter marks on the progress bar
  sceneStart.forEach((s, i) => {
    if (i === 0) return;
    const el = document.createElement('span');
    el.style.left = ((s / DURATION_TOTAL) * 100).toFixed(2) + '%';
    el.title = `第 ${i + 1} 幕`;
    ctrlMarks.appendChild(el);
  });
  timeLabel.textContent = `00:00 / ${fmt(DURATION_TOTAL)}`;

  // optional debug deep-link: ?scene=4 (still frame, all animations settled)
  const params = new URLSearchParams(location.search);
  function debugScene() {
    const n = parseInt(params.get('scene'), 10);
    if (!(n >= 1 && n <= scenes.length)) return false;
    poster.classList.add('hidden');
    poster.style.display = 'none';
    state.started = true;
    state.ended = false;
    showScene(n - 1);
    // freeze on the final composed frame of this scene
    requestAnimationFrame(() => {
      film.getAnimations({ subtree: true }).forEach((a) => { try { a.finish(); } catch (e) {} });
    });
    return true;
  }
  const isDebugStill = debugScene();

  // TTS is optional and only available inside the Magpie artifact viewer.
  if (!isDebugStill) initTts();
  else { soundBtn.disabled = true; soundBtn.classList.add('is-off'); soundLabel.textContent = '静帧预览'; }

  /* ============================================================
     HANDS-ON DEMO — literally the product's generator
     ============================================================ */
  // Mirrors core/src/domain/meow.ts (UNIT / TAIL / generateMeow)
  const MEOW_UNIT = { 'zh-CN': '喵', 'zh-TW': '喵', 'en-US': 'Meow', 'ja-JP': 'ニャ', 'ko-KR': '야옹' };
  const MEOW_TAIL = {
    'zh-CN': ['~', '！', '～', '…', '哦', '呀', '呜'],
    'zh-TW': ['~', '！', '～', '…', '喔', '呀', '嗚'],
    'en-US': ['~', '!', '...', '?', '!!', '.', '~'],
    'ja-JP': ['~', '！', '…', '♪', '。', 'ニャ', '～'],
    'ko-KR': ['~', '!', '...', '?', '!!', '.', '~']
  };

  function generateMeow(input, locale, seed = 0) {
    const length = Array.from(input.trim()).length;
    const count = Math.max(1, Math.min(7, (length % 7) + (seed % 3)));
    const unit = MEOW_UNIT[locale];
    const separator = locale === 'en-US' || locale === 'ko-KR' ? ' ' : '';
    const tails = MEOW_TAIL[locale];
    const tail = tails[(length + seed) % tails.length];
    return Array.from({ length: count }, () => unit).join(separator) + tail;
  }

  // UI copy adapted from core/src/i18n
  const LOCALES = {
    'zh-CN': {
      name: '简体中文', tagline: '不管你说什么，本喵只会喵喵叫。', placeholder: '说点什么吧，本喵会认真喵……',
      newChat: '新建对话', history: '历史对话', you: '你', cat: '喵', thinking: '本喵正在思考',
      suggestions: ['给我讲个笑话', '写一首诗', '帮我做个决定'],
      welcome: '喵~ 有什么想对本喵说的？本喵保证认真听，然后喵给你听。',
      empty: '还没有对话。', newLabel: '新建对话'
    },
    'zh-TW': {
      name: '繁體中文', tagline: '不管你說什麼，本喵只會喵喵叫。', placeholder: '說點什麼吧，本喵會認真喵……',
      newChat: '新開對話', history: '歷史對話', you: '你', cat: '喵', thinking: '本喵正在思考',
      suggestions: ['給我講個笑話', '寫一首詩', '幫我做個決定'],
      welcome: '喵~ 有什麼想對本喵說的？本喵保證認真聽，然後喵給你聽。',
      empty: '還沒有對話。', newLabel: '新開對話'
    },
    'en-US': {
      name: 'English', tagline: 'No matter what you say, I only meow.', placeholder: 'Say something, I will meow seriously...',
      newChat: 'New chat', history: 'History', you: 'You', cat: 'Meow', thinking: 'Meow is thinking',
      suggestions: ['Tell me a joke', 'Write a poem', 'Help me decide'],
      welcome: 'Meow~ Tell me anything. I promise to listen, then meow back.',
      empty: 'No chats yet.', newLabel: 'New chat'
    },
    'ja-JP': {
      name: '日本語', tagline: '何を言っても、ニャーとしか言いません。', placeholder: '何か話しかけてください、ニャーとします……',
      newChat: '新しいチャット', history: '履歴', you: 'あなた', cat: 'ニャ', thinking: 'ニャーと考え中',
      suggestions: ['今日の天気は？', '詩を書いて', '決めるのを手伝って'],
      welcome: 'ニャ~ 何か言いたいことは？ちゃんと聞いて、ニャーと返します。',
      empty: 'まだ会話はありません。', newLabel: '新しいチャット'
    },
    'ko-KR': {
      name: '한국어', tagline: '뭐를 말해도, 야옹만 합니다.', placeholder: '뭐든 말해보세요, 야옹할게요……',
      newChat: '새 채팅', history: '대화 기록', you: '나', cat: '야옹', thinking: '야옹 생각 중',
      suggestions: ['오늘 날씨 어때?', '시 써줘', '결정 도와줘'],
      welcome: '야옹~ 할 말이 있나요? 잘 듣고 야옹으로 답할게요.',
      empty: '아직 대화가 없어요.', newLabel: '새 채팅'
    }
  };

  const demoEl = {
    thread: $('#demoThread'), input: $('#demoInput'), send: $('#demoSend'), suggest: $('#demoSuggest'),
    lang: $('#demoLang'), newBtn: $('#demoNew'), histList: $('#demoHistoryList'),
    title: $('#demoTitle'), tagline: $('#demoTagline'), newLabel: $('#demoNewLabel'),
    histLabel: $('#demoHistoryLabel'), sfoot: $('#demoSfoot'), footNote: $('#demoFootNote'), count: $('#demoCount')
  };

  // history label based on locale; the uncompromising footer stays in Chinese as site chrome
  const demo = { locale: 'zh-CN', seed: 0, busy: false, token: 0, sessions: [], activeId: null };

  Object.keys(LOCALES).forEach((code) => {
    const o = document.createElement('option');
    o.value = code;
    o.textContent = LOCALES[code].name;
    demoEl.lang.appendChild(o);
  });
  demoEl.lang.value = 'zh-CN';

  function teardownDemoTimers() {
    demo.token += 1;
    demo.busy = false;
    demoEl.send.disabled = true;
  }

  function makeSession() {
    return { id: 's' + Math.random().toString(36).slice(2, 9), title: '', messages: [], createdAt: Date.now(), isDefault: true };
  }

  function newSession(resetSeed = true) {
    teardownDemoTimers();
    if (resetSeed) demo.seed = 0;
    demo.sessions = [makeSession()];
    demo.activeId = demo.sessions[0].id;
    renderDemo();
  }

  function currentSession() { return demo.sessions.find((s) => s.id === demo.activeId) || demo.sessions[0]; }

  function titleOf(session) {
    if (session.title) return session.title;
    const first = session.messages.find((m) => m.role === 'user');
    if (!first) return '';
    const txt = first.text.replace(/\s+/g, ' ').trim();
    return txt.length > 24 ? txt.slice(0, 24) + '…' : txt;
  }

  function renderHistory() {
    const L = LOCALES[demo.locale];
    demoEl.histList.innerHTML = '';
    if (demo.sessions.length === 1 && demo.sessions[0].messages.length <= 1) {
      const empty = document.createElement('div');
      empty.className = 'demo-empty';
      empty.textContent = L.empty + ' 问它点什么，反正它只会喵。';
      demoEl.histList.appendChild(empty);
      return;
    }
    demo.sessions.forEach((s) => {
      const row = document.createElement('div');
      row.className = 'demo-hist' + (s.id === demo.activeId ? ' on' : '');
      row.textContent = titleOf(s) || L.newLabel;
      demoEl.histList.appendChild(row);
    });
  }

  function makeMsg(role, text, extra = '') {
    const L = LOCALES[demo.locale];
    const wrap = document.createElement('div');
    wrap.className = 'msg ' + (role === 'user' ? 'user' : 'cat');
    const who = document.createElement('div');
    who.className = 'who';
    if (role === 'cat') { who.innerHTML = CAT_MARK; who.firstElementChild.classList.add('mini-cat'); who.appendChild(document.createTextNode(L.cat)); }
    else { who.textContent = L.you; }
    const bb = document.createElement('div');
    bb.className = 'bb ' + extra;
    wrap.appendChild(who);
    wrap.appendChild(bb);
    return { wrap, bb, who };
  }

  function renderMessages() {
    const L = LOCALES[demo.locale];
    const s = currentSession();
    demoEl.thread.innerHTML = '';
    if (!s.messages.length) {
      const { wrap, bb } = makeMsg('cat', '');
      bb.classList.add('welcome');
      bb.style.fontSize = '16px';
      bb.style.color = 'var(--ink-soft)';
      bb.textContent = L.welcome;
      demoEl.thread.appendChild(wrap);
    } else {
      s.messages.forEach((m) => {
        const { wrap, bb } = makeMsg(m.role, m.text);
        if (m.role === 'cat') {
          bb.innerHTML = '';
          const span = document.createElement('span');
          span.className = 'meow';
          span.textContent = m.text;
          bb.appendChild(span);
        } else {
          bb.textContent = m.text;
        }
        demoEl.thread.appendChild(wrap);
      });
    }
    scrollDemo();
  }

  function scrollDemo() {
    requestAnimationFrame(() => { demoEl.thread.scrollTop = demoEl.thread.scrollHeight; });
  }

  function renderSuggestions() {
    const L = LOCALES[demo.locale];
    demoEl.suggest.innerHTML = '';
    L.suggestions.forEach((text) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.addEventListener('click', () => {
        if (demo.busy) return;
        demoEl.input.value = text;
        updateCount();
        sendDemo();
      });
      demoEl.suggest.appendChild(b);
    });
  }

  function renderDemoChrome() {
    const L = LOCALES[demo.locale];
    demoEl.lang.value = demo.locale;
    demoEl.title.textContent = 'CatGPT';
    demoEl.tagline.textContent = L.tagline;
    demoEl.newLabel.textContent = L.newChat;
    demoEl.histLabel.textContent = L.history;
    demoEl.input.placeholder = L.placeholder;
    demoEl.sfoot.innerHTML = 'CatGPT · 纯前端<br>不发任何网络请求';
  }

  function renderDemo() {
    renderDemoChrome();
    renderMessages();
    renderSuggestions();
    renderHistory();
    updateCount();
    demoEl.send.disabled = true;
  }

  function updateCount() {
    demoEl.count.textContent = `${Array.from(demoEl.input.value).length} / 120`;
    demoEl.send.disabled = demo.busy || !demoEl.input.value.trim();
  }

  function sendDemo() {
    const text = demoEl.input.value.trim();
    if (!text || demo.busy) return;
    const s = currentSession();
    const L = LOCALES[demo.locale];
    demo.seed += 1;
    const seed = demo.seed;
    const locale = demo.locale;
    s.messages.push({ role: 'user', text });
    demoEl.input.value = '';
    demo.busy = true;
    demo.token += 1;
    const token = demo.token;
    updateCount();
    renderMessages();
    renderHistory();
    scrollDemo();

    const reply = generateMeow(text, locale, seed);
    // Same fake "thinking" delay as core/src/ui/App.tsx
    const think = 500 + ((text.length * 137) % 700);

    // The thinking bubble is shown immediately while the cat "ponders".
    const thinkNode = makeMsg('cat', '', 'thinking');
    thinkNode.bb.textContent = L.thinking;
    const dotsEl = document.createElement('span');
    dotsEl.className = 'dots';
    dotsEl.innerHTML = '<i></i><i></i><i></i>';
    thinkNode.bb.appendChild(dotsEl);
    demoEl.thread.appendChild(thinkNode.wrap);
    scrollDemo();

    setTimeout(() => {
      if (token !== demo.token) return;
      thinkNode.wrap.remove();
      const out = makeMsg('cat', '');
      const meowSpan = document.createElement('span');
      meowSpan.className = 'meow';
      out.bb.appendChild(meowSpan);
      demoEl.thread.appendChild(out.wrap);
      scrollDemo();

      // Typewriter: reveal the meow character by character (min. 600ms like the app)
      const charsArr = Array.from(reply);
      const per = Math.max(45, 600 / Math.max(1, charsArr.length));
      let idx = 0;
      const timer = setInterval(() => {
        if (token !== demo.token) { clearInterval(timer); return; }
        idx += 1;
        meowSpan.textContent = charsArr.slice(0, idx).join('');
        scrollDemo();
        if (idx >= charsArr.length) {
          clearInterval(timer);
          // wait 120ms after typing finishes, then commit (mirrors App.tsx)
          setTimeout(() => {
            if (token !== demo.token) return;
            s.messages.push({ role: 'cat', text: reply });
            demo.busy = false;
            renderMessages();
            renderHistory();
            updateCount();
          }, 120);
        }
      }, per);
    }, think);
  }

  demoEl.input.addEventListener('input', updateCount);
  demoEl.input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendDemo(); } });
  demoEl.send.addEventListener('click', sendDemo);
  demoEl.newBtn.addEventListener('click', () => newSession(true));
  demoEl.lang.addEventListener('change', () => {
    demo.locale = demoEl.lang.value;
    const s = currentSession();
    // A fresh welcome is localized; an ongoing conversation keeps what was said.
    if (s.messages.length === 0) {
      renderDemoChrome();
      renderMessages();
      renderSuggestions();
      renderHistory();
      updateCount();
    } else {
      renderDemoChrome();
      renderSuggestions();
      // update only the thinking text if a reply is pending is handled by next send; existing msgs stay
    }
  });

  newSession(true);
})();

<a href="https://ollimworship.pages.dev/"><img src="public/og.png" width="100%" alt="Ollim Worship — Busking Mission · Connect, Share, Pray"></a>

# Ollim Worship · Busking Mission Guide

**Spend less time tracing cables and more time connecting with people.**

A singer needs to find their mic. A volunteer has flowers and Scripture cards to share. The sound engineer is checking the in-ear mix. Ollim Worship’s Korean-language field guide gives each person a place to start, right on their phone.

**[Open the field guide →](https://ollimworship.pages.dev/)**　·　[Find your channel](https://ollimworship.pages.dev/#channels)　·　[Start soundcheck](https://ollimworship.pages.dev/#soundcheck)

## 처음 함께하는 날에도, 내 역할을 한눈에

거리에서 찬양을 시작하기 전, 내 마이크를 어디에 연결해야 할지, 꽃과 말씀을 들고 어떻게 다가가야 할지 궁금하신가요? 오늘 맡은 역할부터 찾아보세요.

| 오늘의 역할 | 현장에서 필요한 안내 |
| --- | --- |
| 꽃과 말씀 나눔팀 · 기도팀 | [첫인사부터 함께 드리는 기도까지](https://ollimworship.pages.dev/#mission) |
| 싱어 · 연주자 | [12채널 입력표에서 내 마이크와 악기 찾기](https://ollimworship.pages.dev/#channels) |
| 음향팀 | [전원과 케이블 연결부터 사운드체크까지](https://ollimworship.pages.dev/#setup) |
| 녹음팀 | [UAD Console과 REAPER로 녹음 준비하기](https://ollimworship.pages.dev/#workstation) |

<img src="public/media/ollim-worship-field.webp" width="100%" alt="Ollim Worship leading outdoor worship beside a fountain">

## When the first song is minutes away

**“Where does this guitar plug in?”** The [illustrated channel map](https://ollimworship.pages.dev/#channels) distinguishes the Taylor from the Martin and shows where each belongs on the rig.

**“The mains sound fine. Why can’t I hear myself?”** [Follow the signal](https://ollimworship.pages.dev/#flow) from the inputs to the monitor mixes, then use the [soundcheck guide](https://ollimworship.pages.dev/#soundcheck) to check the in-ear system.

**“Which port do you mean?”** [See the actual gear](https://ollimworship.pages.dev/#gear) and match the connections on screen to the equipment in front of you.

## After the last chord

A song can make someone pause. A flower, a verse, or a moment of prayer can turn that pause into a conversation. Meet the people who make those moments possible.

**[Explore the mission →](https://ollimworship.pages.dev/#mission)**　·　[Watch Ollim Worship on YouTube ↗](https://www.youtube.com/@THEOLLIMWORSHIP)

---

<details>
<summary><strong>For developers · Run, test, and deploy</strong></summary>

## Local development

Requires Node.js 22.19 or newer.

```bash
npm install
npm run dev
```

Run the full validation suite with:

```bash
npm test
npm run lint
```

## Cloudflare Pages

The app uses Vinext's Cloudflare Worker output and packages it as an advanced-mode Pages Function so server-rendered metadata and client interactions remain intact.

```bash
npm run deploy:pages
```

The Pages configuration lives in `cloudflare-pages/wrangler.jsonc`.

</details>

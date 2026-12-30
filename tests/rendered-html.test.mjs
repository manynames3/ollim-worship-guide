import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

import { fileURLToPath } from "node:url";
import { Miniflare } from "miniflare";

const templateRoot = new URL("../", import.meta.url);

async function render() {
  // The generated bundle imports cloudflare:workers. Run it in workerd.
  const root = new URL("../dist/server/", import.meta.url);
  const modules = {};
  for (const file of await readdir(root, { recursive: true })) {
    if (file.endsWith(".js")) {
      const contents = await readFile(new URL(file, root), "utf8");
      modules[file.replaceAll("\\", "/")] = { type: "esm", contents };
    }
  }
  const runtime = new Miniflare({
    workers: [{
      config: {
        name: "ollim",
        compatibilityDate: "2026-08-17",
        compatibilityFlags: ["nodejs_compat"],
        manifest: { mainModule: "index.js", modulesRoot: fileURLToPath(root), modules },
      },
    }],
  });
  try {
    const response = await runtime.dispatchFetch("http://localhost/", {
      headers: { accept: "text/html" },
    });
    return new Response(await response.text(), {
      status: response.status,
      headers: response.headers,
    });
  } finally {
    await runtime.dispose();
  }
}

test("server-renders the Ollim Worship onboarding experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]+lang=["']ko["']/i);
  assert.match(html, /<title>Ollim Worship · Busking Mission<\/title>/i);
  assert.match(html, /src=["']\/og\.png["']/);
  assert.match(html, /src=["']\/media\/ollim-worship-logo\.png["']/);
  assert.match(html, /class=["']brand-logo footer-brand-logo["'][^>]+alt=["']The Ollim Worship["']/);
  assert.match(html, /href=["']\/favicon-16\.png["']/);
  assert.match(html, /href=["']\/favicon-32\.png["']/);
  assert.match(html, /href=["']\/apple-touch-icon\.png["']/);
  assert.match(html, /음악으로 마음을 연결하고/);
  assert.match(html, /말씀과 기도로 복음을 전합니다/);
  assert.doesNotMatch(html, /음악으로 연결하고,[\s\S]{0,80}말씀과 기도로 함께합니다/);
  assert.match(html, /src=["']\/media\/ollim-worship-field\.webp["']/);
  const tickerStart = html.indexOf('class="hero-ticker"');
  const tickerEnd = html.indexOf("</section>", tickerStart);
  const ticker = html.slice(tickerStart, tickerEnd);
  assert.equal((ticker.match(/<span>/g) ?? []).length, 4);
  assert.equal((ticker.match(/<i>/g) ?? []).length, 3);
  assert.match(ticker, /CONNECT[\s\S]*SHARE[\s\S]*PRAY[\s\S]*WORSHIP/);
  assert.match(html, /02 · SETUP &amp; SOUNDCHECK/);
  assert.match(html, /03 · SIGNAL FLOW/);
  assert.doesNotMatch(html, /02 · SIGNAL FLOW|03 · SETUP/);
  const missionIndex = html.indexOf('id="mission"');
  const setupIndex = html.indexOf('id="setup"');
  const flowIndex = html.indexOf('id="flow"');
  const channelsIndex = html.indexOf('id="channels"');
  const workstationIndex = html.indexOf('class="workstation-section"');
  const gearIndex = html.indexOf('id="gear"');
  const heroBriefStart = html.indexOf('class="hero-brief page-shell"');
  const heroBriefEnd = html.indexOf('class="hero-ticker"', heroBriefStart);
  const heroBrief = html.slice(heroBriefStart, heroBriefEnd);
  const heroActionsStart = heroBrief.indexOf('class="hero-actions"');
  const heroActions = heroBrief.slice(
    heroActionsStart,
    heroBrief.indexOf("</div>", heroActionsStart),
  );
  const heroSection = html.slice(html.indexOf('class="hero"'), missionIndex);
  const headerStart = html.indexOf('class="site-header"');
  const header = html.slice(headerStart, html.indexOf("</header>", headerStart));
  const setupSection = html.slice(setupIndex, flowIndex);
  const flowSection = html.slice(flowIndex, channelsIndex);
  const channelsSection = html.slice(channelsIndex, workstationIndex);
  const sectionLabels = [
    "01 · BUSKING MISSION",
    "02 · SETUP &amp; SOUNDCHECK",
    "03 · SIGNAL FLOW",
    "04 · CHANNEL MAP",
    "05 · CONTROL &amp; RECORD",
    "06 · GEAR",
    "07 · PHOTO &amp; VIDEO",
    "08 · TEAM WEAR · OLLIM WORSHIP",
  ];
  let previousSectionIndex = -1;

  for (const label of sectionLabels) {
    const sectionIndex = html.indexOf(label);
    assert.ok(
      sectionIndex > previousSectionIndex,
      `${label} should appear in page order`,
    );
    previousSectionIndex = sectionIndex;
  }

  assert.doesNotMatch(
    html,
    /CONTROL & RECORD · 03|PHOTO & VIDEO · 04|AUDIO INTERFACE · 01|INPUT EXPANSION · 02/,
  );
  assert.doesNotMatch(heroBrief, /MISSION TEAMS/);
  assert.match(heroBrief, /CONNECT · SHARE · PRAY<\/span> OUTREACH MISSION/);
  assert.doesNotMatch(heroBrief, /CONNECT · SHARE · PRAY<\/span> BUSKING MISSION/);
  assert.equal((heroActions.match(/<a /g) ?? []).length, 2);
  assert.match(
    heroActions,
    /href="#mission"[\s\S]*버스킹 미션 보기[\s\S]*href="#setup"[\s\S]*셋업 &amp; 사운드체크/,
  );
  assert.doesNotMatch(heroActions, /→/);
  assert.doesNotMatch(header, /header-brand-logo|class="brand"|class="header-cta"|미션 보기/);
  assert.equal((header.match(/<a /g) ?? []).length, 6);
  assert.match(
    header,
    /href="#mission"[\s\S]*>01<\/span>미션[\s\S]*href="#setup"[\s\S]*>02<\/span>셋업·체크[\s\S]*href="#flow"[\s\S]*>03<\/span>흐름[\s\S]*href="#channels"[\s\S]*>04<\/span>채널[\s\S]*href="#workstation"[\s\S]*>05<\/span>제어·녹음[\s\S]*href="#gear"[\s\S]*>06<\/span>장비/,
  );
  assert.match(heroSection, /src=["']\/media\/ollim-worship-field\.webp["']/);
  assert.doesNotMatch(heroSection, /WORSHIP IN THE OPEN|함께 예배하는 우리의 현장/);
  assert.match(heroSection, /class="hero-scripture"/);
  assert.match(heroSection, /<blockquote class="hero-scripture-copy">/);
  assert.match(heroSection, /너희는 온 천하에 다니며 만민에게 복음을 전파하라/);
  assert.match(heroSection, /Go into all the world and preach the gospel to all creation/);
  assert.match(heroSection, /MARK[\s\S]*16:15[\s\S]*마가복음 16:15/);
  assert.ok(
    heroSection.indexOf('class="hero-field-photo"') <
      heroSection.indexOf('class="hero-scripture"') &&
      heroSection.indexOf('class="hero-scripture"') <
        heroSection.indexOf('class="hero-ticker"'),
    "The bilingual scripture should appear between the field photo and ticker",
  );
  assert.doesNotMatch(heroSection, /12[\s\S]*INPUTS|04[\s\S]*WIRELESS IEM/);
  assert.doesNotMatch(
    flowSection,
    /무대의 소스부터 메인 스피커와 인이어까지 모든 팀원이 같은\s*흐름을 봅니다/,
  );
  assert.match(
    setupSection,
    /CH 1–4 싱어 마이크들은 Apollo x4, CH 5–12 악기들은 ADA8200입니다\.[\s\S]*마이크는 XLR, 악기는 1\/4″ 케이블을 확인합니다\.[\s\S]*Apollo x4와 ADA8200는 광\(Optical\/TOSLINK\) 케이블 2개로 서로의 OUT을 상대 장비의 IN에 연결합니다\./,
  );
  assert.match(
    channelsSection,
    /class="channel-performer-note"[\s\S]*싱어와 연주자는 본인이 몇 번 채널인지 알고 있어야 합니다/,
  );
  assert.match(channelsSection, /사운드체크 전에 아래 입력표에서 확인하세요/);
  const channelCards = [
    ...channelsSection.matchAll(
      /<article class="channel-card[^"]*"[^>]*>[\s\S]*?<\/article>/g,
    ),
  ].map((match) => match[0]);
  const expectedChannelArt = [
    "/media/channel-art/channel-01-male-singer.webp",
    "/media/channel-art/channel-02-female-singer.webp",
    "/media/channel-art/channel-03-male-singer.webp",
    "/media/channel-art/channel-04-female-singer.webp",
    "/media/channel-art/channel-05-acoustic-taylor.webp",
    "/media/channel-art/channel-06-acoustic-martin.webp",
    "/media/channel-art/channel-07-keyboard-di.webp",
    "/media/channel-art/channel-08-drums.webp",
    "/media/channel-art/channel-09-bass.webp",
    "/media/channel-art/channel-10-electric-guitar.webp",
  ];
  assert.equal(channelCards.length, 12, "The channel map should render twelve cards");
  expectedChannelArt.forEach((src, index) => {
    assert.match(channelCards[index], new RegExp(`src=["']${src}["']`));
    assert.match(channelCards[index], /class="channel-card-art"/);
    assert.match(channelCards[index], /alt=""/);
    assert.match(channelCards[index], /aria-hidden="true"/);
    assert.match(channelCards[index], /loading="lazy"/);
    assert.match(channelCards[index], /decoding="async"/);
  });
  assert.doesNotMatch(channelCards[10], /channel-card-art|channel-art\//);
  assert.doesNotMatch(channelCards[11], /channel-card-art|channel-art\//);
  assert.ok(
    missionIndex < setupIndex &&
      setupIndex < flowIndex &&
      flowIndex < channelsIndex &&
      channelsIndex < workstationIndex &&
      workstationIndex < gearIndex,
    "Setup, Signal Flow, Channel Map, workstation, and Gear should appear in order",
  );
  const mobileDockStart = html.indexOf('class="mobile-dock"');
  const mobileDock = html.slice(
    mobileDockStart,
    html.indexOf("</nav>", mobileDockStart),
  );
  assert.match(
    mobileDock,
    /<span>01<\/span>미션[\s\S]*<span>02<\/span>셋업·체크[\s\S]*<span>03<\/span>흐름[\s\S]*<span>04<\/span>채널[\s\S]*<span>05<\/span>제어·녹음[\s\S]*<span>06<\/span>장비/,
  );
  assert.match(mobileDock, /href="#workstation"><span>05<\/span>제어·녹음/);
  assert.equal((mobileDock.match(/<a /g) ?? []).length, 6);
  assert.doesNotMatch(mobileDock, /href="#soundcheck"/);
  assert.equal(
    (html.match(/class="gear-card software-card"/g) ?? []).length,
    1,
    "The MacBook workstation panel should render once",
  );
  const workstationSection = html.slice(workstationIndex, gearIndex);
  const quickStartLinks = [
    ...workstationSection.matchAll(
      /<a class="quick-start-video"([^>]*)>([\s\S]*?)<\/a>/g,
    ),
  ];
  const expectedQuickStarts = [
    {
      href: "https://www.youtube.com/watch?v=iNcNCGhvghE",
      product: "Apollo x4",
    },
    {
      href: "https://www.youtube.com/watch?v=i-89GSwhmo4",
      product: "UAD Console",
    },
    {
      href: "https://www.youtube.com/watch?v=uHlQJgOTcSQ",
      product: "REAPER",
    },
  ];
  assert.match(workstationSection, /class="quick-start-videos"/);
  assert.match(workstationSection, /aria-label="빠른 시작 영상"/);
  assert.equal(quickStartLinks.length, 3);
  quickStartLinks.forEach((link, index) => {
    const [, attributes, content] = link;
    const expected = expectedQuickStarts[index];
    assert.match(attributes, new RegExp(`href="${expected.href.replace(/[?]/g, "\\?")}"`));
    assert.match(attributes, /target="_blank"/);
    assert.match(attributes, /rel="[^"]*noopener[^"]*noreferrer[^"]*"/);
    assert.match(
      attributes,
      new RegExp(`aria-label="${expected.product} 빠른 시작 영상 새 탭에서 열기"`),
    );
    assert.match(content, new RegExp(expected.product));
  });
  assert.match(
    workstationSection,
    /src="\/media\/uad-console\.jpg"[\s\S]*src="\/media\/reaper-daw\.jpg"/,
  );
  assert.match(
    setupSection,
    /Power station에 MacBook, Apollo x4, ADA8200와 QSC 메인 스피커 전원을 연결합니다\./,
  );
  assert.doesNotMatch(setupSection, /ADA8200와 인이어 장비를 연결합니다/);
  assert.match(setupSection, /UAD Console과 REAPER 템플릿을 엽니다/);
  assert.match(
    setupSection,
    /UAD Console과 REAPER 템플릿 파일을 각각 열어 셋업을 시작하고, 12개 입력이 모두 보이는지 확인합니다\./,
  );
  assert.doesNotMatch(setupSection, /Console과 REAPER를 엽니다/);
  assert.match(
    setupSection,
    /SAFE START[\s\S]*<h3>모든 연결을 마친 뒤 전원을 올려 주세요\.<\/h3>/,
  );
  assert.match(setupSection, /장비 관리/);
  assert.match(setupSection, /소중한 장비를 함께 아껴 주세요/);
  assert.match(
    setupSection,
    /사용 후 케이블을 기기들에서 빼고 정리할 때 금속 커넥터가 거친[\s\S]*콘크리트 바닥에 끌리지 않도록 주의해 주세요/,
  );
  assert.doesNotMatch(setupSection, /케이블을 옮길 때|살짝 들어 주세요/);
  assert.doesNotMatch(setupSection, /Please help us keep|Keep metal[\s\S]*cable connectors/);
  assert.match(html, /12채널 입력표/);
  assert.match(html, /Acoustic Guitar \(Taylor\)/);
  assert.match(html, /Acoustic Guitar \(Martin\)/);
  assert.match(html, /Keyboard through DI/);
  assert.match(html, /Drum/);
  assert.match(html, /Bass/);
  assert.match(html, /Elec Guitar/);
  assert.match(html, /확정 10/);
  assert.match(html, /비어 있음 2/);
  assert.doesNotMatch(html, /마이크 확정|channel-assign|입력 미정 8|8 INPUTS TBD/);
  assert.match(html, /<li><span>Acoustic Guitar 1<\/span><strong>Taylor<\/strong><\/li>/);
  assert.match(html, /<li><span>Acoustic Guitar 2<\/span><strong>Martin<\/strong><\/li>/);
  assert.match(html, /<li><span>Keyboard<\/span><strong>Yamaha P-45<\/strong><\/li>/);
  assert.match(html, /<li><span>Elec Guitar<\/span><strong>Telecaster Type<\/strong><\/li>/);
  assert.match(html, /<li><span>Bass<\/span><strong>Ibanez Soundgear<\/strong><\/li>/);
  assert.match(html, /악기들을 위한 추가 8채널 입력 · CH 5–12/);
  assert.doesNotMatch(html, /<p>추가 8채널 입력 · CH 5–12<\/p>/);
  assert.match(html, /<li><span>Drum<\/span><strong>TBD<\/strong><\/li>/);
  assert.doesNotMatch(html, /<li><span>Elec Drum<\/span>/);
  assert.match(html, /<li><span>Power Station<\/span><strong>충전 확인<\/strong><\/li>/);
  assert.doesNotMatch(html, /<li><span>Power Station<\/span><strong>모델 확인<\/strong><\/li>/);
  assert.doesNotMatch(html, /Headphone out/);
  assert.match(html, /UA Apollo x4/);
  assert.match(html, /src=["']\/media\/behringer-ada8200\.webp["']/);
  const adaCardStart = html.indexOf('class="gear-card expansion-card"');
  const adaCardEnd = html.indexOf('class="gear-list-grid"', adaCardStart);
  const adaCard = html.slice(adaCardStart, adaCardEnd);
  assert.ok(
    adaCardStart >= 0 && adaCardEnd > adaCardStart,
    "ADA8200 gear card should render",
  );
  assert.match(adaCard, /ADAT CONNECTION TO APOLLO/);
  assert.match(adaCard, /2 × OPTICAL CABLES/);
  assert.match(adaCard, /OUT과 IN을 교차 연결합니다/);
  assert.doesNotMatch(
    adaCard,
    /To connect the ADA8200 to the Apollo x4|We use two[\s\S]*optical cables/,
  );
  assert.match(adaCard, /Apollo x4 · OPTICAL OUT[\s\S]*ADA8200 · ADAT IN/);
  assert.match(adaCard, /Apollo x4 · OPTICAL IN[\s\S]*ADA8200 · ADAT OUT/);
  assert.match(
    adaCard,
    /src=["']\/media\/behringer-ada8200-adat-optical-io\.webp["']/,
  );
  assert.doesNotMatch(adaCard, /6 ASSIGNED · 2 EMPTY/);
  assert.match(html, /UAD Console과 REAPER는 모두 MacBook 14″에서 실행됩니다/);
  const signalFlowStart = html.indexOf('aria-label="오디오 신호 흐름"');
  const signalFlowEnd = html.indexOf('class="cue-mix-guide"');
  const signalFlow = html.slice(signalFlowStart, signalFlowEnd);
  assert.equal(
    (signalFlow.match(/RUNS ON · MACBOOK 14″/g) ?? []).length,
    2,
    "UAD Console and REAPER should both be shown on the MacBook 14-inch",
  );
  assert.match(signalFlow, /LIVE MIX SOFTWARE[\s\S]*UAD Console/);
  assert.match(signalFlow, /RECORDING SOFTWARE[\s\S]*REAPER/);
  assert.equal(
    (signalFlow.match(/class="signal-node /g) ?? []).length,
    5,
    "Signal Flow should render five compact nodes",
  );
  assert.equal(
    (signalFlow.match(/<small>/g) ?? []).length,
    5,
    "Every Signal Flow node should use the same label hierarchy",
  );
  assert.match(signalFlow, /<small>INPUTS<\/small>/);
  assert.doesNotMatch(signalFlow, /MacBook 14″ · Record/);
  assert.match(
    signalFlow,
    /Main \+ IEM[\s\S]*MONITOR OUT L\/R → QSC A IN · LINE[\s\S]*Headphone 1 &amp; 2 → Voxfull Transmitter 1 &amp; 2[\s\S]*Line Out 1\/2 → Stereo Splitter → Voxfull Transmitter 3 &amp; 4/,
  );
  assert.doesNotMatch(signalFlow, /Line Out 1\/2 &amp; 3\/4/);
  const cueGuideStart = html.indexOf('class="cue-mix-guide"');
  const cueGuideEnd = channelsIndex;
  const cueGuide = html.slice(cueGuideStart, cueGuideEnd);
  assert.equal(
    (cueGuide.match(/class="cue-mix-route"/g) ?? []).length,
    4,
    "Cue Mix guide should include four routes",
  );
  assert.match(cueGuide, /CUE MIX 1[\s\S]*Main Out \(QSC\)/);
  assert.match(cueGuide, /CUE MIX 2[\s\S]*Wireless Monitor Mix 1 \(Headphone Out 1\)/);
  assert.match(cueGuide, /CUE MIX 3[\s\S]*Wireless Monitor Mix 2 \(Headphone Out 2\)/);
  assert.match(cueGuide, /CUE MIX 4[\s\S]*Wireless Monitor Mix 3 \(Line Out 1\/2\)/);
  assert.ok(
    signalFlowStart < cueGuideStart && cueGuideStart < cueGuideEnd,
    "Cue Mix guide should appear after the signal-flow path",
  );
  assert.doesNotMatch(flowSection, /현장 확인 포인트|샘플레이트·클록 상태/);
  const soundcheckStart = html.indexOf('id="soundcheck"');
  const soundcheckEnd = html.indexOf('id="flow"');
  const soundcheck = html.slice(soundcheckStart, soundcheckEnd);
  assert.ok(
    setupIndex < soundcheckStart && soundcheckStart < flowIndex,
    "Soundcheck should live inside the setup section before signal flow",
  );
  assert.match(soundcheck, /PART 2 · SOUNDCHECK/);
  assert.match(
    soundcheck,
    /케이블을 뺐다가 다시 연결해야 할 때는 UAD Console에서 해당[\s\S]*채널을 먼저 Mute해 주세요\./,
  );
  assert.doesNotMatch(
    soundcheck,
    /케이블을 다시 꽂거나 설정을 바꾸기 전에는 Apollo MONITOR와[\s\S]*인이어 수신기 볼륨을 먼저 낮추세요/,
  );
  assert.match(
    soundcheck,
    /soundcheck-number">06<[\s\S]*soundcheck-number">07<[\s\S]*soundcheck-number">08<[\s\S]*soundcheck-number">09</,
  );
  assert.match(
    soundcheck,
    /먼저 악기 본체의 출력 레벨을 올려주세요\.[\s\S]*80% 정도에서 시작하면 됩니다\.[\s\S]*ADA8200의 해당 채널 GAIN 노브를 조절해,[\s\S]*UAD Console에서 악기 채널의 피크 레벨이 −20dB에서 −10dB 사이에 오도록 맞춰주세요\./,
  );
  assert.match(
    soundcheck,
    /적정한 출력 위치를 찾았다면 표시하거나 기억해 두고,[\s\S]*매달 연주할 때마다 같은 레벨로 사용해 주세요\.[\s\S]*사운드 체크가 끝난 후에는 가급적 악기 자체의 출력 레벨을 변경하지 않는 것이 좋습니다\.[\s\S]*곡 사이에 엔지니어에게 신호를 주세요\./,
  );
  const step08Start = soundcheck.indexOf('soundcheck-number">08<');
  const step08End = soundcheck.indexOf("</li>", step08Start);
  assert.ok(step08Start >= 0 && step08End > step08Start, "Soundcheck step 08 should render");
  const step08 = soundcheck.slice(step08Start, step08End);
  assert.match(step08, /인이어 네 대를 확인합니다/);
  assert.match(
    step08,
    /먼저 Voxfull의 전원과 배터리 상태를 확인하고,[\s\S]*UAD Console CUE MIX의 채널별 레벨과 마스터 레벨을 점검합니다\.[\s\S]*Template을 열면 사전에 저장한 설정값이 자동으로 불러와지므로, 이를 기준으로 시작합니다\./,
  );
  assert.match(
    step08,
    /Voxfull Receiver의 볼륨은 최대치에서 두 칸 낮은 위치로 시작한 후,[\s\S]*CUE MIX 출력을 과도하게 높이면,[\s\S]*Voxfull Transmitter에 너무 강한 신호가 입력되어 오버로드될 수 있습니다\.[\s\S]*소리가 끊기거나 나오지 않는 현상이 발생할 수 있습니다\./,
  );
  assert.doesNotMatch(step08, /Voxfull 전원과 배터리, UAD Console CUE MIX/);
  const step09Start = soundcheck.indexOf('soundcheck-number">09<');
  const step09End = soundcheck.indexOf("</li>", step09Start);
  assert.ok(step09Start >= 0 && step09End > step09Start, "Soundcheck step 09 should render");
  const step09 = soundcheck.slice(step09Start, step09End);
  assert.match(
    step09,
    /한 곡을 함께 연주하며 테스트합니다[\s\S]*싱어와 연주자들의 feedback을 받은 후,[\s\S]*Reverb와 EQ는 사전에 설정한 값을 기준으로 사용하고,[\s\S]*현장에서는 가급적 크게 변경하지 않습니다\./,
  );
  assert.match(
    step09,
    /메인 믹스와 각 인이어 모니터의 밸런스를 확인하고,[\s\S]*REAPER가 녹음 준비 상태인지도 점검합니다\.[\s\S]*현재 시스템의 한계로 인해 모든 연주자에게 100% 개별 최적화된 모니터 믹스를 제공하기는 어려운 점 양해 부탁드립니다\./,
  );
  assert.doesNotMatch(step09, /현제 시스템|한 곡을 함께 테스트합니다/);
  const apolloOutputStart = soundcheck.indexOf('class="apollo-output-control"');
  const troubleshootingStart = soundcheck.indexOf('class="troubleshooting-heading"');
  assert.ok(
    step09End < apolloOutputStart && apolloOutputStart < troubleshootingStart,
    "Apollo output controls should follow soundcheck and precede troubleshooting",
  );
  const apolloOutputGuide = soundcheck.slice(apolloOutputStart, troubleshootingStart);
  assert.equal(
    (apolloOutputGuide.match(/class="apollo-output-setting/g) ?? []).length,
    3,
    "Apollo output guide should render one card for MONITOR, HP1, and HP2",
  );
  assert.match(
    apolloOutputGuide,
    /MONITOR 버튼으로 출력 전환[\s\S]*큰 원형[\s\S]*노브를 돌려 해당 출력의 볼륨을 조절합니다[\s\S]*아래 사진의[\s\S]*레벨은 사운드체크를 위한 권장 시작점입니다/,
  );
  assert.match(
    apolloOutputGuide,
    /MONITOR[\s\S]*메인 스피커[\s\S]*낮게 시작[\s\S]*피드백이 안생기게 천천히 올립니다/,
  );
  assert.match(
    apolloOutputGuide,
    /HP 1[\s\S]*인이어 모니터 그룹 1[\s\S]*LED 링 중앙에서 시계 방향으로 1칸/,
  );
  assert.match(
    apolloOutputGuide,
    /HP 2[\s\S]*인이어 모니터 그룹 2[\s\S]*LED 링 중앙에서 시계 방향으로 1칸/,
  );
  assert.doesNotMatch(apolloOutputGuide, /피드백이 나면|즉시 MUTE/);
  assert.match(apolloOutputGuide, /src="\/media\/apollo-monitor-main\.webp"/);
  assert.match(apolloOutputGuide, /src="\/media\/apollo-monitor-hp1\.webp"/);
  assert.match(apolloOutputGuide, /src="\/media\/apollo-monitor-hp2\.webp"/);
  assert.doesNotMatch(apolloOutputGuide, /SAFE START|RECOMMENDED/);
  assert.match(html, /Sony α7 IV/);
  assert.match(html, /src=["']\/media\/sony-a7-iv-ports\.webp["']/);
  assert.match(html, /src=["']\/media\/sony-a7-iv-rear\.webp["']/);
  assert.match(html, /REAR · CAMERA CONTROLS/);
  assert.doesNotMatch(html, /REAR · FLIP SCREEN/);
  const cameraIndex = html.indexOf("Sony α7 IV");
  const teamwearIndex = html.indexOf("TEAM WEAR · OLLIM WORSHIP");
  assert.ok(
    gearIndex < cameraIndex && cameraIndex < teamwearIndex,
    "Sony α7 IV section should sit between gear and team T-shirt sections",
  );
  assert.match(html, /MONITOR L/);
  assert.match(html, /Left QSC · A IN/);
  assert.match(html, /INPUT A/);
  assert.match(html, /GAIN A/);
  const qscGuideStart = html.indexOf('id="qsc-connection-title"');
  const qscGuideEnd = html.indexOf('class="qsc-panel-figure"');
  const qscGuide = html.slice(qscGuideStart, qscGuideEnd);
  assert.match(qscGuide, /XLR ×2/);
  assert.match(qscGuide, /메인 스피커 연결에는 XLR 케이블 2개만 사용합니다/);
  assert.match(qscGuide, /1\/4″[\s\S]*케이블은 메인 출력에 사용하지 않습니다/);
  assert.doesNotMatch(qscGuide, /TRS → XLR|TRS → TRS|Balanced ×2/);
  assert.doesNotMatch(html, /Balanced TRS Main Cables|XLR Main Cables|×2 · L\/R/);
  assert.match(html, /src=["']\/media\/shure-sm7b\.webp["']/);
  assert.match(html, /src=["']\/media\/sennheiser-e945\.webp["']/);
  assert.match(html, /alt=["'][^"']*Shure SM7B[^"']*["']/);
  assert.match(html, /alt=["'][^"']*Sennheiser E945[^"']*["']/);
  const speakerCardStart = html.indexOf('class="output-card speaker-card"');
  const speakerCardEnd = html.indexOf("</article>", speakerCardStart);
  const speakerCard = html.slice(speakerCardStart, speakerCardEnd);
  assert.doesNotMatch(speakerCard, /class="quantity"|>×\s*2</);
  assert.match(speakerCard, /src="\/media\/qsc-k10-pair\.png"/);
  assert.match(speakerCard, /alt="QSC K10\.2 스피커 2대와 스탠드, 케이블 세트"/);
  const iemCardStart = html.indexOf('class="output-card iem-card"');
  const iemCardEnd = html.indexOf("</article>", iemCardStart);
  const iemCard = html.slice(iemCardStart, iemCardEnd);
  assert.doesNotMatch(iemCard, /class="quantity"|×\s*4/);
  assert.match(iemCard, /src="\/media\/voxfull-wireless-iem\.png"/);
  assert.match(iemCard, /alt="Voxfull 무선 인이어 송신기와 수신기"/);
  assert.match(html, /QSC 스피커 전원을 켜기 전에 먼저 연결하세요/);
  assert.match(html, /Apollo 또는 UAD Console의 메인 출력을/);
  assert.match(html, /MUTE한 뒤 연결합니다/);
  assert.doesNotMatch(html, /진선희|박한별|담당자/);
  assert.match(html, /FLOWER \+ BIBLE VERSE SHARE TEAM/);
  assert.match(html, /꽃과 말씀 나눔팀/);
  assert.match(html, /src=["']\/media\/flower-share-1\.webp["']/);
  assert.match(html, /src=["']\/media\/flower-share-2\.webp["']/);
  assert.match(html, /기도팀/);
  assert.match(html, /src=["']\/media\/prayer-team-1\.webp["']/);
  assert.match(html, /src=["']\/media\/prayer-team-2\.webp["']/);
  const missionSection = html.slice(missionIndex, setupIndex);
  assert.doesNotMatch(
    missionSection,
    /mission-statement|ONE MISSION · TWO TEAMS|두 팀 모두 이 버스킹 미션의 중요한 사역입니다|음악으로 연결하고, 말씀으로 나누고, 기도로 함께합니다/,
  );
  assert.match(html, /우리는 기도로 시작하고/);
  assert.match(html, /기도로 마칩니다/);
  assert.match(html, /src=["']\/media\/prayer-start\.webp["']/);
  assert.match(html, /src=["']\/media\/prayer-end\.webp["']/);
  assert.match(html, /연결부터 사운드체크까지/);
  assert.match(html, /PART 1 · SETUP/);
  assert.match(html, /PART 2 · SOUNDCHECK/);
  assert.match(html, /메인 스피커에서/);
  assert.match(html, /인이어에서/);
  assert.match(html, /MIC\/LINE/);
  assert.match(html, /UAD Console CUE MIX/);
  assert.match(html, /src=["']\/media\/ollim-worship-team\.webp["']/);
  assert.match(html, /Ollim Worship(?:<br\s*\/?>)?팀 티셔츠/);
  assert.match(html, /BLACK · BROWN/);
  assert.match(html, /ORDERED AT COST/);
  assert.match(html, /\$27/);
  assert.match(html, /src=["']\/media\/team-shirt-black\.webp["']/);
  assert.match(html, /src=["']\/media\/team-shirt-brown\.webp["']/);
  assert.match(html, /href=["']https:\/\/www\.youtube\.com\/@THEOLLIMWORSHIP["']/);
  assert.match(html, /@THEOLLIMWORSHIP/);
  assert.match(html, /target=["']_blank["']/);
  assert.match(html, /rel=["']noopener noreferrer["']/);
  assert.match(html, /Ollim Worship 공식 YouTube 채널 새 탭에서 열기/);
  const footerStart = html.indexOf('<footer class="site-footer">');
  const footerEnd = html.indexOf("</footer>", footerStart);
  const footer = html.slice(footerStart, footerEnd);
  assert.ok(
    html.indexOf('class="team-photo"') < footerStart &&
      footerEnd < html.indexOf('class="mobile-dock"'),
    "Footer should sit between the team photo and mobile navigation",
  );
  assert.match(footer, /<nav class="footer-actions" aria-label="푸터 링크">/);
  assert.match(footer, /href="https:\/\/www\.youtube\.com\/@THEOLLIMWORSHIP"/);
  assert.match(footer, /href="#top"/);
  assert.match(footer, /United in worship\. Sent to share the gospel\./);
  assert.doesNotMatch(footer, /Connect with clarity\. Worship with confidence\./);
  assert.ok(
    footer.indexOf("@THEOLLIMWORSHIP") < footer.indexOf('href="#top"'),
    "YouTube should precede the back-to-top action",
  );
  assert.doesNotMatch(html, /OPEN DECISIONS|아직 결정이 필요합니다|LIVE PROGRESS|type=["']checkbox["']/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
  assert.doesNotMatch(html, /class="hero-facts"|07 · SOUNDCHECK|09 · TEAM WEAR|08 · PHOTO &amp; VIDEO/);
});

test("removes the disposable starter preview", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /soundcheckItems/);
  for (const label of [
    "01 · BUSKING MISSION",
    "02 · SETUP & SOUNDCHECK",
    "03 · SIGNAL FLOW",
    "04 · CHANNEL MAP",
    "05 · CONTROL & RECORD",
    "06 · GEAR",
    "07 · PHOTO & VIDEO",
    "08 · TEAM WEAR · OLLIM WORSHIP",
  ]) {
    assert.equal(
      page.split(label).length - 1,
      1,
      `${label} should be declared once in the page source`,
    );
  }
  assert.doesNotMatch(page, /SoundcheckChecklist|openItems|open-decisions/);
  assert.doesNotMatch(page, /soundcheck-section|07 · SOUNDCHECK|08 · PHOTO & VIDEO|09 · TEAM WEAR/);
  assert.doesNotMatch(page, /hero-facts/);
  assert.doesNotMatch(page, /brand-mark|brand-copy/);
  assert.match(layout, /Ollim Worship · Busking Mission/);
  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
  await assert.rejects(access(new URL("../app/SoundcheckChecklist.tsx", import.meta.url)));
  await Promise.all([
    access(new URL("../public/media/ollim-worship-logo.png", import.meta.url)),
    access(new URL("../public/media/ollim-worship-field.webp", import.meta.url)),
    access(new URL("../public/favicon-16.png", import.meta.url)),
    access(new URL("../public/favicon-32.png", import.meta.url)),
    access(new URL("../public/favicon-192.png", import.meta.url)),
    access(new URL("../public/favicon-512.png", import.meta.url)),
    access(new URL("../public/apple-touch-icon.png", import.meta.url)),
    access(new URL("../public/favicon.ico", import.meta.url)),
    access(new URL("../public/media/shure-sm7b.webp", import.meta.url)),
    access(new URL("../public/media/sennheiser-e945.webp", import.meta.url)),
    access(new URL("../public/media/apollo-monitor-main.webp", import.meta.url)),
    access(new URL("../public/media/apollo-monitor-hp1.webp", import.meta.url)),
    access(new URL("../public/media/apollo-monitor-hp2.webp", import.meta.url)),
    access(
      new URL(
        "../public/media/behringer-ada8200-adat-optical-io.webp",
        import.meta.url,
      ),
    ),
    ...[
      "channel-01-male-singer.webp",
      "channel-02-female-singer.webp",
      "channel-03-male-singer.webp",
      "channel-04-female-singer.webp",
      "channel-05-acoustic-taylor.webp",
      "channel-06-acoustic-martin.webp",
      "channel-07-keyboard-di.webp",
      "channel-08-drums.webp",
      "channel-09-bass.webp",
      "channel-10-electric-guitar.webp",
    ].map((file) =>
      access(new URL(`../public/media/channel-art/${file}`, import.meta.url)),
    ),
  ]);
  await assert.rejects(access(new URL("../public/favicon.svg", import.meta.url)));
});

test("keeps interface text at a readable minimum", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const violations = [];

  for (const declaration of css.matchAll(/font-size\s*:\s*([^;{}]+);/g)) {
    for (const value of declaration[1].matchAll(/(\d*\.?\d+)rem\b/g)) {
      if (Number(value[1]) < 0.75) {
        const line = css.slice(0, declaration.index).split("\n").length;
        violations.push(`line ${line}: ${value[1]}rem`);
      }
    }
  }

  assert.deepEqual(violations, []);

  const apolloImageRule = css.match(/\.interface-images img\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(apolloImageRule, /max-height\s*:\s*none/);
  assert.match(apolloImageRule, /object-fit\s*:\s*cover/);
});

test("keeps the microphone gallery compact", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const galleryRule = css.match(/\.microphone-gallery\s*\{([^}]*)\}/)?.[1] ?? "";
  const imageRule = css.match(/\.microphone-gallery img\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(galleryRule, /align-items\s*:\s*start/);
  assert.match(imageRule, /width\s*:\s*100%/);
  assert.match(imageRule, /height\s*:\s*auto/);
  assert.match(imageRule, /aspect-ratio\s*:\s*1/);
  assert.match(imageRule, /object-fit\s*:\s*contain/);
});

test("visually separates the camera and teamwear sections", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const cameraRule =
    css.match(/\.camera-showcase-section\s*\{([^}]*)\}/)?.[1] ?? "";
  const teamwearRule =
    css.match(/\.teamwear-section\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(cameraRule, /padding\s*:\s*76px 0 30px/);
  assert.match(teamwearRule, /padding\s*:\s*30px 0 76px/);
  assert.match(teamwearRule, /border-top\s*:\s*1px solid/);
});

test("keeps workstation resources and mobile navigation coherent", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const softwareCardRule =
    css.match(/\.software-card\s*\{([^}]*)\}/)?.[1] ?? "";
  const softwareStackRule =
    css.match(/\.software-stack\s*\{([^}]*)\}/)?.[1] ?? "";
  const quickStartListRule =
    css.match(/\.quick-start-video-list\s*\{([^}]*)\}/)?.[1] ?? "";
  const mobileStart = css.indexOf("@media (max-width: 680px)");
  const mobileEnd = css.indexOf("@media (max-width: 360px)", mobileStart);
  const mobileCss = css.slice(mobileStart, mobileEnd);
  const mobileHeaderRule =
    mobileCss.match(/\.site-header\s*\{([^}]*)\}/)?.[1] ?? "";
  const mobileDockRule =
    mobileCss.match(/\.mobile-dock\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(softwareCardRule, /grid-template-columns\s*:\s*1fr/);
  assert.match(softwareCardRule, /grid-template-rows\s*:\s*auto auto auto auto/);
  assert.match(softwareStackRule, /grid-template-columns\s*:\s*1fr/);
  assert.match(softwareStackRule, /grid-row\s*:\s*4/);
  assert.match(
    quickStartListRule,
    /grid-template-columns\s*:\s*repeat\(3, minmax\(0, 1fr\)\)/,
  );
  assert.match(
    mobileCss,
    /\.quick-start-video-list\s*\{[\s\S]*?grid-template-columns\s*:\s*1fr/,
  );
  assert.match(mobileHeaderRule, /display\s*:\s*none/);
  assert.doesNotMatch(mobileHeaderRule, /position\s*:\s*(?:fixed|sticky)/);
  assert.match(
    mobileDockRule,
    /grid-template-columns\s*:\s*repeat\(6, minmax\(0, 1fr\)\)/,
  );
});

test("keeps setup and signal-flow cards compact and consistently aligned", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const setupRule = css.match(/\.setup-step\s*\{([^}]*)\}/)?.[1] ?? "";
  const setupTitleRule =
    css.match(/\.setup-step h3\s*\{([^}]*)\}/)?.[1] ?? "";
  const signalRule = css.match(/\.signal-node\s*\{([^}]*)\}/)?.[1] ?? "";
  const signalLabelRule =
    css.match(/\.signal-node small\s*\{([^}]*)\}/)?.[1] ?? "";
  const mobileStart = css.indexOf("@media (max-width: 680px)");
  const mobileEnd = css.indexOf("@media (max-width: 360px)", mobileStart);
  const mobileCss = css.slice(mobileStart, mobileEnd);
  const mobileSetupRule =
    mobileCss.match(/\.setup-step\s*\{([^}]*)\}/)?.[1] ?? "";
  const mobileSignalRule =
    mobileCss.match(/\.signal-node\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(setupRule, /min-height\s*:\s*0/);
  assert.match(signalRule, /min-height\s*:\s*208px/);
  assert.doesNotMatch(setupTitleRule, /margin-top\s*:\s*auto/);
  assert.doesNotMatch(signalLabelRule, /margin-top\s*:\s*auto/);
  assert.match(mobileSetupRule, /min-height\s*:\s*0/);
  assert.match(mobileSignalRule, /min-height\s*:\s*0/);
  assert.match(mobileCss, /\.setup-section\s*\{[\s\S]*?padding\s*:\s*52px 0 56px/);
  assert.match(mobileCss, /\.flow-section\s*\{[\s\S]*?padding\s*:\s*54px 0 58px/);
});

test("keeps the hero actions balanced across the copy width", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const heroActionsRule =
    css.match(/\.hero-actions\s*\{([^}]*)\}/)?.[1] ?? "";
  const buttonRule = css.match(/\.button\s*\{([^}]*)\}/)?.[1] ?? "";
  const primaryButtonRule =
    css.match(/\.button-primary\s*\{([^}]*)\}/)?.[1] ?? "";
  const tabletStart = css.indexOf("@media (max-width: 960px)");
  const mobileStart = css.indexOf("@media (max-width: 680px)");
  const tabletCss = css.slice(tabletStart, mobileStart);
  const mobileEnd = css.indexOf("@media (max-width: 360px)", mobileStart);
  const mobileCss = css.slice(mobileStart, mobileEnd);
  const tabletHeroActionsRule =
    tabletCss.match(/\.hero-actions\s*\{([^}]*)\}/)?.[1] ?? "";
  const mobileHeroActionsRule =
    mobileCss.match(/\.hero-actions\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(heroActionsRule, /width\s*:\s*100%/);
  assert.match(heroActionsRule, /max-width\s*:\s*520px/);
  assert.match(
    heroActionsRule,
    /grid-template-columns\s*:\s*repeat\(2, minmax\(0, 1fr\)\)/,
  );
  assert.match(buttonRule, /width\s*:\s*100%/);
  assert.match(primaryButtonRule, /justify-content\s*:\s*center/);
  assert.match(tabletHeroActionsRule, /max-width\s*:\s*680px/);
  assert.match(mobileHeroActionsRule, /grid-template-columns\s*:\s*1fr/);
});

test("keeps the footer balanced and accessible across breakpoints", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const footerGridRule =
    css.match(/\.footer-grid\s*\{([^}]*)\}/)?.[1] ?? "";
  const footerActionsRule =
    css.match(/\.footer-actions\s*\{([^}]*)\}/)?.[1] ?? "";
  const footerTopRule =
    css.match(/\.footer-top\s*\{([^}]*)\}/)?.[1] ?? "";
  const footerFocusRule =
    css.match(/\.site-footer a:focus-visible\s*\{([^}]*)\}/)?.[1] ?? "";
  const tabletStart = css.indexOf("@media (max-width: 960px)");
  const mobileStart = css.indexOf("@media (max-width: 680px)");
  const narrowStart = css.indexOf("@media (max-width: 420px)");
  const tabletCss = css.slice(tabletStart, mobileStart);
  const mobileCss = css.slice(mobileStart, narrowStart);
  const narrowCss = css.slice(
    narrowStart,
    css.indexOf("@media (max-width: 360px)", narrowStart),
  );

  assert.match(
    footerGridRule,
    /grid-template-areas\s*:\s*"brand actions"\s*"tagline actions"/,
  );
  assert.match(
    footerActionsRule,
    /grid-template-columns\s*:\s*minmax\(205px, auto\) minmax\(142px, auto\)/,
  );
  assert.match(footerTopRule, /min-height\s*:\s*58px/);
  assert.match(footerFocusRule, /outline-color\s*:\s*var\(--ink\)/);
  assert.match(
    tabletCss,
    /\.footer-grid\s*\{[\s\S]*?grid-template-areas\s*:\s*"brand"\s*"tagline"\s*"actions"/,
  );
  assert.match(
    mobileCss,
    /\.footer-actions\s*\{[\s\S]*?grid-template-columns\s*:\s*minmax\(0, 1\.35fr\) minmax\(118px, 0\.8fr\)/,
  );
  assert.match(
    narrowCss,
    /\.footer-actions\s*\{[^}]*grid-template-columns\s*:\s*1fr/,
  );
});

test("keeps mobile output equipment images inside their cards", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const mobileStart = css.indexOf("@media (max-width: 680px)");
  const mobileEnd = css.indexOf("@media (max-width: 420px)", mobileStart);
  const mobileCss = css.slice(mobileStart, mobileEnd);
  const outputCardRule =
    mobileCss.match(/\.output-card\s*\{([^}]*)\}/)?.[1] ?? "";
  const outputImageRule =
    mobileCss.match(/\.output-card img,\s*\.iem-card img\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(outputCardRule, /min-height\s*:\s*auto/);
  assert.match(outputImageRule, /position\s*:\s*static/);
  assert.match(outputImageRule, /right\s*:\s*auto/);
  assert.match(outputImageRule, /bottom\s*:\s*auto/);
  assert.match(outputImageRule, /width\s*:\s*auto/);
  assert.match(outputImageRule, /height\s*:\s*auto/);
  assert.match(outputImageRule, /max-width\s*:\s*100%/);
  assert.match(outputImageRule, /max-height\s*:\s*250px/);
  assert.match(outputImageRule, /object-fit\s*:\s*contain/);
  assert.doesNotMatch(outputImageRule, /(?:right|bottom)\s*:\s*-/);
});

test("keeps channel artwork compact and behind the channel copy", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const artRule = css.match(/\.channel-card-art\s*\{([^}]*)\}/)?.[1] ?? "";
  const cardRule = css.match(/\.channel-card\s*\{([^}]*)\}/)?.[1] ?? "";
  const mobileStart = css.indexOf("@media (max-width: 680px)");
  const mobileEnd = css.indexOf("@media (max-width: 420px)", mobileStart);
  const mobileCss = css.slice(mobileStart, mobileEnd);
  const mobileArtRule =
    mobileCss.match(/\.channel-card-art\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(cardRule, /overflow\s*:\s*hidden/);
  assert.match(cardRule, /isolation\s*:\s*isolate/);
  assert.match(artRule, /position\s*:\s*absolute/);
  assert.match(artRule, /object-fit\s*:\s*contain/);
  assert.match(artRule, /pointer-events\s*:\s*none/);
  assert.match(artRule, /width\s*:\s*82px/);
  assert.match(mobileArtRule, /width\s*:\s*58px/);
  assert.match(mobileArtRule, /height\s*:\s*58px/);
  assert.doesNotMatch(mobileArtRule, /(?:right|bottom)\s*:\s*-/);
});

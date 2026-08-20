const channels = [
  {
    number: 1,
    source: "Shure SM7B",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-01-male-singer.webp",
  },
  {
    number: 2,
    source: "Shure SM7B",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-02-female-singer.webp",
  },
  {
    number: 3,
    source: "Sennheiser E945",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-03-male-singer.webp",
  },
  {
    number: 4,
    source: "Sennheiser E945",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-04-female-singer.webp",
  },
  {
    number: 5,
    source: "Acoustic Guitar (Taylor)",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-05-acoustic-taylor.webp",
  },
  {
    number: 6,
    source: "Acoustic Guitar (Martin)",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-06-acoustic-martin.webp",
  },
  {
    number: 7,
    source: "Keyboard through DI",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-07-keyboard-di.webp",
  },
  {
    number: 8,
    source: "Drum",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-08-drums.webp",
  },
  {
    number: 9,
    source: "Bass",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-09-bass.webp",
  },
  {
    number: 10,
    source: "Elec Guitar",
    status: "ready",
    label: "확정",
    art: "/media/channel-art/channel-10-electric-guitar.webp",
  },
  {
    number: 11,
    source: "Empty",
    status: "empty",
    label: "EMPTY",
  },
  {
    number: 12,
    source: "Empty",
    status: "empty",
    label: "EMPTY",
  },
];

const setupSteps = [
  {
    number: "01",
    label: "POWER",
    title: "전원과 장비를 준비합니다",
    body: "Power station에 MacBook, Apollo x4, ADA8200와 QSC 메인 스피커 전원을 연결합니다. QSC 메인 스피커 전원은 아직 켜지 않습니다.",
  },
  {
    number: "02",
    label: "INPUTS",
    title: "입력 케이블을 연결합니다",
    body: "CH 1–4 싱어 마이크들은 Apollo x4, CH 5–12 악기들은 ADA8200입니다. 마이크는 XLR, 악기는 1/4″ 케이블을 확인합니다. Apollo x4와 ADA8200는 광(Optical/TOSLINK) 케이블 2개로 서로의 OUT을 상대 장비의 IN에 연결합니다.",
  },
  {
    number: "03",
    label: "OUTPUTS",
    title: "메인과 인이어를 연결합니다",
    body: "Apollo MONITOR OUT L/R을 QSC 두 대의 A IN에 각각 연결합니다. Cue Mix 1은 QSC 메인, Cue Mix 2–4는 Wireless Monitor Mix 1–3으로 라우팅합니다.",
  },
  {
    number: "04",
    label: "SOFTWARE",
    title: "UAD Console과 REAPER 템플릿을 엽니다",
    body: "MacBook에서 준비된 UAD Console과 REAPER 템플릿 파일을 각각 열어 셋업을 시작하고, 12개 입력이 모두 보이는지 확인합니다.",
  },
  {
    number: "05",
    label: "POWER ON",
    title: "전원을 순서대로 켭니다",
    body: "오디오 장비를 먼저 켠 뒤 QSC 메인 스피커를 마지막에 켭니다. 두 스피커 모두 INPUT A를 LINE으로 설정합니다.",
  },
];

const soundcheckItems = [
  {
    number: "06",
    title: "ADA8200 악기 게인을 맞춥니다",
    body: "먼저 악기 본체의 출력 레벨을 올려주세요. 적정 레벨을 잘 모르겠다면 80% 정도에서 시작하면 됩니다. 실제 연주할 때와 같은 강도로 소리를 내면서 ADA8200의 해당 채널 GAIN 노브를 조절해, UAD Console에서 악기 채널의 피크 레벨이 −20dB에서 −10dB 사이에 오도록 맞춰주세요.",
    note: "적정한 출력 위치를 찾았다면 표시하거나 기억해 두고, 매달 연주할 때마다 같은 레벨로 사용해 주세요. 사운드 체크가 끝난 후에는 가급적 악기 자체의 출력 레벨을 변경하지 않는 것이 좋습니다. 모니터 볼륨 조정이 필요하면 곡 사이에 엔지니어에게 신호를 주세요.",
  },
  {
    number: "07",
    title: "메인 스피커를 확인합니다",
    body: "MONITOR L/R → QSC A IN 연결, INPUT A · LINE, GAIN A · 0 dB를 확인한 뒤 MONITOR 레벨을 천천히 올립니다.",
  },
  {
    number: "08",
    title: "인이어 네 대를 확인합니다",
    body: "먼저 Voxfull의 전원과 배터리 상태를 확인하고, UAD Console CUE MIX의 채널별 레벨과 마스터 레벨을 점검합니다. Template을 열면 사전에 저장한 설정값이 자동으로 불러와지므로, 이를 기준으로 시작합니다.",
    note: "Voxfull Receiver의 볼륨은 최대치에서 두 칸 낮은 위치로 시작한 후, 필요에 따라 조절하는 것을 권장드립니다. Receiver 볼륨을 너무 낮게 설정한 상태에서 소리가 잘 들리지 않는다고 CUE MIX 출력을 과도하게 높이면, Voxfull Transmitter에 너무 강한 신호가 입력되어 오버로드될 수 있습니다. 이 경우 소리가 끊기거나 나오지 않는 현상이 발생할 수 있습니다.",
  },
  {
    number: "09",
    title: "한 곡을 함께 연주하며 테스트합니다",
    body: "싱어와 연주자들의 feedback을 받은 후, 우선 전체적인 레벨과 밸런스를 중심으로 조정합니다. Reverb와 EQ는 사전에 설정한 값을 기준으로 사용하고, 현장에서는 가급적 크게 변경하지 않습니다.",
    note: "메인 믹스와 각 인이어 모니터의 밸런스를 확인하고, REAPER가 녹음 준비 상태인지도 점검합니다. 현재 시스템의 한계로 인해 모든 연주자에게 100% 개별 최적화된 모니터 믹스를 제공하기는 어려운 점 양해 부탁드립니다.",
  },
];

const cueMixRoutes = [
  { cue: "CUE MIX 1", destination: "Main Out (QSC)" },
  { cue: "CUE MIX 2", destination: "Wireless Monitor Mix 1 (Headphone Out 1)" },
  { cue: "CUE MIX 3", destination: "Wireless Monitor Mix 2 (Headphone Out 2)" },
  { cue: "CUE MIX 4", destination: "Wireless Monitor Mix 3 (Line Out 1/2)" },
];

const quickStartVideos = [
  {
    number: "01",
    role: "HARDWARE",
    product: "Apollo x4",
    title: "오디오 인터페이스 시작하기",
    href: "https://www.youtube.com/watch?v=iNcNCGhvghE",
  },
  {
    number: "02",
    role: "LIVE MIX",
    product: "UAD Console",
    title: "라이브 믹스 시작하기",
    href: "https://www.youtube.com/watch?v=i-89GSwhmo4",
  },
  {
    number: "03",
    role: "RECORDING",
    product: "REAPER",
    title: "멀티트랙 녹음 시작하기",
    href: "https://www.youtube.com/watch?v=uHlQJgOTcSQ",
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#mission">본문으로 바로가기</a>
      <header className="site-header">
        <nav className="top-nav" aria-label="주요 메뉴">
          <a href="#mission"><span aria-hidden="true">01</span>미션</a>
          <a href="#setup"><span aria-hidden="true">02</span>셋업·체크</a>
          <a href="#flow"><span aria-hidden="true">03</span>흐름</a>
          <a href="#channels"><span aria-hidden="true">04</span>채널</a>
          <a href="#workstation"><span aria-hidden="true">05</span>제어·녹음</a>
          <a href="#gear"><span aria-hidden="true">06</span>장비</a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <figure className="hero-poster-shell">
          <img
            className="hero-poster"
            src="/og.png"
            alt="Ollim Worship Busking Mission — Connect, Share, Pray"
            width="1200"
            height="630"
            fetchPriority="high"
          />
        </figure>

        <div className="hero-brief page-shell">
          <div className="hero-brief-title">
            <p className="eyebrow eyebrow-light">
              <span>CONNECT · SHARE · PRAY</span> OUTREACH MISSION
            </p>
            <h1 id="hero-title">
              음악으로 마음을 연결하고,
              <span>말씀과 기도로 복음을 전합니다.</span>
            </h1>
          </div>

          <div className="hero-brief-copy">
            <p className="hero-lede">
              오디오 셋업부터 꽃과 말씀 나눔팀, 기도팀의 역할까지. 처음
              합류한 팀원도 바로 함께할 수 있는 Ollim Worship 현장
              가이드입니다.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#mission">
                버스킹 미션 보기
              </a>
              <a className="button button-ghost" href="#setup">
                셋업 &amp; 사운드체크
              </a>
            </div>
          </div>
        </div>

        <figure className="hero-field-photo">
          <img
            src="/media/ollim-worship-field.webp"
            alt="분수와 산책로 앞에서 함께 찬양하는 Ollim Worship 버스킹 팀"
            width="2500"
            height="1399"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <figure className="hero-scripture">
          <figcaption className="hero-scripture-reference">
            <span>MARK</span>
            <strong>16:15</strong>
            <small>마가복음 16:15</small>
          </figcaption>
          <blockquote className="hero-scripture-copy">
            <p className="hero-scripture-ko" lang="ko">
              “너희는 온 천하에 다니며 만민에게 복음을 전파하라.”
            </p>
            <p className="hero-scripture-en" lang="en">
              “Go into all the world and preach the gospel to all creation.”
            </p>
          </blockquote>
        </figure>

        <div className="hero-ticker" aria-hidden="true">
          <div className="hero-ticker-track">
            <span>CONNECT</span><i>•</i><span>SHARE</span><i>•</i>
            <span>PRAY</span><i>•</i><span>WORSHIP</span>
          </div>
        </div>
      </section>

      <section className="section mission-section" id="mission">
        <div className="page-shell">
          <div className="section-heading mission-heading">
            <p className="eyebrow">01 · BUSKING MISSION</p>
            <h2>
              우리의 버스킹은
              <span>음악으로 끝나지 않습니다.</span>
            </h2>
            <p>
              좋은 사운드가 사람들의 발걸음을 멈추게 한다면, 따뜻한 나눔과
              기도는 그 만남을 오래 남게 합니다.
            </p>
          </div>

          <div className="mission-team-grid">
            <article className="mission-team-card flower-team">
              <div className="mission-card-topline">
                <span>TEAM 01</span>
                <strong>SHARE</strong>
              </div>

              <div className="mission-team-gallery flower-team-gallery">
                <figure>
                  <img
                    src="/media/flower-share-1.webp"
                    alt="꽃과 말씀 카드가 담긴 꽃다발을 들고 있는 참가자"
                    width="1400"
                    height="1050"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <figure>
                  <img
                    src="/media/flower-share-2.webp"
                    alt="장미와 함께 포장된 말씀 카드의 가까운 모습"
                    width="1050"
                    height="1400"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>

              <div className="mission-card-copy">
                <small>FLOWER + BIBLE VERSE SHARE TEAM</small>
                <h3>꽃과 말씀 나눔팀</h3>
                <p>
                  꽃과 성경 말씀을 함께 나누며 먼저 다가가 환영하고, 자연스럽게
                  대화의 문을 엽니다.
                </p>
              </div>
            </article>

            <article className="mission-team-card prayer-team">
              <div className="mission-card-topline">
                <span>TEAM 02</span>
                <strong>PRAY</strong>
              </div>

              <div className="mission-team-gallery prayer-team-gallery">
                <figure>
                  <img
                    src="/media/prayer-team-1.webp"
                    alt="버스킹 현장에서 참가자와 함께 기도하는 기도팀"
                    width="881"
                    height="1175"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <figure>
                  <img
                    src="/media/prayer-team-2.webp"
                    alt="꽃을 건넨 뒤 손을 맞잡고 함께 기도하는 기도팀원과 참가자"
                    width="1050"
                    height="1400"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>

              <div className="mission-card-copy">
                <small>PRAYER TEAM</small>
                <h3>기도팀</h3>
                <p>
                  버스킹 현장과 만나는 사람들을 위해 중보하고, 기도가 필요한
                  분에게 조용히 다가가 함께 기도합니다.
                </p>
              </div>
            </article>
          </div>

          <section className="prayer-rhythm" aria-labelledby="prayer-rhythm-title">
            <div className="prayer-rhythm-copy">
              <span>WE START WITH PRAYER · WE END WITH PRAYER</span>
              <h3 id="prayer-rhythm-title">
                우리는 기도로 시작하고,
                <em>기도로 마칩니다.</em>
              </h3>
              <p>
                준비보다 먼저 하나님의 인도하심을 구하고, 모든 만남과
                열매를 감사로 올려 드리며 사역을 마칩니다.
              </p>
            </div>

            <div className="prayer-rhythm-gallery">
              <figure className="prayer-moment">
                <img
                  src="/media/prayer-start.webp"
                  alt="버스킹 사역을 시작하기 전 함께 모여 기도하는 Ollim Worship 팀"
                  width="1600"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <small>START WITH PRAYER</small>
                  <strong>시작의 기도</strong>
                </figcaption>
              </figure>

              <figure className="prayer-moment">
                <img
                  src="/media/prayer-end.webp"
                  alt="버스킹 사역을 마친 뒤 함께 모여 기도하는 Ollim Worship 팀"
                  width="1600"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <small>END WITH PRAYER</small>
                  <strong>마침의 기도</strong>
                </figcaption>
              </figure>
            </div>
          </section>
        </div>
      </section>

      <section className="section setup-section" id="setup">
        <div className="page-shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">02 · SETUP & SOUNDCHECK</p>
              <h2>연결부터 사운드체크까지</h2>
            </div>
            <p>
              아래 순서대로 연결한 뒤, 메인과 인이어까지 한 번에 확인하세요.
              모든 출력은 낮춘 상태에서 시작합니다.
            </p>
          </div>

          <div className="setup-phase-heading">
            <span>PART 1 · SETUP</span>
            <h3>먼저 연결합니다</h3>
          </div>

          <div className="setup-list">
            {setupSteps.map((step) => (
              <article className="setup-step" key={step.number}>
                <div className="step-index">
                  <strong>{step.number}</strong>
                  <span>{step.label}</span>
                </div>
                <div className="step-copy">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="setup-notes">
            <div className="safety-note">
              <strong>SAFE START</strong>
              <div>
                <h3>모든 연결을 마친 뒤 전원을 올려 주세요.</h3>
                <p>
                  모든 케이블은 QSC 스피커 전원을 켜기 전에 먼저 연결하세요.
                  스피커가 이미 켜져 있다면 Apollo 또는 UAD Console의 메인 출력을
                  MUTE한 뒤 연결합니다. 연결과 전원 순서를 확인한 후 MUTE를
                  해제하고 메인 스피커 볼륨을 천천히 올리세요.
                </p>
              </div>
            </div>

            <aside className="equipment-care-note" aria-label="장비 관리 안내">
              <strong>장비 관리</strong>
              <div>
                <h3>소중한 장비를 함께 아껴 주세요.</h3>
                <p>
                  사용 후 케이블을 기기들에서 빼고 정리할 때 금속 커넥터가 거친
                  콘크리트 바닥에 끌리지 않도록 주의해 주세요. 작은 배려가 장비를
                  깨끗하고 안정적으로 오래 사용하는 데 큰 도움이 됩니다.
                </p>
              </div>
            </aside>
          </div>

          <section
            className="setup-soundcheck"
            id="soundcheck"
            aria-labelledby="soundcheck-title"
          >
            <div className="setup-soundcheck-heading">
              <div>
                <span>PART 2 · SOUNDCHECK</span>
                <h3 id="soundcheck-title">소리를 확인합니다</h3>
              </div>
              <p>
                복잡한 체크박스 없이 위에서 아래로 한 번씩 확인하면 준비가
                끝납니다.
              </p>
            </div>

            <ol className="simple-soundcheck" aria-label="간단한 사운드체크 순서">
              {soundcheckItems.map((item) => (
                <li key={item.number}>
                  <span className="soundcheck-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <div className="soundcheck-body">
                    <p>{item.body}</p>
                    {item.note ? <p>{item.note}</p> : null}
                  </div>
                </li>
              ))}
            </ol>

            <section
              className="apollo-output-control"
              aria-labelledby="apollo-output-control-title"
            >
              <header className="apollo-output-heading">
                <div>
                  <span className="card-kicker">APOLLO OUTPUT CONTROL</span>
                  <h3 id="apollo-output-control-title">
                    출력을 선택하고 볼륨을 조절합니다
                  </h3>
                </div>
                <div className="apollo-control-instruction">
                  <span aria-hidden="true">01</span>
                  <div>
                    <strong>MONITOR 버튼으로 출력 전환</strong>
                    <p>
                      MONITOR 버튼을 눌러 화면의 출력 이름을 선택한 뒤, 큰 원형
                      노브를 돌려 해당 출력의 볼륨을 조절합니다. 아래 사진의
                      레벨은 사운드체크를 위한 권장 시작점입니다.
                    </p>
                  </div>
                </div>
              </header>

              <div className="apollo-output-gallery">
                <figure className="apollo-output-setting apollo-main-setting">
                  <div className="apollo-output-photo">
                    <img
                      src="/media/apollo-monitor-main.webp"
                      alt="Apollo x4에서 MONITOR가 선택되고 메인 QSC 스피커 출력 레벨이 낮게 설정된 모습"
                      width="2100"
                      height="1576"
                      loading="lazy"
                      decoding="async"
                    />
                    <span>SAFE START</span>
                  </div>
                  <figcaption>
                    <div>
                      <span>MONITOR</span>
                      <strong>메인 스피커</strong>
                    </div>
                    <p>
                      <b>낮게 시작</b>
                      피드백이 안생기게 천천히 올립니다.
                    </p>
                  </figcaption>
                </figure>

                <figure className="apollo-output-setting">
                  <div className="apollo-output-photo">
                    <img
                      src="/media/apollo-monitor-hp1.webp"
                      alt="Apollo x4에서 HP1이 선택되고 인이어 그룹 1 레벨이 LED 링 중앙에서 시계 방향으로 한 칸 지난 위치에 설정된 모습"
                      width="2100"
                      height="1576"
                      loading="lazy"
                      decoding="async"
                    />
                    <span>RECOMMENDED</span>
                  </div>
                  <figcaption>
                    <div>
                      <span>HP 1</span>
                      <strong>인이어 모니터 그룹 1</strong>
                    </div>
                    <p>
                      <b>권장 시작점</b>
                      LED 링 중앙에서 시계 방향으로 1칸
                    </p>
                  </figcaption>
                </figure>

                <figure className="apollo-output-setting">
                  <div className="apollo-output-photo">
                    <img
                      src="/media/apollo-monitor-hp2.webp"
                      alt="Apollo x4에서 HP2가 선택되고 인이어 그룹 2 레벨이 LED 링 중앙에서 시계 방향으로 한 칸 지난 위치에 설정된 모습"
                      width="2100"
                      height="1576"
                      loading="lazy"
                      decoding="async"
                    />
                    <span>RECOMMENDED</span>
                  </div>
                  <figcaption>
                    <div>
                      <span>HP 2</span>
                      <strong>인이어 모니터 그룹 2</strong>
                    </div>
                    <p>
                      <b>권장 시작점</b>
                      LED 링 중앙에서 시계 방향으로 1칸
                    </p>
                  </figcaption>
                </figure>
              </div>

            </section>

            <div className="troubleshooting-heading">
              <div>
                <span>COMMON TROUBLESHOOTING</span>
                <h3>소리가 안 날 때</h3>
              </div>
              <p>볼륨을 낮춘 뒤, 각 항목을 위에서 아래 순서로 확인하세요.</p>
            </div>

            <div className="troubleshooting-grid">
              <article className="troubleshooting-card main-output-trouble">
                <div className="trouble-card-header">
                  <span>01 · MAIN OUTPUT</span>
                  <strong aria-hidden="true">QSC</strong>
                </div>
                <h4>메인 스피커에서<br />소리가 안 나요</h4>
                <ol>
                  <li>
                    <strong>전원</strong>
                    <p>Battery bank가 켜져 있고 QSC 후면의 POWER 표시등이 들어오는지 확인합니다.</p>
                  </li>
                  <li>
                    <strong>케이블</strong>
                    <p>Apollo MONITOR L/R이 각 스피커 후면의 MIC/LINE <b>A IN</b>에 끝까지 연결되어 있는지 확인합니다.</p>
                  </li>
                  <li>
                    <strong>QSC 설정</strong>
                    <p>화면에 <b>A · LINE</b>이 표시되고 GAIN A가 OFF가 아닌 0 dB 위치인지 확인합니다.</p>
                  </li>
                  <li>
                    <strong>UAD Console</strong>
                    <p>채널과 MONITOR가 MUTE되지 않았고 출력 미터가 움직이는지 확인한 뒤 Apollo MONITOR를 천천히 올립니다.</p>
                  </li>
                </ol>
              </article>

              <article className="troubleshooting-card iem-output-trouble">
                <div className="trouble-card-header">
                  <span>02 · IN-EAR</span>
                  <strong aria-hidden="true">IEM</strong>
                </div>
                <h4>인이어에서<br />소리가 안 나요</h4>
                <ol>
                  <li>
                    <strong>전원과 배터리</strong>
                    <p>Voxfull 송신기와 수신기가 모두 켜져 있고 수신기 배터리가 충분한지 확인합니다.</p>
                  </li>
                  <li>
                    <strong>연결</strong>
                    <p>송신기 입력 케이블과 이어폰 플러그가 끝까지 연결되어 있는지 확인합니다.</p>
                  </li>
                  <li>
                    <strong>UAD Console CUE MIX</strong>
                    <p>해당 채널의 CUE SEND와 CUE 마스터 레벨이 올라가 있고 MUTE되지 않았는지 확인합니다.</p>
                  </li>
                  <li>
                    <strong>수신기 설정</strong>
                    <p>송신기와 수신기 채널을 맞춘 뒤, 귀를 보호하도록 수신기 볼륨을 낮은 위치부터 올립니다.</p>
                  </li>
                </ol>
              </article>
            </div>

            <div className="troubleshooting-safety">
              <span aria-hidden="true">!</span>
              <p>
                케이블을 뺐다가 다시 연결해야 할 때는 UAD Console에서 해당
                채널을 먼저 Mute해 주세요.
              </p>
            </div>
          </section>
        </div>
      </section>

      <section className="section flow-section" id="flow">
        <div className="page-shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">03 · SIGNAL FLOW</p>
              <h2>소리가 이동하는 경로</h2>
            </div>
            <p>
              UAD Console과 REAPER는 모두 MacBook 14″에서 실행됩니다.
            </p>
          </div>

          <div className="signal-path" aria-label="오디오 신호 흐름">
            <article className="signal-node signal-source">
              <div className="signal-node-top">
                <small>SOURCES</small>
                <span className="node-number">01</span>
              </div>
              <h3>보컬 · 악기</h3>
              <p>SM7B · E945 · Piano · Guitar · Bass · E-Drum</p>
            </article>
            <span className="flow-arrow" aria-hidden="true">→</span>
            <article className="signal-node signal-input">
              <div className="signal-node-top">
                <small>INPUTS</small>
                <span className="node-number">02</span>
              </div>
              <h3>Apollo + ADA8200</h3>
              <p>CH 1–4 / CH 5–12</p>
            </article>
            <span className="flow-arrow" aria-hidden="true">→</span>
            <article className="signal-node signal-mix signal-workstation-app">
              <div className="signal-node-top">
                <small>LIVE MIX SOFTWARE</small>
                <span className="node-number">03</span>
              </div>
              <h3>UAD Console</h3>
              <p>Input · Gain · Cue Mix</p>
              <span className="signal-device">RUNS ON · MACBOOK 14″</span>
            </article>
            <span className="flow-arrow" aria-hidden="true">→</span>
            <article className="signal-node signal-record signal-workstation-app">
              <div className="signal-node-top">
                <small>RECORDING SOFTWARE</small>
                <span className="node-number">04</span>
              </div>
              <h3>REAPER</h3>
              <p>Multitrack · Record</p>
              <span className="signal-device">RUNS ON · MACBOOK 14″</span>
            </article>
            <span className="flow-arrow" aria-hidden="true">→</span>
            <article className="signal-node signal-output">
              <div className="signal-node-top">
                <small>OUTPUTS</small>
                <span className="node-number">05</span>
              </div>
              <h3>Main + IEM</h3>
              <ul className="signal-output-routes" aria-label="메인 및 인이어 출력 연결">
                <li>MONITOR OUT L/R → QSC A IN · LINE</li>
                <li>Headphone 1 &amp; 2 → Voxfull Transmitter 1 &amp; 2</li>
                <li>Line Out 1/2 → Stereo Splitter → Voxfull Transmitter 3 &amp; 4</li>
              </ul>
            </article>
          </div>

          <article className="cue-mix-guide" aria-labelledby="cue-mix-title">
            <div className="cue-mix-copy">
              <span>UAD CONSOLE · OUTPUT ROUTING</span>
              <h3 id="cue-mix-title">Cue Mix 라우팅</h3>
              <p>
                메인 스피커와 무선 모니터 믹스가 항상 같은 Cue 번호를
                사용하도록 유지합니다.
              </p>
            </div>
            <ol className="cue-mix-list" aria-label="UAD Console Cue Mix 출력 라우팅">
              {cueMixRoutes.map((route) => (
                <li className="cue-mix-route" key={route.cue}>
                  <span>{route.cue}</span>
                  <strong>{route.destination}</strong>
                </li>
              ))}
            </ol>
          </article>

        </div>
      </section>

      <section className="section channels-section" id="channels">
        <div className="page-shell">
          <div className="section-heading split-heading heading-on-dark">
            <div>
              <p className="eyebrow eyebrow-light">04 · CHANNEL MAP</p>
              <h2>12채널 입력표</h2>
              <p className="channel-performer-note">
                <strong>채널 확인</strong>
                <span>
                  싱어와 연주자는 본인이 몇 번 채널인지 알고 있어야 합니다.
                  사운드체크 전에 아래 입력표에서 확인하세요.
                </span>
              </p>
            </div>
            <div className="channel-legend" aria-label="채널 상태 범례">
              <span><i className="legend-ready" />확정 10</span>
              <span><i className="legend-empty" />비어 있음 2</span>
            </div>
          </div>

          <div className="channel-group">
            <div className="channel-group-title">
              <span>A</span>
              <div>
                <small>ANALOG INPUTS</small>
                <h3>UA Apollo x4</h3>
              </div>
              <strong>CH 1–4</strong>
            </div>
            <div className="channel-grid channel-grid-four">
              {channels.slice(0, 4).map((channel) => (
                <article
                  className={`channel-card channel-${channel.status}${channel.art ? " channel-has-art" : ""}`}
                  key={channel.number}
                >
                  <div className="channel-topline">
                    <span>CH</span>
                    <strong>{String(channel.number).padStart(2, "0")}</strong>
                    <i className="channel-status">{channel.label}</i>
                  </div>
                  <h4>{channel.source}</h4>
                  {channel.art ? (
                    <img
                      className="channel-card-art"
                      src={channel.art}
                      alt=""
                      aria-hidden="true"
                      width="512"
                      height="512"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          <div className="channel-group channel-group-adat">
            <div className="channel-group-title">
              <span>B</span>
              <div>
                <small>EXPANDED INPUTS</small>
                <h3>Behringer ADA8200</h3>
              </div>
              <strong>CH 5–12</strong>
            </div>
            <div className="channel-grid channel-grid-eight">
              {channels.slice(4).map((channel) => (
                <article
                  className={`channel-card channel-${channel.status}${channel.art ? " channel-has-art" : ""}`}
                  key={channel.number}
                >
                  <div className="channel-topline">
                    <span>CH</span>
                    <strong>{String(channel.number).padStart(2, "0")}</strong>
                    <i className="channel-status">{channel.label}</i>
                  </div>
                  <h4>{channel.source}</h4>
                  {channel.art ? (
                    <img
                      className="channel-card-art"
                      src={channel.art}
                      alt=""
                      aria-hidden="true"
                      width="512"
                      height="512"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="workstation-section"
        id="workstation"
        aria-labelledby="workstation-title"
      >
        <div className="page-shell">
          <article className="gear-card software-card">
            <span className="card-kicker">05 · CONTROL & RECORD</span>
            <div className="software-copy">
              <span>WORKSTATION</span>
              <h3 id="workstation-title">MacBook 14″</h3>
              <p>
                UAD Console로 라이브 믹스를 제어하고, REAPER로 멀티트랙을
                녹음합니다.
              </p>
              <div className="software-flow" aria-label="소프트웨어 역할">
                <span>01 · LIVE MIX</span>
                <span>02 · RECORD</span>
              </div>
            </div>
            <nav
              className="quick-start-videos"
              aria-labelledby="quick-start-title"
            >
              <div className="quick-start-heading">
                <div>
                  <span>QUICK START VIDEOS</span>
                  <h4 id="quick-start-title">처음이라면 이 영상부터</h4>
                </div>
                <p>
                  셋업 전에 Apollo x4, UAD Console, REAPER의 기본 조작을
                  영상으로 익혀두세요.
                </p>
              </div>
              <ol className="quick-start-video-list" aria-label="빠른 시작 영상">
                {quickStartVideos.map((video) => (
                  <li key={video.product}>
                    <a
                      className="quick-start-video"
                      href={video.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${video.product} 빠른 시작 영상 새 탭에서 열기`}
                    >
                      <span className="quick-start-video-index" aria-hidden="true">
                        {video.number}
                      </span>
                      <span className="quick-start-video-copy">
                        <small>{video.role}</small>
                        <strong>{video.product}</strong>
                        <span>{video.title}</span>
                      </span>
                      <span className="quick-start-play" aria-hidden="true">▶</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="software-stack">
              <figure>
                <img
                  src="/media/uad-console.jpg"
                  alt="UAD Console 라이브 믹서 화면"
                  width="1366"
                  height="965"
                  loading="lazy"
                />
                <figcaption>UAD CONSOLE</figcaption>
              </figure>
              <figure>
                <img
                  src="/media/reaper-daw.jpg"
                  alt="REAPER 녹음 세션과 믹서 화면"
                  width="1280"
                  height="983"
                  loading="lazy"
                />
                <figcaption>REAPER DAW</figcaption>
              </figure>
            </div>
          </article>
        </div>
      </section>

      <section className="section gear-section" id="gear">
        <div className="page-shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">06 · GEAR</p>
              <h2>장비 한눈에 보기</h2>
            </div>
            <p>
              장비 이름뿐 아니라 어디에서 어떤 역할을 하는지 함께
              기억합니다.
            </p>
          </div>

          <div className="gear-feature-grid">
            <article className="gear-card interface-card">
              <div className="gear-card-copy">
                <span className="card-kicker">AUDIO INTERFACE</span>
                <h3>UA Apollo x4</h3>
                <p>보컬 마이크가 시작되는 메인 인터페이스 · CH 1–4</p>
                <ul className="spec-list">
                  <li><span>Inputs</span><strong>4 Analog</strong></li>
                  <li><span>Software</span><strong>UAD Console</strong></li>
                </ul>
              </div>
              <div className="interface-images">
                <figure>
                  <img
                    src="/media/apollo-x4-front.png"
                    alt="UA Apollo x4 전면"
                    width="1248"
                    height="980"
                    loading="lazy"
                  />
                  <figcaption>FRONT</figcaption>
                </figure>
                <figure>
                  <img
                    src="/media/apollo-x4-rear.png"
                    alt="UA Apollo x4 후면 입력과 출력 단자"
                    width="1248"
                    height="980"
                    loading="lazy"
                  />
                  <figcaption>REAR I/O</figcaption>
                </figure>
              </div>
            </article>

            <article className="gear-card expansion-card">
              <span className="card-kicker">INPUT EXPANSION</span>
              <figure className="ada8200-visual">
                <img
                  src="/media/behringer-ada8200.webp"
                  alt="Behringer ADA8200 전면의 8채널 마이크 및 라인 입력"
                  width="1000"
                  height="528"
                  loading="lazy"
                />
                <figcaption>
                  <span>8 × MIC / LINE</span>
                  <strong>CH 5–12</strong>
                </figcaption>
              </figure>
              <h3>Behringer ADA8200</h3>
              <p>악기들을 위한 추가 8채널 입력 · CH 5–12</p>
              <div className="adat-connection-guide">
                <div className="adat-connection-heading">
                  <strong>ADAT CONNECTION TO APOLLO</strong>
                  <span>2 × OPTICAL CABLES</span>
                </div>
                <figure className="adat-port-visual">
                  <img
                    src="/media/behringer-ada8200-adat-optical-io.webp"
                    alt="Behringer ADA8200 후면의 ADAT 광 출력과 입력 단자"
                    width="464"
                    height="189"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>ADA8200 REAR · ADAT OPTICAL I/O</figcaption>
                </figure>
                <div className="adat-connection-copy">
                  <h4>OUT과 IN을 교차 연결합니다.</h4>
                  <p>
                    ADA8200과 Apollo x4는 광(Optical/TOSLINK) 케이블 2개로
                    서로의 OUT을 상대 장비의 IN에 연결합니다.
                  </p>
                </div>
                <ol
                  className="adat-route-list"
                  aria-label="Apollo x4와 ADA8200 ADAT 광 연결"
                >
                  <li>
                    <span>01</span>
                    <strong>Apollo x4 · OPTICAL OUT</strong>
                    <i aria-hidden="true">→</i>
                    <b>ADA8200 · ADAT IN</b>
                  </li>
                  <li>
                    <span>02</span>
                    <strong>Apollo x4 · OPTICAL IN</strong>
                    <i aria-hidden="true">←</i>
                    <b>ADA8200 · ADAT OUT</b>
                  </li>
                </ol>
              </div>
            </article>

          </div>

          <div className="gear-list-grid">
            <article className="compact-gear-card microphone-card">
              <span className="card-kicker">MICROPHONES</span>
              <h3>보컬 마이크</h3>
              <div className="microphone-gallery">
                <figure>
                  <img
                    src="/media/shure-sm7b.webp"
                    alt="스탠드 마운트에 장착된 Shure SM7B 보컬 마이크"
                    width="1200"
                    height="1353"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>
                    <span>Shure SM7B</span>
                    <strong>×2</strong>
                  </figcaption>
                </figure>
                <figure>
                  <img
                    src="/media/sennheiser-e945.webp"
                    alt="Sennheiser E945 핸드헬드 보컬 마이크"
                    width="1200"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>
                    <span>Sennheiser E945</span>
                    <strong>×2</strong>
                  </figcaption>
                </figure>
              </div>
            </article>
            <article className="compact-gear-card instrument-card">
              <span className="card-kicker">INSTRUMENTS</span>
              <h3>악기</h3>
              <ul>
                <li><span>Acoustic Guitar 1</span><strong>Taylor</strong></li>
                <li><span>Acoustic Guitar 2</span><strong>Martin</strong></li>
                <li><span>Keyboard</span><strong>Yamaha P-45</strong></li>
                <li><span>Elec Guitar</span><strong>Telecaster Type</strong></li>
                <li><span>Bass</span><strong>Ibanez Soundgear</strong></li>
                <li><span>Drum</span><strong>TBD</strong></li>
              </ul>
            </article>
            <article className="compact-gear-card stage-card">
              <span className="card-kicker">STAGE ESSENTIALS</span>
              <h3>스테이지 필수품</h3>
              <ul>
                <li><span>Mic Stands</span><strong>수량 확인</strong></li>
                <li><span>XLR Mic Cables</span><strong>수량 확인</strong></li>
                <li><span>1/4″ Instrument Cables</span><strong>수량 확인</strong></li>
                <li><span>Power Station</span><strong>충전 확인</strong></li>
              </ul>
            </article>
          </div>

          <div className="output-grid">
            <article className="output-card speaker-card">
              <div className="output-copy">
                <span className="card-kicker">MAIN OUTPUT</span>
                <h3>QSC K10.2</h3>
                <p>K.2 Series · 메인 스피커 좌·우</p>
              </div>
              <img
                src="/media/qsc-k10-pair.png"
                alt="QSC K10.2 스피커 2대와 스탠드, 케이블 세트"
                width="500"
                height="500"
                loading="lazy"
              />
            </article>
            <article className="output-card iem-card">
              <div className="output-copy">
                <span className="card-kicker">PERSONAL MONITORING</span>
                <h3>Voxfull Wireless IEM</h3>
                <p>각 팀원의 무선 인이어 모니터링</p>
              </div>
              <img
                src="/media/voxfull-wireless-iem.png"
                alt="Voxfull 무선 인이어 송신기와 수신기"
                width="774"
                height="950"
                loading="lazy"
              />
            </article>
          </div>

          <article className="qsc-connection-guide" aria-labelledby="qsc-connection-title">
            <div className="qsc-connection-copy">
              <span className="card-kicker">QSC MAIN SPEAKER CONNECTION</span>
              <h3 id="qsc-connection-title">Apollo x4 → QSC K10.2</h3>
              <p className="qsc-connection-intro">
                Apollo x4 후면의 MONITOR L/R 출력을 각각 왼쪽·오른쪽 QSC
                K10.2의 A IN에 연결합니다. 두 스피커 모두 INPUT A를 MIC가
                아닌 <strong>LINE</strong>으로 설정하세요.
              </p>

              <ol className="qsc-route-list" aria-label="메인 스피커 좌우 연결 경로">
                <li>
                  <span className="route-channel">L</span>
                  <div>
                    <small>LEFT MAIN</small>
                    <strong>MONITOR L <span aria-hidden="true">→</span> Left QSC · A IN</strong>
                  </div>
                </li>
                <li>
                  <span className="route-channel">R</span>
                  <div>
                    <small>RIGHT MAIN</small>
                    <strong>MONITOR R <span aria-hidden="true">→</span> Right QSC · A IN</strong>
                  </div>
                </li>
              </ol>

              <div className="qsc-setting-grid" aria-label="QSC 입력 설정">
                <div><small>INPUT A</small><strong>LINE</strong></div>
                <div><small>GAIN A</small><strong>0 dB</strong></div>
                <div><small>CABLES</small><strong>XLR ×2</strong></div>
              </div>

              <div className="qsc-cable-note">
                <strong>케이블</strong>
                <p>
                  메인 스피커 연결에는 XLR 케이블 2개만 사용합니다. 1/4″
                  케이블은 메인 출력에 사용하지 않습니다.
                </p>
              </div>

              <div className="qsc-safe-start">
                <strong>SAFE START</strong>
                <p>
                  연결 전 Apollo MONITOR와 QSC GAIN A를 최소로 내립니다.
                  QSC는 마지막에 켜고 가장 먼저 끄세요. 전원을 켠 뒤 GAIN
                  A를 0 dB로 맞추고 Apollo MONITOR를 천천히 올립니다.
                </p>
              </div>
            </div>

            <figure className="qsc-panel-figure">
              <img
                src="/media/qsc-k10-2-input-a.webp"
                alt="QSC K10.2 후면 패널에서 표시된 Gain A와 A IN 콤보 입력"
                width="993"
                height="1419"
                loading="lazy"
              />
              <figcaption>
                <span>A IN</span>
                화면에 <strong>A · LINE</strong>이 표시되는지 확인
              </figcaption>
            </figure>
          </article>
        </div>
      </section>

      <section
        className="camera-showcase-section"
        id="camera"
        aria-labelledby="camera-title"
      >
        <div className="page-shell">
          <article className="gear-card camera-card">
            <div className="camera-copy">
              <span className="card-kicker">07 · PHOTO & VIDEO</span>
              <div>
                <small>FULL-FRAME HYBRID CAMERA</small>
                <h3 id="camera-title">Sony α7 IV</h3>
                <p>
                  버스킹 현장과 사역의 순간을 사진과 영상으로 기록합니다.
                </p>
              </div>
              <div className="camera-role-list" aria-label="카메라 활용 범위">
                <span><small>FIELD ROLE</small><strong>PHOTO</strong></span>
                <span><small>FIELD ROLE</small><strong>VIDEO</strong></span>
              </div>
            </div>

            <div className="camera-images" aria-label="Sony α7 IV 제품 이미지">
              <figure>
                <img
                  src="/media/sony-a7-iv-ports.webp"
                  alt="Sony α7 IV 카메라 측면의 HDMI, 마이크, 헤드폰과 USB 연결 단자"
                  width="1200"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption><span>VIEW 01</span><strong>SIDE I/O</strong></figcaption>
              </figure>
              <figure>
                <img
                  src="/media/sony-a7-iv-rear.webp"
                  alt="회전형 LCD 화면을 펼친 Sony α7 IV 카메라의 후면"
                  width="1200"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption><span>VIEW 02</span><strong>REAR · CAMERA CONTROLS</strong></figcaption>
              </figure>
            </div>
          </article>
        </div>
      </section>

      <section className="section teamwear-section" id="teamwear">
        <div className="page-shell teamwear-layout">
          <div className="teamwear-copy">
            <span>08 · TEAM WEAR · OLLIM WORSHIP</span>
            <h2>Ollim Worship<br />팀 티셔츠</h2>
            <p>
              블랙과 브라운 두 가지 컬러로 준비되며, 주문 시 제작 원가
              그대로 $27입니다.
            </p>
            <div className="teamwear-meta" aria-label="팀 티셔츠 주문 정보">
              <div>
                <small>AVAILABLE COLORS</small>
                <strong>BLACK · BROWN</strong>
              </div>
              <div>
                <small>ORDERED AT COST</small>
                <strong>$27</strong>
              </div>
            </div>
          </div>

          <div className="teamwear-designs" aria-label="팀 티셔츠 컬러 디자인">
            <figure className="teamwear-design">
              <img
                src="/media/team-shirt-black.webp"
                alt="Ollim Worship 블랙 팀 티셔츠의 앞면, 뒷면과 디테일 디자인"
                width="1402"
                height="1122"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span className="teamwear-color color-black">BLACK</span>
                <small>COLOR 01</small>
              </figcaption>
            </figure>

            <figure className="teamwear-design">
              <img
                src="/media/team-shirt-brown.webp"
                alt="Ollim Worship 브라운 팀 티셔츠의 앞면, 뒷면과 디테일 디자인"
                width="1402"
                height="1122"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span className="teamwear-color color-brown">BROWN</span>
                <small>COLOR 02</small>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <figure className="team-photo">
        <img
          src="/media/ollim-worship-team.webp"
          alt="분수 앞에서 손하트 포즈를 취한 Ollim Worship 공동체 단체 사진"
          width="2047"
          height="1369"
          loading="lazy"
          decoding="async"
        />
      </figure>

      <footer className="site-footer">
        <div className="page-shell footer-grid">
          <div className="footer-brand">
            <img
              className="brand-logo footer-brand-logo"
              src="/media/ollim-worship-logo.png"
              alt="The Ollim Worship"
              width="1100"
              height="496"
              loading="lazy"
              decoding="async"
            />
          </div>
          <p>United in worship. Sent to share the gospel.</p>
          <nav className="footer-actions" aria-label="푸터 링크">
            <a
              className="footer-youtube"
              href="https://www.youtube.com/@THEOLLIMWORSHIP"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ollim Worship 공식 YouTube 채널 새 탭에서 열기"
            >
              <span className="youtube-play" aria-hidden="true">▶</span>
              <span>
                <small>YOUTUBE CHANNEL</small>
                <strong>@THEOLLIMWORSHIP</strong>
              </span>
            </a>
            <a className="footer-top" href="#top">
              BACK TO TOP <span aria-hidden="true">↑</span>
            </a>
          </nav>
        </div>
      </footer>

      <nav className="mobile-dock" aria-label="모바일 빠른 메뉴">
        <a href="#mission"><span>01</span>미션</a>
        <a href="#setup"><span>02</span>셋업·체크</a>
        <a href="#flow"><span>03</span>흐름</a>
        <a href="#channels"><span>04</span>채널</a>
        <a href="#workstation"><span>05</span>제어·녹음</a>
        <a href="#gear"><span>06</span>장비</a>
      </nav>
    </main>
  );
}

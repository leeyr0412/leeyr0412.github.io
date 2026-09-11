import { useEffect, useState } from "react";
import "./HomeView.css";

const themeKey = "portfolio-theme";

function getSavedTheme() {
  try {
    return window.localStorage.getItem(themeKey) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export default function HomeView() {
  const [theme, setTheme] = useState(getSavedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);

    try {
      window.localStorage.setItem(themeKey, nextTheme);
    } catch {
      // The selected theme remains active for this visit.
    }
  }

  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <header className="top wrap">
        <a className="name" href="#main">이예리<span>.</span></a>
        <nav aria-label="주 메뉴"><a href="#projects">프로젝트</a><a href="#about">소개</a><a href="https://github.com/leeyr0412">GitHub</a><button className="theme-toggle" type="button" aria-pressed={theme === "dark"} onClick={toggleTheme}>다크 모드</button></nav>
      </header>
      <main id="main" className="wrap" tabIndex={-1}>
        <section className="hero" aria-labelledby="title">
          <div>
            <p className="label">BACKEND DEVELOPER</p>
            <h1 id="title">업무 규칙을<br />서버 로직에 <em>담습니다.</em></h1>
            <p className="intro">공판장에서 확인한 경매 규칙부터 채팅방의 알림 조건까지,<br className="desktop" /> 실제로 서비스가 어떻게 동작해야 하는지 살피고 구현합니다.</p>
            <a className="button" href="#projects">프로젝트 보기</a>
          </div>
          <figure className="diagram">
            <figcaption><span>꽃향기</span> 동시 입찰 처리</figcaption>
            <div className="requests"><span>입찰 요청 A</span><span>입찰 요청 B</span></div>
            <div className="connector split" aria-hidden="true"></div>
            <div className="queue"><b>Redis 리스트</b><small>기록 순서대로 판정</small></div>
            <div className="connector" aria-hidden="true"></div>
            <p className="result">첫 번째 요청을 낙찰로 처리</p>
          </figure>
        </section>
        <section id="projects" aria-labelledby="projects-title">
          <p className="label">SELECTED WORK</p>
          <h2 id="projects-title">프로젝트</h2>
          <div className="projects">
            <article className="project">
              <div className="project-meta"><p>실시간 화훼 경매</p><p className="award">SSAFY 우수 프로젝트</p><p>6주 팀 프로젝트 · 백엔드 · 부팀장</p></div>
              <div>
                <h3>꽃향기</h3>
                <p className="lead">동시에 입찰이 들어와도 낙찰자는 한 명으로</p>
                <p>공판장을 찾아 경매를 참관하고 도매상을 인터뷰했습니다. 가격이 내려가다가 첫 입찰자가 나오면 낙찰되는 현장 규칙을 온라인 경매에 반영했습니다.</p>
                <details>
                  <summary>주요 구현과 기여</summary>
                  <ul className="implementation">
                    <li><strong>경매 방식 설계</strong> 공판장 참관과 도매상 인터뷰를 바탕으로, 가격을 낮추다가 첫 입찰자가 나오면 경매를 끝내는 하향식 규칙을 적용했습니다.</li>
                    <li><strong>동시 입찰 처리</strong> 여러 요청이 동시에 들어올 때 낙찰자가 중복될 수 있었습니다. Redis 리스트에 입찰 요청을 기록하고, 가장 먼저 기록된 요청을 낙찰로 판정하도록 서버 로직을 구현했습니다.</li>
                    <li><strong>담당 범위</strong> 부팀장으로 참여해 ERD를 설계하고 경매 로직과 관리 API를 구현했습니다. 팀 프로젝트는 SSAFY 우수 프로젝트로 선정됐습니다.</li>
                  </ul>
                </details>
                <ul className="tags" aria-label="프로젝트 키워드"><li>Redis</li><li>ERD</li><li>경매 로직</li></ul>
              </div>
            </article>
            <article className="project">
              <div className="project-meta"><p>교사·학부모·학생 소통</p><p>채팅 서버 구현 · 배포</p></div>
              <div>
                <h3>애브리스쿨</h3>
                <p className="lead">대화는 남기고, 상대가 채팅방을 비웠을 때 알림</p>
                <p>STOMP와 WebSocket으로 채팅방 구독자에게 메시지를 실시간으로 전달하고, MongoDB에 대화 내용을 저장해 이전 메시지를 조회할 수 있게 했습니다.</p>
                <details>
                  <summary>주요 구현과 기여</summary>
                  <ul className="implementation">
                    <li><strong>메시지 전달과 조회</strong> STOMP와 WebSocket으로 메시지를 채팅방 구독자에게 실시간 전달했습니다. 이전 대화는 다시 접속해도 볼 수 있도록 MongoDB에 저장하고 조회하는 기능을 구현했습니다.</li>
                    <li><strong>알림 조건</strong> Redis에서 채팅방 구독 상태를 확인하고, 상대가 채팅방에 없을 때 알림을 보내도록 구현했습니다.</li>
                    <li><strong>담당 범위</strong> 채팅 서버 구현과 배포를 맡았습니다. GPT로 대화의 맥락을 살펴 악성 채팅을 검사하는 기능도 구현했습니다.</li>
                  </ul>
                </details>
                <ul className="tags" aria-label="프로젝트 키워드"><li>STOMP</li><li>WebSocket</li><li>MongoDB</li><li>Redis</li></ul>
              </div>
            </article>
            <article className="project">
              <div className="project-meta"><p>신한은행 해커톤 with SSAFY</p><p className="award">최우수상</p><p>백엔드 · GPT API 연동</p></div>
              <div>
                <h3>거래 내역으로 쓰는 일기</h3>
                <p className="lead">결제 기록과 메모로 하루를 돌아보다</p>
                <p>거래 내역에 메모와 감정을 더하면 하루의 일기를 자동으로 만드는 서비스를 팀으로 구현했습니다.</p>
                <details>
                  <summary>주요 구현과 기여</summary>
                  <ul className="implementation">
                    <li><strong>일기 생성에 쓰는 데이터</strong> 결제 내역에는 거래 기록이 남지만 사용자가 그때 무엇을 느꼈는지는 담기지 않습니다. 거래 내역에 사용자가 남긴 메모와 감정을 더해 하루의 일기를 생성하는 흐름을 만들었습니다.</li>
                    <li><strong>백엔드 구현</strong> 일기 생성 기능의 백엔드 REST API 구현과 GPT API 연동을 맡았습니다. 거래 내역과 사용자가 입력한 메모·감정을 일기 생성에 활용했습니다.</li>
                    <li><strong>팀 성과</strong> 신한은행 해커톤 with SSAFY에서 최우수상을 받았습니다.</li>
                  </ul>
                </details>
                <ul className="tags" aria-label="프로젝트 키워드"><li>REST API</li><li>GPT API</li></ul>
              </div>
            </article>
          </div>
        </section>
        <section className="about" id="about" aria-labelledby="about-title">
          <div><p className="label">ABOUT</p><h2 id="about-title">이예리</h2></div>
          <div>
            <p className="lead">Java · Spring Boot 백엔드 개발</p>
            <p>SSAFY 웹 트랙에서 약 1,600시간의 교육을 수료하고 팀 프로젝트를 세 차례 진행했습니다.</p>
            <p>학부 학생회 부회장으로 코딩대회 운영을 맡았습니다. 첫 대회에서 부정행위가 확인된 뒤 예산을 확보해 새 문제 출제와 외부 채점을 도입하고 감독 방식을 정비했습니다. 참가자는 약 30명에서 120명으로 늘었고, 대회는 이후 정례화됐습니다.</p>
            <a className="text-link" href="https://github.com/leeyr0412">GitHub 프로필</a>
          </div>
        </section>
      </main>
      <footer className="wrap footer"><span>이예리 · 백엔드 개발 포트폴리오</span><a href="#main">맨 위로</a></footer>
    </>
  );
}

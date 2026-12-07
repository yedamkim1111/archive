
import { useEffect, useState } from "react";
import "./HelloPage.css";
const stitchLetters = [
  ["10001", "10001", "11111", "10001", "10001"],
  ["11111", "10000", "11110", "10000", "11111"],
  ["10000", "10000", "10000", "10000", "11111"],
  ["10000", "10000", "10000", "10000", "11111"],
  ["01110", "10001", "10001", "10001", "01110"],
  ["1", "1", "1", "0", "1"]
];

function StitchHello({ count }) {
  return (
    <svg
      className="stitched-hello"
      viewBox="0 0 170 30"
      role="img"
      aria-label="Hello!"
    >
      {stitchLetters.map((letter, i) =>
        i < count &&
        letter.map((row, y) =>
          row.split("").map((pixel, x) => {
            if (pixel !== "1") return null;

            const px = 3 + i * 32 + x * 5;
            const py = 3 + y * 5;

            return (
              <path
                key={`${i}-${y}-${x}`}
                className="hello-stitch"
                d={`
                  M ${px} ${py}
                  l 3.5 3.5
                  m 0 -3.5
                  l -3.5 3.5
                `}
                style={{
  "--stitch-delay": `${i * 180 + (x * 5 + y) * 12}ms`
}}
              />
            );
          })
        )
      )}
    </svg>
  );
}

const messages = [
  "Hello!\n\nMy name is Yedam.\n\nA little curious about me?",
  "Lovely to meet you!\n\nLet me tell you a little about myself."
];

function HelloPage({ onBack }) {
  const [step, setStep] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [finished, setFinished] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // 타이핑 효과
  useEffect(() => {
    setTypedText("");
    setFinished(false);

    let index = 0;
    let interval;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        index++;

        setTypedText(messages[step].slice(0, index));

        if (index >= messages[step].length) {
          clearInterval(interval);
          setFinished(true);
        }
      }, 85);
    }, step === 0 ? 500 : 300);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [step]);

  // 자기소개 화면으로 전환
  useEffect(() => {
    if (step === 1 && finished) {
      const timer = setTimeout(() => {
        setShowProfile(true);
      }, 1800);

      return () => clearTimeout(timer);
    }
  }, [step, finished]);

  // 타이핑에 따른 종이 상승 위치
  const lineCount = typedText.split("\n").length;

  const paperOffset = finished
    ? 60
    : Math.max(
        60,
        180 - (lineCount - 1) * 25 - typedText.length * 0.8
      );

  return (
    <section
  className={`hello-page ${showProfile ? "profile-mode" : ""}`}
>

      <button className="hello-back" onClick={onBack}>
        ← Back
      </button>

      <div
  className={`typewriter-scene ${
    showProfile ? "scene-out" : ""
  }`}
>

        {/* 움직이는 종이 */}
        <div
          className="typewriter-paper"
          style={{
            "--paper-offset": `${paperOffset}px`
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/typewriter-paper.png`}
            alt=""
            className="paper-image"
          />

          <div className="paper-content">

            <div className="typed-message">
  {typedText.split("\n").map((line, index) => (
    <span
      key={index}
      className={
        step === 0
          ? index === 0
            ? "typing-hello"
            : index === 2
            ? "typing-name"
            : index === 4
            ? "small-question"
            : ""
          : ""
      }
    >
      {index > 0 && "\n"}

      {step === 0 && index === 0 ? (
        <StitchHello count={line.length} />
      ) : (
        line
      )}
    </span>
  ))}

  {!finished && (step !== 0 || typedText.length > 6) && (
    <span className="typing-caret">|</span>
  )}
</div>

            {/* 선택 버튼 */}
            {finished && step === 0 && (
              <div className="paper-options">
                <button onClick={() => setShowProfile(true)}>
                  Of course!
                </button>
              </div>
            )}

          </div>
        </div>

        {/* 타자기 본체 */}
        <img
          src={`${import.meta.env.BASE_URL}images/typewriter.png`}
          alt="Vintage typewriter"
          className="typewriter-body"
        />

      </div>

      {/* 자기소개 화면 */}
      {showProfile && (
  <div className="hello-profile">
    <section className="profile-section">
      SECTION 01
       <div className="profile-layout">

    <div className="profile-photo">
      <img
        src={`${import.meta.env.BASE_URL}images/profile.jpg`}
        alt="Yedam Kim"
      />
    </div>

    <div className="profile-info">

      <div className="profile-stitch-title">
        <svg viewBox="0 0 230 45">
          {[
            ["10001","10001","01010","00100","00100"],
            ["11111","10000","11110","10000","11111"],
            ["11110","10001","10001","10001","11110"],
            ["01110","10001","11111","10001","10001"],
            ["10001","11011","10101","10001","10001"]
          ].map((letter, i) =>
            letter.map((line, y) =>
              line.split("").map((pixel, x) => {
                if (pixel !== "1") return null;

                const px = i * 46 + x * 7 + 3;
                const py = y * 7 + 5;

                return (
                  <path
  key={`${i}-${y}-${x}`}
  d={`M${px} ${py} l5 5 m0 -5 l-5 5`}
  className="profile-stitch"
  pathLength="1"
  style={{
    animationDelay: `${1.8 + i * 0.45 + x * 0.06 + y * 0.025}s`
  }}
/>
                );
              })
            )
          )}
        </svg>
      </div>

      <div className="profile-name">
  김예담
  <span className="profile-name-en">
    Kim Yedam
  </span>
</div>

      <div className="profile-details">
        <p>2003.12.01</p>

        <a href="mailto:yedam031201@naver.com">
          yedam031201@naver.com
        </a>
      </div>

      <div className="profile-divider" />

      <div className="profile-copy">
        공간에 취향을 입히고,<br />
        그 안에 이야기를 더합니다.
      </div>

    </div>
  </div>

  <div className="profile-scroll">
    Scroll Down
    <span>↓</span>
  </div>

    </section>

    <section className="profile-section">
      SECTION 02
    </section>

    <section className="profile-section">
      SECTION 03
    </section>
  </div>
)}

    </section>
  );
}

export default HelloPage;

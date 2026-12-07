
import { useEffect, useState } from "react";
import "./App.css";
import HelloPage from "./HelloPage";

function App() {
  const [points, setPoints] = useState([]);
  const [started, setStarted] = useState(false);
const [activePage, setActivePage] = useState(null);
  

  const menus = [
  "Hello!",
  "Come In!",
  "Ta-da!",
  "Look Around!"
];
const subtitles = [
  "About Me",
  "Spatial Design",
  "Visual Design",
  "Inspiration"
];

  // 부드러운 마우스 커서 잔상

useEffect(() => {
  const count = 8;

  const trail = Array.from({ length: count }, () => ({
    x: 0,
    y: 0,
  }));

  let mouse = { x: 0, y: 0 };
  let active = false;
  let animationId;

  const handleMouseMove = (e) => {
    mouse = {
      x: e.clientX,
      y: e.clientY,
    };

    if (!active) {
      trail.forEach((point) => {
        point.x = mouse.x;
        point.y = mouse.y;
      });
    }

    active = true;
  };

  const handleMouseLeave = () => {
    active = false;
    setPoints([]);
  };

  const animate = () => {
    if (active) {
      trail.forEach((point, index) => {
        const target =
          index === 0 ? mouse : trail[index - 1];

        const speed = index === 0 ? 1 : 0.28;

        point.x += (target.x - point.x) * speed;
        point.y += (target.y - point.y) * speed;
      });

      setPoints(trail.map((point) => ({ ...point })));
    }

    animationId = requestAnimationFrame(animate);
  };

  window.addEventListener("mousemove", handleMouseMove);

  document.documentElement.addEventListener(
    "mouseleave",
    handleMouseLeave
  );

  animationId = requestAnimationFrame(animate);

  return () => {
    window.removeEventListener(
      "mousemove",
      handleMouseMove
    );

    document.documentElement.removeEventListener(
      "mouseleave",
      handleMouseLeave
    );

    cancelAnimationFrame(animationId);
  };
}, []);

  return (
    <main
      className={`main-container ${
        points.length ? "cursor-active" : ""
      }`}
    >

      {/* 첫 번째 메인 화면 */}

      <section
        className={`intro-screen ${
          started ? "fade-out" : ""
        }`}
        onClick={() => setStarted(true)}
      ><h1 className="site-logo">Yedam Kim</h1>

<a
  className="site-email"
  href="mailto:yedam031201@naver.com"
  onClick={(e) => e.stopPropagation()}
>
  yedam031201@naver.com
</a>

<p className="site-spatial">Spatial Design</p>

<p className="site-vmd">& Visual Merchandising</p>

<p className="site-location">Seoul, Tokyo</p>
{/* 오른쪽 상단 스티치 장식 */}

<div className="stitch-decoration">
  {[0, 1, 2].map((index) => (
    <svg
      key={index}
      className="stitch-icon"
      viewBox="0 0 36 36"
      aria-hidden="true"
    >
      <circle
        className="stitch-circle"
        cx="18"
        cy="18"
        r="16"
      />

      <path
        className="stitch-cross"
        d="M11 11 L25 25 M25 11 L11 25"
      />
    </svg>
  ))}
</div>
        <img
  src={`${import.meta.env.BASE_URL}images/intro.webp.png`}
  alt="Website Project"
  className="main-image"
/>

</section>
<div className="stitch-decoration">
  {[0, 1, 2].map((index) => (
    <svg
      key={index}
      className="stitch-icon"
      viewBox="0 0 36 36"
      aria-hidden="true"
    >
      <circle
        className="stitch-circle"
        cx="18"
        cy="18"
        r="16"
      />

      <path
        className="stitch-cross"
        d="M11 11 L25 25 M25 11 L11 25"
      />
    </svg>
  ))}
</div>
{/* 왼쪽 세로형 픽셀 그래픽 */}

<div
  className={`pixel-decoration ${
    started && !activePage ? "show" : ""
  }`}
>
  <svg
    viewBox="0 0 24 1200"
preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    {Array.from({ length: 150 }, (_, row) =>
      Array.from({ length: 3 }, (_, col) => {
        const visible =
          (row * 7 + col * 13 + row * col) % 11 < 5;

        if (!visible) return null;

        const x = col * 8 + 2;
        const y = row * 8 + 2;

        const isStitch = row >= 63 && row <= 87;

        return isStitch ? (
          <path
            key={`${row}-${col}`}
            className="vertical-stitch"
            d={`
              M ${x} ${y}
              L ${x + 4} ${y + 4}
              M ${x + 4} ${y}
              L ${x} ${y + 4}
            `}
          />
        ) : (
          <rect
            key={`${row}-${col}`}
            className="vertical-pixel"
            x={x}
            y={y}
            width="4"
            height="4"
          />
        );
      })
    )}
  </svg>
</div>
      {/* 십자수 목차 메뉴 */}

<nav
  className={`menu-container ${
    started && !activePage ? "show" : ""
  }`}
>

<svg
  className="menu-thread"
  viewBox="0 0 900 490"
  preserveAspectRatio="none"
  aria-hidden="true"
>
  <path
    className="thread-line"
    d="
      M45 300
      C95 310 110 205 195 250
      S285 300 365 225
      S460 180 535 250
      S620 310 705 225
      S805 190 830 250
      C870 300 810 320 795 288
    "
  />

  <g transform="translate(804 293) rotate(-40)">
    <path
      d="M-1.5 -24 Q0 -29 1.5 -24 L0 30Z"
      fill="#bbbbbb"
    />

    <ellipse
      cy="-21"
      rx="0.7"
      ry="3"
      fill="#ffffff"
    />
  </g>
</svg>
  {menus.map((menu, index) => {
    const stitches = [];

    for (let y = -6; y <= 6; y++) {
      for (let x = -6; x <= 6; x++) {
        let show = false;

        // ABOUT - 원형
        if (index === 0) {
          show =
            Math.abs(Math.hypot(x, y) - 5.5) < 0.8;
        }

        // INSPIRATION - 마름모
        if (index === 1) {
          show = Math.abs(x) + Math.abs(y) === 6;
        }

        // PROCESS - 사각형
        if (index === 2) {
          show =
            (Math.abs(x) === 5 || Math.abs(y) === 5) &&
            Math.abs(x) <= 5 &&
            Math.abs(y) <= 5;
        }

        // WORKS - 방사형
        if (index === 3) {
          show =
            (Math.abs(x) === Math.abs(y) ||
              x === 0 ||
              y === 0) &&
            Math.abs(x) + Math.abs(y) > 3;
        }

        if (show) {
          stitches.push({ x, y });
        }
      }
    }

    return (
      <button
  key={menu}
  className="stitch-menu-button"
  style={{ "--delay": `${index * 0.15}s` }}
  onClick={() => {
    if (index === 0) {
      setActivePage("hello");
    }
  }}
>
        <svg
          className="menu-stitch-pattern"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          {stitches.map((point, i) => {
            const x = 50 + point.x * 6.5;
            const y = 50 + point.y * 6.5;

            return (
              <path
                key={i}
                className="menu-cross"
                d={`
                  M ${x - 2.4} ${y - 2.4}
                  L ${x + 2.4} ${y + 2.4}
                  M ${x + 2.4} ${y - 2.4}
                  L ${x - 2.4} ${y + 2.4}
                `}
                style={{
                  "--stitch-delay": `${i * 19}ms`,
                }}
              />
            );
          })}
        </svg>

        <span className="menu-number">
          0{index + 1}
        </span>

        <span className="menu-title">{menu}</span>
<span className="menu-subtitle">
  {subtitles[index]}
</span>
      </button>
    );
  })}
</nav>
{activePage === "hello" && (
  <HelloPage
    onBack={() => setActivePage(null)}
  />
)}

      {/* 원형 커서와 잔상 */}

{points.map((point, index) => (
  <div
    key={index}
    className="cursor-dot"
    style={{
      left: point.x,
      top: point.y,
      width: 10,
      height: 10,
      opacity: 1 - index / 8,
    }}
  />
))}

    </main>
  );
}

export default App;

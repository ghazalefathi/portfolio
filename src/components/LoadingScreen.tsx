/**
 * Animated loading screen used as the router's `pendingComponent` while a
 * route loader runs, so navigation never falls back to a blank white page.
 *
 * The markup and CSS mirror the first-paint loader in `index.html`; keep both
 * in sync so the hand-off from the static loader to React is seamless.
 */

const loaderCss = `
  .page-loader {
    position: fixed;
    inset: 0;
    z-index: 2147483000;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: #f6f5f9;
    font-family: Vazirmatn, ui-sans-serif, system-ui, "Segoe UI", Tahoma, sans-serif;
    transition: opacity 0.45s ease, visibility 0.45s ease;
  }
  .page-loader.is-hidden {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
  }
  .pl-blob {
    position: absolute;
    width: 46vmax;
    height: 46vmax;
    border-radius: 50%;
    filter: blur(72px);
    opacity: 0.55;
  }
  .pl-blob-a {
    top: -16vmax;
    right: -12vmax;
    background: radial-gradient(circle, rgba(167, 139, 250, 0.6), transparent 65%);
    animation: pl-float-a 13s ease-in-out infinite;
  }
  .pl-blob-b {
    bottom: -18vmax;
    left: -14vmax;
    background: radial-gradient(circle, rgba(125, 211, 252, 0.55), transparent 65%);
    animation: pl-float-b 15s ease-in-out infinite;
  }
  .pl-stage {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem;
    text-align: center;
  }
  .pl-ring {
    position: relative;
    display: grid;
    width: 116px;
    height: 116px;
    place-items: center;
  }
  .pl-ring svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    animation: pl-spin 1.15s linear infinite;
  }
  .pl-ring circle {
    fill: none;
    stroke-width: 6;
  }
  .pl-track {
    stroke: rgba(49, 49, 49, 0.12);
  }
  .pl-head {
    stroke: url(#pl-grad);
    stroke-linecap: round;
    stroke-dasharray: 92 197;
  }
  .pl-core {
    position: relative;
    z-index: 1;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #313131;
    animation: pl-pulse 1.4s ease-in-out infinite;
  }
  .pl-ripple {
    position: absolute;
    width: 54px;
    height: 54px;
    border: 2px solid rgba(49, 49, 49, 0.28);
    border-radius: 50%;
    animation: pl-ripple 1.9s ease-out infinite;
  }
  .pl-ripple-b {
    animation-delay: 0.95s;
  }
  .pl-label {
    margin-top: 30px;
    font-size: 0.875rem;
    font-weight: 700;
    line-height: 1.8;
    background: linear-gradient(100deg, rgba(49, 49, 49, 0.45) 25%, #313131 45%, rgba(49, 49, 49, 0.45) 65%);
    background-size: 220% 100%;
    color: transparent;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: pl-shimmer 1.7s linear infinite;
  }
  .pl-dots {
    display: flex;
    gap: 5px;
    margin-top: 6px;
  }
  .pl-dots i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #313131;
    animation: pl-bounce 1.15s ease-in-out infinite;
  }
  .pl-dots i:nth-child(2) {
    animation-delay: 0.15s;
  }
  .pl-dots i:nth-child(3) {
    animation-delay: 0.3s;
  }
  @keyframes pl-spin {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes pl-float-a {
    0%,
    100% {
      transform: translate3d(0, 0, 0) scale(1);
    }
    50% {
      transform: translate3d(-5vmax, 6vmax, 0) scale(1.12);
    }
  }
  @keyframes pl-float-b {
    0%,
    100% {
      transform: translate3d(0, 0, 0) scale(1);
    }
    50% {
      transform: translate3d(6vmax, -5vmax, 0) scale(1.1);
    }
  }
  @keyframes pl-pulse {
    0%,
    100% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(0.78);
      opacity: 0.7;
    }
  }
  @keyframes pl-ripple {
    0% {
      transform: scale(0.5);
      opacity: 0.7;
    }
    100% {
      transform: scale(1.7);
      opacity: 0;
    }
  }
  @keyframes pl-shimmer {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -40% 0;
    }
  }
  @keyframes pl-bounce {
    0%,
    70%,
    100% {
      transform: translateY(0);
      opacity: 0.3;
    }
    35% {
      transform: translateY(-7px);
      opacity: 1;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .pl-blob,
    .pl-ring svg,
    .pl-ripple,
    .pl-core,
    .pl-dots i,
    .pl-label {
      animation: none;
    }
    .pl-label {
      color: #313131;
      -webkit-text-fill-color: #313131;
    }
  }
`;

export function LoadingScreen() {
  return (
    <div className="page-loader" role="status" aria-label="در حال بارگذاری">
      <style>{loaderCss}</style>
      <div className="pl-blob pl-blob-a" />
      <div className="pl-blob pl-blob-b" />
      <div className="pl-stage">
        <div className="pl-ring">
          <svg viewBox="0 0 116 116" aria-hidden="true">
            <defs>
              <linearGradient id="pl-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#313131" />
                <stop offset="1" stop-color="#8b5cf6" />
              </linearGradient>
            </defs>
            <circle className="pl-track" cx="58" cy="58" r="46" />
            <circle className="pl-head" cx="58" cy="58" r="46" />
          </svg>
          <span className="pl-ripple" />
          <span className="pl-ripple pl-ripple-b" />
          <span className="pl-core" />
        </div>
        <p className="pl-label">در حال بارگذاری پورتفولیو</p>
        <span className="pl-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

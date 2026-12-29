import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrandMark } from "../ui/BrandMark";
import "./preview.css";

const concepts = [
  { id: "line", name: "Line Reveal", description: "خطی آرام که از میان نشان عبور می‌کند" },
  { id: "logo", name: "Logo Reveal", description: "دو نیمهٔ نشان که به هم می‌رسند" },
  { id: "panels", name: "Sliding Panels", description: "دو سطح سبز و گرافیتی که کنار می‌روند" },
  { id: "orbit", name: "Orbit", description: "دو نقطه در مسیر بیضی پیرامون نشان" },
  { id: "type", name: "Typography", description: "آشکار شدن مرحله‌ای حروف Trace" },
  { id: "fade", name: "Soft Fade", description: "نشان با تنفس آرام نور و محوشدن نرم" },
  { id: "hybrid", name: "Logo Reveal + Soft Fade", description: "ورود دو نیمه و سپس تنفس آرام نشان" },
] as const;

type Concept = (typeof concepts)[number]["id"];
type Phase = "loading" | "ready" | "error";

function MotionMark({ concept }: { concept: Concept }) {
  if (concept === "type") {
    return <div className="type-word" aria-hidden="true" dir="ltr">
      {"Trace".split("").map((letter, index) => <span key={index} style={{ animationDelay: index * 75 + "ms" }}>{letter}</span>)}
    </div>;
  }
  return <div className="mark-wrap" aria-hidden="true">
    {concept === "orbit" && <div className="orbit-track"><i /><i /></div>}
    <div className="motion-logo"><BrandMark /></div>
    {concept === "line" && <div className="motion-line"><i /></div>}
  </div>;
}

function App() {
  const [selected, setSelected] = useState<Concept>("hybrid");
  const [seconds, setSeconds] = useState(2);
  const [run, setRun] = useState(0);
  const [frameKey, setFrameKey] = useState(0);
  const [frameReady, setFrameReady] = useState(false);
  const [simReady, setSimReady] = useState(false);
  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState("");
  const durationRef = useRef(seconds);
  const frameObserver = useRef<MutationObserver | null>(null);
  useEffect(() => () => frameObserver.current?.disconnect(), []);
  const active = concepts.find((concept) => concept.id === selected)!;

  function replay(concept = selected) {
    durationRef.current = seconds;
    setSelected(concept);
    setSimReady(false);
    setError("");
    setPhase("loading");
    setRun((value) => value + 1);
    if (window.matchMedia("(max-width: 780px)").matches) {
      document.getElementById("preview-stage")?.scrollIntoView({ block: "start" });
    }
    if (phase === "error") {
      setFrameReady(false);
      setFrameKey((value) => value + 1);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setSimReady(true), durationRef.current * 1000);
    return () => window.clearTimeout(timer);
  }, [run]);

  useEffect(() => {
    if (phase === "loading" && frameReady && simReady) setPhase("ready");
  }, [phase, frameReady, simReady]);

  useEffect(() => {
    if (phase !== "loading") return;
    const timeout = window.setTimeout(() => {
      setError("نمای سایت در زمان مورد انتظار آماده نشد. دوباره تلاش کن.");
      setPhase("error");
    }, 12000);
    return () => window.clearTimeout(timeout);
  }, [phase, run]);

  function fail() {
    setError("خطای آزمایشی بارگذاری. می‌توانی دوباره تلاش کنی.");
    setPhase("error");
  }

  function handleFrameLoad(event: React.SyntheticEvent<HTMLIFrameElement>) {
    frameObserver.current?.disconnect();
    const document = event.currentTarget.contentDocument;
    if (document?.getElementById("root")) {
      const startup = document.getElementById("startup-loading");
      if (startup) {
        const observer = new MutationObserver(() => {
          if (!startup.isConnected) {
            observer.disconnect();
            setFrameReady(true);
          }
        });
        frameObserver.current = observer;
        observer.observe(document.body, { childList: true });
      } else {
        setFrameReady(true);
      }
    } else {
      setError("نمای سایت در دسترس نیست. دوباره تلاش کن.");
      setPhase("error");
    }
  }

  return <main className="lab">
    <div className="lab-header">
      <div className="lab-brand"><BrandMark /><strong>Trace</strong></div>
      <a href="/">بازگشت به سایت <span aria-hidden="true">↗</span></a>
    </div>
    <div className="lab-intro">
      <div><p className="eyebrow">MOTION STUDY</p><h1>انتخاب انیمیشن بارگذاری</h1></div>
      <p>هفت تجربهٔ متفاوت با نشان و رنگ‌های Trace. هر نمونه را روی نمای واقعی سایت اجرا کن.</p>
    </div>
    <div className="lab-grid">
      <aside id="preview-controls" className="controls" aria-label="تنظیمات پیش‌نمایش">
        <h2>نمونه‌ها</h2>
        <div className="concepts">
          {concepts.map((concept, index) => <button key={concept.id} className="concept" aria-pressed={selected === concept.id} onClick={() => replay(concept.id)}>
            <span className="concept-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span><b dir="ltr">{concept.name}</b><small>{concept.description}</small></span>
            <span className="selected-dot" aria-hidden="true" />
          </button>)}
        </div>
        <div className="timing">
          <label htmlFor="duration">زمان شبیه‌سازی بارگذاری <output dir="ltr">{seconds.toFixed(1)} s</output></label>
          <input id="duration" type="range" min="0.5" max="5" step="0.5" value={seconds} onChange={(event) => setSeconds(Number(event.target.value))} />
          <div className="range-labels" dir="ltr"><span>0.5s</span><span>5s</span></div>
          <button className="replay" onClick={() => replay()}>اجرای مجدد <bdi>Replay</bdi><span aria-hidden="true">↻</span></button>
          <div className="test-actions">
            <button disabled={phase !== "loading"} onClick={() => setSimReady(true)}>اتمام زودهنگام</button>
            <button disabled={phase !== "loading"} onClick={fail}>آزمایش خطا</button>
          </div>
        </div>
      </aside>
      <div id="preview-stage" className="preview">
        <div className="preview-label">
          <div><span className="live-dot" /> نمای واقعی سایت</div>
          <strong dir="ltr">{active.name}</strong>
        </div>
        <div className="stage" data-phase={phase} data-concept={selected}>
          <iframe key={frameKey} src="/" title="نمای زندهٔ صفحهٔ اصلی Trace" onLoad={handleFrameLoad} onError={fail} inert={phase !== "ready"} />
          <div className="loading-layer" key={run} aria-hidden={phase === "ready"}>
            <div className="panel panel-first" /><div className="panel panel-second" />
            <div className="loading-content">
              {phase === "error" ? <div className="error-state" role="alert">
                <BrandMark /><p>{error}</p><button className="replay" onClick={() => replay()}>تلاش مجدد</button>
              </div> : <div className="motion" data-motion={selected}>
                <MotionMark concept={selected} />
                {selected !== "type" && selected !== "hybrid" && <strong className="wordmark">Trace</strong>}
                {selected !== "hybrid" && <span className="loading-caption">در حال بارگذاری</span>}
              </div>}
            </div>
          </div>
        </div>
        <div className="preview-footer"><span role="status">{phase === "loading" ? "در حال بارگذاری…" : phase === "ready" ? "محتوا آماده است" : "خطای بارگذاری"}</span><span>مدت انتخابی با Replay اعمال می‌شود.</span><a className="mobile-controls-link" href="#preview-controls">انتخاب نمونه ↓</a></div>
      </div>
    </div>
  </main>;
}

createRoot(document.getElementById("root")!).render(<App />);
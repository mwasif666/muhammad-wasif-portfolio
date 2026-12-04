import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import GitHubActivity from "../GitHubActivity";
import { heroReveal } from "./heroMotion";
import styles from "./HeroActivity.module.css";

export default function HeroActivity() {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(() => !window.matchMedia("(max-width: 520px)").matches);
  useEffect(() => {
    if (enabled) return;
    if (!ref.current || typeof IntersectionObserver === "undefined") { setEnabled(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { observer.disconnect(); setEnabled(true); }
    }, { rootMargin: "120px 0px", threshold: 0 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [enabled]);
  return (
    <div ref={ref} className={clsx(heroReveal("delay-[440ms]"), styles.root)}>
      <GitHubActivity username="mwasif666" enabled={enabled} />
    </div>
  );
}

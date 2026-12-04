import { useEffect, useRef } from "react";
import "./GlobalBackground.css";

function GlobalBackground() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, []);

  return (
    <div className="global-bg" aria-hidden="true">
      <video
        ref={videoRef}
        className="global-bg-video"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>
      <div className="global-bg-overlay" />
    </div>
  );
}

export { GlobalBackground };

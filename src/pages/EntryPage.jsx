
import { useEffect, useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";

function Preloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);

  // Increase the percentage gradually
  useEffect(() => {
    if (progress >= 100) return;

    const timer = setTimeout(() => {
      setProgress((previous) => Math.min(previous + 1, 100));
    }, 55);

    return () => clearTimeout(timer);
  }, [progress]);

  // Start the exit transition after reaching 100%
  useEffect(() => {
    if (progress !== 100) return;

    const leaveTimer = setTimeout(() => {
      setIsLeaving(true);
    }, 600);

    const finishTimer = setTimeout(() => {
      onFinish();
    }, 1500);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(finishTimer);
    };
  }, [progress, onFinish]);

  return (
    <main
      className={`intro-screen ${
        isLeaving ? "intro-screen-leaving" : ""
      }`}
    >
      <div className="intro-content">

        {/* Brand logo */}
        <div className="intro-logo">
          <span className="intro-logo-symbol">A</span>
        </div>

        {/* Animated cooperative name */}
        <h1 className="intro-title">
          <span className="intro-title-base">
            ABANYAMURYANGO
          </span>

          <span
            className="intro-title-fill"
            style={{ width: `${progress}%` }}
            aria-hidden="true"
          >
            ABANYAMURYANGO
          </span>
        </h1>

        <p className="intro-subtitle">
          COOPERATIVE MANAGEMENT SYSTEM
        </p>

        <p className="intro-tagline">
          Together, We Grow.
        </p>
      </div>

      {/* Percentage counter */}
      <div
        className="intro-counter"
        aria-live="polite"
        aria-label={`Introduction ${progress}% complete`}
      >
        {progress}%
      </div>

      <div className="intro-footer">
        ABANYAMURYANGO COOPERATIVE
      </div>
    </main>
  );
}

export default function EntryPage() {
  const navigate = useNavigate();

  const handleFinish = useCallback(() => {
    navigate("/members", { replace: true });
  }, [navigate]);

  return <Preloader onFinish={handleFinish} />;
}

import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";

type BiimTemplateProps = {
  commentary?: string[];
};

export const BiimTemplate = ({
  commentary = [],
}: BiimTemplateProps) => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: {
      damping: 18,
      mass: 0.8,
    },
  });

  return (
    <AbsoluteFill className="biim-root">
      <main className="biim-layout">
        <section className="biim-game">
          <div className="biim-game-screen">
            <div
              className="biim-game-card"
              style={{
                transform: `translateY(${interpolate(
                  entrance,
                  [0, 1],
                  [24, 0],
                )}px)`,
                opacity: entrance,
              }}
            >
              <div className="biim-reticle" />
              <div className="biim-track">
                <div
                  className="biim-runner"
                  style={{
                    left: `${interpolate(frame, [0, 180], [8, 78], {
                      extrapolateRight: "clamp",
                    })}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <aside className="biim-side">
          <div className="biim-timer" />

          <div className="biim-panel" />
        </aside>
      </main>

      <footer className="biim-caption">
        <div className="biim-icon-space" />
        <div className="biim-caption-text">
          {commentary.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </footer>
    </AbsoluteFill>
  );
};

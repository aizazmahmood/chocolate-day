"use client";

import { useMemo, useState, type CSSProperties } from "react";

const recipientName = process.env.NEXT_PUBLIC_RECIPIENT_NAME ?? "Her Name";

const flavorNotes = [
  {
    title: "Cocoa Calm",
    text: "You quiet the chaos in me like warm chocolate on a cold night.",
  },
  {
    title: "Caramel Laugh",
    text: "Your humor melts my stress and leaves only sweetness behind.",
  },
  {
    title: "Midnight Truffle",
    text: "You are the kind of comfort I never want to run out of.",
  },
];

const sweetReasons = [
  {
    title: "Your kindness",
    text: "It is the soft center that makes everything better.",
  },
  {
    title: "Your spark",
    text: "It is the bite of joy I keep coming back for.",
  },
  {
    title: "Your heart",
    text: "It feels like home, even in the busiest moments.",
  },
  {
    title: "Your energy",
    text: "It makes ordinary days taste like celebrations.",
  },
];

const recipeSteps = [
  {
    title: "2 cups of laughter",
    text: "Stir until ordinary days taste like celebrations.",
  },
  {
    title: "A pinch of patience",
    text: "For the days that need extra softness.",
  },
  {
    title: "Hearts folded gently",
    text: "Mix until we feel like home, every time.",
  },
  {
    title: "Serve warm",
    text: "With cuddles and a stolen kiss.",
  },
];

const sparkles = new Array(9).fill(0);

const createSquares = () => Array.from({ length: 12 }, () => false);

export default function Home() {
  const [unwrapped, setUnwrapped] = useState(false);
  const [sweetness, setSweetness] = useState(70);
  const [squares, setSquares] = useState<boolean[]>(createSquares());

  const eatenCount = useMemo(() => squares.filter(Boolean).length, [squares]);
  const totalSquares = squares.length;

  const biteLine = useMemo(() => {
    if (eatenCount === 0) {
      return `All yours, ${recipientName}. I promise to only steal a tiny bite.`;
    }
    if (eatenCount < 4) {
      return "I keep sneaking little bites because you are my sweet chocolate.";
    }
    if (eatenCount < totalSquares) {
      return "Half gone, still sweeter than anything else.";
    }
    return "Oops. I finished it. Can I make it up with a hug and a fresh bar?";
  }, [eatenCount, recipientName, totalSquares]);

  const sweetnessStyle = useMemo(
    () => ({ "--sweetness": sweetness / 100 }) as CSSProperties,
    [sweetness]
  );

  const handleSquareToggle = (index: number) => {
    setSquares((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const handleTakeBite = () => {
    setSquares((prev) => {
      const next = [...prev];
      const target = next.findIndex((square) => !square);
      if (target === -1) return prev;
      next[target] = true;
      return next;
    });
  };

  const handleReset = () => {
    setSquares(createSquares());
  };

  return (
    <main className="page" style={sweetnessStyle}>
      <div className="cocoa-dust" aria-hidden="true" />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="kicker">Chocolate Day</p>
          <h1 id="hero-title">{recipientName}, you are my sweetest craving.</h1>
          <p className="lead">
            You are my sweet chocolate — the kind I want to keep close and steal little bites from.
            This is my playful promise: I will keep choosing you, and I will keep making love taste
            like joy.
          </p>
          <div className="hero-actions">
            <button className="primary" type="button" onClick={() => setUnwrapped(true)}>
              Unwrap the chocolate
            </button>
            <a className="link" href="#bites">
              Take a bite
            </a>
          </div>
          <div className="reason-grid">
            {sweetReasons.map((reason) => (
              <div className="reason-card" key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-art">
          <div className={`choco-stage ${unwrapped ? "is-unwrapped" : ""}`}>
            <div className="wrapper">
              <div className="wrapper-label">
                <span>For</span>
                <strong>{recipientName}</strong>
              </div>
              <div className="wrapper-ribbon" />
            </div>
            <div className="choco-bar">
              <div className="bar-glow" />
              <div className="bar-grid">
                {new Array(8).fill(0).map((_, index) => (
                  <span key={`bar-${index}`} className="bar-piece" />
                ))}
              </div>
            </div>
            <div className="drip" />
          </div>
          <div className="sparkle-layer" aria-hidden="true">
            {sparkles.map((_, index) => (
              <span
                key={`sparkle-${index}`}
                className="sparkle"
                style={{ "--i": index } as CSSProperties}
              />
            ))}
          </div>
          <p className="hero-note">Unwrap, savor, repeat.</p>
        </div>
      </section>

      <section className="bites" id="bites" aria-labelledby="bites-title">
        <div className="section-head">
          <p className="kicker">Playful Bites</p>
          <h2 id="bites-title">Click a square and steal a taste</h2>
        </div>
        <div className="bite-card">
          <div className="bite-grid" role="grid" aria-label="Chocolate bar">
            {squares.map((bitten, index) => (
              <button
                key={`square-${index}`}
                type="button"
                className={`square ${bitten ? "is-bitten" : ""}`}
                aria-pressed={bitten}
                onClick={() => handleSquareToggle(index)}
              />
            ))}
          </div>
          <div className="bite-actions">
            <button className="primary" type="button" onClick={handleTakeBite}>
              Steal a bite
            </button>
            <button className="ghost" type="button" onClick={handleReset}>
              Refill the bar
            </button>
          </div>
          <p className="bite-line" aria-live="polite">
            {biteLine}
          </p>
          <p className="bite-count">Bites taken: {eatenCount}</p>
        </div>
      </section>

      <section className="flavors" aria-labelledby="flavors-title">
        <div className="section-head">
          <p className="kicker">Flavor Notes</p>
          <h2 id="flavors-title">Every part of you tastes like home</h2>
        </div>
        <div className="flavor-grid">
          {flavorNotes.map((note) => (
            <article key={note.title} className="flavor-card">
              <h3>{note.title}</h3>
              <p>{note.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="recipe" aria-labelledby="recipe-title">
        <div className="section-head">
          <p className="kicker">Recipe for Us</p>
          <h2 id="recipe-title">The ingredients I want forever</h2>
        </div>
        <div className="recipe-grid">
          {recipeSteps.map((step) => (
            <article key={step.title} className="recipe-card">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sweetness" aria-labelledby="sweetness-title">
        <div className="section-head">
          <p className="kicker">Sweetness Meter</p>
          <h2 id="sweetness-title">Turn the sweetness up</h2>
        </div>
        <div className="sweetness-card">
          <p>
            Slide it to match the vibe. I would still pick you at every level, but extra sweet
            looks good on us.
          </p>
          <div className="sweetness-controls">
            <input
              type="range"
              min="40"
              max="100"
              value={sweetness}
              onChange={(event) => setSweetness(Number(event.target.value))}
              aria-label="Sweetness level"
            />
            <span>{sweetness}% sweet</span>
          </div>
        </div>
      </section>

      <section className="note" aria-labelledby="note-title">
        <div className="section-head">
          <p className="kicker">Last Bite</p>
          <h2 id="note-title">A playful promise</h2>
        </div>
        <div className="note-card">
          <p>
            "Chocolate is happiness you can taste" is a cute saying. But you are the happiness I
            want to keep tasting, again and again, with a smile and a silly little kiss.
          </p>
          <span className="note-sign">- me, totally smitten</span>
        </div>
      </section>
    </main>
  );
}

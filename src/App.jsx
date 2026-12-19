import { useCallback, useEffect, useMemo, useState } from "react";
import { cases, getAnswer, getConflict, matchesCase } from "./data/cases";
import { chooseCase, shuffledPeople, STORAGE_KEY } from "./game";

function readCompleted() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  return reduced;
}

export function App({ random = Math.random }) {
  const reducedMotion = useReducedMotion();
  const [completed, setCompleted] = useState(readCompleted);
  const [caseData, setCaseData] = useState(() => chooseCase(readCompleted(), null, random));
  const [people, setPeople] = useState(() => shuffledPeople(caseData.people, random));
  const [phase, setPhase] = useState("shuffle");
  const [wrongIds, setWrongIds] = useState([]);
  const [solvedId, setSolvedId] = useState(null);
  const [feedback, setFeedback] = useState("");

  const reveal = useCallback(() => setPhase("revealed"), []);

  useEffect(() => {
    if (reducedMotion) {
      setPhase("revealed");
      return undefined;
    }

    if (phase === "shuffle") {
      const timer = window.setTimeout(() => setPhase("deal"), 400);
      return () => window.clearTimeout(timer);
    }
    if (phase === "deal") {
      const timer = window.setTimeout(reveal, 700);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [phase, reducedMotion, reveal]);

  const answer = useMemo(() => getAnswer(caseData), [caseData]);

  function selectPerson(candidate) {
    if (phase !== "revealed" || solvedId || wrongIds.includes(candidate.id)) return;

    if (matchesCase(caseData, candidate)) {
      setSolvedId(candidate.id);
      setFeedback(`${candidate.tags.join(" + ")}`);
      const nextCompleted = [...new Set([...completed, caseData.id])];
      setCompleted(nextCompleted);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCompleted));
      return;
    }

    setWrongIds((current) => [...current, candidate.id]);
    setFeedback(`Not this person: ${getConflict(caseData, candidate)}`);
  }

  function dealAnother() {
    setPhase(reducedMotion ? "revealed" : "shuffle");
    setWrongIds([]);
    setSolvedId(null);
    setFeedback("");
    const nextCase = chooseCase(completed, caseData.id, random);
    setCaseData(nextCase);
    setPeople(shuffledPeople(nextCase.people, random));
  }

  function skipAnimation(event) {
    if (phase !== "revealed" && event.target.closest("main")) reveal();
  }

  return (
    <main className="game-shell" onPointerDown={skipAnimation}>
      <header className="brand-lockup">
        <div className="brand-mark" aria-hidden="true">FW</div>
        <div>
          <h1>Find the Witness</h1>
          <p>Three clues. One witness.</p>
        </div>
      </header>

      <section className={`case-area phase-${phase}`} aria-busy={phase !== "revealed"}>
        {phase === "shuffle" && (
          <div className="shuffle-stage" aria-label="Shuffling the case deck">
            <div className="mini-deck" aria-hidden="true">
              <span /><span /><span />
            </div>
            <p>Shuffling case cards...</p>
            <button className="skip-button" type="button" onClick={reveal}>Skip animation</button>
          </div>
        )}

        <div className="case-copy" aria-hidden={phase !== "revealed"}>
          <article className="case-card">
            <span className="card-label">Case Card</span>
            <h2>{caseData.title}</h2>
            <p>{caseData.sentence}</p>
          </article>

          <p className="instruction"><strong>Use the clues. Tap the one person who fits all three.</strong></p>

          <section className="clues" aria-labelledby="clue-heading">
            <h3 id="clue-heading">Clue Cards</h3>
            <ol>
              {caseData.clues.map((item, index) => (
                <li key={item.text}>
                  <span aria-hidden="true">{index + 1}</span>
                  {item.text}
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="witness-section" aria-labelledby="witness-heading">
          <h3 id="witness-heading" className="visually-hidden">Witness Cards</h3>
          <div className="witness-grid">
            {people.map((candidate, index) => {
              const isWrong = wrongIds.includes(candidate.id);
              const isSolved = solvedId === candidate.id;
              return (
                <button
                  type="button"
                  className={`witness-card ${isWrong ? "is-wrong" : ""} ${isSolved ? "is-correct" : ""}`}
                  key={candidate.id}
                  style={{ "--i": index, "--tilt": `${[-1.1, 0.7, -0.4, 0.5, -0.8, 1, -0.6, 0.35, -0.2][index]}deg` }}
                  onClick={() => selectPerson(candidate)}
                  disabled={phase !== "revealed" || Boolean(solvedId) || isWrong}
                  aria-label={`${candidate.name}. ${candidate.tags.join(", ")}${isWrong ? ". Ruled out" : ""}`}
                >
                  <span className="card-back" aria-hidden="true"><b>Find the<br />Witness</b></span>
                  <span className="card-face">
                    <span
                      className="portrait"
                      aria-hidden="true"
                      style={{
                        "--portrait-x": `${((candidate.portrait - 1) % 4) * 33.333}%`,
                        "--portrait-y": `${Math.floor((candidate.portrait - 1) / 4) * 50}%`,
                        "--atlas": `url(${new URL("portrait-atlas.png", document.baseURI).href})`,
                      }}
                    />
                    <span className="person-name">{candidate.name}</span>
                    <span className="fact-list">
                      {candidate.tags.map((tag) => (
                        <span className={isSolved ? "matching-tag" : ""} key={tag}>{tag}</span>
                      ))}
                    </span>
                    {isWrong && <span className="ruled-out" aria-hidden="true">Not a match</span>}
                    {isSolved && <span className="found-stamp">Witness<br />Found</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className={`feedback ${feedback ? "has-feedback" : ""}`} aria-live="polite">
          {feedback && (
            <>
              <p className={solvedId ? "success-copy" : "try-copy"}>
                {solvedId ? <strong>{feedback}</strong> : <strong>{feedback}</strong>}
              </p>
              {solvedId && <p className="next-step">Next step: verify the witness’s information.</p>}
            </>
          )}
        </section>

        {solvedId && (
          <button className="next-case" type="button" onClick={dealAnother}>
            Deal Another Case
          </button>
        )}

        {phase === "deal" && <button className="skip-deal" type="button" onClick={reveal}>Skip animation</button>}
      </section>
      <span className="visually-hidden" aria-live="polite">
        {phase === "revealed" ? `${caseData.title} is ready. Nine witness cards are available.` : "Dealing a new case."}
      </span>
    </main>
  );
}

export { cases };

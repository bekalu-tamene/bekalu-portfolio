/**
 * CitationLadder — a server component (native <details>): no client JS.
 * See components/content/interactive.tsx for the JS-backed figures.
 */

/**
 * CitationLadder — the four questions hiding inside "it has sources", as an
 * interactive staircase. Each rung opens to show what it settles and what it
 * leaves open. Built on native <details>: it works without JavaScript and
 * needs no bundle beyond the open/close state styling.
 */
const RUNGS = [
  {
    n: "01",
    q: "Does the source exist?",
    who: "Code can check this",
    settles: "Give each retrieved item an ID and let the server turn IDs into links. An invented reference now has nowhere to go.",
    open: "That the source agrees with the sentence. It says nothing yet about meaning.",
  },
  {
    n: "02",
    q: "Was it retrieved for this question?",
    who: "Code can check this",
    settles: "Point the model at IDs from this turn's retrieval, not at anything it remembers from training.",
    open: "Whether the passage actually supports the claim.",
  },
  {
    n: "03",
    q: "Does it say what the sentence says?",
    who: "A second reader",
    settles: "A critic compares the claim with the evidence. Give it a narrow job: show it only the claim and the passage.",
    open: "That the source itself is right and current. And decide in advance what the interface says when no check could run: \"Not verified\" is a respectable label.",
  },
  {
    n: "04",
    q: "Is the source itself right and current?",
    who: "People own this",
    settles: "Someone owns the documents: which version is current, who retires the old one, and what the assistant does when two sources disagree.",
    open: "Nothing below this rung: no model upgrade fixes a stale shelf.",
  },
];

export function CitationLadder() {
  return (
    <figure className="my-8">
      <div className="ladder">
        {RUNGS.map((r) => (
          <details key={r.n} className="ladder-step" open={r.n === "01" ? true : undefined}>
            <summary>
              <span className="num text-accent-text">{r.n}</span>
              <span className="ladder-q">{r.q}</span>
              <svg className="ladder-chevron" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </summary>
            <div className="ladder-body">
              <p className="kicker text-ink-faint">{r.who}</p>
              <p>
                <strong className="font-semibold text-ink">Settles: </strong>
                {r.settles}
              </p>
              <p>
                <strong className="font-semibold text-ink">Leaves open: </strong>
                {r.open}
              </p>
            </div>
          </details>
        ))}
      </div>
      <figcaption>Four levels of citation checking. Most teams build the first rung, demo it, and describe it as the whole ladder.</figcaption>
    </figure>
  );
}


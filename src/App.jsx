import { useEffect, useRef, useState } from "react";
import { profile, resume } from "../lib/resume.js";
import { builtInAnswer } from "../lib/answers.js";

const suggestions = [
  "What is Jai's React experience?",
  "How did Jai cut ticket work by 80%?",
  "Is Jai open to relocation?",
  "What has Jai done with SEO?",
];

async function ask(message, history) {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history }),
    });
    const data = await res.json();
    if (data.reply) return data;
  } catch {
    // No server (for example, local development): use the built-in answers below.
  }
  return builtInAnswer(message);
}

export default function App() {
  const [messages, setMessages] = useState([
    { id: 0, from: "bot", text: "Ask me anything about Jai's work. I'll answer from the resume and highlight the matching lines.", sources: [] },
  ]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [marked, setMarked] = useState([]);
  const logRef = useRef(null);
  const sheetRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, waiting]);

  function showSources(sources, jump) {
    setMarked(sources);
    const line = sources.length && document.getElementById(`line-${sources[0]}`);
    if (!line) return;
    const sideBySide = window.matchMedia("(min-width: 900px)").matches;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (sideBySide) {
      const sheet = sheetRef.current;
      const top = line.getBoundingClientRect().top - sheet.getBoundingClientRect().top + sheet.scrollTop;
      sheet.scrollTo({ top: top - 110, behavior });
    } else if (jump) {
      line.scrollIntoView({ block: "center", behavior });
    }
  }

  async function send(text) {
    const message = text.trim();
    if (!message || waiting) return;
    const history = messages.slice(1).map(({ from, text }) => ({ from, text }));
    setMessages((m) => [...m, { id: m.length, from: "you", text: message }]);
    setDraft("");
    setWaiting(true);
    const { reply, sources = [] } = await ask(message, history);
    setMessages((m) => [...m, { id: m.length, from: "bot", text: reply, sources }]);
    setWaiting(false);
    showSources(sources, false);
    if (window.matchMedia("(min-width: 900px)").matches) inputRef.current?.focus();
  }

  return (
    <div className="page">
      <header>
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.title}</p>
        </div>
        <nav aria-label="Profile links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          <a className="primary" href={profile.resumeFile} download>Download resume</a>
        </nav>
      </header>

      <main>
        <section className="chat" aria-label="Chat about Jai's resume">
          <div className="log" ref={logRef} role="log" aria-live="polite" tabIndex={0}>
            {messages.map((m) => (
              <div key={m.id} className={`msg ${m.from}`}>
                <p>{m.text}</p>
                {m.sources?.length > 0 && (
                  <button type="button" className="source" onClick={() => showSources(m.sources, true)}>
                    Show on resume
                  </button>
                )}
              </div>
            ))}
            {waiting && <div className="msg bot"><p className="waiting">Reading the resume…</p></div>}
            {messages.length === 1 && !waiting && (
              <div className="suggestions">
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            )}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(draft); }}>
            <label htmlFor="question" className="sr-only">Your question</label>
            <input
              id="question"
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a question"
              maxLength={500}
              autoComplete="off"
            />
            <button type="submit" disabled={waiting || !draft.trim()}>Ask</button>
          </form>
          <p className="note">Automated answers. Please don't enter private information.</p>
        </section>

        <section className="sheet" ref={sheetRef} aria-label="Resume" tabIndex={0}>
          {resume.map((s) => (
            <article key={s.id}>
              <h2>{s.heading}</h2>
              {s.meta && <p className="meta">{s.meta}</p>}
              <ul>
                {s.lines.map((l) => (
                  <li key={l.id} id={`line-${l.id}`}>
                    <span className={marked.includes(l.id) ? "line marked" : "line"}>{l.text}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

'use client';

// Widgets for the blog post "2026 PNPL Competition: winners and what we learned".
// Posts embed them with an HTML comment in the markdown: <!-- PM26:<name> -->
// Numbers come from postmortem2026.json (generated from the verification results).

import { useMemo, useState, type ReactNode } from 'react';
import data from './postmortem2026.json';

const C = {
  ink: '#0a0a0a',
  ink2: '#4a4755',
  muted: '#8a8794',
  grid: '#ebe9f0',
  axis: '#cfccd8',
  chance: '#e4e2ea',
  prior: '#2a78d6',
  timing: '#eb6834',
  brain: '#6250d6',
  surface: '#ffffff',
};

const pct = (v: number, digits = 1) => `${v >= 0 ? '+' : '−'}${Math.abs(v * 100).toFixed(digits)} pp`;
const f3 = (v: number) => v.toFixed(3);

function Figure({ title, subtitle, children, note }: { title: string; subtitle?: string; children: ReactNode; note?: ReactNode }) {
  return (
    <figure className="pm26 pm26-figure">
      <figcaption className="pm26-figure__head">
        <span className="pm26-figure__title">{title}</span>
        {subtitle && <span className="pm26-figure__subtitle">{subtitle}</span>}
      </figcaption>
      {children}
      {note && <div className="pm26-figure__note">{note}</div>}
    </figure>
  );
}

function Legend({ items }: { items: { label: string; color: string; kind?: 'rect' | 'dot' | 'ring' | 'line' }[] }) {
  return (
    <div className="pm26-legend">
      {items.map(it => (
        <span key={it.label} className="pm26-legend__item">
          {it.kind === 'dot' && <span className="pm26-legend__dot" style={{ background: it.color }} />}
          {it.kind === 'ring' && <span className="pm26-legend__dot" style={{ background: '#fff', boxShadow: `inset 0 0 0 2px ${it.color}` }} />}
          {it.kind === 'line' && <span className="pm26-legend__line" style={{ background: it.color }} />}
          {(!it.kind || it.kind === 'rect') && <span className="pm26-legend__rect" style={{ background: it.color }} />}
          {it.label}
        </span>
      ))}
    </div>
  );
}

function NumbersTable({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="pm26-numbers">
      <summary>Show the numbers</summary>
      <div className="pm26-scroll">
        <table>
          <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}

/* ─────────────────────────── Stats ─────────────────────────── */

export function StatsRow() {
  const s = data.scatter;
  const stats = [
    { value: String(s.deep.teams + s.broad.teams), label: 'team entries across both tracks', sub: `${s.deep.teams} Deep · ${s.broad.teams} Broad` },
    { value: (s.deep.subs + s.broad.subs).toLocaleString('en-GB'), label: 'scored submissions', sub: `${s.deep.subs.toLocaleString('en-GB')} Deep · ${s.broad.subs.toLocaleString('en-GB')} Broad` },
    { value: '$5,000', label: 'in prizes', sub: '13 prize-winning teams' },
  ];
  return (
    <div className="pm26 pm26-stats">
      {stats.map(st => (
        <div key={st.label} className="pm26-stat">
          <div className="pm26-stat__value">{st.value}</div>
          <div className="pm26-stat__label">{st.label}</div>
          <div className="pm26-stat__sub">{st.sub}</div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────── Winners ─────────────────────────── */

interface Row { place: string; team: string; score: string; gain: string; prize?: string; note?: string }

const deepConditioned: Row[] = [
  { place: '1st', team: 'Hojun Yang', score: '0.76259', gain: '+5.5 pp', prize: '$600' },
  { place: '2nd', team: 'Jordan Griffith', score: '0.75808', gain: '0.0 pp', note: 'Prize awarded in Broad · Conditioned' },
  { place: '3rd', team: 'snute220905', score: '0.74595', gain: '+13.0 pp', note: 'Prize awarded in Brain-conditioned decoding' },
  { place: '4th', team: 'Munich Logic Lab', score: '0.74333', gain: '+8.6 pp', prize: '$350' },
  { place: '5th', team: 'NeuroMTEC', score: '0.73939', gain: '+5.4 pp', prize: '$200' },
];
const deepIndependent: Row[] = [
  { place: '1st', team: 'snute220905', score: '0.317', gain: '+19.9 pp', note: 'Prize awarded in Brain-conditioned decoding' },
  { place: '2nd', team: 'Hojun Yang', score: '0.301', gain: '+13.3 pp', note: 'Prize awarded in Deep · Conditioned' },
  { place: '3rd', team: 'Michael Ibrahim', score: '0.285', gain: '+17.4 pp', prize: '$600' },
  { place: '4th', team: 'francescoilsazio', score: '0.268', gain: '+15.2 pp', prize: '$350' },
  { place: '5th', team: 'yu_kuo14', score: '0.247', gain: '+13.4 pp', prize: '$200' },
];
const broadConditioned: Row[] = [
  { place: '1st', team: 'Jordan Griffith', score: '0.75804', gain: '0.0 pp', prize: '$600' },
  { place: '2nd', team: 'Jatin Arutla', score: '0.71659', gain: '+1.0 pp', prize: '$350' },
  { place: '3rd', team: 'dav0dea', score: '0.70134*', gain: '+0.5 pp', prize: '$200' },
];

function Standing({ track, kind, blurb, scoreLabel, rows, footnote }: { track: string; kind: string; blurb?: string; scoreLabel: string; rows: Row[]; footnote?: ReactNode }) {
  return (
    <section className="pm26-board">
      <header className="pm26-board__head">
        <div>
          <div className="pm26-board__eyebrow">{track}</div>
          <h4 className="pm26-board__title">{kind}</h4>
        </div>
        {blurb && <p className="pm26-board__blurb">{blurb}</p>}
      </header>
      <div className="pm26-scroll">
        <table className="pm26-standing">
          <thead>
            <tr><th>Place</th><th>Team</th><th className="num">{scoreLabel}</th><th className="num">From brain data</th><th className="num">Prize</th></tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.team}>
                <td><span className={`pm26-place pm26-place--${['1st', '2nd', '3rd'].includes(r.place) ? r.place : 'other'}`}>{r.place}</span></td>
                <td className="team">{r.team}</td>
                <td className="num" data-label={scoreLabel}>{r.score}</td>
                <td className="num" data-label="From brain data">{r.gain}</td>
                <td className="num">{r.prize ? <strong>{r.prize}</strong> : <span className="pm26-rolldown">{r.note}</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote && <p className="pm26-board__foot">{footnote}</p>}
    </section>
  );
}

export function Winners() {
  return (
    <div className="pm26 pm26-winners">
      <Standing
        track="Deep track" kind="Conditioned"
        blurb="Words in sentences, one listener."
        scoreLabel="BalAcc@10" rows={deepConditioned}
      />
      <Standing
        track="Deep track" kind="Independent"
        blurb="Single words, without timing."
        scoreLabel="Single-word BalAcc@10" rows={deepIndependent}
      />
      <Standing
        track="Broad track" kind="Conditioned"
        blurb="Words in sentences, many listeners."
        scoreLabel="BalAcc@10" rows={broadConditioned}
        footnote={<>* Ranked on the model in the verification package. Kaggle shows 0.71838, from another submission.</>}
      />
      <section className="pm26-board pm26-board--empty">
        <header className="pm26-board__head">
          <div>
            <div className="pm26-board__eyebrow">Broad track</div>
            <h4 className="pm26-board__title">Independent</h4>
          </div>
          <p className="pm26-board__blurb">Not awarded.</p>
        </header>
      </section>

      <section className="pm26-board">
        <header className="pm26-board__head">
          <div>
            <div className="pm26-board__eyebrow">Special prizes</div>
            <h4 className="pm26-board__title">Best brain-conditioned decoding</h4>
          </div>
          <p className="pm26-board__blurb">Points of the sentence score that come from brain data.</p>
        </header>
        <div className="pm26-scroll">
          <table className="pm26-standing">
            <thead><tr><th>Place</th><th>Team</th><th className="num">From brain data</th><th className="num">95% interval</th><th className="num">Prize</th></tr></thead>
            <tbody>
              <tr><td><span className="pm26-place pm26-place--1st">1st</span></td><td className="team">snute220905</td><td className="num" data-label="From brain data">+13.0 pp</td><td className="num" data-label="95% interval">4.6 to 22.2</td><td className="num"><strong>$600</strong></td></tr>
              <tr><td><span className="pm26-place pm26-place--2nd">2nd</span></td><td className="team">peperonata</td><td className="num" data-label="From brain data">+11.6 pp</td><td className="num" data-label="95% interval">5.0 to 18.1</td><td className="num"><strong>$350</strong></td></tr>
              <tr><td><span className="pm26-place pm26-place--3rd">3rd</span></td><td className="team">Dimitar Terziev</td><td className="num" data-label="From brain data">+10.6 pp</td><td className="num" data-label="95% interval">4.1 to 18.6</td><td className="num"><strong>$200</strong></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="pm26-board">
        <header className="pm26-board__head">
          <div>
            <div className="pm26-board__eyebrow">Special prizes</div>
            <h4 className="pm26-board__title">Good citizenship</h4>
          </div>
        </header>
        <div className="pm26-citation">
          <div className="pm26-citation__who"><strong>Umur Yıldız</strong><span className="pm26-citation__prize">$400</span></div>
          <p>Reported that the Deep and Broad test sets could be matched up, and withdrew the affected submission.</p>
        </div>
      </section>

      <section className="pm26-board">
        <header className="pm26-board__head">
          <div>
            <div className="pm26-board__eyebrow">Recognition</div>
            <h4 className="pm26-board__title">Honourable mentions</h4>
          </div>
        </header>
        <div className="pm26-citation">
          <div className="pm26-citation__who"><strong>Artem Blanar</strong></div>
          <p>Submitted a second model built to work without word timing, and tested it themselves.</p>
        </div>
        <div className="pm26-citation">
          <div className="pm26-citation__who"><strong>Connor Finnerty</strong></div>
          <p>Disclosed and withdrew an entry that used cross-track mapping.</p>
        </div>
      </section>
    </div>
  );
}

/* ─────────────────────── The two parts of the test ─────────────────────── */

const DEMO = [
  { w: 'They', t: 0.0 }, { w: 'have', t: 0.22 }, { w: 'not', t: 0.46 }, { w: 'really', t: 0.68 }, { w: 'been', t: 1.06 }, { w: 'there', t: 1.3 },
];
const DEMO_END = 1.7;

function SentenceStrip({ picks, showOnsets }: { picks: number[]; showOnsets: boolean }) {
  const W = 320, L = 6, R = 6, T1 = 2.4;
  const X = (t: number) => L + (t / T1) * (W - L - R);
  const end = (i: number) => (i < DEMO.length - 1 ? DEMO[i + 1].t : DEMO_END);
  return (
    <svg viewBox={`0 0 ${W} 96`} className="pm26-svg pm26-svg--fixed" role="img"
      aria-label={showOnsets ? 'A sentence with the start of every word marked' : 'A sentence from which two one-second snippets are cut'}>
      {DEMO.map((d, i) => (
        <g key={d.w}>
          <rect x={X(d.t) + 1} y={8} width={X(end(i)) - X(d.t) - 2} height={24} rx={4} fill={picks.includes(i) ? C.brain : '#f1eff6'} />
          <text x={(X(d.t) + X(end(i))) / 2} y={24} textAnchor="middle" fontSize="11" fontWeight={picks.includes(i) ? 700 : 500} fill={picks.includes(i) ? '#fff' : C.ink2}>{d.w}</text>
        </g>
      ))}
      {showOnsets ? (
        <g>
          <rect x={X(0)} y={46} width={X(T1) - X(0)} height={22} rx={4} fill="#f4f2fb" stroke={C.brain} strokeWidth={1.3} />
          {DEMO.map(d => <line key={d.w} x1={X(d.t) + 1} x2={X(d.t) + 1} y1={36} y2={72} stroke={C.timing} strokeWidth={1.6} />)}
          <text x={X(0)} y={88} fontSize="10.5" fill={C.muted}>One recording of the whole sentence, with every word start marked</text>
        </g>
      ) : (
        <g>
          {picks.map(i => (
            <g key={i}>
              <rect x={X(DEMO[i].t)} y={46} width={X(DEMO[i].t + 1) - X(DEMO[i].t)} height={22} rx={4} fill="#f4f2fb" stroke={C.brain} strokeWidth={1.3} />
              <text x={(X(DEMO[i].t) + X(DEMO[i].t + 1)) / 2} y={61} textAnchor="middle" fontSize="10.5" fill={C.ink2}>1 second</text>
            </g>
          ))}
          <text x={X(0)} y={88} fontSize="10.5" fill={C.muted}>Two separate snippets, handed over without the rest</text>
        </g>
      )}
    </svg>
  );
}

export function TwoTasks() {
  const rows: [string, string, string][] = [
    ['What the model receives', 'The whole recording of a sentence, and when each word starts', 'One second of recording, starting at one word'],
    ['What it knows about context', 'All the words of the sentence, in order', 'Nothing: no word times, no neighbours, shuffled order'],
    ['Size per listener', '156 sentences, 868 words', '92 samples, from a second block of 46 sentences'],
    ['Words that are scored', '457 (those in the 50-word vocabulary)', '52'],
    ['Chance level', '0.196', '0.108'],
    ['Counted on the Kaggle leaderboard', 'Yes', 'No'],
    ['Ranking it decides', 'Conditioned', 'Independent'],
  ];
  return (
    <Figure title="The two parts of the test" subtitle="Both come from sentences the listener heard. They differ in what the model is given.">
      <div className="pm26-cards pm26-cards--two">
        <div className="pm26-card">
          <div className="pm26-card__name">Sentences</div>
          <SentenceStrip picks={[]} showOnsets />
        </div>
        <div className="pm26-card">
          <div className="pm26-card__name">Single-word samples</div>
          <SentenceStrip picks={[0, 4]} showOnsets={false} />
        </div>
      </div>
      <div className="pm26-scroll">
        <table className="pm26-compare">
          <thead><tr><th /><th>Sentences</th><th>Single-word samples</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
        </table>
      </div>
    </Figure>
  );
}

/* ─────────────────────── Timing explainer ─────────────────────── */

const WORDS = [
  { w: 'I', t: 0.0 }, { w: 'think', t: 0.14 }, { w: 'people', t: 0.42 }, { w: 'really', t: 0.86 }, { w: 'are', t: 1.24 }, { w: 'there', t: 1.38 },
];
const SENT_END = 1.75;
const WIN = 1.0;

// A continuous signal over the whole sentence. Every window is a cut from the same signal,
// which is exactly why neighbouring windows share samples.
function signal(kind: 'brain' | 'noise', t: number): number {
  if (kind === 'brain') {
    return 0.42 * Math.sin(2 * Math.PI * 2.1 * t + 0.4) + 0.3 * Math.sin(2 * Math.PI * 5.3 * t + 1.7) + 0.2 * Math.sin(2 * Math.PI * 9.7 * t + 0.2);
  }
  // deterministic pseudo-noise: value changes every 25 ms
  const k = Math.floor(t / 0.025);
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return ((x - Math.floor(x)) * 2 - 1) * 0.8;
}

export function TimingExplainer() {
  const [sel, setSel] = useState(1);
  const [kind, setKind] = useState<'brain' | 'noise'>('brain');
  const W = 700, L = 14, R = 14, T0 = 0, T1 = 2.5;
  const X = (t: number) => L + ((t - T0) / (T1 - T0)) * (W - L - R);
  const rowY = (i: number) => 92 + i * 30;
  const H = rowY(WORDS.length - 1) + 22 + 34;
  const next = sel < WORDS.length - 1 ? sel + 1 : null;
  const dur = (i: number) => (i < WORDS.length - 1 ? WORDS[i + 1].t : SENT_END) - WORDS[i].t;
  const gap = next !== null ? WORDS[next].t - WORDS[sel].t : null;

  const paths = useMemo(() => WORDS.map((wd, i) => {
    const y0 = rowY(i) + 11;
    let d = '';
    for (let t = wd.t; t <= wd.t + WIN + 1e-9; t += 0.0125) {
      d += `${d ? 'L' : 'M'}${X(t).toFixed(1)},${(y0 - signal(kind, t) * 8).toFixed(1)}`;
    }
    return d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [kind]);

  const lengthWord = gap === null ? '' : gap < 0.2 ? 'a short word' : gap < 0.4 ? 'a medium-length word' : 'a long word';

  return (
    <Figure
      title="How overlapping windows reveal word timing"
      subtitle="An invented sentence. Each word gets a one-second window."
    >
      <div className="pm26-controls">
        <div className="pm26-seg" role="group" aria-label="Choose a word">
          {WORDS.map((wd, i) => (
            <button key={wd.w} type="button" className={i === sel ? 'is-on' : ''} aria-pressed={i === sel} onClick={() => setSel(i)}>{wd.w}</button>
          ))}
        </div>
        <div className="pm26-seg" role="group" aria-label="Recording contents">
          <button type="button" className={kind === 'brain' ? 'is-on' : ''} aria-pressed={kind === 'brain'} onClick={() => setKind('brain')}>Brain recording</button>
          <button type="button" className={kind === 'noise' ? 'is-on' : ''} aria-pressed={kind === 'noise'} onClick={() => setKind('noise')}>Pure noise</button>
        </div>
      </div>
      <div className="pm26-scroll"><svg viewBox={`0 0 ${W} ${H}`} className="pm26-svg" role="img" aria-label="Timeline of six words and their overlapping one-second recording windows">
        {/* time axis */}
        {[0, 0.5, 1, 1.5, 2, 2.5].map(t => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1={62} y2={H - 30} stroke={C.grid} />
            <text x={X(t)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.muted}>{t.toFixed(1)} s</text>
          </g>
        ))}
        {/* spoken words */}
        <text x={L} y={14} fontSize="11" fill={C.muted}>What the listener hears</text>
        {WORDS.map((wd, i) => (
          <g key={wd.w} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
            <rect x={X(wd.t) + 1} y={22} width={Math.max(X(wd.t + dur(i)) - X(wd.t) - 2, 4)} height={26} rx={4}
              fill={i === sel ? C.timing : '#f1eff6'} />
            <text x={(X(wd.t) + X(wd.t + dur(i))) / 2} y={39} textAnchor="middle" fontSize="12" fontWeight={i === sel ? 700 : 500}
              fill={i === sel ? '#fff' : C.ink2}>{wd.w}</text>
          </g>
        ))}
        <text x={L} y={78} fontSize="11" fill={C.muted}>What the model receives: one window per word</text>
        {/* windows */}
        {WORDS.map((wd, i) => {
          const active = i === sel || i === next;
          return (
            <g key={wd.w} opacity={active ? 1 : 0.38}>
              <rect x={X(wd.t)} y={rowY(i)} width={X(wd.t + WIN) - X(wd.t)} height={22} rx={4}
                fill={active ? '#f4f2fb' : '#f7f6fa'} stroke={active ? C.brain : C.axis} strokeWidth={active ? 1.5 : 1} />
              <path d={paths[i]} fill="none" stroke={active ? C.brain : C.muted} strokeWidth={1.3} strokeLinejoin="round" />
            </g>
          );
        })}
        {/* highlight the offset between the selected window and the next */}
        {next !== null && gap !== null && (
          <g>
            <rect x={X(WORDS[sel].t)} y={rowY(sel)} width={X(WORDS[next].t) - X(WORDS[sel].t)} height={22} rx={4} fill={C.timing} opacity={0.28} />
            <line x1={X(WORDS[next].t)} x2={X(WORDS[next].t)} y1={rowY(sel) - 4} y2={rowY(next) + 26} stroke={C.timing} strokeWidth={1.5} strokeDasharray="3 3" />
            <line x1={X(WORDS[sel].t)} x2={X(WORDS[next].t)} y1={rowY(sel) - 7} y2={rowY(sel) - 7} stroke={C.timing} strokeWidth={2} />
            <text x={X(WORDS[next].t) + 8} y={rowY(sel) - 3} fontSize="12" fontWeight={700} fill={C.ink}>{gap.toFixed(2)} s offset</text>
          </g>
        )}
      </svg></div>
      <p className="pm26-readout">
        {gap !== null ? (
          <>The next window starts <strong>{gap.toFixed(2)} s</strong> later, so "{WORDS[sel].w}" is {lengthWord}{kind === 'noise' ? ', even in pure noise.' : '.'}</>
        ) : (
          <>No window follows the last word, so its length stays hidden.</>
        )}
      </p>
    </Figure>
  );
}

/* ─────────────────────── Controls explainer ─────────────────────── */

export function ControlsExplainer() {
  const cards = [
    { name: 'Real', brain: 'this sentence', timing: 'this sentence', own: [true, true], tells: 'The score as submitted.' },
    { name: 'Swapped brain data', brain: 'another sentence', timing: 'this sentence', own: [false, true], tells: 'What timing and general language knowledge achieve without brain information about these words.' },
    { name: 'Swapped everything', brain: 'another sentence', timing: 'another sentence', own: [false, false], tells: 'What general knowledge alone achieves: which words are common, and where they tend to sit in a sentence.' },
  ];
  return (
    <Figure title="Three versions of the same test" subtitle="Every verified entry was run, unchanged, on all three. The swapped data is real MEG from the same listener, so the model never sees anything unusual.">
      <div className="pm26-cards">
        {cards.map(c => (
          <div key={c.name} className="pm26-card">
            <div className="pm26-card__name">{c.name}</div>
            <div className="pm26-chip-row">
              <span className={`pm26-chip ${c.own[0] ? 'is-own' : 'is-other'}`}><em>Brain data</em>{c.brain}</span>
              <span className={`pm26-chip ${c.own[1] ? 'is-own' : 'is-other'}`}><em>Word timing</em>{c.timing}</span>
            </div>
            <p>{c.tells}</p>
          </div>
        ))}
      </div>
      <div className="pm26-equations">
        <div><span className="pm26-swatch" style={{ background: C.brain }} /><strong>From brain data</strong> = Real − Swapped brain data</div>
        <div><span className="pm26-swatch" style={{ background: C.timing }} /><strong>From word timing</strong> = Swapped brain data − Swapped everything</div>
        <div><span className="pm26-swatch" style={{ background: C.prior }} /><strong>From general knowledge</strong> = Swapped everything − chance</div>
      </div>
    </Figure>
  );
}

/* ─────────────────────── Score breakdown ─────────────────────── */

type Entry = (typeof data.breakdown.deep)[number];
const pp1 = (v: number) => { const x = (v * 100).toFixed(1); return x === '-0.0' ? '0.0' : x; };
const SEGMENTS = [
  { key: 'chance', label: 'Chance', color: C.chance },
  { key: 'prior', label: 'Language knowledge', color: C.prior },
  { key: 'timing', label: 'Word timing', color: C.timing },
  { key: 'brain', label: 'Brain data', color: C.brain },
] as const;

function BreakdownBars({ entries, heading }: { entries: Entry[]; heading: string }) {
  const [tip, setTip] = useState<{ row: number; seg: number } | null>(null);
  const MAX = 0.8;
  return (
    <div className="pm26-bars">
      <div className="pm26-bars__heading">{heading}</div>
      {entries.map((e, ri) => {
        const vals = [e.chance, e.prior, e.timing, Math.max(e.brain, 0)];
        return (
          <div key={e.team} className="pm26-bars__row">
            <div className="pm26-bars__name">{e.team}</div>
            <div className="pm26-bars__track">
              {[0.2, 0.4, 0.6].map(g => <span key={g} className="pm26-bars__grid" style={{ left: `${(g / MAX) * 100}%` }} />)}
              <div className="pm26-bars__stack">
                {SEGMENTS.map((s, si) => vals[si] > 0.0005 && (
                  <button
                    key={s.key} type="button" className="pm26-bars__seg"
                    style={{ width: `${(vals[si] / MAX) * 100}%`, background: s.color, opacity: tip && tip.row === ri && tip.seg !== si ? 0.55 : 1 }}
                    aria-label={`${e.team}: ${s.label} ${f3(vals[si])}`}
                    onPointerEnter={() => setTip({ row: ri, seg: si })} onPointerLeave={() => setTip(null)}
                    onFocus={() => setTip({ row: ri, seg: si })} onBlur={() => setTip(null)}
                  />
                ))}
                <span className="pm26-bars__total">{f3(e.real)}</span>
              </div>
              {tip && tip.row === ri && (
                <div className="pm26-tip" style={{ left: `${(vals.slice(0, tip.seg).reduce((a, b) => a + b, 0) + vals[tip.seg] / 2) / MAX * 100}%` }}>
                  <strong>{tip.seg === 0 ? f3(vals[0]) : pct(vals[tip.seg])}</strong>
                  <span>{SEGMENTS[tip.seg].label}</span>
                </div>
              )}
            </div>
            <div className="pm26-bars__brain">
              {Math.abs(e.brain) < 0.0005 ? '0.0 pp' : pct(e.brain)}
              <span className="pm26-bars__ci">{pp1(e.brainLo)} to {pp1(e.brainHi)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ScoreBreakdown() {
  const all = [...data.breakdown.deep.map(e => ['Deep', e] as const), ...data.breakdown.broad.map(e => ['Broad', e] as const)];
  return (
    <Figure
      title="Where each score comes from"
      subtitle="Sentence task. Segments are measured in order, from left to right."
    >
      <Legend items={SEGMENTS.map(s => ({ label: s.label, color: s.color }))} />
      <div className="pm26-bars__axis-label"><span>Team</span><span>BalAcc@10</span><span>From brain data</span></div>
      <BreakdownBars entries={data.breakdown.deep} heading="Deep track" />
      <BreakdownBars entries={data.breakdown.broad} heading="Broad track" />
      <div className="pm26-bars__scale">
        <span />
        <div>{[0, 0.2, 0.4, 0.6, 0.8].map(t => <span key={t} style={{ left: `${(t / 0.8) * 100}%` }}>{t.toFixed(1)}</span>)}</div>
        <span />
      </div>
      <NumbersTable
        head={['Track', 'Team', 'Score', 'Chance', 'Language knowledge', 'Word timing', 'Brain data', '95% interval (pp)']}
        rows={all.map(([tr, e]) => [tr, e.team, f3(e.real), f3(e.chance), pct(e.prior), pct(e.timing), Math.abs(e.brain) < 0.0005 ? '0.0 pp' : pct(e.brain), `${pp1(e.brainLo)} to ${pp1(e.brainHi)}`])}
      />
    </Figure>
  );
}

/* ─────────────────────── Single-word chart ─────────────────────── */

export function SingleWord() {
  const [hover, setHover] = useState<number | null>(null);
  const rows = data.single;
  const W = 700, L = 150, R = 96, T = 30, rowH = 44;
  const H = T + rows.length * rowH + 40;
  const X0 = 0, X1 = 0.36;
  const X = (v: number) => L + ((v - X0) / (X1 - X0)) * (W - L - R);
  const CH = 0.108;
  return (
    <Figure
      title="Single words"
      subtitle="Deep track. Same model, only the recording changes."
    >
      <Legend items={[{ label: 'Right recording', color: C.brain, kind: 'dot' }, { label: 'Different recording', color: C.brain, kind: 'ring' }, { label: 'Chance', color: C.axis, kind: 'line' }]} />
      <div className="pm26-scroll"><svg viewBox={`0 0 ${W} ${H}`} className="pm26-svg" role="img" aria-label="Single-word accuracy with matching and non-matching brain data for five teams">
        {[0, 0.1, 0.2, 0.3].map(t => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1={T - 8} y2={H - 34} stroke={C.grid} />
            <text x={X(t)} y={H - 16} textAnchor="middle" fontSize="11" fill={C.muted}>{t.toFixed(1)}</text>
          </g>
        ))}
        <line x1={X(CH)} x2={X(CH)} y1={T - 8} y2={H - 34} stroke={C.axis} strokeWidth={1.5} strokeDasharray="4 4" />
        <text x={X(CH)} y={T - 14} textAnchor="middle" fontSize="11" fill={C.muted}>chance</text>
        <text x={(L + W - R) / 2} y={H - 2} textAnchor="middle" fontSize="11" fill={C.muted}>Single-word BalAcc@10</text>
        {rows.map((r, i) => {
          const y = T + i * rowH + rowH / 2;
          const on = hover === i;
          return (
            <g key={r.team} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
              <rect x={0} y={y - rowH / 2} width={W} height={rowH} fill={on ? '#faf9fd' : 'transparent'} />
              <text x={L - 14} y={y + 4} textAnchor="end" fontSize="13" fill={C.ink}>{r.team}</text>
              <line x1={X(r.swap)} x2={X(r.real)} y1={y} y2={y} stroke={C.brain} strokeWidth={2} opacity={0.45} />
              <circle cx={X(r.swap)} cy={y} r={6} fill="#fff" stroke={C.brain} strokeWidth={2} />
              <circle cx={X(r.real)} cy={y} r={6.5} fill={C.brain} stroke="#fff" strokeWidth={2} />
              <text x={X(r.swap) - 11} y={y + 4} textAnchor="end" fontSize="11" fill={C.ink2}>{f3(r.swap)}</text>
              <text x={X(r.real) + 12} y={y + 4} fontSize="12" fontWeight={700} fill={C.ink}>{f3(r.real)}</text>
              <text x={W - 4} y={y + 4} textAnchor="end" fontSize="12" fill={C.ink2}>{pct(r.gain)}</text>
            </g>
          );
        })}
        <text x={W - 4} y={T - 14} textAnchor="end" fontSize="11" fill={C.muted}>difference</text>
      </svg></div>
      <NumbersTable
        head={['Team', 'Right recording', 'Different recording', 'Difference', '95% interval (pp)']}
        rows={rows.map(r => [r.team, f3(r.real), f3(r.swap), pct(r.gain), `${(r.lo * 100).toFixed(1)} to ${(r.hi * 100).toFixed(1)}`])}
      />
    </Figure>
  );
}

/* ─────────────────────── Rank stability ─────────────────────── */

export function RankStability() {
  const rows = data.rankFirst.named;
  const kaggle: Record<string, number> = Object.fromEntries(data.breakdown.deep.map(e => [e.team, e.kaggle ?? e.real]));
  const [hover, setHover] = useState<number | null>(null);
  const W = 700, L = 150, R = 110, T = 34, rowH = 38;
  const H = T + rows.length * rowH + 40;
  const X0 = 0.66, X1 = 0.84;
  const X = (v: number) => L + ((v - X0) / (X1 - X0)) * (W - L - R);
  return (
    <Figure
      title="The top of the Deep leaderboard is closer than it looks"
      subtitle={`Score with its 95% interval, from re-drawing the ${data.rankFirst.nSentences} test sentences 20,000 times. Right: how often each entry would have finished first.`}
      note={<>Computed over the {data.rankFirst.nEntries} verified Deep entries, one per team. The remaining seven finish first in {(data.rankFirst.others * 100).toFixed(0)}% of re-draws between them.</>}
    >
      <div className="pm26-scroll"><svg viewBox={`0 0 ${W} ${H}`} className="pm26-svg" role="img" aria-label="Scores and 95% intervals of the leading Deep entries">
        {[0.68, 0.72, 0.76, 0.8, 0.84].map(t => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1={T - 8} y2={H - 34} stroke={C.grid} />
            <text x={X(t)} y={H - 16} textAnchor="middle" fontSize="11" fill={C.muted}>{t.toFixed(2)}</text>
          </g>
        ))}
        <text x={(L + W - R) / 2} y={H - 2} textAnchor="middle" fontSize="11" fill={C.muted}>BalAcc@10 on the final test set</text>
        <text x={W - 4} y={T - 14} textAnchor="end" fontSize="11" fill={C.muted}>finishes first</text>
        {rows.map((r, i) => {
          const y = T + i * rowH + rowH / 2;
          const sc = kaggle[r.team];
          const on = hover === i;
          return (
            <g key={r.team} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
              <rect x={0} y={y - rowH / 2} width={W} height={rowH} fill={on ? '#faf9fd' : 'transparent'} />
              <text x={L - 14} y={y + 4} textAnchor="end" fontSize="13" fill={C.ink}>{r.team}</text>
              <line x1={X(r.ciLo)} x2={X(r.ciHi)} y1={y} y2={y} stroke={C.brain} strokeWidth={2.5} strokeLinecap="round" opacity={0.4} />
              <circle cx={X(sc)} cy={y} r={6} fill={C.brain} stroke="#fff" strokeWidth={2} />
              {on && <text x={X(sc)} y={y - 11} textAnchor="middle" fontSize="11" fill={C.ink2}>{sc.toFixed(3)} ({r.ciLo.toFixed(2)} to {r.ciHi.toFixed(2)})</text>}
              <text x={W - 4} y={y + 4} textAnchor="end" fontSize="13" fontWeight={700} fill={C.ink}>{(r.pFirst * 100).toFixed(0)}%</text>
            </g>
          );
        })}
      </svg></div>
      <NumbersTable
        head={['Team', 'Score', '95% interval', 'Finishes first', 'Finishes in the top three']}
        rows={rows.map(r => [r.team, kaggle[r.team].toFixed(5), `${r.ciLo.toFixed(3)} to ${r.ciHi.toFixed(3)}`, `${(r.pFirst * 100).toFixed(0)}%`, `${(r.pTop3 * 100).toFixed(0)}%`])}
      />
    </Figure>
  );
}

/* ─────────────────────── Public vs private ─────────────────────── */

export function PublicPrivate() {
  const [track, setTrack] = useState<'deep' | 'broad'>('deep');
  const [hover, setHover] = useState<number | null>(null);
  const d = data.scatter[track];
  const pts = d.points as number[][];
  const W = 700, H = 420, L = 56, R = 18, T = 16, B = 46;
  const lo = 0.3, hi = 0.85;
  const X = (v: number) => L + ((v - lo) / (hi - lo)) * (W - L - R);
  const Y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const ticks = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8];
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W, py = ((e.clientY - box.top) / box.height) * H;
    let best = -1, bd = 26 * 26;
    pts.forEach((p, i) => { const dd = (X(p[0]) - px) ** 2 + (Y(Math.max(p[1], lo)) - py) ** 2; if (dd < bd) { bd = dd; best = i; } });
    setHover(best >= 0 ? best : null);
  };
  const hp = hover !== null ? pts[hover] : null;
  return (
    <Figure
      title="Public leaderboard versus final test set"
      subtitle="One dot per team: the submission with its best public score. Dots on the line scored the same on both."
      note={<>Among submissions above 0.6 on the final test set, public and final scores correlate at {data.scatter.deep.corrTop.toFixed(2)} in Deep and {data.scatter.broad.corrTop.toFixed(2)} in Broad. Team names are left out on purpose.</>}
    >
      <div className="pm26-controls">
        <div className="pm26-seg" role="group" aria-label="Track">
          <button type="button" className={track === 'deep' ? 'is-on' : ''} aria-pressed={track === 'deep'} onClick={() => { setTrack('deep'); setHover(null); }}>Deep · {data.scatter.deep.points.length} teams</button>
          <button type="button" className={track === 'broad' ? 'is-on' : ''} aria-pressed={track === 'broad'} onClick={() => { setTrack('broad'); setHover(null); }}>Broad · {data.scatter.broad.points.length} teams</button>
        </div>
      </div>
      <div className="pm26-scroll"><svg viewBox={`0 0 ${W} ${H}`} className="pm26-svg" role="img" aria-label="Scatter plot of public leaderboard score against final test score"
        onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {ticks.map(t => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1={T} y2={H - B} stroke={C.grid} />
            <line x1={L} x2={W - R} y1={Y(t)} y2={Y(t)} stroke={C.grid} />
            <text x={X(t)} y={H - B + 18} textAnchor="middle" fontSize="11" fill={C.muted}>{t.toFixed(1)}</text>
            <text x={L - 8} y={Y(t) + 4} textAnchor="end" fontSize="11" fill={C.muted}>{t.toFixed(1)}</text>
          </g>
        ))}
        <line x1={X(lo)} y1={Y(lo)} x2={X(hi)} y2={Y(hi)} stroke={C.axis} strokeWidth={1.5} />
        <text x={X(0.81)} y={Y(0.825)} fontSize="11" fill={C.muted} textAnchor="end">same score on both</text>
        <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={C.muted}>Public leaderboard score</text>
        <text x={14} y={(T + H - B) / 2} textAnchor="middle" fontSize="11" fill={C.muted} transform={`rotate(-90 14 ${(T + H - B) / 2})`}>Final test set score</text>
        {pts.map((p, i) => (
          <circle key={`${track}-${i}`} cx={X(p[0])} cy={Y(Math.max(p[1], lo))} r={hover === i ? 7 : 5} fill={C.brain} fillOpacity={hover === null || hover === i ? 0.85 : 0.35} stroke="#fff" strokeWidth={1.5} />
        ))}
        {hp && (
          <g pointerEvents="none">
            <rect x={Math.min(X(hp[0]) + 10, W - 176)} y={Math.max(Y(Math.max(hp[1], lo)) - 44, 4)} width={166} height={36} rx={6} fill="#fff" stroke={C.axis} />
            <text x={Math.min(X(hp[0]) + 20, W - 166)} y={Math.max(Y(Math.max(hp[1], lo)) - 28, 20)} fontSize="12" fontWeight={700} fill={C.ink}>public {hp[0].toFixed(3)} → final {hp[1].toFixed(3)}</text>
            <text x={Math.min(X(hp[0]) + 20, W - 166)} y={Math.max(Y(Math.max(hp[1], lo)) - 14, 34)} fontSize="11" fill={C.ink2}>{hp[1] >= hp[0] ? 'up' : 'down'} {Math.abs((hp[1] - hp[0]) * 100).toFixed(1)} points</text>
          </g>
        )}
      </svg></div>
    </Figure>
  );
}

/* ─────────────────────── Shuffle explainer ─────────────────────── */

const SENTENCES = ['A', 'B', 'C', 'D', 'E', 'F'];
const ORDERS = [
  [2, 5, 0, 3, 1, 4],
  [4, 1, 3, 0, 5, 2],
  [1, 3, 5, 2, 4, 0],
];

export function ShuffleExplainer() {
  const [aligned, setAligned] = useState(false);
  const TILE = 34;
  return (
    <Figure
      title="How rows from different listeners can be matched up"
      subtitle="Three listeners, six test sentences. Every listener heard the same sentences; we shuffled each listener's rows separately."
      note={<>Sentence <strong>C</strong> is highlighted to follow it. In the real test set there were 156 sentences and 39 listeners.</>}
    >
      <div className="pm26-controls">
        <div className="pm26-seg" role="group" aria-label="Row order">
          <button type="button" className={!aligned ? 'is-on' : ''} aria-pressed={!aligned} onClick={() => setAligned(false)}>As released</button>
          <button type="button" className={aligned ? 'is-on' : ''} aria-pressed={aligned} onClick={() => setAligned(true)}>Matched by word timing</button>
        </div>
      </div>
      <div className="pm26-shuffle">
        {ORDERS.map((order, li) => (
          <div key={li} className="pm26-shuffle__col">
            <div className="pm26-shuffle__label">Listener {li + 1}</div>
            <div className="pm26-shuffle__rows" style={{ height: TILE * SENTENCES.length }}>
              {SENTENCES.map((s, si) => {
                const pos = aligned ? si : order.indexOf(si);
                return (
                  <div key={s} className={`pm26-shuffle__tile${s === 'C' ? ' is-mark' : ''}`} style={{ transform: `translateY(${pos * TILE}px)`, height: TILE - 6 }}>
                    <span>Sentence {s}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="pm26-readout">
        {aligned
          ? <>Each sentence came with its word-onset times, which are identical for every listener and different for every sentence. Matching them puts the rows back in line, and the predictions of all listeners can then be averaged.</>
          : <>Row 1 is a different sentence for each listener, so predictions cannot be combined across listeners by row number.</>}
      </p>
    </Figure>
  );
}

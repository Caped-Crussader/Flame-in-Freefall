import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ask, getEvaluation, getMeta, runEvaluation, type EvaluationScorecard } from './api/client';
import { AnswerPanel } from './components/AnswerPanel';
import { DatasetFooter } from './components/DatasetFooter';
import { DetailDrawer } from './components/DetailDrawer';
import { EvidenceTable } from './components/EvidenceTable';
import { IconChart, IconDocument } from './components/Icons';
import { LimitationsBanner } from './components/LimitationsBanner';
import { ModeledToggle } from './components/ModeledToggle';
import { PlanPanel } from './components/PlanPanel';
import { QuestionInput } from './components/QuestionInput';
import { EmptyState, ErrorState, Loading } from './components/States';
import { EXAMPLE_QUESTIONS } from './lib/examples';
import { ApiError, MAX_QUESTION_LENGTH, type AskResult, type EvidenceRow, type Meta } from './types';

type Phase = 'idle' | 'loading' | 'done' | 'error';
type AskTab = 'qa' | 'benchmark';

interface HistoryItem {
  question: string;
  result: AskResult;
}

const MAX_HISTORY = 5;

export default function App() {
  const [activeTab, setActiveTab] = useState<AskTab>('qa');
  const [meta, setMeta] = useState<Meta | null>(null);
  const [metaError, setMetaError] = useState<ApiError | null>(null);
  const [question, setQuestion] = useState('');
  const [phase, setPhase] = useState<Phase>('idle');
  const [result, setResult] = useState<AskResult | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [highlight, setHighlight] = useState<{ id: string; n: number } | null>(null);
  const [open, setOpen] = useState<EvidenceRow | null>(null);
  const last = useRef<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  const [scorecard, setScorecard] = useState<EvaluationScorecard | null>(null);
  const [evalLoading, setEvalLoading] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [evalCategoryFilter, setEvalCategoryFilter] = useState('ALL');

  const [metaTry, setMetaTry] = useState(0);
  const loadMeta = useCallback(() => setMetaTry((n) => n + 1), []);

  useEffect(() => {
    const ctl = new AbortController();
    getMeta(ctl.signal)
      .then((m) => {
        setMeta(m);
        setMetaError(null);
      })
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setMetaError(e instanceof ApiError ? e : new ApiError(String(e)));
      });
    return () => ctl.abort();
  }, [metaTry]);

  useEffect(() => {
    if (activeTab !== 'benchmark' || scorecard) return;
    const ctl = new AbortController();
    getEvaluation(ctl.signal)
      .then((sc) => {
        setScorecard(sc);
        setEvalError(null);
      })
      .catch(() => {
        // Optional until benchmark tab opened
      });
    return () => ctl.abort();
  }, [activeTab, scorecard]);

  useEffect(() => () => abort.current?.abort(), []);

  useEffect(() => {
    if (!highlight) return;
    const t = window.setTimeout(() => setHighlight(null), 4000);
    return () => window.clearTimeout(t);
  }, [highlight]);

  const run = useCallback(async (q: string) => {
    abort.current?.abort();
    const ctl = new AbortController();
    abort.current = ctl;
    last.current = q;
    setPhase('loading');
    setError(null);
    setHighlight(null);
    setOpen(null);
    try {
      const r = await ask(q, ctl.signal);
      setResult(r);
      setPhase('done');
      setHistory((h) => [{ question: q, result: r }, ...h].slice(0, MAX_HISTORY));
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return;
      setError(e instanceof ApiError ? e : new ApiError(String(e)));
      setPhase('error');
    }
  }, []);

  const handleRunLiveEval = async () => {
    setEvalLoading(true);
    setEvalError(null);
    try {
      const sc = await runEvaluation();
      setScorecard(sc);
    } catch (e) {
      setEvalError(e instanceof Error ? e.message : String(e));
    } finally {
      setEvalLoading(false);
    }
  };

  const maxLen = meta?.max_question_length ?? MAX_QUESTION_LENGTH;
  const submit = () => {
    const q = question.trim();
    if (q && q.length <= maxLen) void run(q);
  };

  const evidenceIds = useMemo(() => new Set(result?.evidence.map((r) => r.experiment_id) ?? []), [result]);
  const onCite = useCallback((id: string) => setHighlight({ id, n: Date.now() }), []);

  const examples = meta && meta.examples.length > 0 ? meta.examples : EXAMPLE_QUESTIONS;
  const examplesLabel = meta && meta.examples.length > 0 ? 'Suggested' : 'Example';

  const restore = (h: HistoryItem) => {
    setQuestion(h.question);
    setResult(h.result);
    setPhase('done');
    setError(null);
    setHighlight(null);
  };

  const filteredQuestions = useMemo(() => {
    if (!scorecard) return [];
    if (evalCategoryFilter === 'ALL') return scorecard.results;
    return scorecard.results.filter((q) => q.category === evalCategoryFilter);
  }, [scorecard, evalCategoryFilter]);

  return (
    <>
      <main id="main" className="main">
        <header className="nx-head">
          <div className="row between" style={{ gap: 16 }}>
            <div>
              <h1>Ask IGNIS &amp; Golden Benchmark</h1>
              <p className="nx-lead">
                Deterministic SQLite queries paired with BAAI/bge-small-en-v1.5 + BM25 RRF retrieval across 892
                experiments and 31 NASA PSI &amp; NTRS dossiers.
              </p>
            </div>
            <div className="nx-actions" role="group" aria-label="Query workbench views">
              <button
                type="button"
                aria-pressed={activeTab === 'qa'}
                className={activeTab === 'qa' ? 'nx-btn' : 'nx-btn ghost'}
                onClick={() => setActiveTab('qa')}
              >
                <IconDocument size={15} />
                <span>Grounded Q&amp;A</span>
              </button>
              <button
                type="button"
                aria-pressed={activeTab === 'benchmark'}
                className={activeTab === 'benchmark' ? 'nx-btn' : 'nx-btn ghost'}
                onClick={() => setActiveTab('benchmark')}
              >
                <IconChart size={15} />
                <span>
                  65-Question Benchmark{' '}
                  {scorecard
                    ? `(${scorecard.overall_passed}/${scorecard.overall_evaluated} · ${(scorecard.overall_pass_rate * 100).toFixed(0)}%)`
                    : ''}
                </span>
              </button>
            </div>
          </div>
        </header>

        {activeTab === 'qa' ? (
          <>
            <QuestionInput
              value={question}
              onChange={setQuestion}
              onSubmit={submit}
              disabled={phase === 'loading'}
              maxLength={maxLen}
              examples={examples}
              examplesLabel={examplesLabel}
            />
            <ModeledToggle
              checked={phase === 'done' && result?.plan?.include_modeled === true}
              modeledRows={meta?.modeled_rows ?? null}
            />

            <div className="results" aria-live="polite" aria-busy={phase === 'loading'}>
              {phase === 'idle' && <EmptyState />}
              {phase === 'loading' && <Loading />}
              {phase === 'error' && error && (
                <ErrorState
                  error={error}
                  onRetry={() => last.current && void run(last.current)}
                />
              )}
              {phase === 'done' && result && (
                <>
                  <LimitationsBanner
                    status={result.status}
                    limitations={result.limitations}
                    modeledIncluded={result.modeled_included}
                    warnings={result.warnings}
                  />
                  {(result.status === 'answered' || result.answer) && (
                    <AnswerPanel answer={result.answer} evidenceIds={evidenceIds} onCite={onCite} />
                  )}
                  <PlanPanel
                    plan={result.plan}
                    evidenceCount={result.evidence.length}
                    exclusions={result.exclusions}
                    aggregateCount={result.aggregates.length}
                  />
                  <EvidenceTable rows={result.evidence} highlight={highlight} onOpen={setOpen} />
                  {result.literature && result.literature.length > 0 && (
                    <section className="card" aria-label="Grounded NASA Literature and PSI Dossiers">
                      <div className="row between" style={{ marginBottom: 6 }}>
                        <h2 style={{ margin: 0 }}>Grounded NASA PSI Dossiers &amp; NTRS Literature Context</h2>
                        <span className="tag d mono">
                          Multi-Doc Hybrid RAG ({result.literature.length} Passages)
                        </span>
                      </div>
                      <p className="k" style={{ marginTop: 4, marginBottom: 14 }}>
                        Retrieved in parallel from 24 official NASA Physical Sciences Informatics (PSI) investigation
                        dossiers and 7 curated NASA Technical Reports Server (NTRS) &amp; Researcher&apos;s Guide documents.
                      </p>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                          gap: 12,
                        }}
                      >
                        {result.literature.map((lit) => (
                          <article
                            key={lit.doc_id}
                            className="nx-bay"
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: 8,
                            }}
                          >
                            <div>
                              <div className="row between" style={{ marginBottom: 6 }}>
                                <span className="tag i mono">
                                  {lit.accession ?? lit.doc_id}
                                  {lit.acronym ? ` · ${lit.acronym}` : ''}
                                </span>
                                <span className="k mono" style={{ fontSize: 11.5 }}>
                                  RRF {lit.score.toFixed(3)}
                                </span>
                              </div>
                              <h3 style={{ fontSize: 14.5, margin: '0 0 6px', lineHeight: 1.35 }}>
                                {lit.url ? (
                                  <a
                                    href={lit.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="link-btn"
                                  >
                                    {lit.title} ↗
                                  </a>
                                ) : (
                                  lit.title
                                )}
                              </h3>
                              <p className="k" style={{ margin: 0, lineHeight: 1.5, color: 'var(--ink)' }}>
                                {lit.snippet}
                              </p>
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: 4,
                                marginTop: 6,
                                paddingTop: 8,
                                borderTop: '1px solid var(--line)',
                              }}
                            >
                              {lit.platform && <span className="tag">{lit.platform}</span>}
                              {lit.doi && <span className="tag mono">DOI: {lit.doi}</span>}
                              {lit.related_families.slice(0, 3).map((fam) => (
                                <span key={fam} className="tag d mono">
                                  {fam}
                                </span>
                              ))}
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  )}
                  {result.request_id && (
                    <p className="k">
                      Request ID: <span className="mono">{result.request_id}</span>
                    </p>
                  )}
                </>
              )}
            </div>

            {history.length > 0 && (
              <nav className="card" aria-label="Session history">
                <h2>This session</h2>
                <ul className="plain hist">
                  {history.map((h, i) => (
                    <li key={`${i}-${h.question}`}>
                      <button type="button" className="sug" onClick={() => restore(h)}>
                        {h.question} <span className="tag mono">{h.result.status}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="k">Kept in memory only. Cleared when you reload.</p>
              </nav>
            )}
          </>
        ) : (
          <section className="card">
            <div className="row between" style={{ marginBottom: 16 }}>
              <div>
                <h2 style={{ margin: 0 }}>65-Question Golden Evaluation Benchmark</h2>
                <p className="k" style={{ margin: '4px 0 0' }}>
                  Tests Single-Filter, Multi-Filter, Aggregation, Ranking, Qualitative Hybrid RRF, Guardrail Refusal,
                  and Adversarial SQL/Prompt Injection resilience against{' '}
                  <code>evaluation/golden_questions.json</code>.
                </p>
              </div>
              <button
                type="button"
                className="nx-btn"
                disabled={evalLoading}
                onClick={handleRunLiveEval}
              >
                {evalLoading ? 'Running 65 Questions…' : 'Run Live 65-Question Evaluation'}
              </button>
            </div>

            {evalError && (
              <p className="banner b-error" role="alert">
                Evaluation error: {evalError}
              </p>
            )}

            {scorecard && (
              <>
                <div className="nx-stats" style={{ marginBottom: 20 }}>
                  <div className="nx-stat">
                    <b style={{ color: 'var(--ok)' }}>
                      {(scorecard.overall_pass_rate * 100).toFixed(1)}%
                    </b>
                    <span>
                      {scorecard.overall_passed} / {scorecard.overall_evaluated} Golden Questions Passed
                    </span>
                  </div>
                  <div className="nx-stat">
                    <b style={{ color: 'var(--cobalt)' }}>
                      {(scorecard.qualitative_recall_at_10 * 100).toFixed(1)}%
                    </b>
                    <span>Hybrid RRF Recall@10 (BGE + BM25)</span>
                  </div>
                  <div className="nx-stat">
                    <b className="small">{scorecard.planner_mode}</b>
                    <span>Planner Mode · {scorecard.evaluated_at.slice(0, 19)} UTC</span>
                  </div>
                </div>

                <h3 style={{ marginBottom: 10 }}>Accuracy by Benchmark Category</h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                    gap: 10,
                    marginBottom: 20,
                  }}
                >
                  {Object.entries(scorecard.category_breakdown).map(([cat, stats]) => {
                    const active = evalCategoryFilter === cat;
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setEvalCategoryFilter(active ? 'ALL' : cat)}
                        className="nx-bay"
                        style={{
                          textAlign: 'left',
                          cursor: 'pointer',
                          borderColor: active ? 'var(--accent-display)' : 'var(--line-strong)',
                          borderWidth: active ? 2 : 1,
                        }}
                      >
                        <div className="k mono" style={{ fontSize: 11, textTransform: 'uppercase' }}>
                          {cat.replace('_', ' ')}
                        </div>
                        <div className="mono" style={{ fontSize: 19, fontWeight: 700, color: 'var(--ok)', marginTop: 4 }}>
                          {stats.passed}/{stats.total} ({(stats.pass_rate * 100).toFixed(0)}%)
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="row between" style={{ marginBottom: 8 }}>
                  <h3 style={{ margin: 0 }}>
                    Per-Question Verification Log ({filteredQuestions.length} shown)
                  </h3>
                  {evalCategoryFilter !== 'ALL' && (
                    <button
                      type="button"
                      className="ib"
                      onClick={() => setEvalCategoryFilter('ALL')}
                    >
                      Show All Categories
                    </button>
                  )}
                </div>

                <div className="tscroll">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Status</th>
                        <th>Category</th>
                        <th>Route</th>
                        <th>Question</th>
                        <th className="num">Rows</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredQuestions.map((q) => (
                        <tr
                          key={q.id}
                          style={{ cursor: 'pointer' }}
                          onClick={() => {
                            setQuestion(q.question);
                            setActiveTab('qa');
                            void run(q.question);
                          }}
                          title="Click to run this question in Interactive Q&A"
                        >
                          <td className="mono">{q.id}</td>
                          <td>
                            <span
                              className="tag mono"
                              style={{
                                color: q.passed ? 'var(--ok)' : 'var(--st-err)',
                                borderColor: q.passed ? 'var(--ok)' : 'var(--st-err)',
                                background: 'transparent',
                              }}
                            >
                              {q.passed ? 'PASS' : 'FAIL'}
                            </span>
                          </td>
                          <td className="mono">{q.category}</td>
                          <td className="mono">{q.intent}</td>
                          <td style={{ whiteSpace: 'normal', minWidth: 260, fontFamily: 'var(--f-ui)' }}>
                            {q.question}
                          </td>
                          <td className="num">{q.actual_row_count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        )}
      </main>
      <DatasetFooter meta={meta} error={metaError} onRetry={loadMeta} />
      {open && <DetailDrawer row={open} onClose={() => setOpen(null)} />}
    </>
  );
}

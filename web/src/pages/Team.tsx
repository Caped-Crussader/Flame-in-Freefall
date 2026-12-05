const MEMBERS = [
  { name: 'Vaibhav Toraskar', role: 'Project Lead · Repository Owner', owner: true },
  { name: 'Karan Mahadik', role: 'Team Member' },
  { name: 'Ved Rankale', role: 'Team Member' },
  { name: 'Shreyash Sawant', role: 'Team Member' },
  { name: 'Luke Fernandes', role: 'Team Member' },
  { name: 'Chahel Panjikar', role: 'Team Member' },
];

function initials(n: string): string {
  const p = n.split(' ').filter(Boolean);
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase();
}

export function Team() {
  return (
    <main className="nx-page" id="main">
      <header className="nx-head">
        <h1 className="sm">Project Team</h1>
        <p className="nx-lead">
          2026 NASA Space Apps Challenge — Six builders behind Flame in Freefall (IGNIS):
          evidence-locked fire safety insights from microgravity combustion data.
        </p>
      </header>

      <section className="nx-members">
        {MEMBERS.map((m) => (
          <article className="nx-card member" key={m.name}>
            <div className="nx-avatar" aria-hidden="true">
              {initials(m.name)}
            </div>
            <div>
              <h3>{m.name}</h3>
              <p className="mute small" style={{ margin: '2px 0 4px' }}>
                {m.role}
              </p>
              {m.owner && <span className="tag i">Owner</span>}
            </div>
          </article>
        ))}
      </section>

      <section className="nx-cta">
        <div>
          <h2 style={{ marginBottom: 4 }}>Audit IGNIS live</h2>
          <p className="k" style={{ margin: 0 }}>
            Query all 892 NASA PSI combustion experiments or run a cabin atmosphere risk simulation.
          </p>
        </div>
        <div className="nx-actions">
          <a className="btn alt" href="#/simulator">
            Open Risk Simulator
          </a>
          <a className="btn" href="#/ask">
            Ask IGNIS →
          </a>
        </div>
      </section>
    </main>
  );
}

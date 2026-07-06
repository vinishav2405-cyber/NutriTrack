// Badges Page - Phase 12

const BADGES_DATA = [
  { id: 1, name: 'Iron Warrior', icon: '🩸', desc: 'Hit iron target 3 days in a row', earned: true, xp: 50 },
  { id: 2, name: 'Millet Pioneer', icon: '🌾', desc: 'Cook a millet recipe 5 times', earned: true, xp: 75 },
  { id: 3, name: 'Hydration Hero', icon: '💧', desc: 'Drink 3L water for 7 days straight', earned: true, xp: 60 },
  { id: 4, name: 'Regional Chef', icon: '🍛', desc: 'Log 10 different regional dishes', earned: false, xp: 100, progress: 7, target: 10 },
  { id: 5, name: 'Budget Saver', icon: '💰', desc: 'Stay under budget 4 weeks in a row', earned: false, xp: 80, progress: 2, target: 4 },
  { id: 6, name: 'Protein Pro', icon: '💪', desc: 'Hit protein target 7 days straight', earned: false, xp: 90, progress: 4, target: 7 },
  { id: 7, name: 'Keerai Queen/King', icon: '🌿', desc: 'Eat greens every day for 14 days', earned: false, xp: 120, progress: 5, target: 14 },
  { id: 8, name: 'Streak Keeper', icon: '🔥', desc: 'Maintain a 30-day logging streak', earned: false, xp: 200, progress: 5, target: 30 },
];

const USER_STATS = {
  xp: 185,
  level: 4,
  streak: 5,
  nextLevelXP: 300,
};

function XPBar({ current, next }) {
  const pct = Math.round((current / next) * 100);
  return (
    <div>
      <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.82rem' }}>
        <span className="fw-semibold text-secondary">XP Progress</span>
        <span className="fw-bold text-dark">{current} / {next} XP</span>
      </div>
      <div className="progress" style={{ height: 12, background: 'rgba(107,130,104,0.15)' }}>
        <div className="progress-bar" style={{
          width: `${pct}%`,
          background: 'linear-gradient(90deg, var(--color-accent-green), var(--color-accent-blue))',
          borderRadius: 999,
          transition: 'width 1s ease',
        }} role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"></div>
      </div>
    </div>
  );
}

function BadgeCard({ badge }) {
  return (
    <div className={`card-banana h-100 d-flex flex-column align-items-center text-center position-relative ${!badge.earned ? 'opacity-75' : ''}`}
      style={{ transition: 'transform 0.2s, box-shadow 0.2s', filter: badge.earned ? 'none' : 'grayscale(30%)' }}
      onMouseEnter={e => { if (badge.earned) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(31,58,36,0.10)'; } }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
    >
      {badge.earned && (
        <span className="position-absolute top-0 end-0 mt-2 me-2 badge rounded-pill bg-success"
          style={{ fontSize: '0.65rem' }}>✓ Earned</span>
      )}
      <div className="mb-3" style={{ fontSize: '2.8rem', lineHeight: 1 }}>{badge.icon}</div>
      <h6 className="fw-bold mb-1" style={{ fontSize: '0.92rem' }}>{badge.name}</h6>
      <p className="text-muted mb-3" style={{ fontSize: '0.78rem', lineHeight: 1.4 }}>{badge.desc}</p>

      <div className="mt-auto w-100">
        {badge.earned ? (
          <span className="badge rounded-pill w-100 py-2" style={{ background: 'rgba(46,82,52,0.1)', color: 'var(--color-accent-green)', fontWeight: 600 }}>
            +{badge.xp} XP Earned
          </span>
        ) : (
          <div>
            <div className="progress mb-2" style={{ height: 6, background: 'rgba(107,130,104,0.15)' }}>
              <div className="progress-bar" style={{
                width: `${Math.round((badge.progress / badge.target) * 100)}%`,
                background: 'var(--color-accent-amber)', borderRadius: 999,
              }}></div>
            </div>
            <span className="text-muted" style={{ fontSize: '0.75rem' }}>
              {badge.progress}/{badge.target} — +{badge.xp} XP on completion
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function BadgesPage() {
  const earned = BADGES_DATA.filter(b => b.earned);
  const inProgress = BADGES_DATA.filter(b => !b.earned);

  // Next milestone
  const nextBadge = inProgress.reduce((closest, b) => {
    const pct = b.progress / b.target;
    const closestPct = closest ? closest.progress / closest.target : -1;
    return pct > closestPct ? b : closest;
  }, null);

  return (
    <div className="container-fluid p-0">
      <div className="mb-4">
        <h1 className="fw-bold text-dark mb-1">Badges & Progress</h1>
        <p className="text-secondary mb-0">Your nutrition journey achievements and milestones.</p>
      </div>

      {/* User Stats Banner */}
      <div className="card-banana mb-4 d-flex flex-wrap gap-4 align-items-center justify-content-between"
        style={{ background: 'linear-gradient(135deg, var(--color-sidebar-bg), var(--color-sidebar-active))' }}>
        <div className="d-flex align-items-center gap-4 flex-wrap">
          {/* Avatar / Level */}
          <div className="text-center">
            <div className="rounded-circle d-flex align-items-center justify-content-center mb-1 mx-auto"
              style={{ width: 64, height: 64, background: 'var(--color-accent-gold)', color: 'var(--color-sidebar-bg)', fontSize: '1.6rem', fontWeight: 800 }}>
              {USER_STATS.level}
            </div>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.78rem' }}>Level</span>
          </div>
          <div>
            <p className="mb-1 fw-bold fs-5" style={{ color: '#fff' }}>Nutrition Adventurer</p>
            <div className="d-flex gap-3 flex-wrap">
              <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem' }}>
                <i className="fa-solid fa-fire me-1" style={{ color: '#FFB347' }}></i>{USER_STATS.streak} day streak
              </span>
              <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem' }}>
                <i className="fa-solid fa-star me-1" style={{ color: 'var(--color-accent-gold)' }}></i>{USER_STATS.xp} XP
              </span>
              <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem' }}>
                <i className="fa-solid fa-award me-1" style={{ color: 'var(--color-accent-gold)' }}></i>{earned.length} badges
              </span>
            </div>
          </div>
        </div>
        <div style={{ minWidth: 220, flex: '1 1 220px', maxWidth: 300 }}>
          <XPBar current={USER_STATS.xp} next={USER_STATS.nextLevelXP} />
          <p className="mb-0 mt-1" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>
            {USER_STATS.nextLevelXP - USER_STATS.xp} XP to Level {USER_STATS.level + 1}
          </p>
        </div>
      </div>

      {/* Next Milestone */}
      {nextBadge && (
        <div className="card-banana mb-4 d-flex align-items-center gap-4 flex-wrap">
          <div className="fs-2">{nextBadge.icon}</div>
          <div className="flex-grow-1">
            <h6 className="fw-bold mb-1">Next Milestone: {nextBadge.name}</h6>
            <p className="text-muted mb-2" style={{ fontSize: '0.85rem' }}>{nextBadge.desc}</p>
            <div className="progress" style={{ height: 10, background: 'rgba(107,130,104,0.15)' }}>
              <div className="progress-bar" style={{
                width: `${Math.round((nextBadge.progress / nextBadge.target) * 100)}%`,
                background: 'var(--color-accent-amber)', borderRadius: 999, transition: 'width 0.8s ease',
              }}></div>
            </div>
          </div>
          <div className="text-center">
            <span className="fw-bold fs-5" style={{ color: 'var(--color-accent-amber)' }}>{nextBadge.progress}/{nextBadge.target}</span>
            <p className="text-muted mb-0" style={{ fontSize: '0.78rem' }}>+{nextBadge.xp} XP reward</p>
          </div>
        </div>
      )}

      {/* Earned Badges */}
      <h5 className="fw-bold text-success mb-3 d-flex align-items-center gap-2">
        <i className="fa-solid fa-trophy"></i>Earned Badges ({earned.length})
      </h5>
      <div className="row g-4 mb-5">
        {earned.map(b => (
          <div key={b.id} className="col-6 col-md-4 col-lg-3"><BadgeCard badge={b} /></div>
        ))}
      </div>

      {/* In-Progress Badges */}
      <h5 className="fw-bold text-secondary mb-3 d-flex align-items-center gap-2">
        <i className="fa-solid fa-hourglass-half"></i>In Progress ({inProgress.length})
      </h5>
      <div className="row g-4">
        {inProgress.map(b => (
          <div key={b.id} className="col-6 col-md-4 col-lg-3"><BadgeCard badge={b} /></div>
        ))}
      </div>
    </div>
  );
}

const badgesRoot = ReactDOM.createRoot(document.getElementById('badges-root'));
badgesRoot.render(<BadgesPage />);

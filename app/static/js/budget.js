// Budget Page - Phase 11

const BUDGET_DATA = {
  weeklyLimit: 600,
  currentSpend: 418,
  categories: [
    { name: 'Grains & Millets', spend: 95, color: '#B5742E' },
    { name: 'Lentils & Pulses', spend: 72, color: '#2E5234' },
    { name: 'Vegetables & Greens', spend: 110, color: '#6B8268' },
    { name: 'Protein (Eggs/Fish)', spend: 85, color: '#3D7A8C' },
    { name: 'Spices & Condiments', spend: 56, color: '#E8D9A0' },
  ],
  weeklySpend: [320, 455, 390, 510, 418, 0, 0],
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  costPerIron: 29.8,   // ₹ per mg of iron
  costPerProtein: 6.4, // ₹ per g of protein
  savingsEstimate: 182,
};

function BudgetMetricCard({ label, value, unit, sub, icon, highlight }) {
  return (
    <div className="card-banana text-center h-100">
      <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
        style={{ width: 52, height: 52, background: highlight ? 'rgba(46,82,52,0.12)' : 'rgba(181,116,46,0.12)' }}>
        <i className={`fa-solid ${icon} fs-5`} style={{ color: highlight ? 'var(--color-accent-green)' : 'var(--color-accent-amber)' }}></i>
      </div>
      <h3 className="fw-bold mb-1" style={{ fontSize: '1.6rem' }}>
        <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--color-text-secondary)' }}>₹</span>{value}
        {unit && <span className="text-muted fs-6 fw-normal ms-1">{unit}</span>}
      </h3>
      <p className="fw-semibold text-dark mb-1" style={{ fontSize: '0.9rem' }}>{label}</p>
      {sub && <p className="text-muted mb-0" style={{ fontSize: '0.78rem' }}>{sub}</p>}
    </div>
  );
}

function BudgetPage() {
  const chartRef = React.useRef(null);
  const pieRef = React.useRef(null);

  React.useEffect(() => {
    // Weekly trend bar chart
    const ctx = chartRef.current;
    if (!ctx) return;
    const bar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: BUDGET_DATA.days,
        datasets: [{
          label: 'Daily Spend (₹)',
          data: BUDGET_DATA.weeklySpend,
          backgroundColor: BUDGET_DATA.weeklySpend.map((v, i) =>
            i === 4 ? '#B5742E' : v > 0 ? 'rgba(46,82,52,0.6)' : 'rgba(107,130,104,0.15)'
          ),
          borderRadius: 8,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(107,130,104,0.1)' }, ticks: { callback: v => '₹' + v } },
          x: { grid: { display: false } },
        },
      },
    });

    // Category pie / doughnut chart
    const pie = new Chart(pieRef.current, {
      type: 'doughnut',
      data: {
        labels: BUDGET_DATA.categories.map(c => c.name),
        datasets: [{
          data: BUDGET_DATA.categories.map(c => c.spend),
          backgroundColor: BUDGET_DATA.categories.map(c => c.color),
          borderWidth: 0,
          hoverOffset: 6,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: { position: 'bottom', labels: { font: { family: 'Outfit', size: 12 }, padding: 12 } },
        },
      },
    });

    return () => { bar.destroy(); pie.destroy(); };
  }, []);

  const remaining = BUDGET_DATA.weeklyLimit - BUDGET_DATA.currentSpend;
  const pct = Math.round((BUDGET_DATA.currentSpend / BUDGET_DATA.weeklyLimit) * 100);

  return (
    <div className="container-fluid p-0">
      <div className="mb-4">
        <h1 className="fw-bold text-dark mb-1">Budget Tracker</h1>
        <p className="text-secondary mb-0">Track your food spending and cost-nutrition efficiency.</p>
      </div>

      {/* Budget progress */}
      <div className="card-banana mb-4">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
          <div>
            <h5 className="fw-bold mb-1">Weekly Budget</h5>
            <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>Limit: ₹{BUDGET_DATA.weeklyLimit} / week</p>
          </div>
          <div className="text-end">
            <span className="fs-3 fw-bold" style={{ color: pct > 85 ? 'var(--color-accent-amber)' : 'var(--color-accent-green)' }}>
              ₹{BUDGET_DATA.currentSpend}
            </span>
            <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>₹{remaining} remaining</p>
          </div>
        </div>
        <div className="progress" style={{ height: 14, background: 'rgba(107,130,104,0.15)' }}>
          <div className="progress-bar" role="progressbar"
            style={{ width: `${pct}%`, background: pct > 85 ? '#B5742E' : '#2E5234', borderRadius: 999, transition: 'width 0.8s ease' }}
            aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"></div>
        </div>
        <div className="d-flex justify-content-between mt-2">
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>₹0</span>
          <span className="fw-semibold" style={{ fontSize: '0.82rem' }}>{pct}% used</span>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>₹{BUDGET_DATA.weeklyLimit}</span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="row g-4 mb-4">
        <div className="col-6 col-lg-3">
          <BudgetMetricCard label="Weekly Spend" value={BUDGET_DATA.currentSpend} sub="of ₹600 budget" icon="fa-wallet" />
        </div>
        <div className="col-6 col-lg-3">
          <BudgetMetricCard label="Cost per Iron mg" value={BUDGET_DATA.costPerIron} unit="/mg" sub="Current week avg." icon="fa-dna" />
        </div>
        <div className="col-6 col-lg-3">
          <BudgetMetricCard label="Cost per Protein g" value={BUDGET_DATA.costPerProtein} unit="/g" sub="Current week avg." icon="fa-egg" />
        </div>
        <div className="col-6 col-lg-3">
          <BudgetMetricCard label="Potential Savings" value={BUDGET_DATA.savingsEstimate} sub="Switch to millet-based diet" icon="fa-piggy-bank" highlight />
        </div>
      </div>

      <div className="row g-4">
        {/* Weekly trend */}
        <div className="col-12 col-lg-7">
          <div className="card-banana">
            <h5 className="text-success mb-3 d-flex align-items-center gap-2">
              <i className="fa-solid fa-chart-column"></i>Weekly Spending Trend
            </h5>
            <div style={{ height: 260, position: 'relative' }}>
              <canvas ref={chartRef}></canvas>
            </div>
          </div>
        </div>

        {/* Category doughnut */}
        <div className="col-12 col-lg-5">
          <div className="card-banana">
            <h5 className="text-success mb-3 d-flex align-items-center gap-2">
              <i className="fa-solid fa-chart-pie"></i>Category Breakdown
            </h5>
            <div style={{ height: 260, position: 'relative' }}>
              <canvas ref={pieRef}></canvas>
            </div>
          </div>
        </div>

        {/* Savings tip */}
        <div className="col-12">
          <div className="card-banana d-flex align-items-start gap-3"
            style={{ background: 'var(--color-tip-bg)', color: 'var(--color-tip-text)', borderRadius: 'var(--border-radius-card)' }}>
            <i className="fa-solid fa-lightbulb fs-4 mt-1" style={{ color: 'var(--color-accent-gold)' }}></i>
            <div>
              <h6 className="fw-bold mb-1" style={{ color: 'var(--color-accent-gold)' }}>Savings Tip of the Week</h6>
              <p className="mb-0" style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                Replacing white rice with locally-grown <strong>Kodo Millet (Varagu)</strong> 3 days a week can save approximately ₹{BUDGET_DATA.savingsEstimate}/week while tripling your iron intake. Kodo millet is widely available at Tamil Nadu ration shops (PDS).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const budgetRoot = ReactDOM.createRoot(document.getElementById('budget-root'));
budgetRoot.render(<BudgetPage />);

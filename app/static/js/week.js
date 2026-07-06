// Week View - Phase 7
// Nutrient selector, 7-day chart, heatmap, repeated dishes, nutrient gaps

const WEEK_DATA = {
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  nutrients: {
    iron: {
      label: 'Iron (mg)',
      target: 14,
      color: '#B5742E',
      bgColor: 'rgba(181,116,46,0.12)',
      values: [7.2, 8.5, 6.4, 9.1, 5.8, 8.2, 6.2],
    },
    protein: {
      label: 'Protein (g)',
      target: 60,
      color: '#2E5234',
      bgColor: 'rgba(46,82,52,0.10)',
      values: [42, 55, 48, 62, 50, 58, 48],
    },
    calories: {
      label: 'Calories (kcal)',
      target: 2100,
      color: '#3D7A8C',
      bgColor: 'rgba(61,122,140,0.10)',
      values: [1750, 2050, 1900, 2200, 1650, 2100, 1650],
    },
    water: {
      label: 'Water (L)',
      target: 3,
      color: '#6B8268',
      bgColor: 'rgba(107,130,104,0.10)',
      values: [2.5, 3.1, 2.8, 2.9, 2.2, 3.0, 2.2],
    },
  },
};

const REPEATED_DISHES = [
  { name: 'Idli with Sambar', count: 4, days: ['Mon', 'Tue', 'Thu', 'Sat'], iron: 1.2, protein: 4.5 },
  { name: 'Keerai Saatham', count: 3, days: ['Wed', 'Fri', 'Sun'], iron: 3.8, protein: 5.2 },
  { name: 'Kambu Kanji', count: 2, days: ['Mon', 'Thu'], iron: 4.2, protein: 6.0 },
];

function getHeatmapColor(value, target) {
  const pct = value / target;
  if (pct >= 0.9) return '#2E5234';   // dark green – great
  if (pct >= 0.7) return '#6B8268';   // medium green – ok
  if (pct >= 0.5) return '#E8D9A0';   // gold – low
  return '#B5742E';                    // amber – very low
}

function HeatmapGrid({ nutrient }) {
  const data = WEEK_DATA.nutrients[nutrient];
  return (
    <div className="d-flex gap-2 flex-wrap">
      {WEEK_DATA.days.map((day, i) => {
        const pct = Math.round((data.values[i] / data.target) * 100);
        const bg = getHeatmapColor(data.values[i], data.target);
        return (
          <div key={day} className="text-center" style={{ minWidth: 60 }}>
            <div
              className="rounded-3 d-flex flex-column align-items-center justify-content-center py-2 px-1"
              style={{ background: bg, color: '#fff', minHeight: 72, cursor: 'default' }}
              title={`${day}: ${data.values[i]} ${data.label.match(/\(([^)]+)\)/)?.[1] || ''}`}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 600, opacity: 0.85 }}>{day}</span>
              <span style={{ fontSize: '1.05rem', fontWeight: 800 }}>{data.values[i]}</span>
              <span style={{ fontSize: '0.65rem', opacity: 0.8 }}>{pct}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function NutrientGaps({ nutrient }) {
  const data = WEEK_DATA.nutrients[nutrient];
  const gaps = data.values.map((v, i) => ({
    day: WEEK_DATA.days[i],
    gap: Math.max(0, data.target - v),
    pct: Math.round((v / data.target) * 100),
  }));
  const worst = [...gaps].sort((a, b) => b.gap - a.gap).slice(0, 3);

  return (
    <div>
      <h6 className="fw-semibold text-secondary mb-3">
        <i className="fa-solid fa-triangle-exclamation me-2 text-warning"></i>
        Top Nutrient Gaps This Week
      </h6>
      {worst.map(({ day, gap, pct }) => (
        <div key={day} className="d-flex align-items-center gap-3 mb-2">
          <span className="fw-bold" style={{ width: 32, color: 'var(--color-text-primary)' }}>{day}</span>
          <div className="flex-grow-1">
            <div className="progress" style={{ height: 8, background: 'rgba(107,130,104,0.15)' }}>
              <div
                className="progress-bar"
                style={{ width: `${pct}%`, background: getHeatmapColor(pct, 100), borderRadius: 999 }}
              ></div>
            </div>
          </div>
          <span className="text-muted" style={{ fontSize: '0.8rem', minWidth: 80, textAlign: 'right' }}>
            -{gap.toFixed(1)} {data.label.match(/\(([^)]+)\)/)?.[1] || ''} gap
          </span>
        </div>
      ))}
    </div>
  );
}

function WeekView() {
  const [selectedNutrient, setSelectedNutrient] = React.useState('iron');
  const chartRef = React.useRef(null);
  const chartInstanceRef = React.useRef(null);

  React.useEffect(() => {
    const ctx = chartRef.current;
    if (!ctx) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const data = WEEK_DATA.nutrients[selectedNutrient];
    chartInstanceRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: WEEK_DATA.days,
        datasets: [
          {
            label: data.label,
            data: data.values,
            backgroundColor: data.values.map(v =>
              getHeatmapColor(v, data.target)
            ),
            borderRadius: 8,
            borderSkipped: false,
          },
          {
            label: `Target (${data.target})`,
            data: Array(7).fill(data.target),
            type: 'line',
            borderColor: data.color,
            borderWidth: 2,
            borderDash: [6, 3],
            pointRadius: 0,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { family: 'Outfit' } } },
          tooltip: {
            callbacks: {
              afterLabel: (ctx) => {
                const val = ctx.parsed.y;
                const pct = Math.round((val / data.target) * 100);
                return `${pct}% of daily target`;
              },
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(107,130,104,0.1)' },
          },
          x: { grid: { display: false } },
        },
      },
    });

    return () => {
      if (chartInstanceRef.current) chartInstanceRef.current.destroy();
    };
  }, [selectedNutrient]);

  const nutrientKeys = Object.keys(WEEK_DATA.nutrients);

  return (
    <div className="container-fluid p-0">
      {/* Header */}
      <div className="mb-4">
        <h1 className="fw-bold text-dark mb-1">Weekly Nutrient Analysis</h1>
        <p className="text-secondary mb-0">7-day breakdown of your regional diet patterns.</p>
      </div>

      {/* Nutrient Selector */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        {nutrientKeys.map(key => {
          const d = WEEK_DATA.nutrients[key];
          const active = key === selectedNutrient;
          return (
            <button
              key={key}
              className={`btn btn-sm rounded-pill px-4 fw-semibold ${active ? 'btn-success text-white' : 'btn-outline-secondary'}`}
              onClick={() => setSelectedNutrient(key)}
              style={{ borderColor: active ? 'var(--color-accent-green)' : undefined, transition: 'all 0.2s' }}
            >
              {d.label.split(' ')[0]}
            </button>
          );
        })}
      </div>

      <div className="row g-4">
        {/* Bar Chart */}
        <div className="col-12 col-lg-8">
          <div className="card-banana">
            <h5 className="text-success mb-3 d-flex align-items-center gap-2">
              <i className="fa-solid fa-chart-column"></i>
              {WEEK_DATA.nutrients[selectedNutrient].label} — 7 Days
            </h5>
            <div style={{ height: 300, position: 'relative' }}>
              <canvas ref={chartRef}></canvas>
            </div>
          </div>

          {/* Heatmap */}
          <div className="card-banana mt-4">
            <h5 className="text-success mb-3 d-flex align-items-center gap-2">
              <i className="fa-solid fa-table-cells"></i>
              Daily Heatmap
            </h5>
            <HeatmapGrid nutrient={selectedNutrient} />
            <div className="d-flex gap-4 mt-3">
              {[
                { color: '#2E5234', label: '≥ 90% (Great)' },
                { color: '#6B8268', label: '70–89% (Good)' },
                { color: '#E8D9A0', label: '50–69% (Low)' },
                { color: '#B5742E', label: '< 50% (Critical)' },
              ].map(({ color, label }) => (
                <div key={label} className="d-flex align-items-center gap-1" style={{ fontSize: '0.78rem' }}>
                  <span style={{ width: 12, height: 12, borderRadius: 3, background: color, display: 'inline-block' }}></span>
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side: Gaps + Repeated Dishes */}
        <div className="col-12 col-lg-4">
          <div className="card-banana mb-4">
            <NutrientGaps nutrient={selectedNutrient} />
          </div>

          <div className="card-banana">
            <h5 className="text-success mb-3 d-flex align-items-center gap-2">
              <i className="fa-solid fa-rotate"></i>
              Repeated Dishes
            </h5>
            {REPEATED_DISHES.map(dish => (
              <div key={dish.name} className="d-flex justify-content-between align-items-start mb-3 pb-3 border-bottom border-light">
                <div>
                  <p className="mb-1 fw-semibold" style={{ fontSize: '0.9rem' }}>{dish.name}</p>
                  <div className="d-flex gap-1 flex-wrap">
                    {dish.days.map(d => (
                      <span key={d} className="badge bg-success-subtle text-success-emphasis rounded-pill" style={{ fontSize: '0.7rem' }}>{d}</span>
                    ))}
                  </div>
                </div>
                <div className="text-end" style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
                  <div>🩸 {dish.iron} mg Iron</div>
                  <div>💪 {dish.protein} g Protein</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const weekRoot = ReactDOM.createRoot(document.getElementById('week-root'));
weekRoot.render(<WeekView />);

// Recipe Detail Page - Phase 9
// Hero, Ingredients, Nutrient Coverage, Step Cards, Timer, Mark as Eaten

const RECIPES_DB = {
  1: {
    title: 'Kambu Roti (Pearl Millet Flatbread)', time: 20, diet: 'Vegetarian',
    icon: 'fa-bread-slice', tagline: 'High-iron flatbread rooted in Tamil village tradition.',
    iron: 4.2, protein: 6.0, calories: 180, water: 0.1, ironTarget: 14, proteinTarget: 60,
    ingredients: [
      { name: 'Pearl Millet Flour (Kambu)', qty: '1 cup', status: 'available' },
      { name: 'Warm Water', qty: '½ cup', status: 'available' },
      { name: 'Salt', qty: '½ tsp', status: 'available' },
      { name: 'Green Chilli (optional)', qty: '1, finely chopped', status: 'available' },
      { name: 'Curry Leaves', qty: '6–8 leaves', status: 'missing' },
    ],
    steps: [
      { step: 1, title: 'Mix Dough', desc: 'Combine kambu flour and salt in a bowl. Slowly add warm water and knead until smooth. Add chilli and curry leaves.', duration: 5 },
      { step: 2, title: 'Rest', desc: 'Let the dough rest covered for 10 minutes to develop texture.', duration: 10 },
      { step: 3, title: 'Shape Rotis', desc: 'Divide into equal portions. Pat each into a thin round (use a banana leaf or plastic sheet to help).', duration: 3 },
      { step: 4, title: 'Cook on Tawa', desc: 'Heat a dry tawa (griddle) over medium flame. Cook each roti 2–3 min per side until brown spots appear.', duration: 6 },
    ],
  },
  2: {
    title: 'Sundal (Spiced Chickpea Salad)', time: 15, diet: 'Vegetarian',
    icon: 'fa-seedling', tagline: 'Temple-festival protein staple with coconut and mustard.',
    iron: 3.1, protein: 8.2, calories: 160, water: 0.2, ironTarget: 14, proteinTarget: 60,
    ingredients: [
      { name: 'Cooked Chickpeas (Kondakadalai)', qty: '1 cup', status: 'available' },
      { name: 'Coconut Oil', qty: '1 tbsp', status: 'available' },
      { name: 'Mustard Seeds', qty: '½ tsp', status: 'available' },
      { name: 'Dry Red Chilli', qty: '2 whole', status: 'available' },
      { name: 'Fresh Coconut (grated)', qty: '2 tbsp', status: 'missing' },
      { name: 'Salt & Curry Leaves', qty: 'to taste', status: 'available' },
    ],
    steps: [
      { step: 1, title: 'Temper Spices', desc: 'Heat coconut oil in a pan. Add mustard seeds; when they pop add dry chilli and curry leaves.', duration: 2 },
      { step: 2, title: 'Add Chickpeas', desc: 'Add the cooked chickpeas to the pan. Toss to coat with the tempering.', duration: 3 },
      { step: 3, title: 'Season', desc: 'Add salt and mix well. Cook on medium heat for 3–4 minutes.', duration: 4 },
      { step: 4, title: 'Garnish & Serve', desc: 'Remove from heat. Top with fresh grated coconut and serve warm.', duration: 1 },
    ],
  },
  3: {
    title: 'Keerai Kootu (Drumstick Leaf Stew)', time: 25, diet: 'Vegetarian',
    icon: 'fa-leaf', tagline: 'Iron-dense green stew with coconut and lentil base.',
    iron: 5.5, protein: 5.1, calories: 140, water: 0.3, ironTarget: 14, proteinTarget: 60,
    ingredients: [
      { name: 'Murungai Keerai (Drumstick Leaves)', qty: '2 cups', status: 'available' },
      { name: 'Toor Dal (Pigeon Pea)', qty: '¼ cup', status: 'available' },
      { name: 'Fresh Coconut (grated)', qty: '3 tbsp', status: 'missing' },
      { name: 'Cumin Seeds', qty: '1 tsp', status: 'available' },
      { name: 'Turmeric', qty: '¼ tsp', status: 'available' },
      { name: 'Salt', qty: 'to taste', status: 'available' },
    ],
    steps: [
      { step: 1, title: 'Cook Dal', desc: 'Pressure cook toor dal with turmeric and water until soft.', duration: 10 },
      { step: 2, title: 'Sauté Leaves', desc: 'In a pan, add oil and sauté the drumstick leaves for 3 minutes until wilted.', duration: 4 },
      { step: 3, title: 'Combine', desc: 'Mix cooked dal into the leaves. Add salt and simmer 5 minutes.', duration: 6 },
      { step: 4, title: 'Add Coconut', desc: 'Grind coconut with cumin into a coarse paste; stir into the kootu. Simmer 2 more minutes.', duration: 3 },
    ],
  },
};
// Default for unknown ids
for (let i = 4; i <= 6; i++) RECIPES_DB[i] = RECIPES_DB[1];

function NutrientBar({ label, value, target, color }) {
  const pct = Math.min(100, Math.round((value / target) * 100));
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.85rem' }}>
        <span className="fw-semibold text-secondary">{label}</span>
        <span className="fw-bold" style={{ color }}>{value} / {target} <span className="text-muted fw-normal">({pct}% daily)</span></span>
      </div>
      <div className="progress" style={{ height: 10, background: 'rgba(107,130,104,0.15)' }}>
        <div className="progress-bar" role="progressbar"
          style={{ width: `${pct}%`, background: color, borderRadius: 999 }}
          aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"></div>
      </div>
    </div>
  );
}

function TimerButton({ totalSeconds }) {
  const [timeLeft, setTimeLeft] = React.useState(totalSeconds * 60);
  const [running, setRunning] = React.useState(false);
  const intervalRef = React.useRef(null);

  React.useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(intervalRef.current); setRunning(false); return 0; }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const ss = String(timeLeft % 60).padStart(2, '0');

  return (
    <div className="d-flex align-items-center gap-3">
      <span className="fs-4 fw-bold" style={{ color: timeLeft === 0 ? 'var(--color-accent-amber)' : 'var(--color-text-primary)', fontVariantNumeric: 'tabular-nums' }}>
        {timeLeft === 0 ? '✅ Done!' : `${mm}:${ss}`}
      </span>
      {timeLeft > 0 && (
        <button className={`btn btn-sm rounded-pill px-4 ${running ? 'btn-outline-danger' : 'btn-success'}`}
          onClick={() => setRunning(r => !r)}>
          <i className={`fa-solid ${running ? 'fa-pause' : 'fa-play'} me-1`}></i>
          {running ? 'Pause' : timeLeft < totalSeconds * 60 ? 'Resume' : 'Start Timer'}
        </button>
      )}
      {timeLeft < totalSeconds * 60 && (
        <button className="btn btn-sm btn-outline-secondary rounded-pill"
          onClick={() => { setTimeLeft(totalSeconds * 60); setRunning(false); }}>
          <i className="fa-solid fa-rotate-left me-1"></i>Reset
        </button>
      )}
    </div>
  );
}

function RecipeDetail() {
  const container = document.getElementById('recipe-detail-root');
  const id = parseInt(container.getAttribute('data-recipe-id')) || 1;
  const recipe = RECIPES_DB[id] || RECIPES_DB[1];

  const [eaten, setEaten] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(null);

  return (
    <div className="container-fluid p-0">
      {/* Back link */}
      <a href="/recipes/" className="btn btn-sm btn-outline-secondary rounded-pill mb-4">
        <i className="fa-solid fa-arrow-left me-2"></i>Back to Recipes
      </a>

      {/* Hero */}
      <div className="rounded-4 d-flex align-items-center justify-content-between p-4 mb-4 flex-wrap gap-3"
        style={{ background: 'linear-gradient(135deg, var(--color-sidebar-bg), var(--color-sidebar-active))' }}>
        <div>
          <div className="mb-2">
            <span className="badge rounded-pill" style={{ background: 'rgba(232,217,160,0.2)', color: 'var(--color-accent-gold)', fontWeight: 600 }}>
              {recipe.diet}
            </span>
            <span className="badge rounded-pill ms-2" style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)' }}>
              <i className="fa-solid fa-clock me-1"></i>{recipe.time} min
            </span>
          </div>
          <h1 className="fw-bold mb-2" style={{ color: '#fff', fontSize: 'clamp(1.2rem, 3vw, 1.8rem)' }}>{recipe.title}</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0 }}>{recipe.tagline}</p>
        </div>
        <div className="text-center" style={{ color: 'var(--color-accent-gold)', fontSize: '4rem' }}>
          <i className={`fa-solid ${recipe.icon}`}></i>
        </div>
      </div>

      <div className="row g-4">
        {/* Left: Steps + Timer */}
        <div className="col-12 col-lg-7">
          {/* Nutrient Coverage */}
          <div className="card-banana mb-4">
            <h5 className="text-success mb-4 d-flex align-items-center gap-2">
              <i className="fa-solid fa-chart-pie"></i>Nutrient Coverage (per serving)
            </h5>
            <NutrientBar label="Iron" value={recipe.iron} target={recipe.ironTarget} color="#B5742E" />
            <NutrientBar label="Protein" value={recipe.protein} target={recipe.proteinTarget} color="#2E5234" />
            <NutrientBar label="Calories" value={recipe.calories} target={2100} color="#3D7A8C" />
          </div>

          {/* Step Cards */}
          <div className="card-banana">
            <h5 className="text-success mb-4 d-flex align-items-center gap-2">
              <i className="fa-solid fa-list-check"></i>Preparation Steps
            </h5>
            <div className="d-flex flex-column gap-3">
              {recipe.steps.map(s => (
                <div key={s.step}
                  className={`p-3 rounded-3 border cursor-pointer ${activeStep === s.step ? 'border-success bg-white' : 'border-light'}`}
                  style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                  onClick={() => setActiveStep(activeStep === s.step ? null : s.step)}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-3">
                      <span className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                        style={{ width: 32, height: 32, minWidth: 32, background: activeStep === s.step ? 'var(--color-sidebar-bg)' : 'var(--color-bg-primary)', color: activeStep === s.step ? 'var(--color-accent-gold)' : 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                        {s.step}
                      </span>
                      <span className="fw-semibold">{s.title}</span>
                    </div>
                    <span className="badge text-muted" style={{ background: 'rgba(107,130,104,0.1)', fontSize: '0.75rem' }}>
                      <i className="fa-solid fa-clock me-1"></i>{s.duration} min
                    </span>
                  </div>
                  {activeStep === s.step && (
                    <div className="mt-3 pt-3 border-top">
                      <p className="text-secondary mb-3" style={{ fontSize: '0.9rem' }}>{s.desc}</p>
                      <TimerButton totalSeconds={s.duration} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mark as Eaten */}
            <div className="mt-4 pt-4 border-top text-center">
              {eaten ? (
                <div className="py-3">
                  <div className="fs-2 mb-2">🎉</div>
                  <p className="fw-bold text-success mb-1">Logged to your day!</p>
                  <p className="text-muted" style={{ fontSize: '0.85rem' }}>This meal's nutrients have been added to your daily totals.</p>
                </div>
              ) : (
                <button className="btn btn-lg rounded-pill px-5 fw-bold"
                  style={{ background: 'var(--color-sidebar-bg)', color: 'var(--color-accent-gold)', border: 'none' }}
                  onClick={() => setEaten(true)}>
                  <i className="fa-solid fa-check-circle me-2"></i>Mark as Eaten
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Ingredients */}
        <div className="col-12 col-lg-5">
          <div className="card-banana">
            <h5 className="text-success mb-4 d-flex align-items-center gap-2">
              <i className="fa-solid fa-list"></i>Ingredients
            </h5>
            <div className="d-flex flex-column gap-2">
              {recipe.ingredients.map((ing, i) => (
                <div key={i} className="d-flex justify-content-between align-items-center p-3 rounded-3"
                  style={{ background: ing.status === 'available' ? 'rgba(46,82,52,0.05)' : 'rgba(181,116,46,0.07)' }}>
                  <div className="d-flex align-items-center gap-2">
                    <i className={`fa-solid ${ing.status === 'available' ? 'fa-check-circle text-success' : 'fa-circle-exclamation text-warning'}`}
                      style={{ fontSize: '0.9rem' }}></i>
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{ing.name}</span>
                  </div>
                  <span className="text-muted" style={{ fontSize: '0.82rem' }}>{ing.qty}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-top">
              <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>
                <i className="fa-solid fa-circle-info text-info me-2"></i>
                Items marked <span className="text-warning fw-semibold">⚠</span> are missing from your inventory. Check your local market.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const detailRoot = ReactDOM.createRoot(document.getElementById('recipe-detail-root'));
detailRoot.render(<RecipeDetail />);

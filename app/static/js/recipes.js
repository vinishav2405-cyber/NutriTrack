// Recipes Page - Phase 8
// Filter by nutrient gap, inventory, time, diet
// Recipe cards: image/icon, title, time, nutrient badge, inventory status

const ALL_RECIPES = [
  {
    id: 1, title: 'Kambu Roti (Pearl Millet Flatbread)', time: 20, diet: 'Vegetarian',
    iron: 4.2, protein: 6.0, calories: 180,
    gapFocus: 'iron', inventoryStatus: 'available',
    desc: 'High-fibre flatbread rich in iron and B-vitamins.',
    icon: 'fa-bread-slice',
  },
  {
    id: 2, title: 'Sundal (Spiced Chickpea Salad)', time: 15, diet: 'Vegetarian',
    iron: 3.1, protein: 8.2, calories: 160,
    gapFocus: 'protein', inventoryStatus: 'available',
    desc: 'A protein-packed temple-style salad with Bengal gram.',
    icon: 'fa-seedling',
  },
  {
    id: 3, title: 'Keerai Kootu (Drumstick Leaf Stew)', time: 25, diet: 'Vegetarian',
    iron: 5.5, protein: 5.1, calories: 140,
    gapFocus: 'iron', inventoryStatus: 'available',
    desc: 'Iron-rich greens cooked with lentils and coconut.',
    icon: 'fa-leaf',
  },
  {
    id: 4, title: 'Varagu Kanji (Kodo Millet Porridge)', time: 30, diet: 'Vegan',
    iron: 3.9, protein: 4.5, calories: 210,
    gapFocus: 'iron', inventoryStatus: 'missing',
    desc: 'Nourishing millet porridge – ideal for breakfast.',
    icon: 'fa-bowl-rice',
  },
  {
    id: 5, title: 'Meen Kuzhambu (Fish Curry)', time: 40, diet: 'Non-Vegetarian',
    iron: 2.8, protein: 18.4, calories: 280,
    gapFocus: 'protein', inventoryStatus: 'available',
    desc: 'Tangy Chettinad fish curry – excellent protein source.',
    icon: 'fa-fish',
  },
  {
    id: 6, title: 'Ulundu Idli (Black Gram Idli)', time: 35, diet: 'Vegetarian',
    iron: 2.1, protein: 6.8, calories: 130,
    gapFocus: 'protein', inventoryStatus: 'available',
    desc: 'Fermented steamed rice cakes – probiotic-rich.',
    icon: 'fa-circle-dot',
  },
];

const FILTER_OPTIONS = {
  diet: ['All', 'Vegetarian', 'Vegan', 'Non-Vegetarian'],
  gapFocus: ['All', 'iron', 'protein'],
  inventory: ['All', 'available', 'missing'],
  time: ['All', '≤ 20 min', '≤ 30 min', '≤ 45 min'],
};

function RecipeCard({ recipe }) {
  const statusColor = recipe.inventoryStatus === 'available' ? 'good' : 'warning';
  const statusText = recipe.inventoryStatus === 'available' ? 'In Stock' : 'Missing Items';

  return (
    <div className="card-banana h-100 d-flex flex-column" style={{ transition: 'transform 0.2s, box-shadow 0.2s' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(31,58,36,0.08)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
    >
      {/* Icon Hero */}
      <div className="rounded-3 d-flex align-items-center justify-content-center mb-3"
        style={{ height: 100, background: 'linear-gradient(135deg, var(--color-sidebar-bg) 0%, var(--color-sidebar-active) 100%)', color: 'var(--color-accent-gold)', fontSize: '2.5rem' }}>
        <i className={`fa-solid ${recipe.icon}`}></i>
      </div>

      <div className="flex-grow-1">
        <h6 className="fw-bold mb-2" style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>{recipe.title}</h6>
        <p className="text-muted mb-3" style={{ fontSize: '0.82rem', lineHeight: 1.4 }}>{recipe.desc}</p>

        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle rounded-pill">
            <i className="fa-solid fa-clock me-1"></i>{recipe.time} min
          </span>
          <span className="badge rounded-pill" style={{
            background: recipe.gapFocus === 'iron' ? 'rgba(181,116,46,0.15)' : 'rgba(46,82,52,0.15)',
            color: recipe.gapFocus === 'iron' ? '#B5742E' : '#2E5234',
          }}>
            {recipe.gapFocus === 'iron' ? '🩸' : '💪'} {recipe.gapFocus === 'iron' ? `Iron: ${recipe.iron}mg` : `Protein: ${recipe.protein}g`}
          </span>
          <span className={`status-pill ${statusColor}`} style={{ fontSize: '0.72rem' }}>
            {statusText}
          </span>
        </div>
      </div>

      <a href={`/recipes/${recipe.id}`} className="btn btn-sm w-100 rounded-pill fw-semibold"
        style={{ background: 'var(--color-sidebar-bg)', color: 'var(--color-accent-gold)', border: 'none', transition: 'opacity 0.2s' }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        View Recipe <i className="fa-solid fa-arrow-right ms-1"></i>
      </a>
    </div>
  );
}

function RecipesPage() {
  const [search, setSearch] = React.useState('');
  const [diet, setDiet] = React.useState('All');
  const [gapFocus, setGapFocus] = React.useState('All');
  const [inventory, setInventory] = React.useState('All');
  const [maxTime, setMaxTime] = React.useState('All');

  const filtered = ALL_RECIPES.filter(r => {
    const timeLimit = maxTime === '≤ 20 min' ? 20 : maxTime === '≤ 30 min' ? 30 : maxTime === '≤ 45 min' ? 45 : Infinity;
    return (
      (search === '' || r.title.toLowerCase().includes(search.toLowerCase())) &&
      (diet === 'All' || r.diet === diet) &&
      (gapFocus === 'All' || r.gapFocus === gapFocus) &&
      (inventory === 'All' || r.inventoryStatus === inventory) &&
      r.time <= timeLimit
    );
  });

  return (
    <div className="container-fluid p-0">
      <div className="mb-4">
        <h1 className="fw-bold text-dark mb-1">Regional Recipes</h1>
        <p className="text-secondary mb-0">Discover Tamil Nadu's diverse nutrition-dense dishes.</p>
      </div>

      {/* Filters */}
      <div className="card-banana mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-12 col-md-4">
            <label className="form-label fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Search Recipes</label>
            <div className="input-group">
              <span className="input-group-text border-0" style={{ background: 'rgba(107,130,104,0.1)' }}>
                <i className="fa-solid fa-search text-secondary"></i>
              </span>
              <input
                type="text"
                className="form-control border-0"
                placeholder="e.g. Kambu, Keerai..."
                style={{ background: 'rgba(107,130,104,0.1)', boxShadow: 'none' }}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Diet Type</label>
            <select className="form-select border-0" style={{ background: 'rgba(107,130,104,0.1)', boxShadow: 'none' }}
              value={diet} onChange={e => setDiet(e.target.value)}>
              {FILTER_OPTIONS.diet.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Nutrient Gap</label>
            <select className="form-select border-0" style={{ background: 'rgba(107,130,104,0.1)', boxShadow: 'none' }}
              value={gapFocus} onChange={e => setGapFocus(e.target.value)}>
              {FILTER_OPTIONS.gapFocus.map(o => <option key={o} value={o}>{o === 'All' ? 'All Gaps' : o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Inventory</label>
            <select className="form-select border-0" style={{ background: 'rgba(107,130,104,0.1)', boxShadow: 'none' }}
              value={inventory} onChange={e => setInventory(e.target.value)}>
              {FILTER_OPTIONS.inventory.map(o => <option key={o} value={o}>{o === 'All' ? 'All' : o === 'available' ? 'In Stock' : 'Missing'}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label fw-semibold text-secondary" style={{ fontSize: '0.85rem' }}>Cook Time</label>
            <select className="form-select border-0" style={{ background: 'rgba(107,130,104,0.1)', boxShadow: 'none' }}
              value={maxTime} onChange={e => setMaxTime(e.target.value)}>
              {FILTER_OPTIONS.time.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Recipe Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <i className="fa-solid fa-bowl-food fs-1 mb-3 d-block text-secondary"></i>
          No recipes match your filters. Try adjusting the criteria.
        </div>
      ) : (
        <>
          <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>{filtered.length} recipe{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="row g-4">
            {filtered.map(r => (
              <div key={r.id} className="col-12 col-sm-6 col-lg-4">
                <RecipeCard recipe={r} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const recipesRoot = ReactDOM.createRoot(document.getElementById('recipes-root'));
recipesRoot.render(<RecipesPage />);

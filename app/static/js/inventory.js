// Inventory Page - Phase 10

const INVENTORY_DATA = [
  { id: 1, name: 'Pearl Millet (Kambu)', category: 'Grains', qty: 800, unit: 'g', min: 500, status: 'good' },
  { id: 2, name: 'Toor Dal (Pigeon Pea)', category: 'Lentils', qty: 350, unit: 'g', min: 200, status: 'good' },
  { id: 3, name: 'Murungai Keerai (Drumstick Leaves)', category: 'Greens', qty: 80, unit: 'g', min: 150, status: 'critical' },
  { id: 4, name: 'Fresh Coconut', category: 'Produce', qty: 1, unit: 'pc', min: 1, status: 'warning' },
  { id: 5, name: 'Brown Rice (Kai Kuttarisi)', category: 'Grains', qty: 1200, unit: 'g', min: 500, status: 'good' },
  { id: 6, name: 'Chickpeas (Kondakadalai)', category: 'Lentils', qty: 400, unit: 'g', min: 200, status: 'good' },
  { id: 7, name: 'Sesame Seeds (Ellu)', category: 'Seeds', qty: 50, unit: 'g', min: 100, status: 'critical' },
  { id: 8, name: 'Turmeric Powder', category: 'Spices', qty: 120, unit: 'g', min: 50, status: 'good' },
  { id: 9, name: 'Tamarind', category: 'Condiments', qty: 90, unit: 'g', min: 50, status: 'good' },
  { id: 10, name: 'Kodo Millet (Varagu)', category: 'Grains', qty: 0, unit: 'g', min: 300, status: 'critical' },
  { id: 11, name: 'Country Eggs', category: 'Protein', qty: 6, unit: 'pcs', min: 6, status: 'warning' },
  { id: 12, name: 'Curry Leaves', category: 'Herbs', qty: 1, unit: 'bunch', min: 1, status: 'warning' },
];

const CATEGORIES = ['All', ...Array.from(new Set(INVENTORY_DATA.map(i => i.category)))];
const RECIPE_SUGGESTIONS = {
  3: ['Keerai Kootu', 'Murungai Keerai Soup'],
  7: ['Ellu Saatham (Sesame Rice)', 'Gingelly Chutney'],
  10: ['Varagu Kanji (Kodo Millet Porridge)'],
};

const STATUS_META = {
  good:     { label: 'In Stock',  class: 'good',     icon: 'fa-check-circle' },
  warning:  { label: 'Low Stock', class: 'warning',  icon: 'fa-triangle-exclamation' },
  critical: { label: 'Out / Low', class: 'critical', icon: 'fa-xmark-circle' },
};

function InventoryPage() {
  const [search, setSearch] = React.useState('');
  const [category, setCategory] = React.useState('All');
  const [statusFilter, setStatusFilter] = React.useState('All');
  const [items, setItems] = React.useState(INVENTORY_DATA);

  const filtered = items.filter(it =>
    (search === '' || it.name.toLowerCase().includes(search.toLowerCase())) &&
    (category === 'All' || it.category === category) &&
    (statusFilter === 'All' || it.status === statusFilter)
  );

  const totals = { good: 0, warning: 0, critical: 0 };
  items.forEach(it => totals[it.status]++);

  return (
    <div className="container-fluid p-0">
      <div className="mb-4">
        <h1 className="fw-bold text-dark mb-1">Kitchen Inventory</h1>
        <p className="text-secondary mb-0">Track your local ingredients and get recipe recommendations.</p>
      </div>

      {/* Summary Pills */}
      <div className="d-flex flex-wrap gap-3 mb-4">
        {[
          { label: 'In Stock', count: totals.good, status: 'good', icon: 'fa-check-circle' },
          { label: 'Low Stock', count: totals.warning, status: 'warning', icon: 'fa-triangle-exclamation' },
          { label: 'Out / Critical', count: totals.critical, status: 'critical', icon: 'fa-xmark-circle' },
        ].map(({ label, count, status, icon }) => (
          <button
            key={label}
            className={`btn rounded-pill px-4 py-2 d-flex align-items-center gap-2 fw-semibold ${statusFilter === status ? 'btn-dark' : 'btn-light border'}`}
            onClick={() => setStatusFilter(prev => prev === status ? 'All' : status)}
            style={{ fontSize: '0.9rem' }}
          >
            <i className={`fa-solid ${icon} status-pill ${status}`} style={{ padding: '2px 6px', fontSize: '0.75rem' }}></i>
            {count} {label}
          </button>
        ))}
      </div>

      {/* Filters Row */}
      <div className="card-banana mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-12 col-md-5">
            <div className="input-group">
              <span className="input-group-text border-0" style={{ background: 'rgba(107,130,104,0.1)' }}>
                <i className="fa-solid fa-search text-secondary"></i>
              </span>
              <input type="text" className="form-control border-0"
                placeholder="Search ingredient..."
                style={{ background: 'rgba(107,130,104,0.1)', boxShadow: 'none' }}
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <select className="form-select border-0" style={{ background: 'rgba(107,130,104,0.1)', boxShadow: 'none' }}
              value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <button className="btn btn-success w-100 rounded-pill fw-semibold"
              onClick={() => { setSearch(''); setCategory('All'); setStatusFilter('All'); }}>
              <i className="fa-solid fa-rotate-left me-2"></i>Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="card-banana p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table mb-0 align-middle">
            <thead style={{ background: 'var(--color-sidebar-bg)', color: 'var(--color-accent-gold)' }}>
              <tr>
                <th className="px-4 py-3 border-0">Ingredient</th>
                <th className="px-3 py-3 border-0">Category</th>
                <th className="px-3 py-3 border-0">Quantity</th>
                <th className="px-3 py-3 border-0">Status</th>
                <th className="px-3 py-3 border-0">Recipe Ideas</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-5 text-muted">No items match your search.</td></tr>
              ) : filtered.map(item => {
                const meta = STATUS_META[item.status];
                const suggestions = RECIPE_SUGGESTIONS[item.id] || [];
                return (
                  <tr key={item.id} style={{ background: item.status === 'critical' ? 'rgba(181,116,46,0.04)' : '' }}>
                    <td className="px-4 py-3 fw-semibold" style={{ color: 'var(--color-text-primary)' }}>{item.name}</td>
                    <td className="px-3 py-3">
                      <span className="badge rounded-pill" style={{ background: 'rgba(107,130,104,0.1)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                        {item.category}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`fw-bold ${item.qty === 0 ? 'text-danger' : item.status === 'warning' ? 'text-warning' : 'text-success'}`}>
                        {item.qty} {item.unit}
                      </span>
                      <span className="text-muted ms-1" style={{ fontSize: '0.78rem' }}>(min: {item.min})</span>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`status-pill ${meta.class}`}>
                        <i className={`fa-solid ${meta.icon} me-1`}></i>{meta.label}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      {suggestions.length > 0 ? (
                        <div className="d-flex flex-wrap gap-1">
                          {suggestions.map(s => (
                            <a key={s} href="/recipes/" className="badge text-decoration-none rounded-pill"
                              style={{ background: 'rgba(46,82,52,0.1)', color: 'var(--color-accent-green)', fontWeight: 500, fontSize: '0.75rem' }}>
                              {s}
                            </a>
                          ))}
                        </div>
                      ) : (
                        <span className="text-muted" style={{ fontSize: '0.8rem' }}>—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const invRoot = ReactDOM.createRoot(document.getElementById('inventory-root'));
invRoot.render(<InventoryPage />);

// shared components (Phase 5)

function Card({ children, title, icon, className = "" }) {
  return (
    <div className={`card-banana ${className}`}>
      {title && (
        <h5 className="text-success mb-3 d-flex align-items-center gap-2">
          {icon && <i className={icon}></i>}
          {title}
        </h5>
      )}
      {children}
    </div>
  );
}

function ProgressBar({ value, max, colorClass = "bg-success" }) {
  const percentage = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="progress mb-2" style={{ height: '8px', backgroundColor: 'rgba(107, 130, 104, 0.15)' }}>
      <div 
        className={`progress-bar ${colorClass}`} 
        role="progressbar" 
        style={{ width: `${percentage}%`, borderRadius: 'var(--border-radius-pill)' }} 
        aria-valuenow={percentage} 
        aria-valuemin="0" 
        aria-valuemax="100"
      ></div>
    </div>
  );
}

function StatusPill({ status, text }) {
  // status: good, warning, critical, info
  return (
    <span className={`status-pill ${status}`}>
      {text}
    </span>
  );
}

function MetricCard({ name, value, target, unit, icon, colorClass, status, statusText }) {
  return (
    <Card className="h-100">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div className="d-flex align-items-center gap-2">
          <div className="p-2 rounded-circle" style={{ backgroundColor: 'rgba(46, 82, 52, 0.1)', color: 'var(--color-accent-green)' }}>
            <i className={`fa-solid ${icon} fs-5`}></i>
          </div>
          <span className="fw-semibold text-secondary">{name}</span>
        </div>
        <StatusPill status={status} text={statusText} />
      </div>
      <div className="my-2">
        <h3 className="mb-1 fw-bold text-dark">
          {value} <span className="fs-6 text-muted font-weight-normal">{unit}</span>
        </h3>
        <span className="text-muted" style={{ fontSize: '0.8rem' }}>Target: {target} {unit}</span>
      </div>
      <ProgressBar value={value} max={target} colorClass={colorClass} />
      <div className="text-end text-muted" style={{ fontSize: '0.8rem' }}>
        {Math.round((value / target) * 100)}% met
      </div>
    </Card>
  );
}

// Today's Tip component
function TipCard() {
  return (
    <Card title="Today's Regional Tip" icon="fa-solid fa-lightbulb">
      <p className="mb-0 text-secondary" style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
        Try adding <strong>Murungai Keerai Soup</strong> (drumstick leaves soup) to your lunch today. 
        It is a highly biodiverse source of Iron, Vitamin A, and Vitamin C, which is widely grown across Tamil Nadu.
      </p>
    </Card>
  );
}

// Meal Slots component
function MealSlots({ slots, onLogMeal }) {
  return (
    <Card title="Today's Meals" icon="fa-solid fa-utensils">
      <div className="d-flex flex-column gap-3">
        {slots.map((slot) => (
          <div key={slot.id} className="d-flex align-items-center justify-content-between p-3 rounded bg-white border border-light shadow-sm">
            <div className="d-flex align-items-center gap-3">
              <div className="fs-3 text-success">
                <i className={slot.icon}></i>
              </div>
              <div>
                <h6 className="mb-0 fw-bold">{slot.name}</h6>
                <small className="text-muted">
                  {slot.logged ? `${slot.food} (${slot.calories} kcal)` : "No meal logged yet"}
                </small>
              </div>
            </div>
            {slot.logged ? (
              <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2">
                <i className="fa-solid fa-check me-1"></i> Logged
              </span>
            ) : (
              <button 
                className="btn btn-sm btn-outline-success rounded-pill px-3"
                onClick={() => onLogMeal(slot.id)}
              >
                <i className="fa-solid fa-plus me-1"></i> Log Meal
              </button>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

// Recipe Recommendation Carousel
function RecipeCarousel() {
  const recipes = [
    { id: 1, title: "Kambu Roti (Pearl Millet)", time: "20 min", iron: "4.2 mg", protein: "6g", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=60" },
    { id: 2, title: "Sundal (Chickpea salad)", time: "15 min", iron: "3.1 mg", protein: "8g", image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=60" },
    { id: 3, title: "Keerai Kootu (Spinach Stew)", time: "25 min", iron: "5.5 mg", protein: "5g", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=60" }
  ];

  const [activeIndex, setActiveIndex] = React.useState(0);

  const nextRecipe = () => {
    setActiveIndex((prev) => (prev + 1) % recipes.length);
  };

  const prevRecipe = () => {
    setActiveIndex((prev) => (prev - 1 + recipes.length) % recipes.length);
  };

  const activeRecipe = recipes[activeIndex];

  return (
    <Card title="Regional Recipes for Iron Gap" icon="fa-solid fa-seedling">
      <div className="position-relative overflow-hidden p-1">
        <div className="card border-0 bg-white shadow-sm overflow-hidden rounded-3">
          <div style={{ height: '140px', backgroundColor: 'var(--color-bg-card)', position: 'relative' }}>
            <div className="d-flex align-items-center justify-content-center h-100 text-success fs-1">
              <i className="fa-solid fa-plate-wheat"></i>
            </div>
            <span className="position-absolute top-0 end-0 m-2 badge bg-dark text-warning">
              <i className="fa-solid fa-clock me-1"></i> {activeRecipe.time}
            </span>
          </div>
          <div className="card-body p-3">
            <h6 className="card-title fw-bold mb-2">{activeRecipe.title}</h6>
            <div className="d-flex gap-2 mb-3">
              <span className="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle rounded-pill">
                Iron: {activeRecipe.iron}
              </span>
              <span className="badge bg-success-subtle text-success-emphasis border border-success-subtle rounded-pill">
                Protein: {activeRecipe.protein}
              </span>
            </div>
            <a href={`/recipes/${activeRecipe.id}`} className="btn btn-sm btn-success w-100 rounded-pill">
              View Recipe Details
            </a>
          </div>
        </div>
        
        {/* Navigation Buttons */}
        <div className="d-flex justify-content-between mt-3">
          <button className="btn btn-sm btn-outline-secondary rounded-circle" onClick={prevRecipe} style={{ width: '32px', height: '32px', padding: 0 }}>
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <span className="text-muted" style={{ fontSize: '0.85rem' }}>{activeIndex + 1} / {recipes.length}</span>
          <button className="btn btn-sm btn-outline-secondary rounded-circle" onClick={nextRecipe} style={{ width: '32px', height: '32px', padding: 0 }}>
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </Card>
  );
}

// Main Dashboard component (Phase 6)
function Dashboard() {
  // Nutrient values state
  const [nutrients, setNutrients] = React.useState({
    calories: { value: 1650, target: 2100, unit: "kcal", status: "warning", statusText: "Needs 450 kcal", icon: "fa-fire", colorClass: "bg-warning" },
    protein: { value: 48, target: 60, unit: "g", status: "info", statusText: "Close", icon: "fa-egg", colorClass: "bg-info" },
    iron: { value: 6.2, target: 14.0, unit: "mg", status: "critical", statusText: "Low (Deficit)", icon: "fa-dna", colorClass: "bg-danger" },
    water: { value: 2.2, target: 3.0, unit: "L", status: "good", statusText: "Hydrated", icon: "fa-droplet", colorClass: "bg-success" }
  });

  // Today's Meals State
  const [meals, setMeals] = React.useState([
    { id: 'breakfast', name: 'Breakfast', logged: true, food: 'Idli with Sambar & Chutney', calories: 380, icon: 'fa-solid fa-mug-saucer' },
    { id: 'lunch', name: 'Lunch', logged: true, food: 'Keerai Saatham (Spinach Rice) & Egg', calories: 550, icon: 'fa-solid fa-plate-wheat' },
    { id: 'dinner', name: 'Dinner', logged: false, food: '', calories: 0, icon: 'fa-solid fa-bowl-food' },
    { id: 'snack', name: 'Snack', logged: false, food: '', calories: 0, icon: 'fa-solid fa-apple-whole' }
  ]);

  // Log meal simulator
  const handleLogMeal = (id) => {
    const mealLogs = {
      dinner: { food: 'Dosa with Tomato Thokku & Dal', calories: 420 },
      snack: { food: 'Chana Sundal', calories: 220 }
    };
    const logDetails = mealLogs[id] || { food: 'Logged meal', calories: 300 };

    setMeals(prev => prev.map(m => m.id === id ? { ...m, logged: true, food: logDetails.food, calories: logDetails.calories } : m));

    setNutrients(prev => {
      // Deep-copy each nested nutrient object to avoid direct mutation
      const cal = { ...prev.calories };
      const pro = { ...prev.protein };
      const iro = { ...prev.iron };
      const wat = { ...prev.water };

      cal.value += logDetails.calories;
      if (cal.value >= cal.target) {
        cal.status = "good"; cal.statusText = "Completed"; cal.colorClass = "bg-success";
      } else {
        cal.statusText = `Needs ${cal.target - cal.value} kcal`;
      }

      if (id === 'dinner') { pro.value += 12; iro.value = parseFloat((iro.value + 1.8).toFixed(1)); }
      else if (id === 'snack') { pro.value += 8; iro.value = parseFloat((iro.value + 2.2).toFixed(1)); }

      if (pro.value >= pro.target) {
        pro.status = "good"; pro.statusText = "Completed"; pro.colorClass = "bg-success";
      } else {
        pro.statusText = `${pro.target - pro.value}g left`;
      }

      if (iro.value >= iro.target) {
        iro.status = "good"; iro.statusText = "Completed"; iro.colorClass = "bg-success";
      } else if (iro.value > 8.0) {
        iro.status = "warning"; iro.statusText = "Moderate"; iro.colorClass = "bg-warning";
      } else {
        iro.statusText = `${(iro.target - iro.value).toFixed(1)} mg left`;
      }

      return { calories: cal, protein: pro, iron: iro, water: wat };
    });
  };

  // Chart.js render hook
  React.useEffect(() => {
    const ctx = document.getElementById('weeklyChart');
    if (!ctx) return;

    const chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Iron Intake (mg)',
            data: [7.2, 8.5, 6.4, 9.1, 5.8, 8.2, 6.2],
            borderColor: '#B5742E', // Accent Amber
            backgroundColor: 'rgba(181, 116, 46, 0.1)',
            borderWidth: 2.5,
            tension: 0.35,
            fill: true
          },
          {
            label: 'Protein Intake (g)',
            data: [42, 55, 48, 62, 50, 58, 48],
            borderColor: '#2E5234', // Accent Green
            backgroundColor: 'rgba(46, 82, 52, 0.05)',
            borderWidth: 2,
            tension: 0.35,
            hidden: true // Start with Protein hidden
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              font: {
                family: 'Outfit'
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(107, 130, 104, 0.1)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });

    // Cleanup chart on unmount
    return () => {
      chartInstance.destroy();
    };
  }, []);

  return (
    <div className="container-fluid p-0">
      
      {/* Top Welcome Title */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold text-dark mb-1">வணக்கம்! (Welcome)</h1>
          <p className="text-secondary mb-0">Track your local, biodiverse diet for optimal health.</p>
        </div>
        <div className="d-none d-md-block text-end">
          <StatusPill status="info" text="Regional Focus: Tamil Nadu" />
        </div>
      </div>
      
      {/* Metrics Row (Phase 5 & 6) */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-6 col-lg-3">
          <MetricCard 
            name="Calories" 
            value={nutrients.calories.value} 
            target={nutrients.calories.target} 
            unit={nutrients.calories.unit}
            icon={nutrients.calories.icon}
            colorClass={nutrients.calories.colorClass}
            status={nutrients.calories.status}
            statusText={nutrients.calories.statusText}
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <MetricCard 
            name="Protein" 
            value={nutrients.protein.value} 
            target={nutrients.protein.target} 
            unit={nutrients.protein.unit}
            icon={nutrients.protein.icon}
            colorClass={nutrients.protein.colorClass}
            status={nutrients.protein.status}
            statusText={nutrients.protein.statusText}
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <MetricCard 
            name="Iron" 
            value={nutrients.iron.value} 
            target={nutrients.iron.target} 
            unit={nutrients.iron.unit}
            icon={nutrients.iron.icon}
            colorClass={nutrients.iron.colorClass}
            status={nutrients.iron.status}
            statusText={nutrients.iron.statusText}
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <MetricCard 
            name="Water" 
            value={nutrients.water.value} 
            target={nutrients.water.target} 
            unit={nutrients.water.unit}
            icon={nutrients.water.icon}
            colorClass={nutrients.water.colorClass}
            status={nutrients.water.status}
            statusText={nutrients.water.statusText}
          />
        </div>
      </div>
      
      {/* Chart and Meals Row */}
      <div className="row g-4">
        {/* Weekly Chart Container */}
        <div className="col-12 col-lg-8">
          <Card title="Weekly Trend Analytics" icon="fa-solid fa-chart-line">
            <div style={{ height: '320px', position: 'relative' }}>
              <canvas id="weeklyChart"></canvas>
            </div>
            <div className="mt-3 text-muted" style={{ fontSize: '0.85rem' }}>
              <i className="fa-solid fa-circle-info me-2 text-success"></i>
              Toggle the datasets above to switch between Iron (mg) and Protein (g) weekly analytics.
            </div>
          </Card>
          
          {/* Meal Slots Section */}
          <div className="mt-4">
            <MealSlots slots={meals} onLogMeal={handleLogMeal} />
          </div>
        </div>
        
        {/* Right side widgets (Today's tip, Recipes Carousel) */}
        <div className="col-12 col-lg-4">
          <TipCard />
          <div className="mt-4">
            <RecipeCarousel />
          </div>
        </div>
      </div>
      
    </div>
  );
}

// Render Dashboard
const root = ReactDOM.createRoot(document.getElementById('dashboard-root'));
root.render(<Dashboard />);

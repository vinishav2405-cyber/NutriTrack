// AI Nutritionist Chat - Phase 13

const SUGGESTED_PROMPTS = [
  "What should I eat to increase my iron levels?",
  "Suggest a budget-friendly millet meal plan for this week.",
  "Which Tamil Nadu dishes are highest in protein?",
  "How can I improve my family's nutrition using PDS ration items?",
  "What local greens are good for iron absorption?",
];

const BOT_RESPONSES = {
  default: "I'm your regional AI Nutritionist. Based on Tamil Nadu's food culture, I recommend incorporating more millets like Kambu, Varagu, and Keppai into your daily diet. They are iron-rich, affordable, and widely available through the PDS system.",
  iron: "To boost iron levels, focus on: 🩸 Murungai Keerai (drumstick leaves), 🌾 Kambu (pearl millet), 🫘 Kondakadalai (black chickpea), and 🥬 Palak (spinach). Pair them with Vitamin C sources like tomatoes or amla to enhance absorption. Avoid tea/coffee immediately after iron-rich meals.",
  protein: "High-protein Tamil Nadu foods include: 💪 Egg (country breed), 🐟 Meen (fish – especially Vanjaram/Seer fish), 🫘 Kadalai Paruppu (Bengal gram), and 🥛 Paal (cow milk). Aim for 0.8–1g protein per kg of body weight daily.",
  budget: "Budget-friendly nutrition tips for Tamil Nadu: ₹ Buy millets from PDS ration shops (Kambu, Varagu available cheaply). ₹ Seasonal local vegetables are 3-4x cheaper than exotic ones. ₹ Dry legumes like Toor Dal and Urad Dal provide 3-4 servings per 100g at very low cost.",
  millet: "Millets in Tamil Nadu: 🌾 Kambu (Pearl Millet) – highest iron content, 🌾 Varagu (Kodo Millet) – good for diabetes, 🌾 Keppai/Ragi (Finger Millet) – excellent calcium source, 🌾 Samai (Little Millet) – light and digestible. All are available via PDS or local markets at affordable prices.",
  greens: "Iron-rich local greens: 🌿 Murungai Keerai (drumstick) – 7mg iron/100g, 🌿 Araikeerai (amaranth) – 4mg iron/100g, 🌿 Ponnanganni Keerai – traditionally used to improve haemoglobin, 🌿 Vallarai Keerai (Brahmi) – iron + cognitive benefits. Try to include at least one green daily.",
};

function getResponse(message) {
  const lc = message.toLowerCase();
  if (lc.includes('iron') || lc.includes('haemoglobin') || lc.includes('anaemia')) return BOT_RESPONSES.iron;
  if (lc.includes('protein')) return BOT_RESPONSES.protein;
  if (lc.includes('budget') || lc.includes('cheap') || lc.includes('ration') || lc.includes('pds')) return BOT_RESPONSES.budget;
  if (lc.includes('millet') || lc.includes('kambu') || lc.includes('varagu') || lc.includes('keppai')) return BOT_RESPONSES.millet;
  if (lc.includes('green') || lc.includes('keerai') || lc.includes('spinach') || lc.includes('murungai')) return BOT_RESPONSES.greens;
  return BOT_RESPONSES.default;
}

function ChatMessage({ msg }) {
  const isBot = msg.role === 'bot';
  return (
    <div className={`d-flex gap-3 mb-3 ${isBot ? '' : 'flex-row-reverse'}`}>
      {/* Avatar */}
      <div className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
        style={{
          width: 36, height: 36,
          background: isBot ? 'var(--color-sidebar-bg)' : 'var(--color-accent-blue)',
          color: isBot ? 'var(--color-accent-gold)' : '#fff',
          fontSize: '0.9rem',
        }}>
        <i className={`fa-solid ${isBot ? 'fa-robot' : 'fa-user'}`}></i>
      </div>
      {/* Bubble */}
      <div className="px-3 py-2 rounded-3" style={{
        maxWidth: '75%',
        background: isBot ? 'var(--color-bg-card)' : 'var(--color-sidebar-bg)',
        color: isBot ? 'var(--color-text-primary)' : '#fff',
        fontSize: '0.9rem',
        lineHeight: 1.6,
        borderRadius: isBot ? '4px 12px 12px 12px' : '12px 4px 12px 12px',
      }}>
        {msg.text}
      </div>
    </div>
  );
}

function AIChatPage() {
  const [messages, setMessages] = React.useState([
    {
      id: 0, role: 'bot',
      text: '🌿 வணக்கம்! I am your NutriTrack AI Nutritionist, trained on Tamil Nadu regional food knowledge. How can I help you eat better today?',
    },
  ]);
  const [input, setInput] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const bottomRef = React.useRef(null);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(text);
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: response }]);
    }, 900 + Math.random() * 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
  };

  return (
    <div className="container-fluid p-0 d-flex flex-column" style={{ height: 'calc(100vh - 80px)', maxHeight: 800 }}>
      <div className="mb-3">
        <h1 className="fw-bold text-dark mb-1">AI Nutritionist</h1>
        <p className="text-secondary mb-0">Powered by regional Tamil Nadu nutrition knowledge.</p>
      </div>

      {/* Suggested Prompts */}
      <div className="d-flex flex-wrap gap-2 mb-3">
        {SUGGESTED_PROMPTS.map((p, i) => (
          <button key={i}
            className="btn btn-sm rounded-pill border fw-semibold"
            style={{ fontSize: '0.78rem', background: 'var(--color-bg-card)', color: 'var(--color-text-secondary)', borderColor: 'rgba(107,130,104,0.25)', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-sidebar-bg)'; e.currentTarget.style.color = 'var(--color-accent-gold)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-bg-card)'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
            onClick={() => sendMessage(p)}>
            {p}
          </button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="card-banana flex-grow-1 d-flex flex-column p-3"
        style={{ overflowY: 'auto', minHeight: 0 }}>
        <div className="flex-grow-1" style={{ overflowY: 'auto' }}>
          {messages.map(msg => <ChatMessage key={msg.id} msg={msg} />)}
          {isTyping && (
            <div className="d-flex gap-3 mb-3">
              <div className="rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: 36, height: 36, background: 'var(--color-sidebar-bg)', color: 'var(--color-accent-gold)', fontSize: '0.9rem' }}>
                <i className="fa-solid fa-robot"></i>
              </div>
              <div className="px-3 py-2 rounded-3 d-flex align-items-center gap-2"
                style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                <span>Thinking</span>
                <div className="d-flex gap-1">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="rounded-circle"
                      style={{
                        width: 7, height: 7, background: 'var(--color-text-tertiary)',
                        animation: `bounce 1.2s ${i * 0.2}s infinite ease-in-out alternate`,
                      }}></div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef}></div>
        </div>
      </div>

      {/* Input Bar */}
      <div className="mt-3 d-flex gap-2 align-items-end">
        <div className="flex-grow-1 position-relative">
          <textarea
            id="chat-input"
            className="form-control border-0 pe-5"
            rows={1}
            placeholder="Ask about nutrition, recipes, budget tips..."
            style={{ background: 'var(--color-bg-card)', resize: 'none', boxShadow: 'none', borderRadius: 12, fontSize: '0.9rem' }}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Chat input"
          />
        </div>
        <button
          className="btn fw-bold rounded-circle d-flex align-items-center justify-content-center"
          style={{ width: 44, height: 44, background: 'var(--color-sidebar-bg)', color: 'var(--color-accent-gold)', border: 'none', flexShrink: 0 }}
          onClick={() => sendMessage(input)}
          aria-label="Send message"
          disabled={!input.trim() || isTyping}>
          <i className="fa-solid fa-paper-plane"></i>
        </button>
      </div>

      <style>{`
        @keyframes bounce {
          from { transform: translateY(0); opacity: 0.6; }
          to { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

const chatRoot = ReactDOM.createRoot(document.getElementById('chat-root'));
chatRoot.render(<AIChatPage />);

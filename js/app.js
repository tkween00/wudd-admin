/* ========== ود - منصة الزواج الإسلامي المتكاملة ========== */
/* ========== APP DATA & STATE ========== */

const AppState = {
  user: null,
  page: 'home',
  compassAnswers: {},
  priorities: [],
  results: [],
  messages: [],
  notifications: [],
  subscription: { tier: 'free', messagesToday: 0, searchesToday: 0, maxMessages: 5, maxSearches: 10, lastReset: '' },
  notificationPrefs: { email: true, whatsapp: false, push: true, newMatch: true, newMessage: true, proposalUpdate: true, promos: false },
  interests: [],
  // ===== الميزات الجديدة من كود أواصر الخير =====
  deposit: { amount: 0, paid: false, paymentDate: null, refundDate: null, refunded: false },
  warnings: [],
  appeals: [],
  marriageFlexibility: 'متوازن',
  chatExpiryDays: 14,
  guardianMessages: [],
  blocked: false,
  reports: [],
  admin: { activeTab: 'overview' },
  flaggedMessages: [],
  admins: [],
  // ===== إعدادات متقدمة =====
  settings: {
    siteName: 'ود',
    siteDescription: 'منصة الزواج الإسلامي المتكاملة',
    maintenanceMode: false,
    registrationOpen: true,
    chatEnabled: true,
    compassEnabled: true,
    depositsEnabled: true,
    defaultChatDays: 14,
    maxProfileImages: 5,
    requireGuardian: false,
    autoApproveWarnings: false
  },
  activityLog: [],
  adminNotifications: [],
  supportTickets: [],
  verificationDocs: [],
  subscriptionPlans: [
    { id: 'free', name: 'مجاني', price: 0, period: 'شهري', features: ['5 رسائل يومياً', '10 عمليات بحث', 'بوصلة التوافق'], popular: false, active: true },
    { id: 'gold', name: 'ذهبي', price: 49, period: 'شهري', features: ['رسائل غير محدودة', 'بحث متقدم', 'بوصلة التوافق', 'أولوية في الظهور', 'دعم فني'], popular: true, active: true },
    { id: 'platinum', name: 'بلاتيني', price: 99, period: 'شهري', features: ['جميع ميزات الذهبي', 'مدير زواج شخصي', 'تقييم توافق متقدم', 'تقرير شخصية', 'ضمان زواج'], popular: false, active: true }
  ],
  paymentTransactions: [],
  contentReviews: [],
  interactions: [],
  searchPrefs: {
    minAge: '',
    maxAge: '',
    maxDistance: '',
    preferredEducation: '',
    smokingPreference: '',
    maritalStatusPreference: '',
    countryPreference: ''
  },
  chatSessions: []
};

function loadState() {
  try {
    const saved = localStorage.getItem('wudd_state');
    if (saved) Object.assign(AppState, JSON.parse(saved));
  } catch(e) {}
}
function saveState() {
  try { localStorage.setItem('wudd_state', JSON.stringify(AppState)); } catch(e) {}
}

function getLogoSVG(size) {
  const s = size || 44;
  return `<svg viewBox="0 0 44 44" width="${s}" height="${s}">
    <defs><linearGradient id="lg${Date.now()}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F75C8E"/><stop offset="100%" stop-color="#D6336C"/>
    </linearGradient></defs>
    <circle cx="22" cy="22" r="21" fill="url(#lg${Date.now()})" stroke="#8B67D9" stroke-width="2"/>
    <circle cx="22" cy="22" r="16" fill="none" stroke="#8B67D9" stroke-width="0.7" opacity="0.35"/>
    <text x="22" y="29" text-anchor="middle" fill="#8B67D9" font-size="23" font-family="'Traditional Arabic','Scheherazade New','Amiri',serif" font-weight="bold">و</text>
  </svg>`;
}

function getUser() { return AppState.user; }
function setUser(u) { AppState.user = u; if (u) AppState.user.isLoggedIn = true; saveState(); }
function isLoggedIn() { return AppState.user && AppState.user.isLoggedIn; }
function isAdmin() {
  if (!isLoggedIn()) return false;
  if (AppState.user.role === 'super_admin') return true;
  if (AppState.user.role === 'admin') {
    // Check if admin record exists and is active
    const adminRecord = (AppState.admins || []).find(a => a.phone === AppState.user.phone);
    return adminRecord && adminRecord.isActive !== false;
  }
  return false;
}
function isSuperAdmin() { return isLoggedIn() && AppState.user.role === 'super_admin'; }

// Admin: list of mock managed users for admin panel
const adminUsers = [
  { id: 1, name: 'أحمد السلمي', email: 'ahmed@test.com', gender: 'male', tier: 'gold', verified: 'gold', status: 'نشط', joined: '2026-01-15', messages: 23, searches: 45, warnings: 0 },
  { id: 2, name: 'محمد القحطاني', email: 'mohammed@test.com', gender: 'male', tier: 'free', verified: 'silver', status: 'نشط', joined: '2026-02-20', messages: 5, searches: 12, warnings: 1 },
  { id: 3, name: 'فاطمة الزهراني', email: 'fatima@test.com', gender: 'female', tier: 'platinum', verified: 'platinum', status: 'نشط', joined: '2026-01-05', messages: 67, searches: 120, warnings: 0 },
  { id: 4, name: 'سارة العتيبي', email: 'sara@test.com', gender: 'female', tier: 'gold', verified: 'gold', status: 'نشط', joined: '2026-03-10', messages: 12, searches: 34, warnings: 0 },
  { id: 5, name: 'خالد الدوسري', email: 'khalid@test.com', gender: 'male', tier: 'free', verified: 'silver', status: 'محظور', joined: '2026-01-28', messages: 3, searches: 8, warnings: 3 },
  { id: 6, name: 'نورة الحربي', email: 'noura@test.com', gender: 'female', tier: 'gold', verified: 'gold', status: 'نشط', joined: '2026-02-14', messages: 34, searches: 67, warnings: 0 },
  { id: 7, name: 'عمر الشمري', email: 'omar@test.com', gender: 'male', tier: 'free', verified: 'silver', status: 'نشط', joined: '2026-04-01', messages: 1, searches: 4, warnings: 0 },
  { id: 8, name: 'هند الغامدي', email: 'hind@test.com', gender: 'female', tier: 'platinum', verified: 'platinum', status: 'نشط', joined: '2026-01-12', messages: 89, searches: 156, warnings: 1 },
  { id: 9, name: 'عبدالله المطيري', email: 'abdullah@test.com', gender: 'male', tier: 'gold', verified: 'gold', status: 'نشط', joined: '2026-02-28', messages: 15, searches: 29, warnings: 0 },
  { id: 10, name: 'مريم القرشي', email: 'maryam@test.com', gender: 'female', tier: 'free', verified: 'silver', status: 'معلق', joined: '2026-03-22', messages: 0, searches: 2, warnings: 2 },
  { id: 11, name: 'يوسف الزهراني', email: 'yousef@test.com', gender: 'male', tier: 'gold', verified: 'gold', status: 'نشط', joined: '2026-01-30', messages: 28, searches: 55, warnings: 0 },
  { id: 12, name: 'لينا الشهري', email: 'lina@test.com', gender: 'female', tier: 'free', verified: 'silver', status: 'نشط', joined: '2026-04-10', messages: 8, searches: 16, warnings: 0 },
];

loadState();

/* ========== ROUTER ========== */

function navigate(page) {
  window.location.hash = page;
}

function getPageFromHash() {
  return window.location.hash.replace('#', '') || 'home';
}

function toggleMobileMenu() {
  const links = document.getElementById('navLinks');
  const actions = document.querySelector('.nav-actions');
  links.classList.toggle('open');
  if (actions) actions.classList.toggle('open');
}

window.addEventListener('hashchange', renderPage);
window.addEventListener('DOMContentLoaded', renderPage);

/* ========== TOAST ========== */
function showToast(msg, type) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div'); t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.background = type === 'error' ? '#C62828' : type === 'gold' ? 'var(--gold)' : 'var(--primary)';
  t.classList.add('show');
  clearTimeout(t._hide);
  t._hide = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ========== MODAL ========== */
function showModal(html) {
  let overlay = document.querySelector('.modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div'); overlay.className = 'modal-overlay';
    overlay.onclick = (e) => { if (e.target === overlay) hideModal(); };
    document.body.appendChild(overlay);
  }
  overlay.innerHTML = `<div class="modal">${html}</div>`;
  overlay.classList.add('show');
}
function hideModal() {
  const overlay = document.querySelector('.modal-overlay');
  if (overlay) overlay.classList.remove('show');
}

/* ========== PAGES ========== */

function renderPage() {
  const page = getPageFromHash();
  AppState.page = page;
  const container = document.getElementById('appContent');
  if (!container) return;

  // update nav active
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  // update nav buttons based on login
  updateNavAuth();

  let html = '';
  switch(page) {
    case 'home': html = renderHome(); break;
    case 'register': html = renderRegister(); break;
    case 'login': html = renderLogin(); break;
    case 'compass': html = renderCompass(); break;
    case 'priorities': html = renderPriorities(); break;
    case 'dashboard': html = renderDashboard(); break;
    case 'search': html = renderSearch(); break;
    case 'profile': html = renderProfile(); break;
    case 'proposal': html = renderProposal(); break;
    case 'academy': html = renderAcademy(); break;
    case 'mentorship': html = renderMentorship(); break;
    case 'subscription': html = renderSubscription(); break;
    case 'notifications': html = renderNotificationSettings(); break;
    case 'messages': html = renderMessages(); break;
    case 'deposit': html = renderDeposit(); break;
    case 'warnings': html = renderWarnings(); break;
    case 'guardian': html = renderGuardianRoom(); break;
    case 'flexibility': html = renderMarriageFlexibility(); break;
  case 'reports': html = renderReports(); break;
  case 'admin': html = renderAdmin(); break;
  case 'support': html = renderUserSupport(); break;
  case 'searchprefs': html = renderSearchPrefs(); break;
  default: html = renderHome();
  }
  container.innerHTML = `<div class="page-enter">${html}</div>`;
  afterRender(page);
}

function updateNavAuth() {
  const reg = document.getElementById('navRegister');
  const login = document.getElementById('navLogin');
  const adminLink = document.getElementById('navAdmin');
  if (!reg || !login) return;
  if (isLoggedIn()) {
    reg.textContent = AppState.user.name || 'حسابي';
    reg.onclick = () => navigate('dashboard');
    login.textContent = 'خروج';
    login.onclick = () => { setUser(null); navigate('home'); showToast('تم تسجيل الخروج'); };
    login.className = 'btn btn-outline btn-sm';
    if (adminLink) adminLink.style.display = isAdmin() ? '' : 'none';
  } else {
    reg.textContent = 'تسجيل';
    reg.onclick = () => navigate('register');
    login.textContent = 'دخول';
    login.onclick = () => navigate('login');
    login.className = 'btn btn-primary btn-sm';
    if (adminLink) adminLink.style.display = 'none';
  }
}

function afterRender(page) {
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Close mobile menu
  document.getElementById('navLinks')?.classList.remove('open');
  // Init page specific logic
  if (page === 'compass') initCompass();
  if (page === 'priorities') initPriorities();
  if (page === 'search') initSearch();
  if (page === 'register') initRegister();
  if (page === 'login') initLoginForm();
  if (page === 'flexibility') { /* no init needed */ }
  if (page === 'warnings') { /* no init needed */ }
  if (page === 'guardian') { /* no init needed */ }
  if (page === 'deposit') { /* no init needed */ }
  if (page === 'reports') { /* no init needed */ }
}

/* ========== HOME PAGE ========== */
function renderHome() {
  return `
  <section class="hero">
    <div class="hero-content fade-in">
      <div class="hero-icon">${getLogoSVG(72)}</div>
      <h1>و<span style="color:var(--gold)">د</span><br>منصة الزواج الإسلامي المتكاملة</h1>
      <p>رحلة كاملة من البحث عن شريك الحياة إلى بناء الأسرة المستقرة،<br>بإشراف شرعي وتقنية ذكية وأدوات غير مسبوقة</p>
      <div class="hero-badges">
        <span class="hero-badge">✓ بوصلة التوافق الذكية</span>
        <span class="hero-badge">✓ غرفة الإيجاب الإلكترونية</span>
        <span class="hero-badge">✓ الوسيط الذكي</span>
        <span class="hero-badge">✓ أكاديمية الزواج</span>
        <span class="hero-badge">✓ التوثيق الهرمي</span>
        <span class="hero-badge">✓ الضمان العادل</span>
        <span class="hero-badge">✓ غرفة ولي الأمر</span>
        <span class="hero-badge">✓ الإنذارات والاستئناف</span>
        <span class="hero-badge">✓ مستويات المرونة</span>
        <span class="hero-badge">✓ نظام الإبلاغ</span>
      </div>
      <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-gold btn-lg" onclick="navigate('register')">ابدأ رحلتك الآن</button>
        <button class="btn btn-outline btn-lg" style="border-color:white;color:white" onclick="navigate('compass')">جرب بوصلة التوافق</button>
      </div>
    </div>
  </section>

  <section class="section-alt section journey">
    <h2 class="section-title">رحلة الزواج المتكاملة</h2>
    <p class="section-subtitle">من أول يوم في البحث إلى بناء أسرة مستقرة - كل خطوة مدعومة بأدوات ذكية</p>
    <div class="journey-grid stagger">
      <div class="journey-card">
        <div class="step-num">1</div>
        <div class="icon">🧬</div>
        <h3>بوصلة التوافق</h3>
        <p>اختبار نفسي عميق يحلل شخصيتك وقيمك ويعطي نسبة توافق دقيقة</p>
      </div>
      <div class="journey-card">
        <div class="step-num">2</div>
        <div class="icon">📊</div>
        <h3>لوحة الأولويات</h3>
        <p>حدد وزن كل معيار في شريك حياتك برسوم بيانية تفاعلية</p>
      </div>
      <div class="journey-card">
        <div class="step-num">3</div>
        <div class="icon">📚</div>
        <h3>أكاديمية الزواج</h3>
        <p>دورات إلزامية في الاستعداد للزواج والمهارات الأسرية</p>
      </div>
      <div class="journey-card">
        <div class="step-num">4</div>
        <div class="icon">🔍</div>
        <h3>البحث الذكي</h3>
        <p>خوارزميات توافق متقدمة وباحث آلي يرشح لك يومياً الأفضل</p>
      </div>
      <div class="journey-card">
        <div class="step-num">5</div>
        <div class="icon">👤</div>
        <h3>الوسيط الذكي</h3>
        <p>نظام هجين: ذكاء اصطناعي + وسيط بشري يدير الحوار وفق الضوابط</p>
      </div>
      <div class="journey-card">
        <div class="step-num">6</div>
        <div class="icon">💍</div>
        <h3>غرفة الإيجاب</h3>
        <p>غرفة افتراضية للإيجاب والقبول بحضور ولي الأمر والمأذون</p>
      </div>
      <div class="journey-card">
        <div class="step-num">7</div>
        <div class="icon">🤝</div>
        <h3>الإرشاد التكافلي</h3>
        <p>نظام إرشاد من أعضاء سبق وتزوجوا عبر المنصة</p>
      </div>
      <div class="journey-card">
        <div class="step-num">8</div>
        <div class="icon">📈</div>
        <h3>مؤشر الاستقرار</h3>
        <p>AI يتنبأ باحتمالية نجاح الزواج ومتابعة دورية بعد الزواج</p>
      </div>
    </div>
  </section>

  <section class="section features">
    <h2 class="section-title">ميزات ود الحصرية</h2>
    <p class="section-subtitle">أدوات غير مسبوقة في أي منصة زواج إسلامية أخرى</p>
    <div class="features-grid stagger">
      <div class="feature-card">
        <div class="icon">🧬</div>
        <h3>بوصلة التوافق العميقة</h3>
        <p>تحليل نفسي شرعي في 6 أبعاد: الدين، العاطفة، المرونة، المال، الاجتماع، الطموح</p>
        <span class="badge">جديد كلياً</span>
      </div>
      <div class="feature-card">
        <div class="icon">👤</div>
        <h3>الوسيط الذكي الهجين</h3>
        <p>ذكاء اصطناعي يدير الحوار + وسيط بشري معتمد يتدخل عند الحاجة، مع الالتزام بالضوابط الشرعية</p>
        <span class="badge">جديد كلياً</span>
      </div>
      <div class="feature-card">
        <div class="icon">💍</div>
        <h3>غرفة الإيجاب الإلكترونية</h3>
        <p>عقد زواج عن بعد بحضور الطرفين وأولياء الأمور والمأذون، مع التوثيق القانوني</p>
        <span class="badge">جديد كلياً</span>
      </div>
      <div class="feature-card">
        <div class="icon">📊</div>
        <h3>مؤشر الاستقرار المتوقع</h3>
        <p>AI يتنبأ بنجاح الزواج بناءً على تحليلات عميقة للتوافق في جميع المجالات</p>
        <span class="badge">جديد كلياً</span>
      </div>
      <div class="feature-card">
        <div class="icon">📚</div>
        <h3>أكاديمية الحياة الزوجية</h3>
        <p>منهج تعليمي متكامل: الاستعداد للزواج، المهارات الزوجية، بناء الأسرة</p>
        <span class="badge">جديد كلياً</span>
      </div>
      <div class="feature-card">
        <div class="icon">🔐</div>
        <h3>التوثيق الهرمي للهوية</h3>
        <p>3 مستويات: فضي (هوية) → ذهبي (فيديو) → بلاتيني (توصية عائلية)</p>
        <span class="badge">جديد كلياً</span>
      </div>
      <div class="feature-card">
        <div class="icon">🏠</div>
        <h3>نظام العائلات</h3>
        <p>حساب عائلي بإشراف ولي الأمر، مع إدارة حسابات الأبناء - مستوحى من أواصر ومطور</p>
        <span class="badge">مطور</span>
      </div>
      <div class="feature-card">
        <div class="icon">🕌</div>
        <h3>التكامل الشرعي</h3>
        <p>ربط مباشر مع مأذونين معتمدين وجهات شرعية لتوثيق العقود - مستوحى من العفاف</p>
        <span class="badge">مطور</span>
      </div>
    </div>
  </section>

  <section class="section-alt section" style="border-radius:var(--radius);margin:0 auto 40px;max-width:1100px">
    <h2 class="section-title">لماذا ود؟</h2>
    <p class="section-subtitle">مقارنة سريعة مع المنصات الحالية</p>
    <div class="table-container">
      <table>
        <tr>
          <th>الميزة</th>
          <th>ود</th>
          <th>أواصر</th>
          <th>مودة</th>
          <th>العفاف</th>
        </tr>
        <tr>
          <td>🧬 بوصلة التوافق</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td>
        </tr>
        <tr>
          <td>👤 الوسيط الذكي</td><td>✅</td><td>❌</td><td>❌</td><td>جزئي</td>
        </tr>
        <tr>
          <td>💍 غرفة الإيجاب</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td>
        </tr>
        <tr>
          <td>📊 مؤشر الاستقرار</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td>
        </tr>
        <tr>
          <td>📚 أكاديمية الزواج</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td>
        </tr>
        <tr>
          <td>🏠 نظام العائلات</td><td>✅</td><td>✅</td><td>❌</td><td>❌</td>
        </tr>
        <tr>
          <td>🔐 التوثيق الهرمي</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td>
        </tr>
        <tr>
          <td>🤝 الإرشاد التكافلي</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td>
        </tr>
        <tr>
          <td>📱 رحلة متكاملة قبل-أثناء-بعد</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td>
        </tr>
      </table>
    </div>
  </section>

  <footer class="footer" itemscope itemtype="https://schema.org/WPFooter">
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:24px;text-align:right;margin-bottom:16px">
      <div>
        <h4 style="color:var(--primary);margin-bottom:8px;font-size:14px">🕌 منصة ود</h4>
        <ul style="list-style:none;padding:0;font-size:12px;line-height:2">
          <li><a href="#home" data-page="home" style="color:var(--brown);text-decoration:none">الرئيسية</a></li>
          <li><a href="#compass" data-page="compass" style="color:var(--brown);text-decoration:none">بوصلة التوافق</a></li>
          <li><a href="#subscription" data-page="subscription" style="color:var(--brown);text-decoration:none">الباقات</a></li>
          <li><a href="#search" data-page="search" style="color:var(--brown);text-decoration:none">البحث عن شريك</a></li>
        </ul>
      </div>
      <div>
        <h4 style="color:var(--primary);margin-bottom:8px;font-size:14px">📜 المميزات</h4>
        <ul style="list-style:none;padding:0;font-size:12px;line-height:2">
          <li>🧬 بوصلة التوافق بالذكاء الاصطناعي</li>
          <li>🤝 الوسيط الذكي للمحادثات</li>
          <li>🛡️ نظام الضمان المالي</li>
          <li>⚡ باقات مرنة</li>
        </ul>
      </div>
      <div>
        <h4 style="color:var(--primary);margin-bottom:8px;font-size:14px">📞 التواصل</h4>
        <ul style="list-style:none;padding:0;font-size:12px;line-height:2">
          <li><a href="#support" data-page="support" style="color:var(--brown);text-decoration:none">الدعم الفني</a></li>
          <li><a href="#reports" data-page="reports" style="color:var(--brown);text-decoration:none">الإبلاغ عن مخالفة</a></li>
        </ul>
      </div>
    </div>
    <div style="border-top:1px solid rgba(0,0,0,0.08);padding-top:16px;text-align:center">
      <p>ود - منصة الزواج الإسلامي المتكاملة | ﷽ {وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً}</p>
      <p style="margin-top:8px;opacity:0.6;font-size:12px">النموذج الأولي © 2026 منصة ود – جميع الحقوق محفوظة</p>
    </div>
  </footer>`;
}

/* ========== REGISTER PAGE ========== */
function renderRegister() {
  if (isLoggedIn()) {
    return `<div class="section"><div class="empty-state"><div class="icon">👋</div><h3>أنت مسجل بالفعل</h3><p>مرحباً بعودتك يا ${AppState.user.name}</p><button class="btn btn-primary" onclick="navigate('dashboard')">اذهب للوحة التحكم</button></div></div>`;
  }
  return `
  <div class="section">
    <div class="auth-container fade-in">
      <h2>انضم إلى ود</h2>
      <p class="subtitle">ابدأ رحلة البحث عن شريك الحياة بطريقة إسلامية ذكية</p>

      <div class="auth-tabs" id="registerTabs">
        <div class="auth-tab active" data-type="individual" onclick="switchRegisterTab('individual')">فرد</div>
        <div class="auth-tab" data-type="family" onclick="switchRegisterTab('family')">عائلة</div>
      </div>

      <form id="registerForm" onsubmit="handleRegister(event)">
        <input type="hidden" name="type" id="registerType" value="individual">

        <div id="individualFields">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">الاسم الكامل</label>
              <input class="form-input" name="name" required placeholder="أدخل اسمك الكامل">
            </div>
            <div class="form-group">
              <label class="form-label">العمر</label>
              <input class="form-input" name="age" type="number" min="18" max="80" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">الجنس</label>
              <select class="form-select" name="gender" required onchange="document.getElementById('hijabField').style.display=this.value==='female'?'':'none'">
                <option value="">اختر</option>
                <option value="male">ذكر</option>
                <option value="female">أنثى</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">الحالة الاجتماعية</label>
              <select class="form-select" name="maritalStatus">
                <option value="single">أعزب/عزباء</option>
                <option value="married">متزوج/متزوجة</option>
                <option value="divorced">مطلق/مطلقة</option>
                <option value="widowed">أرمل/أرملة</option>
              </select>
            </div>
          </div>
        </div>

        <div id="familyFields" style="display:none">
          <div class="form-group">
            <label class="form-label">اسم العائلة</label>
            <input class="form-input" name="familyName" placeholder="اسم العائلة">
          </div>
          <div class="form-group">
            <label class="form-label">اسم ولي الأمر (المشرف)</label>
            <input class="form-input" name="guardianName" placeholder="الاسم الكامل لولي الأمر">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">عدد الأبناء المسجلين</label>
              <input class="form-input" name="childrenCount" type="number" min="1" max="20" value="1">
            </div>
            <div class="form-group">
              <label class="form-label">صلته بالعائلة</label>
              <select class="form-select" name="guardianRelation">
                <option value="father">والد</option>
                <option value="mother">والدة</option>
                <option value="brother">أخ</option>
                <option value="other">وصي</option>
              </select>
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">البريد الإلكتروني</label>
            <input class="form-input" name="email" type="email" required placeholder="example@email.com">
          </div>
          <div class="form-group">
            <label class="form-label">رقم الجوال</label>
            <input class="form-input" name="phone" type="tel" placeholder="05xxxxxxxx">
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">الدولة</label>
            <select class="form-select" name="country">
              <option value="SA">السعودية</option>
              <option value="AE">الإمارات</option>
              <option value="QA">قطر</option>
              <option value="KW">الكويت</option>
              <option value="BH">البحرين</option>
              <option value="OM">عُمان</option>
              <option value="EG">مصر</option>
              <option value="JO">الأردن</option>
              <option value="IQ">العراق</option>
              <option value="SY">سوريا</option>
              <option value="PS">فلسطين</option>
              <option value="LB">لبنان</option>
              <option value="MA">المغرب</option>
              <option value="DZ">الجزائر</option>
              <option value="TN">تونس</option>
              <option value="LY">ليبيا</option>
              <option value="SD">السودان</option>
              <option value="YE">اليمن</option>
              <option value="Other">أخرى</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">المدينة</label>
            <input class="form-input" name="city" placeholder="المدينة">
          </div>
        </div>

        <div style="margin-top:16px">
          <div style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:10px 0;border-top:1px solid var(--cream);border-bottom:1px solid var(--cream)" onclick="toggleExtFields()">
            <span style="font-size:14px;font-weight:600;color:var(--primary);flex:1">📋 تفاصيل إضافية (اختياري)</span>
            <span id="extFieldsToggle" style="font-size:18px;color:var(--primary);transition:transform 0.3s">▼</span>
          </div>
          <div id="extFields" style="display:none;padding-top:12px">
            <div class="form-group">
              <label class="form-label">المؤهل التعليمي</label>
              <select class="form-select" name="education">
                <option value="">اختر</option>
                <option value="ثانوي">ثانوي</option>
                <option value="دبلوم">دبلوم</option>
                <option value="بكالوريوس">بكالوريوس</option>
                <option value="ماجستير">ماجستير</option>
                <option value="دكتوراه">دكتوراه</option>
              </select>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">المهنة</label>
                <input class="form-input" name="job" placeholder="مثال: مهندس">
              </div>
              <div class="form-group">
                <label class="form-label">الطول (سم)</label>
                <input class="form-input" name="height" type="number" min="100" max="250" placeholder="170">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">التدخين</label>
                <select class="form-select" name="smoking">
                  <option value="">اختر</option>
                  <option value="لا">لا أدخن</option>
                  <option value="نادراً">نادراً</option>
                  <option value="أحياناً">أحياناً</option>
                  <option value="مدخن">مدخن</option>
                  <option value="أقلعت">أقلعت</option>
                </select>
              </div>
              <div class="form-group" id="hijabField">
                <label class="form-label">الحجاب</label>
                <select class="form-select" name="hijab">
                  <option value="">اختر</option>
                  <option value="ملتزمة">ملتزمة بالحجاب</option>
                  <option value="نقاب">نقاب</option>
                  <option value="غير ملتزمة">غير ملتزمة</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">الالتزام بالصلاة</label>
              <select class="form-select" name="prayer">
                <option value="">اختر</option>
                <option value="دائماً">أصلي الفروض الخمسة جميعها</option>
                <option value="أغلبها">أغلب الأوقات</option>
                <option value="بعضها">أحياناً</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">السيرة الذاتية / عن نفسي</label>
              <textarea class="form-textarea" name="bio" rows="3" placeholder="اكتب نبذة عن نفسك، صفاتك، ما تبحث عنه في شريك الحياة..."></textarea>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">مستوى التوثيق المطلوب</label>
          <select class="form-select" name="verificationTier" id="verificationTier">
            <option value="silver">فضي - توثيق بالهوية (مجاني)</option>
            <option value="gold" selected>ذهبي - توثيق بمقابلة فيديو (مميز)</option>
            <option value="platinum">بلاتيني - توثيق بتوصية عائلية (VIP)</option>
          </select>
          <p class="form-hint">✧ فضي: توثيق بالهوية الوطنية | ✦ ذهبي: + مقابلة فيديو | ✦ بلاتيني: + توصية من عائلة موثقة</p>
        </div>

        <div class="form-group">
          <label class="form-label">كلمة المرور</label>
          <input class="form-input" name="password" type="password" required minlength="6">
        </div>

        <div class="form-checkbox" style="margin-bottom:20px">
          <input type="checkbox" id="agreeTerms" required>
          <label for="agreeTerms">أوافق على الشروط والأحكام وسياسة الخصوصية</label>
        </div>

        <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center">
          إنشاء الحساب
        </button>
        <p style="text-align:center;margin-top:16px;font-size:13px;color:var(--brown);opacity:0.7">
          لديك حساب؟ <a href="#login" style="color:var(--primary);font-weight:600">تسجيل دخول</a>
        </p>
      </form>
    </div>
  </div>`;
}

function switchRegisterTab(type) {
  document.querySelectorAll('#registerTabs .auth-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.type === type);
  });
  document.getElementById('registerType').value = type;
  document.getElementById('individualFields').style.display = type === 'individual' ? 'block' : 'none';
  document.getElementById('familyFields').style.display = type === 'family' ? 'block' : 'none';
}

function initRegister() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('type') === 'family') {
    switchRegisterTab('family');
  }
}

function toggleExtFields() {
  const el = document.getElementById('extFields');
  const toggle = document.getElementById('extFieldsToggle');
  if (!el) return;
  const open = el.style.display !== 'block';
  el.style.display = open ? 'block' : 'none';
  if (toggle) toggle.style.transform = open ? 'rotate(180deg)' : '';
}

function handleRegister(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  const user = {
    name: data.get('name') || data.get('familyName') || 'مستخدم',
    email: data.get('email'),
    phone: data.get('phone'),
    country: data.get('country'),
    city: data.get('city'),
    type: data.get('type'),
    gender: data.get('gender'),
    age: data.get('age'),
    maritalStatus: data.get('maritalStatus') || 'single',
    verificationTier: data.get('verificationTier'),
    // Extended profile fields
    education: data.get('education') || '',
    job: data.get('job') || '',
    height: data.get('height') || '',
    smoking: data.get('smoking') || '',
    hijab: data.get('hijab') || '',
    prayer: data.get('prayer') || '',
    bio: data.get('bio') || '',
    isLoggedIn: true,
    registeredAt: new Date().toISOString(),
    journeyStage: 1,
    compassDone: false,
    prioritiesDone: false,
    academyDone: false,
    profileComplete: false
  };
  if (user.type === 'family') {
    user.familyName = data.get('familyName');
    user.guardianName = data.get('guardianName');
    user.childrenCount = data.get('childrenCount');
    user.guardianRelation = data.get('guardianRelation');
  }
  // Initialize subscription
  if (!AppState.subscription) AppState.subscription = { tier: 'free', messagesToday: 0, searchesToday: 0, maxMessages: 5, maxSearches: 10, lastReset: '' };
  if (!AppState.notificationPrefs) AppState.notificationPrefs = { email: true, whatsapp: false, push: true, newMatch: true, newMessage: true, proposalUpdate: true, promos: false };
  setUser(user);
  showToast('✓ تم إنشاء الحساب بنجاح! مرحباً بك في ود');
  setTimeout(() => navigate('dashboard'), 500);
}

/* ========== LOGIN PAGE ========== */
function renderLogin() {
  if (isLoggedIn()) {
    return `<div class="section"><div class="empty-state"><div class="icon">👋</div><h3>أنت مسجل الدخول</h3><button class="btn btn-primary" onclick="navigate('dashboard')">لوحة التحكم</button></div></div>`;
  }
  return `
  <div class="section">
    <div class="auth-container fade-in">
      <h2>تسجيل الدخول</h2>
      <p class="subtitle">مرحباً بعودتك إلى ود</p>
      <form onsubmit="handleLogin(event)">
        <div class="form-group">
          <label class="form-label">البريد الإلكتروني أو رقم الجوال</label>
          <input class="form-input" name="email" type="text" required placeholder="example@email.com أو 0555123456">
          <div class="form-hint">💡 المشرفون: سجل دخولك برقم جوالك</div>
        </div>
        <div class="form-group">
          <label class="form-label">كلمة المرور</label>
          <input class="form-input" name="password" type="password" required>
        </div>
        <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center">دخول</button>
        <p style="text-align:center;margin-top:16px;font-size:13px;color:var(--brown);opacity:0.7">
          ليس لديك حساب؟ <a href="#register" style="color:var(--primary);font-weight:600">إنشاء حساب</a>
        </p>
      </form>
    </div>
  </div>`;
}

function handleLogin(e) {
  e.preventDefault();
  if (!AppState.subscription) AppState.subscription = { tier: 'free', messagesToday: 0, searchesToday: 0, maxMessages: 5, maxSearches: 10, lastReset: '' };
  if (!AppState.notificationPrefs) AppState.notificationPrefs = { email: true, whatsapp: false, push: true, newMatch: true, newMessage: true, proposalUpdate: true, promos: false };
  const email = document.querySelector('[name="email"]').value;
  const isSuperAdmin = email === 'admin@wed.com';
  // Check if this is a sub-admin logging in with phone
  let subAdmin = null;
  if (!isSuperAdmin) {
    subAdmin = (AppState.admins || []).find(a => a.phone === email);
  }
  const isAdminUser = isSuperAdmin || !!subAdmin;
  const adminName = subAdmin ? subAdmin.name : (isSuperAdmin ? 'مدير النظام' : 'مستخدم ود');
  setUser({
    name: adminName,
    email: isSuperAdmin ? email : (subAdmin ? subAdmin.phone : email),
    phone: subAdmin ? subAdmin.phone : (email.startsWith('05') || email.startsWith('+') ? email : ''),
    isLoggedIn: true,
    role: isSuperAdmin ? 'super_admin' : (subAdmin ? 'admin' : 'user'),
    type: 'individual',
    gender: 'male',
    verificationTier: 'platinum',
    journeyStage: isAdminUser ? 6 : 2,
    compassDone: isAdminUser ? true : false,
    prioritiesDone: isAdminUser ? true : false,
    academyDone: isAdminUser ? true : false,
    profileComplete: isAdminUser ? true : false,
    registeredAt: new Date().toISOString()
  });
  showToast(isSuperAdmin ? '✓ مرحباً مدير النظام' : subAdmin ? `✓ مرحباً ${subAdmin.name}` : '✓ تم تسجيل الدخول بنجاح');
  if (isAdminUser) {
    logAdminAction('تسجيل دخول', isSuperAdmin ? 'مدير النظام' : `المشرف ${subAdmin.name}`);
    if (subAdmin) { subAdmin.lastLogin = new Date().toISOString(); saveState(); }
  }
  setTimeout(() => navigate(isAdminUser ? 'admin' : 'dashboard'), 500);
}

function initLoginForm() {}

/* ========== COMPASS ========== */
const compassQuestions = [
  { id: 'q1', dim: 'dini', cat: 'الالتزام الديني', q: 'أحرص على أداء الصلوات الخمس في وقتها', desc: 'مدى الالتزام بالفرائض الدينية' },
  { id: 'q2', dim: 'dini', cat: 'الالتزام الديني', q: 'أفضل أن يكون شريكي ملتزماً بالضوابط الشرعية في اللباس والتعامل', desc: 'أهمية الالتزام الديني في الشريك' },
  { id: 'q3', dim: 'emotional', cat: 'الاستقرار العاطفي', q: 'أستطيع التحكم في مشاعري في المواقف الصعبة', desc: 'النضج العاطفي وضبط النفس' },
  { id: 'q4', dim: 'emotional', cat: 'الاستقرار العاطفي', q: 'أتقبل النقد بروح إيجابية وأسعى للتطوير', desc: 'التقبل العاطفي والمرونة' },
  { id: 'q5', dim: 'flexibility', cat: 'المرونة والتكيف', q: 'أستطيع التكيف مع الظروف الجديدة بسهولة', desc: 'المرونة في التعامل مع المتغيرات' },
  { id: 'q6', dim: 'flexibility', cat: 'المرونة والتكيف', q: 'التنازل عن بعض الرغبات من أجل الطرف الآخر أمر طبيعي', desc: 'التنازل والتوافق' },
  { id: 'q7', dim: 'financial', cat: 'المسؤولية المالية', q: 'أخطط لمستقبلي المالي وأدخر بانتظام', desc: 'التخطيط المالي' },
  { id: 'q8', dim: 'financial', cat: 'المسؤولية المالية', q: 'المال ليس كل شيء في الزواج، لكنه مهم للاستقرار', desc: 'التوازن في النظرة للمال' },
  { id: 'q9', dim: 'social', cat: 'التوافق الاجتماعي', q: 'أفضل الحياة الاجتماعية المعتدلة بين الانفتاح والخصوصية', desc: 'التوازن الاجتماعي' },
  { id: 'q10', dim: 'social', cat: 'التوافق الاجتماعي', q: 'علاقتي مع أهلي وأقاربي جيدة ومتوازنة', desc: 'العلاقات الأسرية' },
  { id: 'q11', dim: 'ambition', cat: 'الطموح والتخطيط', q: 'لدي أهداف واضحة في الحياة وأسعى لتحقيقها', desc: 'الطموح الشخصي' },
  { id: 'q12', dim: 'ambition', cat: 'الطموح والتخطيط', q: 'الزواج الناجح يحتاج إلى تخطيط ورؤية مستقبلية', desc: 'التخطيط للحياة الزوجية' },
];

function renderCompass() {
  const answered = Object.keys(AppState.compassAnswers).length;
  const total = compassQuestions.length;
  const done = answered >= total;

  return `
  <div class="compass-container fade-in">
    <div class="compass-intro">
      <div class="icon">🧭</div>
      <h2>بوصلة التوافق</h2>
      <p style="color:var(--brown);opacity:0.8;font-size:15px;max-width:600px;margin:0 auto">
        اختبر توافقك النفسي والقيمي مع شريك حياتك المحتمل عبر <strong>6 أبعاد</strong> أساسية.
        أجب بصدق لتحصل على تحليل دقيق لشخصيتك الزوجية.
      </p>
      ${!done ? `<p style="margin-top:16px;color:var(--gold);font-weight:600">تمت الإجابة على ${answered} من ${total} سؤال</p>` : ''}
    </div>

    ${done ? renderCompassResult() : `
    <div id="compassQuestions">
      ${compassQuestions.map((q, i) => `
        <div class="question-card slide-up" style="animation-delay:${i * 0.1}s">
          <span class="q-num">${q.cat}</span>
          <h3>${q.q}</h3>
          <p class="q-desc">${q.desc}</p>
          <div class="slider-container">
            <span style="font-size:13px;color:var(--brown);min-width:50px">غير موافق</span>
            <input type="range" min="0" max="100" value="${AppState.compassAnswers[q.id] || 50}" 
                   id="slider_${q.id}" oninput="updateSliderValue('${q.id}')">
            <span style="font-size:13px;color:var(--brown);min-width:50px;text-align:left">موافق بشدة</span>
            <span class="slider-value" id="val_${q.id}">${AppState.compassAnswers[q.id] || 50}</span>
          </div>
        </div>
      `).join('')}
      <div style="text-align:center;margin:32px 0">
        <button class="btn btn-gold btn-lg" onclick="submitCompass()">احسب نتيجة التوافق</button>
      </div>
    </div>
    `}
  </div>`;
}

function updateSliderValue(id) {
  const val = document.getElementById(`slider_${id}`).value;
  document.getElementById(`val_${id}`).textContent = val;
  AppState.compassAnswers[id] = parseInt(val);
  saveState();
}

function submitCompass() {
  // Save all current slider values
  compassQuestions.forEach(q => {
    const el = document.getElementById(`slider_${q.id}`);
    if (el) AppState.compassAnswers[q.id] = parseInt(el.value);
  });
  if (AppState.user) {
    AppState.user.compassDone = true;
    setUser(AppState.user);
  }
  saveState();
  recalcAllCompat();
  showToast('✓ تم تحليل شخصيتك الزوجية بنجاح');
  renderPage();
}

function renderCompassResult() {
  const a = AppState.compassAnswers;
  
  // Calculate dimension scores
  const dims = {
    dini: { label: 'الالتزام الديني', icon: '🕌', score: 0, count: 0 },
    emotional: { label: 'الاستقرار العاطفي', icon: '💚', score: 0, count: 0 },
    flexibility: { label: 'المرونة والتكيف', icon: '🌿', score: 0, count: 0 },
    financial: { label: 'المسؤولية المالية', icon: '💰', score: 0, count: 0 },
    social: { label: 'التوافق الاجتماعي', icon: '👨‍👩‍👧‍👦', score: 0, count: 0 },
    ambition: { label: 'الطموح والتخطيط', icon: '🎯', score: 0, count: 0 }
  };

  compassQuestions.forEach(q => {
    if (a[q.id] !== undefined) {
      dims[q.dim].score += a[q.id];
      dims[q.dim].count++;
    }
  });

  let totalScore = 0;
  let totalCount = 0;
  Object.values(dims).forEach(d => {
    if (d.count > 0) {
      d.avg = Math.round(d.score / d.count);
      totalScore += d.avg;
      totalCount++;
    }
  });

  const overall = totalCount > 0 ? Math.round(totalScore / totalCount) : 0;
  const compatLevel = overall >= 80 ? 'ممتاز' : overall >= 65 ? 'جيد جداً' : overall >= 50 ? 'جيد' : 'بحاجة للتطوير';

  return `
  <div class="compass-result" style="display:block">
    <div style="font-size:48px;margin-bottom:8px">🧭</div>
    <h2 style="color:var(--primary);font-size:24px">نتيجة بوصلة التوافق</h2>
    <p style="color:var(--brown);opacity:0.7;margin-bottom:16px">هذا تحليل لشخصيتك الزوجية - شاركه مع من تراه مناسباً</p>

    <div class="result-circle" style="background:conic-gradient(var(--primary) ${overall * 3.6}deg, var(--gold) 0deg)">
      <div style="background:white;width:140px;height:140px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center">
        <span class="result-percent">${overall}%</span>
        <span class="result-label">توافق عام</span>
      </div>
    </div>
    <p style="font-size:18px;font-weight:700;color:var(--gold-dark);margin:8px 0">مستوى التوافق: ${compatLevel}</p>

    <div class="result-details">
      ${Object.values(dims).map(d => `
        <div class="result-item">
          <h4>${d.icon} ${d.label}</h4>
          <div style="display:flex;justify-content:space-between;font-size:13px;color:var(--brown)">
            <span>${d.avg >= 70 ? 'ممتاز' : d.avg >= 50 ? 'جيد' : 'بحاجة تحسين'}</span>
            <span style="font-weight:700;color:var(--primary)">${d.avg}%</span>
          </div>
          <div class="result-bar"><div class="result-bar-fill" style="width:${d.avg}%"></div></div>
        </div>
      `).join('')}
    </div>

    <div style="margin-top:24px;padding:20px;background:var(--gold-light);border-radius:var(--radius-sm)">
      <p style="font-weight:600;color:var(--brown-dark)">💡 توصية ود الذكية</p>
      <p style="font-size:14px;color:var(--brown);margin-top:8px">
        ${overall >= 80 ? 'شخصيتك الزوجية متزنة ومتكاملة. أنت جاهز للبحث عن شريك حياتك. ننصحك بالانتقال إلى تحديد أولوياتك.' :
          overall >= 65 ? 'شخصيتك الزوجية جيدة. هناك بعض المجالات التي يمكن تطويرها. ركز على تعزيز نقاط ضعفك.' :
          overall >= 50 ? 'لديك وعي بذاتك. ننصحك بأخذ دورات الإعداد للزواج في أكاديمية ود قبل البدء بالبحث.' :
          'ننصحك بالتريث والعمل على تطوير ذاتك. ابدأ بدورات أكاديمية ود للتأهيل الزواجي.'}
      </p>
    </div>

    <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">
      <button class="btn btn-primary" onclick="navigate('priorities')">↓ حدد أولوياتك</button>
      <button class="btn btn-outline" onclick="navigate('academy')">📚 دورات الأكاديمية</button>
      <button class="btn btn-outline" onclick="resetCompass()">إعادة الاختبار</button>
    </div>
  </div>`;
}

function resetCompass() {
  AppState.compassAnswers = {};
  if (AppState.user) AppState.user.compassDone = false;
  saveState();
  renderPage();
}

function initCompass() {}

/* ========== PRIORITIES ========== */
const defaultPriorities = [
  { id: 'p1', icon: '🕌', name: 'التدين والالتزام', desc: 'الحرص على الشعائر والضوابط الشرعية', weight: 95 },
  { id: 'p2', icon: '🧠', name: 'التوافق الفكري', desc: 'تشابه في الأفكار والرؤى الحياتية', weight: 85 },
  { id: 'p3', icon: '💼', name: 'الاستقرار المادي', desc: 'القدرة المالية والاستقرار الوظيفي', weight: 75 },
  { id: 'p4', icon: '❤️', name: 'التوافق العاطفي', desc: 'التفاهم والحب والاحترام المتبادل', weight: 90 },
  { id: 'p5', icon: '👨‍👩‍👧‍👦', name: 'التوافق الأسري', desc: 'انسجام العائلتين وتقارب المستوى', weight: 70 },
  { id: 'p6', icon: '🎓', name: 'المستوى التعليمي', desc: 'التقارب في التحصيل العلمي', weight: 65 },
  { id: 'p7', icon: '📍', name: 'القرب الجغرافي', desc: 'القرب في السكن وتقارب المنطقة', weight: 60 },
  { id: 'p8', icon: '🌍', name: 'الخلفية الثقافية', desc: 'تشابه العادات والتقاليد', weight: 55 },
];

function renderPriorities() {
  const items = AppState.priorities.length > 0 ? AppState.priorities : defaultPriorities;
  if (AppState.priorities.length === 0) AppState.priorities = [...defaultPriorities];

  return `
  <div class="priorities-container fade-in">
    <div style="text-align:center;margin-bottom:40px">
      <div style="font-size:48px;margin-bottom:12px">📊</div>
      <h2 style="color:var(--primary);font-size:28px">لوحة الأولويات</h2>
      <p style="color:var(--brown);opacity:0.7;max-width:600px;margin:0 auto">
        حدد وزن كل معيار في شريك حياتك. اسحب وأفلت للترتيب، واستخدم شريط التمرير لتحديد الأهمية النسبية.
      </p>
    </div>

    <div id="prioritiesList">
      ${items.map((p, i) => `
        <div class="priority-item" data-id="${p.id}" draggable="true" 
             ondragstart="dragPrio(event)" ondragover="dragOverPrio(event)" ondrop="dropPrio(event)">
          <span class="drag-handle" title="اسحب للترتيب">⠿</span>
          <span class="p-icon">${p.icon}</span>
          <div class="p-info">
            <div class="p-name">${p.name}</div>
            <div class="p-desc">${p.desc}</div>
          </div>
          <input type="range" min="0" max="100" value="${p.weight}" 
                 oninput="updatePrioWeight('${p.id}', this.value)" style="width:100px">
          <span class="p-weight" id="pw_${p.id}">${p.weight}%</span>
        </div>
      `).join('')}
    </div>

    <div class="priority-chart" id="priorityChart">
      <h3 style="color:var(--primary);margin-bottom:16px;text-align:center">📊 التوزيع الوزني لأولوياتك</h3>
      ${items.sort((a,b) => b.weight - a.weight).map(p => `
        <div class="chart-bar">
          <span class="chart-bar-label">${p.icon} ${p.name}</span>
          <div class="chart-bar-track">
            <div class="chart-bar-fill" style="width:${p.weight}%">${p.weight}%</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">
      <button class="btn btn-primary" onclick="savePriorities()">💾 حفظ الأولويات</button>
      <button class="btn btn-outline" onclick="resetPriorities()">إعادة تعيين</button>
      <button class="btn btn-gold" onclick="navigate('search')">🔍 ابحث عن شريك</button>
    </div>
  </div>`;
}

function updatePrioWeight(id, val) {
  const item = AppState.priorities.find(p => p.id === id);
  if (item) { item.weight = parseInt(val); saveState(); }
  document.getElementById(`pw_${id}`).textContent = val + '%';
  // Re-render chart
  const chart = document.getElementById('priorityChart');
  if (chart) {
    const sorted = [...AppState.priorities].sort((a,b) => b.weight - a.weight);
    chart.innerHTML = `
      <h3 style="color:var(--primary);margin-bottom:16px;text-align:center">📊 التوزيع الوزني لأولوياتك</h3>
      ${sorted.map(p => `
        <div class="chart-bar">
          <span class="chart-bar-label">${p.icon} ${p.name}</span>
          <div class="chart-bar-track">
            <div class="chart-bar-fill" style="width:${p.weight}%">${p.weight}%</div>
          </div>
        </div>
      `).join('')}`;
  }
}

function savePriorities() {
  if (AppState.user) {
    AppState.user.prioritiesDone = true;
    setUser(AppState.user);
  }
  saveState();
  recalcAllCompat();
  showToast('✓ تم حفظ الأولويات بنجاح');
}

function resetPriorities() {
  AppState.priorities = defaultPriorities.map(p => ({...p}));
  saveState();
  renderPage();
}

function initPriorities() {
  if (AppState.priorities.length === 0) {
    AppState.priorities = defaultPriorities.map(p => ({...p}));
    saveState();
  }
}

// Drag and drop
let draggedPrio = null;
function dragPrio(e) {
  draggedPrio = e.target.closest('.priority-item');
  e.dataTransfer.effectAllowed = 'move';
}
function dragOverPrio(e) {
  e.preventDefault();
  const el = e.target.closest('.priority-item');
  if (el && el !== draggedPrio) {
    const list = document.getElementById('prioritiesList');
    const rect = el.getBoundingClientRect();
    const mid = rect.top + rect.height / 2;
    list.insertBefore(draggedPrio, e.clientY < mid ? el : el.nextSibling);
  }
}
function dropPrio(e) {
  e.preventDefault();
  // Update order in state
  const items = document.querySelectorAll('#prioritiesList .priority-item');
  const newOrder = [];
  items.forEach(el => {
    const found = AppState.priorities.find(p => p.id === el.dataset.id);
    if (found) newOrder.push(found);
  });
  if (newOrder.length === AppState.priorities.length) {
    AppState.priorities = newOrder;
    saveState();
  }
}

/* ========== DASHBOARD ========== */
function renderDashboard() {
  if (!isLoggedIn()) {
    return `<div class="section"><div class="empty-state"><div class="icon">🔒</div><h3>الرجاء تسجيل الدخول</h3><p>تحتاج إلى تسجيل الدخول لعرض لوحة التحكم</p><button class="btn btn-primary" onclick="navigate('login')">تسجيل دخول</button></div></div>`;
  }

  const u = AppState.user;
  const s = AppState.subscription || { tier: 'free', messagesToday: 0, searchesToday: 0, maxMessages: 5, maxSearches: 10, lastReset: '' };
  const compassDone = u.compassDone || Object.keys(AppState.compassAnswers).length >= compassQuestions.length;
  const prioritiesDone = u.prioritiesDone;
  const profileComplete = u.profileComplete;
  const stages = [
    { num: 1, label: 'بوصلة التوافق', done: compassDone, icon: '🧬', link: 'compass' },
    { num: 2, label: 'الأولويات', done: prioritiesDone, icon: '📊', link: 'priorities' },
    { num: 3, label: 'الأكاديمية', done: u.academyDone, icon: '📚', link: 'academy' },
    { num: 4, label: 'البحث', done: false, icon: '🔍', link: 'search' },
    { num: 5, label: 'التواصل', done: false, icon: '👤', link: 'search' },
    { num: 6, label: 'غرفة الإيجاب', done: false, icon: '💍', link: 'proposal' },
  ];

  const completedStages = stages.filter(s => s.done).length;
  const progress = Math.round((completedStages / stages.length) * 100);

  return `
  <div class="dashboard fade-in">
    <div class="dashboard-header">
      <h1>مرحباً، ${u.name} 👋</h1>
      <p style="color:var(--brown);opacity:0.7">${u.type === 'family' ? 'حساب عائلي' : 'حساب فردي'} · ${u.verificationTier === 'platinum' ? '✦ بلاتيني' : u.verificationTier === 'gold' ? '✦ ذهبي' : '✦ فضي'}</p>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:16px">
      <div class="stat-card-modern" style="border-top-color:${s.tier === 'platinum' ? 'var(--gold)' : s.tier === 'gold' ? 'var(--gold-dark)' : 'var(--primary)'}">
        <div class="stat-icon">${s.tier === 'platinum' ? '👑' : s.tier === 'gold' ? '✦' : '⭐'}</div>
        <div class="stat-value" style="font-size:20px;color:${s.tier === 'platinum' ? 'var(--gold)' : s.tier === 'gold' ? 'var(--gold-dark)' : 'var(--primary)'}">
          ${s.tier === 'platinum' ? 'بلاتيني' : s.tier === 'gold' ? 'ذهبي' : 'مجاني'}
        </div>
        <div class="stat-label">باقة الاشتراك</div>
      </div>
      <div class="stat-card-modern ${s.tier === 'free' && s.searchesToday >= s.maxSearches ? '' : ''}">
        <div class="stat-icon">🔍</div>
        <div class="stat-value" style="color:${s.tier === 'free' && s.searchesToday >= s.maxSearches ? '#C62828' : 'var(--primary)'}">
          ${s.tier === 'free' ? `${s.maxSearches - s.searchesToday}/${s.maxSearches}` : '∞'}
        </div>
        <div class="stat-label">بحث متبقي</div>
      </div>
      <div class="stat-card-modern">
        <div class="stat-icon">💬</div>
        <div class="stat-value" style="color:${s.tier === 'free' && s.messagesToday >= s.maxMessages ? '#C62828' : 'var(--primary)'}">
          ${s.tier === 'free' ? `${s.maxMessages - s.messagesToday}/${s.maxMessages}` : '∞'}
        </div>
        <div class="stat-label">رسائل متبقية</div>
      </div>
      <div class="stat-card-modern" onclick="navigate('notifications')" style="cursor:pointer;border-top-color:var(--gold)">
        <div class="stat-icon">🔔</div>
        <div class="stat-value" style="font-size:20px;color:var(--gold)">جديد</div>
        <div class="stat-label">الإشعارات</div>
      </div>
    </div>

    <div class="progress-steps" style="margin:32px 0">
      ${stages.map((s, i) => `
        <div class="progress-step ${s.done ? 'done' : ''} ${(!s.done && (i === 0 || stages[i-1].done)) ? 'active' : ''}" onclick="navigate('${s.link}')" style="cursor:pointer">
          <div class="circle">${s.done ? '✓' : s.icon}</div>
          <div class="label">${s.label}</div>
        </div>
      `).join('')}
    </div>

    <div style="display:grid;gap:20px">
      <div class="card card-soft">
        <h3 style="color:var(--primary);margin-bottom:16px">📋 مهامك القادمة</h3>
        ${!compassDone ? `<div class="card card-gold hover-lift" style="margin-bottom:12px;padding:16px;cursor:pointer" onclick="navigate('compass')">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong>🧬 بوصلة التوافق</strong><br><span style="font-size:13px;color:var(--brown)">لم تبدأ بعد - ابدأ التحليل الآن</span></div>
            <span style="color:var(--gold);font-size:24px">←</span>
          </div>
        </div>` : ''}
        ${!prioritiesDone ? `<div class="card card-gold hover-lift" style="margin-bottom:12px;padding:16px;cursor:pointer" onclick="navigate('priorities')">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong>📊 لوحة الأولويات</strong><br><span style="font-size:13px;color:var(--brown)">حدد أهم معايير شريك حياتك</span></div>
            <span style="color:var(--gold);font-size:24px">←</span>
          </div>
        </div>` : ''}
        ${compassDone && prioritiesDone ? `<div class="card card-accent hover-lift" style="margin-bottom:12px;padding:16px;cursor:pointer" onclick="navigate('search')">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong>🔍 البحث عن شريك</strong><br><span style="font-size:13px;color:var(--brown)">أنت جاهز! ابدأ البحث الآن</span></div>
            <span style="color:var(--accent);font-size:24px">←</span>
          </div>
        </div>` : ''}
        ${compassDone && prioritiesDone ? '' : `<div class="card" style="padding:16px;background:var(--cream)">
          <p style="font-size:13px;color:var(--brown);text-align:center">💡 أكمل المهام أعلاه لتفتح باقي مراحل الرحلة</p>
        </div>`}
      </div>

      <div class="card" style="margin-top:20px">
        <h3 style="color:var(--primary);margin-bottom:16px">📊 إحصائيات ملفك الشخصي</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div style="padding:16px;background:var(--cream);border-radius:var(--radius-sm);text-align:center">
            <div style="font-size:24px;font-weight:700;color:${getCompletionColor(calcProfileCompletion(u))}">${calcProfileCompletion(u)}%</div>
            <div style="font-size:12px;color:var(--brown)">اكتمال الملف</div>
            <div style="height:4px;background:#E0D5C5;border-radius:4px;margin-top:6px;overflow:hidden">
              <div style="height:100%;width:${calcProfileCompletion(u)}%;background:${getCompletionColor(calcProfileCompletion(u))};border-radius:4px"></div>
            </div>
            <button class="btn btn-sm btn-ghost" style="margin-top:6px;font-size:11px" onclick="navigate('profile')">✏️ تحسين</button>
          </div>
          <div style="padding:16px;background:var(--primary-light);border-radius:var(--radius-sm);text-align:center">
            <div style="font-size:24px;font-weight:700;color:var(--primary)">${progress}%</div>
            <div style="font-size:12px;color:var(--brown)">جاهزية الرحلة</div>
            <div style="height:4px;background:#E0D5C5;border-radius:4px;margin-top:6px;overflow:hidden">
              <div style="height:100%;width:${progress}%;background:var(--primary);border-radius:4px"></div>
            </div>
            <button class="btn btn-sm btn-ghost" style="margin-top:6px;font-size:11px" onclick="navigate('compass')">🚀 متابعة</button>
          </div>
        </div>
        ${(AppState.interactions || []).filter(i => i.type === 'like' && i.status === 'pending' && i.targetId !== u.email).length > 0 ? `
        <div class="card card-gold" style="margin-top:12px;padding:12px;cursor:pointer" onclick="navigate('messages')">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong>💚 إعجابات استقبلتها</strong><br><span style="font-size:12px;color:var(--brown)">لديك ${(AppState.interactions || []).filter(i => i.type === 'like' && i.status === 'pending' && i.targetId !== u.email).length} إعجاباً جديداً</span></div>
            <span style="font-size:20px;color:var(--gold)">←</span>
          </div>
        </div>` : ''}
      </div>

      ${u.type === 'family' ? `
      <div class="card" style="margin-top:20px">
        <h3 style="color:var(--primary);margin-bottom:16px">🏠 حساب العائلة</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div style="padding:12px;background:var(--cream);border-radius:var(--radius-sm);text-align:center">
            <div style="font-size:24px;font-weight:700;color:var(--primary)}">${u.childrenCount || 0}</div>
            <div style="font-size:12px;color:var(--brown)">أبناء مسجلين</div>
          </div>
          <div style="padding:12px;background:var(--cream);border-radius:var(--radius-sm);text-align:center">
            <div style="font-size:24px;font-weight:700;color:var(--gold)">${u.guardianRelation || '—'}</div>
            <div style="font-size:12px;color:var(--brown)">صلة المشرف</div>
          </div>
        </div>
        <div style="margin-top:16px">
          <button class="btn btn-outline btn-sm" style="width:100%" onclick="navigate('guardian')">👨‍👩‍👧‍👦 غرفة ولي الأمر ←</button>
        </div>
      </div>` : ''}

      <div class="card" style="margin-top:20px">
        <h3 style="color:var(--primary);margin-bottom:16px">🛡️ أدوات ود المتقدمة</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="card" style="padding:16px;cursor:pointer;text-align:center;background:var(--cream)" onclick="navigate('deposit')">
            <div style="font-size:28px;margin-bottom:4px">🛡️</div>
            <div style="font-size:13px;font-weight:600;color:var(--brown-dark)">الضمان العادل</div>
            <div style="font-size:11px;color:var(--brown);opacity:0.7">وديعة جدية قابلة للاسترداد</div>
          </div>
          <div class="card" style="padding:16px;cursor:pointer;text-align:center;background:var(--cream)" onclick="navigate('warnings')">
            <div style="font-size:28px;margin-bottom:4px">⚠️</div>
            <div style="font-size:13px;font-weight:600;color:var(--brown-dark)">الإنذارات</div>
            <div style="font-size:11px;color:var(--brown);opacity:0.7">سجل الانذارات والاستئنافات</div>
          </div>
          <div class="card" style="padding:16px;cursor:pointer;text-align:center;background:var(--cream)" onclick="navigate('flexibility')">
            <div style="font-size:28px;margin-bottom:4px">🎯</div>
            <div style="font-size:13px;font-weight:600;color:var(--brown-dark)">مستوى المرونة</div>
            <div style="font-size:11px;color:var(--brown);opacity:0.7">وتيرة رحلة الزواج المفضلة</div>
          </div>
          <div class="card" style="padding:16px;cursor:pointer;text-align:center;background:var(--cream)" onclick="navigate('notifications')">
            <div style="font-size:28px;margin-bottom:4px">🔔</div>
            <div style="font-size:13px;font-weight:600;color:var(--brown-dark)">الإشعارات</div>
            <div style="font-size:11px;color:var(--brown);opacity:0.7">إعدادات التنبيهات</div>
          </div>
          <div class="card" style="padding:16px;cursor:pointer;text-align:center;background:var(--cream)" onclick="navigate('searchprefs')">
            <div style="font-size:28px;margin-bottom:4px">🎯</div>
            <div style="font-size:13px;font-weight:600;color:var(--brown-dark)">تفضيلات البحث</div>
            <div style="font-size:11px;color:var(--brown);opacity:0.7">حدد معايير شريكك المفضل</div>
          </div>
          <div class="card" style="padding:16px;cursor:pointer;text-align:center;background:var(--cream)" onclick="navigate('reports')">
            <div style="font-size:28px;margin-bottom:4px">⚠️</div>
            <div style="font-size:13px;font-weight:600;color:var(--brown-dark)">البلاغات</div>
            <div style="font-size:11px;color:var(--brown);opacity:0.7">سجل البلاغات المقدمة</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ========== COMPATIBILITY ENGINE ========== */
function calculateCompat(profile) {
  let score = 50;
  const u = AppState.user;
  if (!u) return profile.compat || Math.floor(Math.random()*40)+50;

  // 1. Age proximity (up to 15 points)
  if (u.age) {
    const diff = Math.abs(parseInt(u.age) - profile.age);
    score += Math.max(0, 15 - diff);
  }

  // 2. Religion alignment (up to 15 points)
  if (profile.religiosity) {
    const uRel = AppState.compassAnswers.q1 ? AppState.compassAnswers.q1 : 70;
    const relDiff = Math.abs(uRel - profile.religiosity) / 10;
    score += Math.max(0, 15 - relDiff);
  }

  // 3. City match (10 points)
  if (u.city && profile.city && u.city === profile.city) score += 10;

  // 4. Education level (up to 10 points)
  const eduLevels = { 'ثانوي': 1, 'دبلوم': 2, 'بكالوريوس': 3, 'ماجستير': 4, 'دكتوراه': 5 };
  const uEdu = eduLevels[u.edu || 'بكالوريوس'] || 3;
  const pEdu = eduLevels[profile.edu] || 3;
  score += Math.max(0, 10 - Math.abs(uEdu - pEdu) * 2);

  // 5. Priorities alignment (up to 15 points)
  if (AppState.priorities.length > 0) {
    const avgWeight = AppState.priorities.reduce((s,p) => s + p.weight, 0) / AppState.priorities.length;
    score += Math.floor(avgWeight / 7);
  }

  // 6. Marital status match (up to 5 points)
  if (u.maritalStatus) {
    const uStat = u.maritalStatus === 'single' || u.maritalStatus === 'أعزب' || u.maritalStatus === 'عزباء';
    const pStat = profile.status === 'أعزب' || profile.status === 'عزباء';
    if (uStat === pStat) score += 5;
  }

  // 7. Tribe alignment (up to 5 points)
  if (profile.tribe && AppState.priorities.find(p => p.id === 'p8')) {
    const tribeWeight = AppState.priorities.find(p => p.id === 'p8')?.weight || 50;
    score += Math.floor(tribeWeight / 20);
  }

  return Math.min(99, Math.max(20, score));
}

function recalcAllCompat() {
  mockProfiles.forEach(p => { p.compat = calculateCompat(p); });
}

/* ========== SEARCH ========== */
let profileIdCounter = 100;
function generateProfiles() {
  const names_male = ['أحمد السلمي', 'محمد القحطاني', 'خالد الزهراني', 'عبدالله الغامدي', 'سامي المطيري', 'فيصل الدوسري', 'عمر الحربي', 'تركي المالكي', 'ناصر الشمري', 'ماجد العتيبي', 'بدر الراشد', 'سعد الزهراني'];
  const names_female = ['سارة العتيبي', 'فاطمة الحربي', 'نورة الدوسري', 'مريم الشريف', 'هند المالكي', 'أمل الشهري', 'دلال القحطاني', 'رنا الغامدي', 'سوسن الزهراني', 'مها السلمي', 'حنان الشمري', 'ليلى العبدالله'];
  const cities = ['الرياض', 'جدة', 'مكة', 'المدينة', 'الدمام', 'أبوظبي', 'دoha', 'الكويت'];
  const edu = ['بكالوريوس', 'ماجستير', 'دكتوراه', 'دبلوم', 'ثانوي'];
  const jobs_m = ['مهندس', 'طبيب', 'أستاذ جامعي', 'محاسب', 'رجل أعمال', 'موظف حكومي', 'مطور برمجيات', 'محامٍ'];
  const jobs_f = ['طبيبة', 'معلمة', 'محللة مالية', 'مصممة', 'مهندسة', 'موظفة حكومية', 'باحثة', 'محامية'];
  const tribes = ['قبلي', 'غير قبلي'];
  const statuses = ['أعزب', 'مطلق'];
  const statuses_f = ['عزباء', 'مطلقة'];

  const profiles = [];
  for (let i = 0; i < names_male.length; i++) {
    const hours = Math.floor(Math.random() * 168);
    const height = Math.floor(Math.random() * 25) + 165;
    const weight = Math.floor(Math.random() * 30) + 60;
    profiles.push({
      id: profileIdCounter++, gender: 'male', name: names_male[i],
      age: Math.floor(Math.random() * 15) + 23, city: cities[Math.floor(Math.random()*cities.length)],
      country: 'SA', edu: edu[Math.floor(Math.random()*edu.length)],
      job: jobs_m[Math.floor(Math.random()*jobs_m.length)],
      religiosity: Math.floor(Math.random()*30) + 65,
      status: statuses[Math.floor(Math.random()*statuses.length)],
      compat: 50,
      verified: ['silver','gold','platinum'][Math.floor(Math.random()*3)],
      tribe: tribes[Math.floor(Math.random()*tribes.length)],
      lastSeenHours: hours, online: hours < 1,
      height, weight, skin: ['أبيض','حنطي','أسمر'][Math.floor(Math.random()*3)],
      desc: 'الحمد لله أبحث عن شريك حياة متدين وأخلاقه عالية',
      salary: Math.floor(Math.random()*15+5)+' ألف',
      children: ['لا يرغب','يرغب','يرغب بإذن الله'][Math.floor(Math.random()*3)],
      smoking: ['لا','أقلعت','نادراً'][Math.floor(Math.random()*3)],
      jobType: ['حكومي','خاص','حر'][Math.floor(Math.random()*3)],
      housing: ['ملك','إيجار','مع العائلة'][Math.floor(Math.random()*3)]
    });
  }
  for (let i = 0; i < names_female.length; i++) {
    const hours = Math.floor(Math.random() * 168);
    const height = Math.floor(Math.random() * 20) + 150;
    const weight = Math.floor(Math.random() * 25) + 50;
    profiles.push({
      id: profileIdCounter++, gender: 'female', name: names_female[i],
      age: Math.floor(Math.random() * 15) + 20, city: cities[Math.floor(Math.random()*cities.length)],
      country: 'SA', edu: edu[Math.floor(Math.random()*edu.length)],
      job: jobs_f[Math.floor(Math.random()*jobs_f.length)],
      religiosity: Math.floor(Math.random()*30) + 65,
      status: statuses_f[Math.floor(Math.random()*statuses_f.length)],
      compat: 50,
      verified: ['silver','gold','platinum'][Math.floor(Math.random()*3)],
      tribe: tribes[Math.floor(Math.random()*tribes.length)],
      lastSeenHours: hours, online: hours < 1,
      height, weight, skin: ['بيضاء','حنطية','سمراء'][Math.floor(Math.random()*3)],
      desc: 'أتمنى أن يرزقني الله بزوج صالح يتقي الله فيّ',
      salary: Math.floor(Math.random()*10+3)+' ألف',
      children: ['لا يرغب','يرغب','يرغب بإذن الله'][Math.floor(Math.random()*3)],
      smoking: ['لا','أقلعت','نادراً'][Math.floor(Math.random()*3)],
      jobType: ['حكومي','خاص','حر'][Math.floor(Math.random()*3)],
      housing: ['ملك','إيجار','مع العائلة'][Math.floor(Math.random()*3)]
    });
  }
  return profiles;
}
const mockProfiles = generateProfiles();
recalcAllCompat();

function getGenderFilter() {
  if (!isLoggedIn()) return 'any';
  return AppState.user.gender === 'male' ? 'female' : 'male';
}

function onlineStatusHTML(p) {
  if (p.online) return '<span style="color:#2E7D32;font-weight:600;font-size:12px">🟢 متصل الآن</span>';
  if (p.lastSeenHours < 1) return '<span style="color:#4CAF50;font-size:12px">🟡 منذ أقل من ساعة</span>';
  if (p.lastSeenHours < 6) return `<span style="color:#8D6E63;font-size:12px">🟤 منذ ${p.lastSeenHours} ساعات</span>`;
  if (p.lastSeenHours < 24) return `<span style="color:#8D6E63;font-size:12px">🟤 منذ ${p.lastSeenHours} ساعات</span>`;
  const days = Math.floor(p.lastSeenHours / 24);
  return `<span style="color:#9E9E9E;font-size:12px">⚫ منذ ${days} أيام</span>`;
}

function canUseSearch() {
  if (!isLoggedIn()) return true;
  const s = AppState.subscription;
  if (s.tier !== 'free') return true;
  if (s.lastReset !== todayStr()) { s.searchesToday = 0; s.messagesToday = 0; s.lastReset = todayStr(); saveState(); }
  return s.searchesToday < s.maxSearches;
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function useSearchQuota() {
  if (!isLoggedIn()) return;
  const s = AppState.subscription;
  if (s.tier !== 'free') return;
  if (s.lastReset !== todayStr()) { s.searchesToday = 0; s.messagesToday = 0; s.lastReset = todayStr(); }
  s.searchesToday++;
  saveState();
  if (s.searchesToday >= s.maxSearches) {
    showToast('⚠️ وصلت للحد الأقصى للبحث المجاني اليومي. اشتراك مميز يمنحك بحث غير محدود.', 'gold');
  }
}

function renderSearch() {
  const genderFilter = getGenderFilter();
  const defaultCompat = AppState.priorities.length > 0 
    ? Math.round(AppState.priorities.reduce((s,p) => s + p.weight, 0) / AppState.priorities.length / 10) * 10 
    : 50;

  // Check subscription quota
  const canSearch = canUseSearch();
  const s = AppState.subscription;

  return `
  <div class="search-container fade-in">
    <div style="text-align:center;margin-bottom:32px">
      <div style="font-size:48px;margin-bottom:8px">🔍</div>
      <h2 style="color:var(--primary);font-size:28px">البحث الذكي</h2>
      <p style="color:var(--brown);opacity:0.7">خوارزميات توافق متقدمة + تصفية ذكية + باحث آلي</p>
      ${isLoggedIn() ? `
      <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-top:8px">
        <span style="font-size:13px;background:var(--primary-light);padding:6px 16px;border-radius:50px;color:var(--primary)">
          🔎 يظهر لك ${genderFilter === 'female' ? 'الأنثى' : 'الذكر'} فقط (حسب جنسك)
        </span>
        <span style="font-size:13px;background:var(--gold-light);padding:6px 16px;border-radius:50px;color:var(--gold-dark)">
          ${s.tier === 'free' ? `⚡ مجاني: ${s.maxSearches - s.searchesToday}/${s.maxSearches} بحث · ${s.maxMessages - s.messagesToday}/${s.maxMessages} رسالة` : '✦ غير محدود'}
        </span>
      </div>` : ''}
    </div>

    <div class="search-filters">
      <div class="filter-row">
        <div class="filter-group">
          <label>نوع البحث</label>
          <select class="form-input" id="searchMode" onchange="toggleSearchMode();applySearch()">
            <option value="normal">بحث عادي</option>
            <option value="family">بحث عائلي</option>
            <option value="ai">🤖 الباحث الآلي (التوصيات الذكية)</option>
          </select>
        </div>
        <div class="filter-group">
          <label>الجنس</label>
          <select class="form-input" id="filterGender" onchange="applySearch()">
            ${isLoggedIn() 
              ? `<option value="${genderFilter}" selected>${genderFilter === 'female' ? 'أنثى' : 'ذكر'} (تلقائي)</option>`
              : `<option value="any">الكل</option><option value="male">ذكر</option><option value="female">أنثى</option>`}
          </select>
        </div>
        <div class="filter-group">
          <label>الحالة الاجتماعية</label>
          <select class="form-input" id="filterStatus" onchange="applySearch()">
            <option value="any">الكل</option>
            <option value="أعزب,عزباء">أعزب/عزباء</option>
            <option value="مطلق,مطلقة">مطلق/مطلقة</option>
            <option value="متزوج,متزوجة">متزوج/متزوجة</option>
          </select>
        </div>
        <div class="filter-group">
          <label>حالة التواجد</label>
          <select class="form-input" id="filterOnline" onchange="applySearch()">
            <option value="any">الكل</option>
            <option value="online">متصل الآن</option>
            <option value="today">آخر ظهور اليوم</option>
            <option value="week">آخر ظهور هذا الأسبوع</option>
          </select>
        </div>
      </div>

      <div class="filter-row" style="margin-top:12px">
        <div class="filter-group">
          <label>المدينة</label>
          <input class="form-input" id="filterCity" placeholder="الكل" oninput="applySearch()">
        </div>
        <div class="filter-group">
          <label>الدولة</label>
          <select class="form-input" id="filterCountry" onchange="applySearch()">
            <option value="">الكل</option>
            <option value="SA">السعودية</option>
            <option value="AE">الإمارات</option>
            <option value="QA">قطر</option>
            <option value="KW">الكويت</option>
            <option value="BH">البحرين</option>
            <option value="OM">عُمان</option>
          </select>
        </div>
        <div class="filter-group">
          <label>المؤهل التعليمي</label>
          <select class="form-input" id="filterEdu" onchange="applySearch()">
            <option value="any">الكل</option>
            <option value="ثانوي">ثانوي</option>
            <option value="دبلوم">دبلوم</option>
            <option value="بكالوريوس">بكالوريوس</option>
            <option value="ماجستير">ماجستير</option>
            <option value="دكتوراه">دكتوراه</option>
          </select>
        </div>
        <div class="filter-group">
          <label>القبلية</label>
          <select class="form-input" id="filterTribe" onchange="applySearch()">
            <option value="any">الكل</option>
            <option value="قبلي,قبلية">قبلي/قبلية</option>
            <option value="غير قبلي,غير قبلية">غير قبلي</option>
          </select>
        </div>
      </div>

      <div class="filter-row" style="margin-top:12px">
        <div class="filter-group">
          <label>العمر: من</label>
          <input class="form-input" id="filterAgeFrom" type="number" min="18" max="80" placeholder="18" oninput="applySearch()" style="width:100%">
        </div>
        <div class="filter-group">
          <label>إلى</label>
          <input class="form-input" id="filterAgeTo" type="number" min="18" max="80" placeholder="60" oninput="applySearch()" style="width:100%">
        </div>
        <div class="filter-group">
          <label>أقل نسبة تدين</label>
          <select class="form-input" id="filterReligiosity" onchange="applySearch()">
            <option value="0">الكل</option>
            <option value="70">70% فأكثر</option>
            <option value="80">80% فأكثر</option>
            <option value="90">90% فأكثر</option>
          </select>
        </div>
        <div class="filter-group">
          <label>الحد الأدنى للتوافق</label>
          <input class="form-input" id="filterCompat" type="number" min="0" max="100" value="${defaultCompat}" oninput="applySearch()">
        </div>
      </div>

      <div class="filter-row" style="margin-top:12px">
        <div class="filter-group" style="display:flex;gap:8px;align-items:end">
          <button class="btn btn-primary btn-sm" onclick="applySearch();updateSearchQuota()" style="flex:1">🔍 بحث</button>
          <button class="btn btn-outline btn-sm" onclick="resetFilters()" style="flex:1">إعادة تعيين</button>
        </div>
      </div>

      <div id="aiSearchInfo" style="display:none;margin-top:16px;padding:20px;background:linear-gradient(135deg,var(--gold-light),#FFF);border-radius:var(--radius-sm);border-right:4px solid var(--gold)">
        <p style="font-weight:700;color:var(--brown-dark);font-size:15px">🤖 الباحث الآلي</p>
        <p style="font-size:13px;color:var(--brown);margin:8px 0">الباحث الآلي يحلل بياناتك الشخصية + بوصلة التوافق + الأولويات ليقترح أفضل التطابقات لك اليوم.</p>
        <div style="display:flex;gap:12px;font-size:12px;color:var(--brown);flex-wrap:wrap">
          <span>✓ يحلل شخصيتك</span><span>✓ يطابق أولوياتك</span><span>✓ يتعلم من تفضيلاتك</span>
        </div>
      </div>

      ${!canSearch && s.tier === 'free' ? `
      <div style="margin-top:16px;padding:16px;background:#FFF3E0;border-radius:var(--radius-sm);text-align:center">
        <p style="font-weight:600;color:#E65100">⚠️ لقد استنفدت حصتك اليومية من البحث المجاني (${s.maxSearches} عمليات)</p>
        <button class="btn btn-gold btn-sm" style="margin-top:8px" onclick="navigate('subscription')">ترقية الاشتراك</button>
      </div>` : ''}
    </div>

    <div id="searchResults" class="search-results">
      ${filterProfiles().map(p => `
        <div class="profile-card hover-lift">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:12px">
            <div class="avatar-circle" style="width:70px;height:70px;font-size:30px;position:relative">
              ${p.gender === 'male' ? '👨' : '👩'}
              ${p.online ? '<span class="online-dot" style="position:absolute;bottom:2px;right:2px"></span>' : '<span class="offline-dot" style="position:absolute;bottom:2px;right:2px"></span>'}
            </div>
            <div style="flex:1;text-align:right">
              <div class="name" style="font-size:17px;margin:0">${p.name}</div>
              <div style="margin:2px 0;font-size:12px;color:var(--brown);opacity:0.7">${onlineStatusHTML(p)}</div>
              <div class="meta" style="margin:0;font-size:13px">${p.age} سنة · ${p.city} · ${p.edu}</div>
            </div>
            <div class="compat" style="border:none;padding:0;font-size:13px;min-width:70px;text-align:center">
              <div style="font-size:24px;font-weight:800;color:${p.compat >= 80 ? 'var(--primary)' : p.compat >= 60 ? 'var(--gold)' : 'var(--brown)'}">${p.compat}%</div>
              <div style="font-size:10px;color:var(--brown);opacity:0.6">توافق</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
            <span class="tag tag-primary">${p.job}</span>
            <span class="tag ${p.status === 'أعزب' || p.status === 'عزباء' ? 'tag-primary' : 'tag-gold'}">${p.status}</span>
            <span class="tag tag-accent">${p.tribe}</span>
            <span class="verification-tier tier-${p.verified}" style="font-size:9px;padding:2px 10px">${p.verified === 'platinum' ? '✦ بلاتيني' : p.verified === 'gold' ? '✦ ذهبي' : '✦ فضي'}</span>
          </div>
          <div style="font-size:12px;color:var(--brown);opacity:0.6;margin-bottom:8px">
            ${p.jobType} · ${p.salary} · ${p.housing}
          </div>
          ${!p.online && p.lastSeenHours > 0 ? `<div style="font-size:11px;color:#9E9E9E;margin-bottom:6px"><span class="offline-dot" style="width:6px;height:6px;vertical-align:middle;margin-left:4px"></span> آخر ظهور: ${formatLastSeen(p.lastSeenHours)}</div>` : ''}
          <div style="display:flex;gap:6px;flex-wrap:wrap;border-top:1px solid #F0E8E8;padding-top:10px">
            <button class="btn btn-primary btn-sm" style="flex:1" onclick="showProfileDetail(${p.id})">← عرض الملف</button>
            <button class="btn btn-ghost btn-sm" onclick="showContactModal(${p.id})">📩 تواصل</button>
            <button class="btn btn-sm btn-accent" onclick="addInterest(${p.id})">💚 إعجاب</button>
            <button class="btn btn-sm" style="background:var(--cream);color:#C62828;border:1px solid #FFCDD2;font-size:11px" onclick="reportUser(${p.id})">⚠️</button>
          </div>
        </div>
      `).join('')}
    </div>
    <div id="noResults" style="display:none;text-align:center;padding:60px 24px">
      <div style="font-size:48px;margin-bottom:12px;opacity:0.3">🔍</div>
      <h3 style="color:var(--brown)">لا توجد نتائج</h3>
      <p style="color:var(--brown);opacity:0.6">حاول توسيع نطاق البحث أو تعديل الفلاتر</p>
    </div>
  </div>`;
}

function formatLastSeen(hours) {
  if (hours < 1) return 'الآن';
  if (hours < 24) return `منذ ${hours} ساعة` + (hours > 1 ? '' : '');
  const days = Math.floor(hours / 24);
  return `منذ ${days} أيام`;
}

function getFilterVal(id, fallback) {
  const el = document.getElementById(id);
  return el ? el.value : fallback;
}

function filterProfiles() {
  let filtered = [...mockProfiles];
  
  const gender = getFilterVal('filterGender', getGenderFilter());
  if (gender && gender !== 'any') filtered = filtered.filter(p => p.gender === gender);

  const status = getFilterVal('filterStatus', 'any');
  if (status !== 'any') {
    const allowed = status.split(',');
    filtered = filtered.filter(p => allowed.includes(p.status));
  }

  const online = getFilterVal('filterOnline', 'any');
  if (online === 'online') filtered = filtered.filter(p => p.online);
  else if (online === 'today') filtered = filtered.filter(p => p.lastSeenHours < 24);
  else if (online === 'week') filtered = filtered.filter(p => p.lastSeenHours < 168);

  const city = (getFilterVal('filterCity', '') || '').trim();
  if (city) filtered = filtered.filter(p => p.city.includes(city));

  const country = getFilterVal('filterCountry', '');
  if (country) filtered = filtered.filter(p => p.country === country);

  const edu = getFilterVal('filterEdu', 'any');
  if (edu !== 'any') filtered = filtered.filter(p => p.edu === edu);

  const tribe = getFilterVal('filterTribe', 'any');
  if (tribe !== 'any') {
    const allowed = tribe.split(',');
    filtered = filtered.filter(p => allowed.includes(p.tribe));
  }

  const ageFrom = parseInt(getFilterVal('filterAgeFrom', '0')) || 0;
  if (ageFrom > 0) filtered = filtered.filter(p => p.age >= ageFrom);

  const ageTo = parseInt(getFilterVal('filterAgeTo', '99')) || 99;
  if (ageTo < 99) filtered = filtered.filter(p => p.age <= ageTo);

  const rel = parseInt(getFilterVal('filterReligiosity', '0')) || 0;
  if (rel > 0) filtered = filtered.filter(p => p.religiosity >= rel);

  const compat = parseInt(getFilterVal('filterCompat', '0')) || 0;
  if (compat > 0) filtered = filtered.filter(p => p.compat >= compat);

  // Sort by compatibility
  filtered.sort((a, b) => b.compat - a.compat);

  return filtered;
}

function applySearch() {
  const results = filterProfiles();
  const container = document.getElementById('searchResults');
  const noRes = document.getElementById('noResults');
  
  if (!container) return;

  if (results.length === 0) {
    container.innerHTML = '';
    if (noRes) noRes.style.display = 'block';
    return;
  }
  if (noRes) noRes.style.display = 'none';

  container.innerHTML = results.map(p => `
    <div class="profile-card">
      <div class="avatar" style="position:relative">
        ${p.gender === 'male' ? '👨' : '👩'}
        ${p.online ? '<span style="position:absolute;bottom:0;right:0;width:16px;height:16px;background:#2E7D32;border-radius:50%;border:2px solid white"></span>' : ''}
      </div>
      <div class="name">${p.name} ${p.verified === 'platinum' ? '✦' : ''}</div>
      <div style="margin:4px 0">${onlineStatusHTML(p)}</div>
      <div class="meta">${p.age} سنة · ${p.city} · ${p.edu}</div>
      <div class="badges">
        <span class="badge">${p.job}</span>
        <span class="badge">${p.status}</span>
        <span class="verification-tier tier-${p.verified}" style="font-size:10px">${p.verified === 'platinum' ? '✦ بلاتيني' : p.verified === 'gold' ? '✦ ذهبي' : '✦ فضي'}</span>
        <span class="badge">${p.tribe}</span>
      </div>
      <div style="font-size:12px;color:var(--brown);opacity:0.7;margin:4px 0">
        ${p.jobType} · ${p.salary} · ${p.housing}
      </div>
      ${!p.online && p.lastSeenHours > 0 ? `<div style="font-size:11px;color:#9E9E9E;margin:2px 0">آخر ظهور: ${formatLastSeen(p.lastSeenHours)}</div>` : ''}
      <div class="compat">
        نسبة التوافق: <strong>${p.compat}%</strong>
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary btn-sm" onclick="showProfileDetail(${p.id})">← عرض الملف</button>
        <button class="btn btn-outline btn-sm" onclick="showContactModal(${p.id})">📩 تواصل</button>
        <button class="btn btn-sm" style="background:var(--gold-light);color:var(--gold-dark);border:1px solid var(--gold)" onclick="addInterest(${p.id})">💚 إعجاب</button>
        <button class="btn btn-sm" style="background:var(--cream);color:#C62828;border:1px solid #FFCDD2;font-size:11px" onclick="reportUser(${p.id})">⚠️ بلاغ</button>
      </div>
    </div>
  `).join('');
}

function toggleSearchMode() {
  const mode = document.getElementById('searchMode')?.value;
  const info = document.getElementById('aiSearchInfo');
  if (info) info.style.display = mode === 'ai' ? 'block' : 'none';
}

function updateSearchQuota() {
  if (isLoggedIn() && AppState.subscription.tier === 'free') {
    useSearchQuota();
  }
}

function resetFilters() {
  ['filterCity','filterAgeFrom','filterAgeTo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  ['filterStatus','filterOnline','filterCountry','filterEdu','filterTribe','filterReligiosity'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.selectedIndex = 0;
  });
  const compat = document.getElementById('filterCompat');
  if (compat) compat.value = 50;
  const gender = document.getElementById('filterGender');
  if (gender && isLoggedIn()) gender.value = getGenderFilter();
  applySearch();
  showToast('✓ تم إعادة تعيين جميع الفلاتر');
}

function showProfileDetail(id) {
  const p = mockProfiles.find(x => x.id === id);
  if (!p) return;
  const avatar = p.gender === 'male' ? '👨' : '👩';
  showModal(`
    <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:16px">
      <h3 style="color:var(--primary)">${p.name}</h3>
      <span style="font-size:12px">${onlineStatusHTML(p)}</span>
    </div>
    <div style="text-align:center;margin:12px 0">
      <div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,var(--primary-light),var(--gold-light));display:flex;align-items:center;justify-content:center;font-size:40px;margin:0 auto">${avatar}</div>
    </div>
    <div style="background:var(--gold-light);padding:12px;border-radius:var(--radius-sm);margin-bottom:12px;font-size:13px;text-align:center;color:var(--brown-dark)">
      "${p.desc}"
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px">
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>العمر:</strong> ${p.age}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>المدينة:</strong> ${p.city}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>الوظيفة:</strong> ${p.job} (${p.jobType})</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>التعليم:</strong> ${p.edu}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>الحالة:</strong> ${p.status}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>القبلية:</strong> ${p.tribe}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>الطول:</strong> ${p.height} سم</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>البشرة:</strong> ${p.skin}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>الدخل:</strong> ${p.salary}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>السكن:</strong> ${p.housing}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>التدين:</strong> ${'🟢'.repeat(Math.floor(p.religiosity/20))} ${p.religiosity}%</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>التوافق:</strong> <span style="color:var(--primary);font-weight:700">${p.compat}%</span></div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>التوثيق:</strong> <span class="verification-tier tier-${p.verified}">${p.verified}</span></div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>آخر ظهور:</strong> ${formatLastSeen(p.lastSeenHours)}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>التدخين:</strong> ${p.smoking}</div>
      <div style="padding:8px;background:var(--cream);border-radius:6px"><strong>الأطفال:</strong> ${p.children}</div>
    </div>
    <div style="margin-top:16px;text-align:center">
      <button class="btn btn-primary" onclick="showContactModal(${p.id});hideModal()">📩 تواصل مع ${p.name}</button>
    </div>
  `);
}

function showContactModal(id) {
  const p = mockProfiles.find(x => x.id === id);
  if (!p) return;
  if (!isLoggedIn()) { showToast('الرجاء تسجيل الدخول أولاً', 'error'); return; }

  const s = AppState.subscription;
  if (s.tier === 'free') {
    if (s.lastReset !== todayStr()) { s.searchesToday = 0; s.messagesToday = 0; s.lastReset = todayStr(); }
    if (s.messagesToday >= s.maxMessages) {
      showToast(`⚠️ وصلت للحد الأقصى من الرسائل اليومية (${s.maxMessages}). اشتراك مميز يتيح تواصل غير محدود.`, 'gold');
      return;
    }
    s.messagesToday++;
    saveState();
  }

  showModal(`
    <h3>تواصل مع ${p.name}</h3>
    <div style="background:var(--primary-light);padding:16px;border-radius:var(--radius-sm);margin-bottom:16px">
      <p style="font-size:13px;color:var(--primary);margin-bottom:8px">
        🛡️ سيتم التواصل عبر <strong>الوسيط الذكي</strong> — مزيج من الذكاء الاصطناعي ومشرف بشري لضمان الالتزام بالضوابط الشرعية.
      </p>
      <p style="font-size:12px;color:var(--brown)">${s.tier === 'free' ? `⚡ متبقي لك ${s.maxMessages - s.messagesToday} رسالة مجانية اليوم` : '✦ حساب مميز — تواصل غير محدود'}</p>
    </div>
    <div class="form-group">
      <label class="form-label">رسالة مبدئية (اختياري)</label>
      <textarea class="form-textarea" id="contactMsg" placeholder="اكتب رسالة قصيرة..." rows="3"></textarea>
    </div>
    <div style="display:flex;gap:12px">
      <button class="btn btn-primary" onclick="submitContact(${p.id})">إرسال الطلب ✓</button>
      <button class="btn btn-outline" onclick="hideModal()">إلغاء</button>
    </div>
  `);
}

function submitContact(id) {
  const p = mockProfiles.find(x => x.id === id);
  const msg = document.getElementById('contactMsg')?.value || '';
  // AI Filter: check message before sending
  if (msg) {
    const filtered = ChatFilter.filterMessage(msg, AppState.user?.name || 'أنت', p.name);
    if (filtered) {
      showToast(`🚨 تم حظر الرسالة: ${filtered.reasons.map(r => r.type).join('، ')}`, 'error');
      hideModal();
      return;
    }
  }
  // Add to messages
  AppState.messages.push({
    id: Date.now(), from: p.name, to: AppState.user?.name,
    msg: msg || 'طلب تواصل', date: new Date().toISOString(),
    status: 'مرسل', via: 'الوسيط الذكي'
  });
  saveState();
  showToast(`✓ تم إرسال طلب التواصل إلى ${p.name}`);
  hideModal();
}

function initSearch() {
  // Recalculate compatibility based on user's compass + priorities
  recalcAllCompat();
  // Set gender filter based on user
  const genderEl = document.getElementById('filterGender');
  if (genderEl && isLoggedIn()) {
    const gf = getGenderFilter();
    genderEl.innerHTML = `<option value="${gf}" selected>${gf === 'female' ? 'أنثى' : 'ذكر'} (تلقائي)</option>`;
  }
  toggleSearchMode();
  applySearch();
}

/* ========== PROFILE COMPLETION ========== */
function calcProfileCompletion(user) {
  const fields = [
    user.name, user.email, user.phone, user.country, user.city,
    user.age, user.maritalStatus, user.education, user.job, user.height,
    user.smoking, user.prayer, user.bio
  ];
  if (user.gender === 'female') fields.push(user.hijab);
  const filled = fields.filter(f => f && f !== '' && f !== 'single').length;
  const total = fields.length;
  return Math.round((filled / total) * 100);
}

function getCompletionColor(pct) {
  if (pct >= 80) return 'var(--primary)';
  if (pct >= 50) return 'var(--gold)';
  return '#C62828';
}
function getCompletionEmoji(pct) {
  if (pct >= 80) return '🌟';
  if (pct >= 50) return '💪';
  return '📋';
}

/* ========== PROFILE ========== */
function renderProfile() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  
  const u = AppState.user;
  const compPct = calcProfileCompletion(u);
  return `
  <div class="section">
    <div class="auth-container fade-in" style="max-width:550px">
      <div style="text-align:center;margin-bottom:24px">
        <div style="position:relative;display:inline-block">
          <div class="avatar-circle" style="width:100px;height:100px;font-size:48px;margin:0 auto 12px">${u.gender === 'female' ? '👩' : '👨'}</div>
          <div style="position:absolute;bottom:10px;right:-5px;font-size:22px">${getCompletionEmoji(compPct)}</div>
        </div>
        <h3 style="color:var(--primary);font-size:22px">${u.name}</h3>
        <span class="verification-tier tier-${u.verificationTier}">${u.verificationTier === 'platinum' ? '✦' : u.verificationTier === 'gold' ? '✦' : '✦'} ${u.verificationTier === 'platinum' ? 'بلاتيني' : u.verificationTier === 'gold' ? 'ذهبي' : 'فضي'}</span>
      </div>

      <div style="margin-bottom:20px;padding:16px;background:var(--cream);border-radius:var(--radius-sm)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span style="font-size:13px;font-weight:600;color:var(--brown-dark)">${getCompletionEmoji(compPct)} اكتمال الملف الشخصي</span>
          <span style="font-size:15px;font-weight:700;color:${getCompletionColor(compPct)}">${compPct}%</span>
        </div>
        <div style="height:8px;background:#E0D5C5;border-radius:10px;overflow:hidden">
          <div style="height:100%;width:${compPct}%;background:${getCompletionColor(compPct)};border-radius:10px;transition:width 0.5s"></div>
        </div>
        <p style="font-size:11px;color:var(--brown);opacity:0.7;margin-top:4px">
          ${compPct < 50 ? 'أضف المزيد من المعلومات لزيادة فرص التوافق' : compPct < 80 ? 'ملفك في الطريق الصحيح! أضف التفاصيل المتبقية' : '🌟 ملف متكامل - فرص توافق ممتازة!'}
        </p>
      </div>

      <div class="card-soft" style="padding:20px;border-radius:var(--radius);margin-bottom:20px">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:14px">
          <div><strong>البريد:</strong> ${u.email || '—'}</div>
          <div><strong>الجوال:</strong> ${u.phone || '—'}</div>
          <div><strong>الدولة:</strong> ${u.country || '—'}</div>
          <div><strong>المدينة:</strong> ${u.city || '—'}</div>
          <div><strong>العمر:</strong> ${u.age || '—'}</div>
          <div><strong>الحالة:</strong> ${u.maritalStatus === 'single' ? 'أعزب' : u.maritalStatus === 'divorced' ? 'مطلق' : u.maritalStatus === 'widowed' ? 'أرمل' : u.maritalStatus || '—'}</div>
          <div><strong>التعليم:</strong> ${u.education || '—'}</div>
          <div><strong>المهنة:</strong> ${u.job || '—'}</div>
          <div><strong>الطول:</strong> ${u.height ? u.height + ' سم' : '—'}</div>
          <div><strong>التدخين:</strong> ${u.smoking || '—'}</div>
          ${u.gender === 'female' ? `<div><strong>الحجاب:</strong> ${u.hijab || '—'}</div>` : ''}
          <div><strong>الصلاة:</strong> ${u.prayer || '—'}</div>
          <div><strong>النوع:</strong> ${u.type === 'family' ? 'عائلة' : 'فرد'}</div>
          ${u.type === 'family' ? `<div><strong>الأبناء:</strong> ${u.childrenCount || '—'}</div>` : ''}
        </div>
        ${u.bio ? `
        <div style="margin-top:12px;padding-top:12px;border-top:1px solid #F0E8E8">
          <strong style="font-size:13px">📝 عن نفسي:</strong>
          <p style="font-size:13px;color:var(--brown);margin-top:6px;line-height:1.6">${u.bio}</p>
        </div>` : ''}
      </div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="showEditProfileModal()">✏️ تعديل الملف الشخصي</button>
        <button class="btn btn-ghost" onclick="navigate('dashboard')">العودة للوحة التحكم</button>
      </div>
    </div>
  </div>`;
}

function showEditProfileModal() {
  const u = AppState.user;
  const sel = (v) => v ? 'selected' : '';
  const countryOpts = ['SA','AE','QA','KW','BH','OM','EG','JO','IQ','SY','PS','LB','MA','DZ','TN','LY','SD','YE','Other'].map(c => {
    const names = {SA:'السعودية',AE:'الإمارات',QA:'قطر',KW:'الكويت',BH:'البحرين',OM:'عُمان',EG:'مصر',JO:'الأردن',IQ:'العراق',SY:'سوريا',PS:'فلسطين',LB:'لبنان',MA:'المغرب',DZ:'الجزائر',TN:'تونس',LY:'ليبيا',SD:'السودان',YE:'اليمن',Other:'أخرى'};
    return `<option value="${c}" ${sel(u.country === c)}>${names[c]||c}</option>`;
  }).join('');
  const eduOpts = ['ثانوي','دبلوم','بكالوريوس','ماجستير','دكتوراه'].map(e => `<option value="${e}" ${sel(u.education === e)}>${e}</option>`).join('');
  const smokeOpts = ['لا','نادراً','أحياناً','مدخن','أقلعت'].map(e => `<option value="${e}" ${sel(u.smoking === e)}>${e === 'لا' ? 'لا أدخن' : e}</option>`).join('');
  const hijabOpts = ['ملتزمة','نقاب','غير ملتزمة'].map(e => `<option value="${e}" ${sel(u.hijab === e)}>${e}</option>`).join('');
  const prayerOpts = ['دائماً','أغلبها','بعضها'].map(e => `<option value="${e}" ${sel(u.prayer === e)}>${e === 'دائماً' ? 'أصلي الفروض الخمسة جميعها' : e === 'أغلبها' ? 'أغلب الأوقات' : 'أحياناً'}</option>`).join('');
  const statusOpts = [
    {v:'single',l:'أعزب/عزباء'},{v:'divorced',l:'مطلق/مطلقة'},{v:'widowed',l:'أرمل/أرملة'}
  ].map(s => `<option value="${s.v}" ${sel(u.maritalStatus === s.v)}>${s.l}</option>`).join('');

  showModal(`
    <h3>✏️ تعديل الملف الشخصي</h3>
    <form onsubmit="saveProfileEdit(event)" style="margin-top:12px">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">الاسم</label>
          <input class="form-input" name="name" value="${u.name || ''}" required>
        </div>
        <div class="form-group">
          <label class="form-label">العمر</label>
          <input class="form-input" name="age" type="number" min="18" max="80" value="${u.age || ''}">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">الدولة</label>
          <select class="form-select" name="country">
            <option value="">اختر</option>
            ${countryOpts}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">المدينة</label>
          <input class="form-input" name="city" value="${u.city || ''}">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">الحالة الاجتماعية</label>
          <select class="form-select" name="maritalStatus">
            ${statusOpts}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">التعليم</label>
          <select class="form-select" name="education">
            <option value="">اختر</option>
            ${eduOpts}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">المهنة</label>
          <input class="form-input" name="job" value="${u.job || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">الطول (سم)</label>
          <input class="form-input" name="height" type="number" min="100" max="250" value="${u.height || ''}">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">التدخين</label>
          <select class="form-select" name="smoking">
            <option value="">اختر</option>
            ${smokeOpts}
          </select>
        </div>
        <div class="form-group" id="editHijabField" style="display:${u.gender === 'female' ? '' : 'none'}">
          <label class="form-label">الحجاب</label>
          <select class="form-select" name="hijab">
            <option value="">اختر</option>
            ${hijabOpts}
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">الالتزام بالصلاة</label>
        <select class="form-select" name="prayer">
          <option value="">اختر</option>
          ${prayerOpts}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">السيرة الذاتية / عن نفسي</label>
        <textarea class="form-textarea" name="bio" rows="3">${u.bio || ''}</textarea>
      </div>
      <div style="display:flex;gap:12px;margin-top:16px">
        <button type="submit" class="btn btn-primary">💾 حفظ</button>
        <button type="button" class="btn btn-outline" onclick="hideModal()">إلغاء</button>
      </div>
    </form>
  `);
}

function saveProfileEdit(e) {
  e.preventDefault();
  const data = new FormData(e.target);
  const u = AppState.user;
  const fields = ['name','age','country','city','maritalStatus','education','job','height','smoking','hijab','prayer','bio'];
  fields.forEach(f => { if (data.get(f) !== null) u[f] = data.get(f); });
  saveState();
  hideModal();
  renderPage();
  showToast('✓ تم حفظ التعديلات بنجاح');
}

/* ========== SEARCH PREFERENCES ========== */
function renderSearchPrefs() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  const p = AppState.searchPrefs || {};
  return `
  <div class="section">
    <div class="auth-container fade-in" style="max-width:550px">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px;margin-bottom:8px">🎯</div>
        <h2 style="color:var(--primary);font-size:26px">تفضيلات البحث</h2>
        <p style="color:var(--brown);opacity:0.7">حدد معايير شريك الحياة المثالي لتحصل على توصيات أدق</p>
      </div>
      <form onsubmit="saveSearchPrefs(event)" style="background:var(--cream);padding:24px;border-radius:var(--radius-sm)">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">العمر من</label>
            <input class="form-input" name="minAge" type="number" min="18" max="80" value="${p.minAge || ''}" placeholder="18">
          </div>
          <div class="form-group">
            <label class="form-label">العمر إلى</label>
            <input class="form-input" name="maxAge" type="number" min="18" max="80" value="${p.maxAge || ''}" placeholder="60">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">أقصى مسافة (كم)</label>
            <input class="form-input" name="maxDistance" type="number" min="0" max="50000" value="${p.maxDistance || ''}" placeholder="500">
          </div>
          <div class="form-group">
            <label class="form-label">الحالة الاجتماعية المفضلة</label>
            <select class="form-select" name="maritalStatusPreference">
              <option value="">الكل</option>
              <option value="single" ${p.maritalStatusPreference === 'single' ? 'selected' : ''}>أعزب/عزباء</option>
              <option value="divorced" ${p.maritalStatusPreference === 'divorced' ? 'selected' : ''}>مطلق/مطلقة</option>
              <option value="widowed" ${p.maritalStatusPreference === 'widowed' ? 'selected' : ''}>أرمل/أرملة</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">المؤهل التعليمي المفضل</label>
            <select class="form-select" name="preferredEducation">
              <option value="">الكل</option>
              ${['ثانوي','دبلوم','بكالوريوس','ماجستير','دكتوراه'].map(e => `<option value="${e}" ${p.preferredEducation === e ? 'selected' : ''}>${e}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">تفضيل التدخين</label>
            <select class="form-select" name="smokingPreference">
              <option value="">الكل</option>
              <option value="no" ${p.smokingPreference === 'no' ? 'selected' : ''}>غير مدخن</option>
              <option value="indifferent" ${p.smokingPreference === 'indifferent' ? 'selected' : ''}>لا يهم</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">الدولة المفضلة</label>
          <select class="form-select" name="countryPreference">
            <option value="">الكل</option>
            ${['SA','AE','QA','KW','BH','OM','EG','JO','IQ','SY','PS','LB','MA','DZ','TN','LY','SD','YE'].map(c => `<option value="${c}" ${p.countryPreference === c ? 'selected' : ''}>${c === 'SA' ? 'السعودية' : c === 'AE' ? 'الإمارات' : c === 'QA' ? 'قطر' : c === 'KW' ? 'الكويت' : c === 'BH' ? 'البحرين' : c === 'OM' ? 'عُمان' : c === 'EG' ? 'مصر' : c === 'JO' ? 'الأردن' : c === 'IQ' ? 'العراق' : c === 'SY' ? 'سوريا' : c === 'PS' ? 'فلسطين' : c === 'LB' ? 'لبنان' : c === 'MA' ? 'المغرب' : c === 'DZ' ? 'الجزائر' : c === 'TN' ? 'تونس' : c === 'LY' ? 'ليبيا' : c === 'SD' ? 'السودان' : c === 'YE' ? 'اليمن' : c}</option>`).join('')}
          </select>
        </div>
        <div style="margin-top:8px">
          <p style="font-size:12px;color:var(--brown);opacity:0.7">💡 سيتم استخدام هذه التفضيلات لتحسين نتائج البحث وتصفية التوصيات تلقائياً</p>
        </div>
        <div style="display:flex;gap:12px;margin-top:20px">
          <button type="submit" class="btn btn-primary" style="flex:1;justify-content:center">💾 حفظ التفضيلات</button>
          <button type="button" class="btn btn-ghost" onclick="navigate('search')">🔍 تطبيق على البحث</button>
        </div>
      </form>
      <div style="text-align:center;margin-top:16px">
        <button class="btn btn-outline btn-sm" onclick="navigate('dashboard')">← العودة</button>
      </div>
    </div>
  </div>`;
}

function saveSearchPrefs(e) {
  e.preventDefault();
  const data = new FormData(e.target);
  const p = AppState.searchPrefs || {};
  ['minAge','maxAge','maxDistance','maritalStatusPreference','preferredEducation','smokingPreference','countryPreference'].forEach(f => {
    const val = data.get(f);
    if (val !== null) p[f] = val;
  });
  AppState.searchPrefs = p;
  saveState();
  showToast('✓ تم حفظ تفضيلات البحث');
}

/* ========== PROPOSAL ROOM ========== */
function renderProposal() {
  return `
  <div class="proposal-room fade-in">
    <div style="text-align:center;margin-bottom:40px">
      <div style="font-size:48px;margin-bottom:8px">💍</div>
      <h2 style="color:var(--primary);font-size:28px">غرفة الإيجاب الإلكترونية</h2>
      <p style="color:var(--brown);opacity:0.7">عقد زواج عن بعد بحضور الطرفين وأولياء الأمور والمأذون</p>
    </div>

    <div class="proposal-timeline">
      <div class="timeline-step done">
        <div class="num">✓</div>
        <div class="label">الاتفاق المبدئي</div>
      </div>
      <div class="timeline-step active">
        <div class="num">2</div>
        <div class="label">تحديد الموعد</div>
      </div>
      <div class="timeline-step">
        <div class="num">3</div>
        <div class="label">غرفة الإيجاب</div>
      </div>
      <div class="timeline-step">
        <div class="num">4</div>
        <div class="label">توثيق العقد</div>
      </div>
    </div>

    <div class="proposal-stage">
      <div class="stage-icon">💍</div>
      <h2>غرفة الإيجاب الإلكترونية</h2>
      <p style="color:var(--brown);opacity:0.7;margin-bottom:24px">بسم الله الرحمن الرحيم • {إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ}</p>

      <div class="participants">
        <div class="participant">
          <div class="p-avatar">👨</div>
          <div class="p-name">أحمد السلمي</div>
          <div class="p-role">الزوج</div>
        </div>
        <div class="participant" style="border:2px solid var(--gold)">
          <div class="p-avatar" style="color:var(--gold)">📜</div>
          <div class="p-name">عقد النكاح</div>
          <div class="p-role">الإيجاب والقبول</div>
        </div>
        <div class="participant">
          <div class="p-avatar">👩</div>
          <div class="p-name">سارة العتيبي</div>
          <div class="p-role">الزوجة</div>
        </div>
      </div>

      <div style="background:var(--cream);padding:20px;border-radius:var(--radius-sm);margin:24px 0">
        <h4 style="color:var(--primary);margin-bottom:12px">👥 الحضور</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px">
          <div style="text-align:center">
            <div style="font-size:28px">👨‍👩‍👧‍👦</div>
            <div style="font-size:13px;font-weight:600">ولي أمر الزوجة</div>
            <div style="font-size:12px;color:var(--brown)">متصل</div>
          </div>
          <div style="text-align:center">
            <div style="font-size:28px">🕌</div>
            <div style="font-size:13px;font-weight:600">المأذون الشرعي</div>
            <div style="font-size:12px;color:var(--brown)">متصل</div>
          </div>
          <div style="text-align:center">
            <div style="font-size:28px">👤</div>
            <div style="font-size:13px;font-weight:600">الوسيط الذكي</div>
            <div style="font-size:12px;color:var(--brown)">نشط</div>
          </div>
          <div style="text-align:center">
            <div style="font-size:28px">👥</div>
            <div style="font-size:13px;font-weight:600">الشهود</div>
            <div style="font-size:12px;color:var(--brown)">2 شاهد</div>
          </div>
        </div>
      </div>

      <div style="background:var(--primary-light);padding:20px;border-radius:var(--radius-sm);margin:24px 0">
        <p style="font-weight:600;color:var(--primary);margin-bottom:8px">📜 صيغة الإيجاب والقبول</p>
        <p style="font-size:14px;color:var(--brown);line-height:2">
          "أنا ${AppState.user?.name || 'الزوج'} أتقدم للزواج من ${'سارة العتيبي'} على سنة الله ورسوله، وبالمهر المتفق عليه..."
        </p>
      </div>

      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary btn-lg" onclick="showToast('✓ تم إتمام عقد النكاح - بارك الله للزوجين')">💍 إتمام عقد النكاح</button>
        <button class="btn btn-gold" onclick="showToast('📹 بدء تسجيل الجلسة')">📹 تسجيل الجلسة</button>
        <button class="btn btn-outline">توثيق العقد</button>
      </div>

      <div style="margin-top:16px;padding:12px;background:#FFF3E0;border-radius:var(--radius-sm)">
        <p style="font-size:13px;color:#E65100">⚡ جميع الإجراءات متوافقة مع الضوابط الشرعية والقانونية. يتم توثيق الجلسة وتخزينها بشكل آمن.</p>
      </div>
    </div>
  </div>`;
}

/* ========== ACADEMY ========== */
function renderAcademy() {
  const courses = [
    { icon: '📖', title: 'الاستعداد للزواج', desc: 'مفاهيم أساسية، الاستخارة، الموازنة بين العقل والقلب', status: 'required', progress: 0 },
    { icon: '💬', title: 'المهارات الزوجية', desc: 'فن الحوار، إدارة الخلافات، التوقعات الواقعية', status: 'required', progress: 0 },
    { icon: '💰', title: 'التخطيط المالي للأسرة', desc: 'الميزانية، الادخار، الحقوق المالية بين الزوجين', status: 'required', progress: 0 },
    { icon: '🕌', title: 'الأحكام الشرعية في الزواج', desc: 'أحكام النكاح، الحقوق والواجبات، الطلاق وآثاره', status: 'required', progress: 0 },
    { icon: '🧠', title: 'الصحة النفسية للزوجين', desc: 'الذكاء العاطفي، التعامل مع الضغوط، بناء الثقة', status: 'optional', progress: 0 },
    { icon: '👨‍👩‍👧‍👦', title: 'تربية الأبناء', desc: 'أسس التربية الإسلامية، التعامل مع المراحل العمرية', status: 'optional', progress: 0 },
  ];

  return `
  <div class="section">
    <div style="text-align:center;margin-bottom:40px">
      <div style="font-size:48px;margin-bottom:8px">📚</div>
      <h2 style="color:var(--primary);font-size:28px">أكاديمية الحياة الزوجية</h2>
      <p style="color:var(--brown);opacity:0.7">منهج تعليمي متكامل لبناء أسرة مستقرة</p>
      <div style="margin-top:16px;padding:12px;background:var(--gold-light);border-radius:var(--radius-sm);display:inline-block">
        <span style="font-weight:600;color:var(--gold-dark)">⭐ الدورات الإلزامية مطلوبة قبل فتح البحث</span>
      </div>
    </div>

    <div style="max-width:700px;margin:0 auto">
      ${courses.map((c, i) => `
        <div class="course-card hover-lift">
          <div class="c-icon">${c.icon}</div>
          <div class="c-info">
            <div class="c-title">${c.title}</div>
            <div class="c-desc">${c.desc}</div>
          </div>
          <span class="tag ${c.status === 'required' ? 'tag-gold' : 'tag-accent'}">${c.status === 'required' ? 'إلزامي' : 'اختياري'}</span>
          <button class="btn btn-sm ${c.status === 'required' ? 'btn-primary' : 'btn-ghost'}" onclick="showToast('📖 تم فتح الدورة')">ابدأ</button>
        </div>
      `).join('')}
    </div>

    <div style="text-align:center;margin-top:32px">
      <button class="btn btn-gold" onclick="showToast('📜 قريباً: شهادة إتمام التأهيل الزواجي')">📜 شهادة التأهيل الزواجي</button>
    </div>
  </div>`;
}

/* ========== MENTORSHIP ========== */
function renderMentorship() {
  const mentors = [
    { name: 'أبو خالد', role: 'متزوج منذ 5 سنوات', topic: 'التوفيق بين العمل والحياة الأسرية', rating: 4.8 },
    { name: 'أم عبدالله', role: 'متزوجة منذ 8 سنوات', topic: 'فن التعامل مع الزوج', rating: 4.9 },
    { name: 'أبو محمد', role: 'متزوج منذ 3 سنوات', topic: 'اختيار الشريك المناسب', rating: 4.7 },
  ];

  return `
  <div class="section">
    <div style="text-align:center;margin-bottom:40px">
      <div style="font-size:48px;margin-bottom:8px">🤝</div>
      <h2 style="color:var(--primary);font-size:28px">الإرشاد التكافلي</h2>
      <p style="color:var(--brown);opacity:0.7">أعضاء سبق لهم الزواج عبر ود يرشدون الباحثين الجدد</p>
    </div>

    <div style="max-width:700px;margin:0 auto">
      ${mentors.map(m => `
        <div class="card hover-lift" style="margin-bottom:16px;cursor:pointer;border-top:3px solid var(--gold)">
          <div style="display:flex;align-items:center;gap:16px">
            <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,var(--gold-light),var(--primary-light));display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0">${m.role.includes('متزوجة') ? '👩' : '👨'}</div>
            <div style="flex:1">
              <div style="font-weight:600;color:var(--brown-dark)">${m.name}</div>
              <div style="font-size:13px;color:var(--brown);margin:2px 0">${m.role}</div>
              <span class="tag tag-primary">💡 ${m.topic}</span>
            </div>
            <div style="text-align:center">
              <div style="color:var(--gold);font-weight:700;font-size:20px">⭐ ${m.rating}</div>
              <div style="font-size:11px;color:var(--brown)">تقييم</div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="showToast('✓ تم إرسال طلب الإرشاد')">تواصل</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div style="text-align:center;margin-top:24px">
      <button class="btn btn-outline" onclick="showToast('شكراً لاهتمامك! سيتم التواصل معك')">🙋 أريد أن أصبح مرشداً</button>
    </div>
  </div>`;
}

/* ========== SUBSCRIPTION PAGE ========== */
function renderSubscription() {
  const s = AppState.subscription || { tier: 'free', messagesToday: 0, searchesToday: 0, maxMessages: 5, maxSearches: 10, lastReset: '' };
  const plans = [
    { tier: 'free', name: 'مجاني', price: '0', icon: '⭐', searches: 10, msgs: 5, aiSearch: false, familyMode: false, priority: 'أساسي', compass: true, academy: false },
    { tier: 'gold', name: 'ذهبي', price: '29', icon: '✦', searches: -1, msgs: -1, aiSearch: true, familyMode: true, priority: 'متقدم', compass: true, academy: true },
    { tier: 'platinum', name: 'بلاتيني', price: '59', icon: '👑', searches: -1, msgs: -1, aiSearch: true, familyMode: true, priority: 'VIP', compass: true, academy: true },
  ];

  return `
  <div class="section">
    <div style="text-align:center;margin-bottom:40px">
      <div style="font-size:48px;margin-bottom:8px">⚡</div>
      <h2 style="color:var(--primary);font-size:28px">باقات الاشتراك</h2>
      <p style="color:var(--brown);opacity:0.7">اختر الباقة المناسبة لرحلتك الزوجية</p>
      ${isLoggedIn() ? `<p style="margin-top:8px;font-size:13px;color:var(--gold-dark);background:var(--gold-light);display:inline-block;padding:6px 20px;border-radius:50px">
        باشتراكك الحالي: <strong>${plans.find(p => p.tier === s.tier)?.name || 'مجاني'}</strong>
      </p>` : ''}
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;max-width:1000px;margin:0 auto">
      ${plans.map((plan, idx) => {
        const isCurrent = isLoggedIn() && s.tier === plan.tier;
        const isPopular = plan.tier === 'gold';
        return `
        <div class="card ${isPopular ? 'pricing-popular' : ''} ${isCurrent ? 'card-accent' : ''}" style="text-align:center;position:relative;">
          <div style="font-size:48px;margin:16px 0 8px">${plan.icon}</div>
          <h3 style="color:var(--primary);font-size:22px">${plan.name}</h3>
          <div style="margin:16px 0">
            <span style="font-size:40px;font-weight:800;color:${plan.tier === 'free' ? 'var(--brown)' : 'var(--gold)'}">${plan.price}</span>
            <span style="color:var(--brown);opacity:0.7">${plan.tier === 'free' ? '' : 'ريال/شهر'}</span>
          </div>
          <ul style="list-style:none;text-align:right;padding:0;margin:16px 0;font-size:14px">
            <li style="padding:8px 0;border-bottom:1px solid #F0E8D8">✓ ${plan.searches === -1 ? '<strong>غير محدود</strong>' : plan.searches + ' عمليات بحث/يوم'} </li>
            <li style="padding:8px 0;border-bottom:1px solid #F0E8D8">✓ ${plan.msgs === -1 ? '<strong>رسائل غير محدودة</strong>' : plan.msgs + ' رسائل/يوم'}</li>
            <li style="padding:8px 0;border-bottom:1px solid #F0E8D8">${plan.aiSearch ? '✓' : '✗'} الباحث الآلي الذكي</li>
            <li style="padding:8px 0;border-bottom:1px solid #F0E8D8">${plan.familyMode ? '✓' : '✗'} وضع العائلات</li>
            <li style="padding:8px 0;border-bottom:1px solid #F0E8D8">${plan.academy ? '✓' : '✗'} أكاديمية الزواج كاملة</li>
            <li style="padding:8px 0;border-bottom:1px solid #F0E8D8">${plan.priority} دعم فني</li>
          </ul>
          ${isCurrent ? '<div style="background:var(--primary-light);color:var(--primary);padding:10px;border-radius:var(--radius-sm);font-weight:600">✓ باشتراكك الحالي</div>'
            : `<button class="btn ${plan.tier === 'free' ? 'btn-outline' : 'btn-gold'} btn-lg" style="width:100%;justify-content:center" 
                onclick="${isLoggedIn() ? `upgradeSubscription('${plan.tier}')` : "navigate('login')"}">
                ${plan.price === '0' ? 'مجاني' : 'اشترك الآن'}
              </button>`}
        </div>`;
      }).join('')}
    </div>

    ${isLoggedIn() ? `
    <div class="divider-light"></div>
    <div style="max-width:700px;margin:24px auto 0">
      <h3 style="color:var(--primary);margin-bottom:16px;text-align:center">📊 استخدامك اليومي</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="stat-card-modern" style="border-top-color:${s.tier === 'free' && s.searchesToday >= s.maxSearches ? '#C62828' : 'var(--primary)'}">
          <div class="stat-icon">🔍</div>
          <div class="stat-value" style="color:${s.tier === 'free' && s.searchesToday >= s.maxSearches ? '#C62828' : 'var(--primary)'}">${s.searchesToday}</div>
          <div class="stat-label">عمليات بحث اليوم</div>
          <div style="font-size:11px;color:var(--brown);opacity:0.6;margin-top:4px">${s.tier === 'free' ? `الحد: ${s.maxSearches}/يوم` : 'غير محدود ✓'}</div>
        </div>
        <div class="stat-card-modern" style="border-top-color:${s.tier === 'free' && s.messagesToday >= s.maxMessages ? '#C62828' : 'var(--primary)'}">
          <div class="stat-icon">💬</div>
          <div class="stat-value" style="color:${s.tier === 'free' && s.messagesToday >= s.maxMessages ? '#C62828' : 'var(--primary)'}">${s.messagesToday}</div>
          <div class="stat-label">رسائل اليوم</div>
          <div style="font-size:11px;color:var(--brown);opacity:0.6;margin-top:4px">${s.tier === 'free' ? `الحد: ${s.maxMessages}/يوم` : 'غير محدود ✓'}</div>
        </div>
      </div>
      ${s.tier === 'free' ? '<p style="text-align:center;margin-top:16px;font-size:13px;color:var(--brown)">💡 الترقية إلى ذهبي تمنحك استخداماً غير محدود</p>' : ''}
    </div>` : ''}
  </div>`;
}

function upgradeSubscription(tier) {
  AppState.subscription.tier = tier;
  if (tier === 'gold') { AppState.subscription.maxSearches = -1; AppState.subscription.maxMessages = -1; }
  if (tier === 'platinum') { AppState.subscription.maxSearches = -1; AppState.subscription.maxMessages = -1; }
  saveState();
  showToast(`✓ تم الترقية إلى الباقة ${tier === 'gold' ? 'الذهبية' : 'البلاتينية'} بنجاح!`);
  setTimeout(() => navigate('subscription'), 300);
}

/* ========== NOTIFICATION SETTINGS ========== */
function renderNotificationSettings() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  const n = AppState.notificationPrefs || { email: true, whatsapp: false, push: true, newMatch: true, newMessage: true, proposalUpdate: true, promos: false };
  const s = AppState.subscription;

  return `
  <div class="section">
    <div class="auth-container fade-in" style="max-width:600px">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px;margin-bottom:8px">🔔</div>
        <h2 style="color:var(--primary);font-size:26px">إعدادات الإشعارات</h2>
        <p style="color:var(--brown);opacity:0.7">تحكم في الإشعارات التي ترسلها المنصة لك</p>
        ${s.tier === 'free' ? '<p style="font-size:12px;color:var(--gold-dark);margin-top:8px">💡 اشتراك ذهبي يتيح إشعارات واتساب فورية</p>' : ''}
      </div>

      <div style="margin-bottom:20px">
        <h4 style="color:var(--primary);margin-bottom:12px;font-size:15px">📱 وسائل الإشعار</h4>
        <div class="card" style="padding:16px;margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong>📧 البريد الإلكتروني</strong><br><span style="font-size:12px;color:var(--brown);opacity:0.7">${AppState.user?.email || 'example@email.com'}</span></div>
            <label style="position:relative;display:inline-block;width:50px;height:26px">
              <input type="checkbox" ${n.email ? 'checked' : ''} onchange="toggleNotif('email', this.checked)" style="opacity:0;width:0;height:0">
              <span style="position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background:${n.email ? 'var(--primary)' : '#ccc'};border-radius:13px;transition:0.3s">
                <span style="position:absolute;height:22px;width:22px;border-radius:50%;background:white;top:2px;transition:0.3s;${n.email ? 'right:2px' : 'left:2px'}"></span>
              </span>
            </label>
          </div>
        </div>
        <div class="card" style="padding:16px;margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong>💚 واتساب</strong><br><span style="font-size:12px;color:var(--brown);opacity:0.7">${s.tier === 'free' ? 'متوفر في الباقة الذهبية↑' : 'رقم الجوال المسجل'}</span></div>
            <label style="position:relative;display:inline-block;width:50px;height:26px">
              <input type="checkbox" ${n.whatsapp ? 'checked' : ''} ${s.tier === 'free' ? 'disabled' : ''} onchange="toggleNotif('whatsapp', this.checked)" style="opacity:0;width:0;height:0">
              <span style="position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background:${n.whatsapp && s.tier !== 'free' ? 'var(--primary)' : '#ccc'};border-radius:13px;transition:0.3s;${s.tier === 'free' ? 'opacity:0.5' : ''}">
                <span style="position:absolute;height:22px;width:22px;border-radius:50%;background:white;top:2px;transition:0.3s;${n.whatsapp && s.tier !== 'free' ? 'right:2px' : 'left:2px'}"></span>
              </span>
            </label>
          </div>
          ${s.tier === 'free' ? '<p style="font-size:11px;color:#9E9E9E;margin-top:4px">🔒 ميزة حصرية للباقة الذهبية والبلاتينية</p>' : ''}
        </div>
        <div class="card" style="padding:16px;margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><strong>📱 إشعارات الجوال (Push)</strong><br><span style="font-size:12px;color:var(--brown);opacity:0.7">إشعارات فورية على الجهاز</span></div>
            <label style="position:relative;display:inline-block;width:50px;height:26px">
              <input type="checkbox" ${n.push ? 'checked' : ''} onchange="toggleNotif('push', this.checked)" style="opacity:0;width:0;height:0">
              <span style="position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background:${n.push ? 'var(--primary)' : '#ccc'};border-radius:13px;transition:0.3s">
                <span style="position:absolute;height:22px;width:22px;border-radius:50%;background:white;top:2px;transition:0.3s;${n.push ? 'right:2px' : 'left:2px'}"></span>
              </span>
            </label>
          </div>
        </div>
      </div>

      <div>
        <h4 style="color:var(--primary);margin-bottom:12px;font-size:15px">🔔 أحداث الإشعار</h4>
        ${[
          {key:'newMatch', label:'توافق جديد', icon:'💚', desc:'عند اقتراح توافق جديد لك'},
          {key:'newMessage', label:'رسالة جديدة', icon:'📩', desc:'عند استلام رسالة عبر الوسيط الذكي'},
          {key:'proposalUpdate', label:'تحديث طلب زواج', icon:'💍', desc:'عند تقدم أو استلام طلب زواج'},
          {key:'promos', label:'عروض وخصومات', icon:'🎉', desc:'عروض الباقات والخصومات الحصرية'},
        ].map(item => `
          <div class="card" style="padding:14px 16px;margin-bottom:8px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div><strong>${item.icon} ${item.label}</strong><br><span style="font-size:12px;color:var(--brown);opacity:0.7">${item.desc}</span></div>
              <label style="position:relative;display:inline-block;width:50px;height:26px">
                <input type="checkbox" ${n[item.key] ? 'checked' : ''} onchange="toggleNotif('${item.key}', this.checked)" style="opacity:0;width:0;height:0">
                <span style="position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background:${n[item.key] ? 'var(--primary)' : '#ccc'};border-radius:13px;transition:0.3s">
                  <span style="position:absolute;height:22px;width:22px;border-radius:50%;background:white;top:2px;transition:0.3s;${n[item.key] ? 'right:2px' : 'left:2px'}"></span>
                </span>
              </label>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="display:flex;gap:12px;margin-top:24px;justify-content:center">
        <button class="btn btn-primary" onclick="showToast('✓ تم حفظ إعدادات الإشعارات')">💾 حفظ الإعدادات</button>
        <button class="btn btn-outline" onclick="navigate('subscription')">⚡ إدارة الاشتراك</button>
      </div>
    </div>
  </div>`;
}

function toggleNotif(key, val) {
  if (!AppState.notificationPrefs) AppState.notificationPrefs = { email: true, whatsapp: false, push: true, newMatch: true, newMessage: true, proposalUpdate: true, promos: false };
  AppState.notificationPrefs[key] = val;
  saveState();
}

/* ========== MESSAGES / INBOX ========== */
function renderMessages() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  
  const msgs = AppState.messages || [];
  const interests = AppState.interests || [];
  const incomingLikes = getIncomingLikes();
  const s = AppState.subscription;

  return `
  <div class="section">
    <div style="text-align:center;margin-bottom:32px">
      <div style="font-size:48px;margin-bottom:8px">📩</div>
      <h2 style="color:var(--primary);font-size:28px">الرسائل والإعجابات</h2>
      <p style="color:var(--brown);opacity:0.7">جميع مراسلاتك عبر الوسيط الذكي</p>
      ${s.tier === 'free' ? `<span style="font-size:12px;background:var(--gold-light);padding:4px 16px;border-radius:50px;color:var(--gold-dark)">⚡ متبقي ${s.maxMessages - s.messagesToday} رسالة مجانية اليوم</span>` : ''}
    </div>

    <div class="tabs" style="margin-bottom:20px">
      <div class="tab active" onclick="switchMsgTab('inbox', this)">📩 الرسائل (${msgs.length})</div>
      <div class="tab" onclick="switchMsgTab('sentLikes', this)">💚 إعجاباتي (${interests.length})</div>
      <div class="tab ${incomingLikes.length > 0 ? 'tab-highlight' : ''}" onclick="switchMsgTab('incomingLikes', this)">💝 من أعجب بي (${incomingLikes.length})</div>
    </div>

    <div id="inboxTab">
      ${msgs.length === 0 ? `
      <div class="empty-state">
        <div class="icon" style="opacity:0.2">📩</div>
        <h3>لا توجد رسائل بعد</h3>
        <p style="color:var(--brown);opacity:0.6">عندما ترسل أو تستقبل طلب تواصل، ستظهر الرسائل هنا عبر الوسيط الذكي</p>
        <button class="btn btn-primary" onclick="navigate('search')">🔍 ابدأ البحث</button>
      </div>` : `
      <div style="max-width:700px;margin:0 auto">
        ${msgs.sort((a,b) => new Date(b.date) - new Date(a.date)).map(m => `
          <div class="card" style="margin-bottom:12px;cursor:pointer" onclick="openChat(${m.id})">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="font-size:36px">👤</div>
              <div style="flex:1">
                <div style="font-weight:600">${m.from}</div>
                <div style="font-size:13px;color:var(--brown);opacity:0.7">${m.msg}</div>
                <div style="font-size:11px;color:var(--brown);opacity:0.5">${new Date(m.date).toLocaleDateString('ar-SA')} · عبر ${m.via}</div>
                <div style="margin-top:2px">${chatExpiryHTML(m.date)}</div>
              </div>
              <span class="badge" style="background:${m.status === 'مرسل' ? 'var(--gold-light)' : 'var(--primary-light)'};color:${m.status === 'مرسل' ? 'var(--gold-dark)' : 'var(--primary)'}">${m.status}</span>
            </div>
          </div>
        `).join('')}
      </div>`}
    </div>

    <div id="sentLikesTab" style="display:none">
      ${interests.length === 0 ? `
      <div class="empty-state">
        <div class="icon" style="opacity:0.2">💚</div>
        <h3>لم تبدِ إعجابك بعد</h3>
        <p style="color:var(--brown);opacity:0.6)">أظهر اهتمامك بالأعضاء من صفحة البحث وسيظهرون هنا</p>
        <button class="btn btn-primary" onclick="navigate('search')">🔍 استعرض المقترحات</button>
      </div>` : `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;max-width:800px;margin:0 auto">
        ${interests.map(p => `
          <div class="card" style="text-align:center">
            <div style="font-size:48px;margin-bottom:8px">${p.gender === 'male' ? '👨' : '👩'}</div>
            <div style="font-weight:600">${p.name}</div>
            <div style="font-size:13px;color:var(--brown);opacity:0.7">${p.compat}% توافق</div>
            <div style="display:flex;gap:8px;justify-content:center;margin-top:12px">
              <button class="btn btn-primary btn-sm" onclick="showContactModal(${p.id});hideModal()">📩 تواصل</button>
              <button class="btn btn-outline btn-sm" onclick="removeInterest(${p.id})">إلغاء</button>
            </div>
          </div>
        `).join('')}
      </div>`}
    </div>

    <div id="incomingLikesTab" style="display:none">
      ${incomingLikes.length === 0 ? `
      <div class="empty-state">
        <div class="icon" style="opacity:0.2">💝</div>
        <h3>لا توجد إعجابات واردة</h3>
        <p style="color:var(--brown);opacity:0.6)">عندما يُعجب بك أحد الأعضاء ستظهر هنا لتقرر القبول أو الرفض</p>
        <button class="btn btn-primary" onclick="navigate('search')">🔍 تصفح الأعضاء</button>
      </div>` : `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;max-width:800px;margin:0 auto">
        ${incomingLikes.map(i => `
          <div class="card" style="text-align:center;border:2px solid ${i.status === 'pending' ? 'var(--gold)' : i.status === 'accepted' ? 'var(--primary)' : '#eee'}">
            <div style="font-size:48px;margin-bottom:8px">${i.fromName ? (i.gender || '👤') : '👤'}</div>
            <div style="font-weight:600;font-size:16px;color:var(--primary)">${i.fromName}</div>
            <div style="font-size:12px;color:var(--brown);margin:4px 0">${new Date(i.date).toLocaleDateString('ar-SA')}</div>
            <div style="margin-top:4px">
              <span style="font-size:12px;padding:3px 12px;border-radius:50px;background:${i.status === 'pending' ? 'var(--gold-light)' : i.status === 'accepted' ? 'var(--primary-light)' : '#F5F5F5'};color:${i.status === 'pending' ? 'var(--gold-dark)' : i.status === 'accepted' ? 'var(--primary)' : '#999'}">
                ${i.status === 'pending' ? 'في انتظار ردك' : i.status === 'accepted' ? '✅ تم القبول' : '❌ تم الرفض'}
              </span>
            </div>
            ${i.status === 'pending' ? `
            <div style="display:flex;gap:8px;justify-content:center;margin-top:12px">
              <button class="btn btn-primary btn-sm" onclick="respondToLike(${i.id}, true)">✅ قبول</button>
              <button class="btn btn-outline btn-sm" onclick="respondToLike(${i.id}, false)">❌ رفض</button>
            </div>` : ''}
          </div>
        `).join('')}
      </div>`}
    </div>
  </div>`;
}

function switchMsgTab(tab, el) {
  document.querySelectorAll('.tabs .tab').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
  document.getElementById('inboxTab').style.display = tab === 'inbox' ? 'block' : 'none';
  document.getElementById('sentLikesTab').style.display = tab === 'sentLikes' ? 'block' : 'none';
  document.getElementById('incomingLikesTab').style.display = tab === 'incomingLikes' ? 'block' : 'none';
}

function addInterest(profileId) {
  const p = mockProfiles.find(x => x.id === profileId);
  if (!p || !isLoggedIn()) return;
  const u = AppState.user;
  if (!AppState.interactions) AppState.interactions = [];
  // Check existing
  const existing = AppState.interactions.find(x => x.fromId === u.email && x.targetId === profileId && x.type === 'like');
  if (existing) {
    showToast('💚 سبق وأبديت إعجابك بهذا العضو');
    return;
  }
  AppState.interactions.push({
    id: Date.now(),
    type: 'like',
    fromId: u.email,
    fromName: u.name,
    targetId: profileId,
    targetName: p.name,
    status: 'pending',
    date: new Date().toISOString()
  });
  saveState();
  // Also add to legacy interests list for backward compat
  if (!AppState.interests) AppState.interests = [];
  if (!AppState.interests.find(x => x.id === profileId)) {
    AppState.interests.push({ ...p });
  }
  showToast(`💚 تم إبداء الإعجاب بـ ${p.name}`);
  // Check if it's mutual
  const mutual = AppState.interactions.find(x => x.type === 'like' && x.status === 'pending' && x.fromId !== u.email && x.targetName === u.name);
  if (mutual) {
    setTimeout(() => showToast(`🎉 توافق متبادل! ${mutual.fromName} أعجب بك أيضاً`, 'gold'), 1000);
  }
}

function removeInterest(id) {
  AppState.interests = (AppState.interests || []).filter(x => x.id !== id);
  if (AppState.interactions) {
    AppState.interactions = AppState.interactions.filter(x => !(x.type === 'like' && x.targetId === id && x.fromId === AppState.user?.email));
  }
  saveState();
  renderPage();
  showToast('✓ تم إلغاء الإعجاب');
}

function getIncomingLikes() {
  if (!isLoggedIn()) return [];
  const u = AppState.user;
  // Find interactions where someone liked the current user
  // Since we use mockProfiles, we check targetName matches user name
  // In a real app, this would be by user ID
  return (AppState.interactions || []).filter(i =>
    i.type === 'like' &&
    i.status === 'pending' &&
    i.targetName === u.name &&
    i.fromId !== u.email
  );
}

function respondToLike(interactionId, accept) {
  const i = (AppState.interactions || []).find(x => x.id === interactionId);
  if (!i) return;
  i.status = accept ? 'accepted' : 'rejected';
  saveState();
  if (accept) {
    showToast(`🎉 تم قبول الإعجاب من ${i.fromName}! تم فتح قناة تواصل`, 'gold');
    // Auto-create a message thread
    if (AppState.messages) {
      AppState.messages.push({
        id: Date.now(), from: i.fromName, to: AppState.user?.name,
        msg: '🎉 توافق متبادل! يمكنكما التواصل الآن', date: new Date().toISOString(),
        status: 'مقبول', via: 'الوسيط الذكي'
      });
    }
  } else {
    showToast(`✓ تم رفض الإعجاب من ${i.fromName}`);
  }
  renderPage();
}

/* ========== نظام الإبلاغ ========== */
const reportReasons = [
  { id: 'abuse', label: 'إساءة لفظية', icon: '🤬' },
  { id: 'fraud', label: 'احتيال', icon: '💰' },
  { id: 'impersonation', label: 'انتحال شخصية', icon: '🎭' },
  { id: 'content', label: 'محتوى غير لائق', icon: '🔞' },
  { id: 'harassment', label: 'مضايقات', icon: '🚫' },
  { id: 'fake', label: 'حساب وهمي', icon: '👻' },
  { id: 'other', label: 'سبب آخر', icon: '⚡' }
];

function reportUser(profileId) {
  if (!isLoggedIn()) { showToast('الرجاء تسجيل الدخول أولاً', 'error'); return; }
  const p = mockProfiles.find(x => x.id === profileId);
  if (!p) return;
  if ((AppState.reports || []).some(r => r.reportedId === profileId && r.status === 'pending')) {
    showToast('⚠️ سبق وأبلغت عن هذا العضو والبلاغ قيد المراجعة');
    return;
  }
  showModal(`
    <h3>⚠️ الإبلاغ عن ${p.name}</h3>
    <p style="font-size:14px;color:var(--brown);margin:12px 0">سيتم مراجعة بلاغك من قبل فريق التدقيق. جميع البلاغات سرية.</p>
    <div class="form-group">
      <label class="form-label">سبب الإبلاغ</label>
      <select class="form-select" id="reportReason">
        ${reportReasons.map(r => `<option value="${r.id}">${r.icon} ${r.label}</option>`).join('')}
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">تفاصيل إضافية (اختياري)</label>
      <textarea class="form-textarea" id="reportDetails" placeholder="اكتب أي تفاصيل إضافية..." rows="3"></textarea>
    </div>
    <div style="display:flex;gap:12px;margin-top:16px">
      <button class="btn btn-primary" onclick="submitReport(${profileId})">إرسال البلاغ ✓</button>
      <button class="btn btn-outline" onclick="hideModal()">إلغاء</button>
    </div>
  `);
}

function submitReport(profileId) {
  const reason = document.getElementById('reportReason')?.value;
  const details = document.getElementById('reportDetails')?.value || '';
  const p = mockProfiles.find(x => x.id === profileId);
  if (!p || !reason) return;
  if (!AppState.reports) AppState.reports = [];
  AppState.reports.push({
    id: Date.now(), reportedId: profileId, reportedName: p.name,
    reason, details, reporterName: AppState.user.name,
    date: new Date().toISOString(), status: 'pending'
  });
  saveState();
  hideModal();
  showToast('✓ تم إرسال البلاغ. فريق التدقيق سيراجعه خلال 24 ساعة.');
}

function renderReports() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  const reports = AppState.reports || [];
  return `
  <div class="section">
    <div class="auth-container fade-in" style="max-width:700px">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px;margin-bottom:8px">⚠️</div>
        <h2 style="color:var(--primary);font-size:26px">البلاغات</h2>
        <p style="color:var(--brown);opacity:0.7">سجل البلاغات التي أرسلتها - جميع البلاغات سرية</p>
      </div>
      ${reports.length === 0 ? `
      <div class="empty-state">
        <div class="icon" style="opacity:0.2">🛡️</div>
        <h3>لا توجد بلاغات</h3>
        <p style="color:var(--brown);opacity:0.6">يمكنك الإبلاغ عن أي عضو من زر ⚠️ بلاغ الموجود في صفحة البحث</p>
        <button class="btn btn-primary" onclick="navigate('search')">🔍 الذهاب للبحث</button>
      </div>` : `
      <div style="max-width:600px;margin:0 auto">
        ${reports.sort((a,b) => new Date(b.date) - new Date(a.date)).map(r => `
          <div class="card" style="margin-bottom:12px;padding:16px;border-right:4px solid ${r.status === 'pending' ? '#FF6F00' : r.status === 'action_taken' ? '#C62828' : 'var(--primary)'}">
            <div style="display:flex;justify-content:space-between;align-items:start">
              <div>
                <div style="font-weight:600;font-size:14px">⚠️ ${r.reportedName}</div>
                <div style="font-size:13px;color:var(--brown);margin-top:4px">${reportReasons.find(x => x.id === r.reason)?.icon || '⚡'} ${reportReasons.find(x => x.id === r.reason)?.label || r.reason}</div>
                ${r.details ? `<div style="font-size:12px;color:var(--brown);opacity:0.7;margin-top:4px">"${r.details}"</div>` : ''}
                <div style="font-size:11px;color:var(--brown);opacity:0.5;margin-top:4px">${new Date(r.date).toLocaleDateString('ar-SA', { year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit' })}</div>
              </div>
              <span style="font-size:12px;padding:4px 14px;border-radius:50px;background:${r.status === 'pending' ? '#FFF3E0' : r.status === 'action_taken' ? '#FFEBEE' : 'var(--primary-light)'};color:${r.status === 'pending' ? '#E65100' : r.status === 'action_taken' ? '#C62828' : 'var(--primary)'}">
                ${r.status === 'pending' ? 'قيد المراجعة' : r.status === 'action_taken' ? 'تم اتخاذ إجراء' : 'تمت المراجعة'}
              </span>
            </div>
          </div>
        `).join('')}
      </div>`}
      <div style="text-align:center;margin-top:20px">
        <button class="btn btn-outline" onclick="navigate('dashboard')">← العودة للوحة التحكم</button>
      </div>
    </div>
  </div>`;
}

/* ========== الضمان العادل (وديعة قابلة للاسترداد) ========== */
function renderDeposit() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  const d = AppState.deposit;
  const s = AppState.subscription;
  const depositAmount = 75;
  return `
  <div class="section">
    <div class="auth-container fade-in" style="max-width:600px">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px;margin-bottom:8px">🛡️</div>
        <h2 style="color:var(--primary);font-size:26px">نظام الضمان العادل</h2>
        <p style="color:var(--brown);opacity:0.7">وديعة جدية تعكس رغبتك الحقيقية في الزواج وتُسترد بعد 6 أشهر من الالتزام</p>
      </div>
      <div class="card-soft card-gold" style="padding:24px;margin-bottom:20px">
        <div style="font-size:14px;color:var(--brown-dark);line-height:1.8">
          <p style="font-weight:700;color:var(--brown-dark);margin-bottom:8px">📜 فلسفة الضمان العادل:</p>
          <p>✓ مبلغ <strong>${depositAmount} ريال</strong> يُخصم مرة واحدة فقط كإثبات جدية</p>
          <p>✓ يُسترد كاملاً بعد <strong>6 أشهر</strong> من المشاركة الفاعلة (تسجيل دخول أسبوعي + تفاعل)</p>
          <p>✓ في حال سوء الاستخدام أو المخالفات، يمكن خصم الوديعة جزئياً أو كلياً</p>
          <p>✓ الوديعة مستثمرة في <strong>صندوق التكافل العائلي</strong> لمساعدة المقبلين على الزواج</p>
        </div>
      </div>
      ${d.paid ? `
      <div class="card-soft" style="padding:24px;text-align:center;margin-bottom:20px">
        <div style="font-size:40px;margin-bottom:8px">✅</div>
        <h3 style="color:var(--primary);margin-bottom:8px">تم دفع الوديعة بنجاح</h3>
        <p style="font-size:14px;color:var(--brown)">
          المبلغ: <strong>${d.amount} ريال</strong><br>
          تاريخ الدفع: ${d.paymentDate ? new Date(d.paymentDate).toLocaleDateString('ar-SA') : '—'}<br>
          ${d.refunded ? `🔄 تم الاسترداد: ${new Date(d.refundDate).toLocaleDateString('ar-SA')}` : `⏳ الاسترداد متوقع: ${d.paymentDate ? new Date(new Date(d.paymentDate).getTime() + 180*24*60*60*1000).toLocaleDateString('ar-SA') : '—'}`}
        </p>
      </div>
      ${d.refunded ? '' : `
      <div style="background:var(--gold-light);padding:16px;border-radius:var(--radius-sm);margin-bottom:16px;border:1px solid var(--gold)">
        <p style="font-size:13px;color:var(--brown-dark);text-align:center">💡 يمكنك طلب استرداد الوديعة بعد 6 أشهر من الدفع في حال التزامك بشروط المنصة</p>
      </div>`}`
      : `
      <div style="padding:20px;border:2px dashed var(--gold);border-radius:var(--radius-sm);text-align:center;margin-bottom:20px">
        <div style="font-size:32px;margin-bottom:8px">💳</div>
        <h3 style="color:var(--brown-dark);margin-bottom:8px">لم يتم دفع الوديعة بعد</h3>
        <p style="font-size:13px;color:var(--brown);margin-bottom:16px">الوديعة خطوة اختيارية لكنها تزيد من مصداقيتك وتظهر جديتك للعائلات</p>
        <button class="btn btn-gold btn-lg" onclick="payDeposit()">💳 دفع ${depositAmount} ريال</button>
        <p style="font-size:12px;color:#9E9E9E;margin-top:8px">* الدفع آمن ومشفر • يمكنك استرداد المبلغ لاحقاً</p>
      </div>`
    }
    ${!d.refunded && d.paid ? '<div style="text-align:center;margin-top:16px"><button class="btn btn-outline btn-sm" onclick="showToast(\'📩 تم إرسال طلب استرداد الوديعة. سيتم مراجعته خلال 3 أيام عمل.\')">📩 طلب استرداد</button></div>' : ''}
    <div style="text-align:center;margin-top:16px">
      <button class="btn btn-outline" onclick="navigate('dashboard')">← العودة للوحة التحكم</button>
    </div>
    </div>
  </div>`;
}

function payDeposit() {
  AppState.deposit = {
    amount: 75, paid: true,
    paymentDate: new Date().toISOString(),
    refundDate: null, refunded: false
  };
  saveState();
  showToast('✓ تم دفع الوديعة بنجاح (75 ريال) - بارك الله فيك');
  renderPage();
}

/* ========== نظام الإنذارات والاستئناف ========== */
function renderWarnings() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  const warnings = AppState.warnings || [];
  const appeals = AppState.appeals || [];
  const blocked = AppState.blocked || false;
  const maxWarnings = 3;
  const remaining = maxWarnings - warnings.filter(w => w.status !== 'cancelled').length;
  return `
  <div class="section">
    <div class="auth-container fade-in" style="max-width:600px">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px;margin-bottom:8px">${blocked ? '🚫' : '⚠️'}</div>
        <h2 style="color:var(--primary);font-size:26px">نظام الإنذارات والاستئناف</h2>
        <p style="color:var(--brown);opacity:0.7">مراقبة الالتزام بسياسات المنصة</p>
      </div>
      ${blocked ? `
      <div style="background:#FFEBEE;padding:24px;border-radius:var(--radius-sm);text-align:center;margin-bottom:20px;border-right:4px solid #C62828">
        <div style="font-size:40px;margin-bottom:8px">🚫</div>
        <h3 style="color:#C62828;margin-bottom:8px">تم حظر حسابك</h3>
        <p style="font-size:14px;color:var(--brown)">تجاوزت الحد المسموح من الإنذارات (${maxWarnings}). تم تعليق حسابك تلقائياً.</p>
        <p style="font-size:13px;color:var(--brown);margin-top:8px">📧 يمكنك تقديم استئناف للمراجعة عبر الزر أدناه</p>
      </div>` : `
      <div style="background:var(--cream);padding:20px;border-radius:var(--radius-sm);margin-bottom:20px;text-align:center">
        <div style="font-size:36px;margin-bottom:8px">🟢</div>
        <h3 style="color:var(--primary);margin-bottom:8px">حسابك نشط</h3>
        <p style="font-size:14px;color:var(--brown)">
          الإنذارات المستخدمة: <strong>${warnings.filter(w => w.status !== 'cancelled').length} / ${maxWarnings}</strong><br>
          <span style="font-size:13px;color:${remaining <= 1 ? '#C62828' : remaining === 2 ? '#E65100' : 'var(--primary)'}">
            ${remaining > 0 ? `متبقي لك ${remaining} إنذار${remaining > 1 ? 'ات' : ''}` : '⚠️ إنذار أخير!'}
          </span>
        </p>
      </div>`}
      ${warnings.length > 0 ? `
      <h4 style="color:var(--primary);margin-bottom:12px;font-size:15px">📋 سجل الإنذارات</h4>
      ${warnings.map(w => `
        <div class="card" style="padding:16px;margin-bottom:8px;border-right:4px solid ${w.status === 'cancelled' ? 'var(--primary)' : '#FF6F00'}">
          <div style="display:flex;justify-content:space-between;align-items:start">
            <div>
              <div style="font-weight:600;font-size:14px">⚠️ ${w.reason}</div>
              <div style="font-size:12px;color:var(--brown);opacity:0.7">${new Date(w.date).toLocaleDateString('ar-SA')}</div>
              ${w.details ? `<div style="font-size:13px;color:var(--brown);margin-top:4px">${w.details}</div>` : ''}
            </div>
            <span style="font-size:12px;padding:2px 12px;border-radius:50px;background:${w.status === 'cancelled' ? 'var(--primary-light)' : '#FFF3E0'};color:${w.status === 'cancelled' ? 'var(--primary)' : '#E65100'}">${w.status === 'cancelled' ? 'ملغي' : 'نشط'}</span>
          </div>
        </div>
      `).join('')}`
      : `<p style="text-align:center;color:var(--brown);opacity:0.7;font-size:14px">لا توجد إنذارات مسجلة. التزامك ممتاز 👍</p>`}
      ${appeals.length > 0 ? `
      <h4 style="color:var(--primary);margin:20px 0 12px;font-size:15px">📨 سجل الاستئنافات</h4>
      ${appeals.map(a => `
        <div class="card" style="padding:16px;margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;align-items:start">
            <div>
              <div style="font-weight:600;font-size:14px">📨 استئناف</div>
              <div style="font-size:13px;color:var(--brown)">${a.reason}</div>
              <div style="font-size:12px;color:var(--brown);opacity:0.7">${new Date(a.date).toLocaleDateString('ar-SA')}</div>
            </div>
            <span style="font-size:12px;padding:2px 12px;border-radius:50px;background:${a.status === 'approved' ? 'var(--primary-light)' : a.status === 'rejected' ? '#FFEBEE' : '#FFF3E0'};color:${a.status === 'approved' ? 'var(--primary)' : a.status === 'rejected' ? '#C62828' : '#E65100'}">${a.status === 'approved' ? 'مقبول' : a.status === 'rejected' ? 'مرفوض' : 'قيد المراجعة'}</span>
          </div>
        </div>
      `).join('')}` : ''}
      <div style="text-align:center;margin-top:20px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        ${blocked ? `<button class="btn btn-primary" onclick="showAppealModal()">📨 تقديم استئناف</button>` : warnings.filter(w => w.status !== 'cancelled').length > 0 ? `<button class="btn btn-outline" onclick="showAppealModal()">📨 تقديم استئناف</button>` : ''}
        <button class="btn btn-outline" onclick="navigate('dashboard')">← العودة للوحة التحكم</button>
      </div>
    </div>
  </div>`;
}

function showAppealModal() {
  showModal(`
    <h3>📨 تقديم استئناف</h3>
    <p style="font-size:14px;color:var(--brown);margin:12px 0">سيتم مراجعة استئنافك من قبل فريق التدقيق خلال 48 ساعة.</p>
    <div class="form-group">
      <label class="form-label">سبب الاستئناف</label>
      <textarea class="form-textarea" id="appealReason" placeholder="اشرح سبب اعتراضك على الإنذار..." rows="4"></textarea>
    </div>
    <div style="display:flex;gap:12px;margin-top:16px">
      <button class="btn btn-primary" onclick="submitAppeal()">إرسال الاستئناف</button>
      <button class="btn btn-outline" onclick="hideModal()">إلغاء</button>
    </div>
  `);
}

function submitAppeal() {
  const reason = document.getElementById('appealReason')?.value;
  if (!reason || reason.trim().length < 10) { showToast('❌ الرجاء كتابة سبب الاستئناف بوضوح (10 أحرف على الأقل)', 'error'); return; }
  if (!AppState.appeals) AppState.appeals = [];
  AppState.appeals.push({
    id: Date.now(), reason: reason.trim(),
    date: new Date().toISOString(),
    status: 'pending'
  });
  saveState();
  hideModal();
  showToast('📨 تم إرسال الاستئناف. سيتم مراجعته خلال 48 ساعة.');
  renderPage();
}

/* ========== غرفة ولي الأمر ========== */
function renderGuardianRoom() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  if (AppState.user.type !== 'family') {
    return `<div class="section"><div class="empty-state"><div class="icon">🔒</div><h3>خاص بحسابات العائلات</h3><p>غرفة ولي الأمر متاحة فقط لأولياء الأمور في حسابات العائلات</p><button class="btn btn-primary" onclick="navigate('dashboard')">العودة</button></div></div>`;
  }
  const msgs = AppState.guardianMessages && AppState.guardianMessages.length > 0 ? AppState.guardianMessages : AppState.messages || [];
  return `
  <div class="section">
    <div class="auth-container fade-in" style="max-width:700px">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px;margin-bottom:8px">👨‍👩‍👧‍👦</div>
        <h2 style="color:var(--primary);font-size:26px">غرفة ولي الأمر</h2>
        <p style="color:var(--brown);opacity:0.7">رقابة وإشراف على المحادثات - ${AppState.user.guardianName || 'ولي الأمر'}</p>
      </div>
      <div style="background:#E3F2FD;padding:16px;border-radius:var(--radius-sm);margin-bottom:20px;border-right:4px solid #1565C0">
        <p style="font-size:14px;color:#0D47A1;margin:0">
          🛡️ هذه الغرفة تمكن ولي الأمر من الاطلاع على محتوى المحادثات بين أبناء العائلة والأعضاء الآخرين. 
          <strong>الاطلاع فقط</strong> - لا يمكنك إرسال رسائل مباشرة.
        </p>
      </div>
      <div style="background:var(--cream);padding:16px;border-radius:var(--radius-sm);margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:24px">👤</span>
          <div>
            <div style="font-weight:600;font-size:14px">${AppState.user.guardianName || 'ولي الأمر'}</div>
            <div style="font-size:12px;color:var(--brown);opacity:0.7">${AppState.user.guardianRelation || 'المشرف'}</div>
          </div>
        </div>
        <div style="font-size:12px;color:var(--brown);opacity:0.7">${msgs.length} رسالة</div>
      </div>
      ${msgs.length === 0 ? `
      <div class="empty-state">
        <div class="icon" style="opacity:0.2">📩</div>
        <h3>لا توجد رسائل للمراجعة</h3>
        <p style="color:var(--brown);opacity:0.6">عند بدء المحادثات ستظهر هنا للمراجعة</p>
      </div>` : `
      <div style="max-width:600px;margin:0 auto">
        ${msgs.sort((a,b) => new Date(b.date) - new Date(a.date)).map(m => `
          <div class="card" style="margin-bottom:12px;padding:16px">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="font-size:32px;opacity:0.7">👤</div>
              <div style="flex:1">
                <div style="display:flex;justify-content:space-between;align-items:start">
                  <div>
                    <div style="font-weight:600;font-size:14px">${m.from}</div>
                    <div style="font-size:12px;color:var(--brown);opacity:0.7">إلى: ${m.to || 'عضو'}</div>
                  </div>
                  <span class="badge" style="background:var(--primary-light);color:var(--primary);font-size:11px">${m.via || 'وسيط ذكي'}</span>
                </div>
                <div style="margin-top:8px;padding:12px;background:var(--cream);border-radius:var(--radius-sm);font-size:13px;color:var(--brown);line-height:1.8">
                  ${m.msg || 'طلب تواصل'}
                </div>
                <div style="font-size:11px;color:var(--brown);opacity:0.5;margin-top:4px">${new Date(m.date).toLocaleDateString('ar-SA', { year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit' })}</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid #F0E8D8">
              <span style="font-size:12px;padding:4px 12px;border-radius:50px;background:var(--cream);color:var(--brown)">📋 الحالة: ${m.status || 'مرسل'}</span>
              <span style="font-size:12px;padding:4px 12px;border-radius:50px;background:var(--cream);color:var(--primary)">🛡️ ${m.via || 'عبر الوسيط الذكي'}</span>
            </div>
          </div>
        `).join('')}
      </div>`}
      <div style="text-align:center;margin-top:20px">
        <button class="btn btn-outline" onclick="navigate('dashboard')">← العودة للوحة التحكم</button>
      </div>
    </div>
  </div>`;
}

/* ========== مستويات الزواج (المرونة) ========== */
function renderMarriageFlexibility() {
  if (!isLoggedIn()) return emptyState('🔒', 'الرجاء تسجيل الدخول', '', 'login');
  const current = AppState.marriageFlexibility || 'متوازن';
  const levels = [
    { id: 'سريع', icon: '⚡', title: 'سريع', desc: 'أرغب في الزواج بأسرع وقت ممكن بعد التعارف', time: '1-3 أشهر', details: 'تواصل مركز، لقاءات مكثفة مع ولي الأمر، عقد خلال أشهر' },
    { id: 'متوازن', icon: '⚖️', title: 'متوازن', desc: 'فترة تعارف معقولة ومناسبة للطرفين', time: '3-6 أشهر', details: 'وتيرة متوسطة، تعارف تدريجي، تقييم متواصل للتوافق' },
    { id: 'تقليدي', icon: '🏠', title: 'تقليدي', desc: 'التزام بالخطوات التقليدية بمشاركة العائلتين', time: '6-12 شهراً', details: 'زيارات عائلية، مشاورات مع الأهل، تأنٍ في اتخاذ القرار' },
    { id: 'مخصص', icon: '🎯', title: 'مخصص', desc: 'حسب ما يتفق عليه الطرفان دون إطار زمني', time: 'حسب الاتفاق', details: 'مدة مرنة تخضع لاتفاق الطرفين وأولياء الأمور' }
  ];
  return `
  <div class="section">
    <div class="auth-container fade-in" style="max-width:700px">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px;margin-bottom:8px">🎯</div>
        <h2 style="color:var(--primary);font-size:26px">مستوى المرونة الزوجية</h2>
        <p style="color:var(--brown);opacity:0.7">حدد وتيرتك المفضلة في رحلة الزواج - هذا يساعدنا في اقتراح التطابقات المناسبة</p>
      </div>
      <div style="display:grid;gap:16px;margin-bottom:24px">
        ${levels.map(level => {
          const isActive = current === level.id;
          return `
          <div class="card" style="cursor:pointer;border:2px solid ${isActive ? 'var(--gold)' : 'transparent'};background:${isActive ? 'var(--gold-light)' : 'white'};transition:all 0.3s;padding:20px" onclick="selectFlexibility('${level.id}')">
            <div style="display:flex;align-items:center;gap:16px">
              <div style="font-size:40px">${level.icon}</div>
              <div style="flex:1">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px">
                  <h3 style="color:var(--primary);margin:0;font-size:18px">${level.title}</h3>
                  <span style="font-size:13px;background:var(--cream);padding:4px 16px;border-radius:50px;color:var(--gold-dark);font-weight:600">${level.time}</span>
                </div>
                <p style="font-size:14px;color:var(--brown);margin:8px 0 4px">${level.desc}</p>
                <p style="font-size:12px;color:var(--brown);opacity:0.7">${level.details}</p>
              </div>
              ${isActive ? '<div style="font-size:24px;color:var(--gold)">✓</div>' : ''}
            </div>
          </div>`;
        }).join('')}
      </div>
      <div style="background:var(--cream);padding:20px;border-radius:var(--radius-sm);margin-bottom:16px">
        <h4 style="color:var(--primary);margin-bottom:8px;font-size:15px">💡 كيف يستخدم هذا الإعداد؟</h4>
        <p style="font-size:13px;color:var(--brown);line-height:1.8">
          سيتم عرض مستوى المرونة الخاص بك في ملفك الشخصي ليراه الأعضاء الآخرون.
          كما تستخدمه خوارزمياتنا لاقتراح الأشخاص المتوافقين مع وتيرتك.
          يمكنك تغيير هذا الإعداد في أي وقت.
        </p>
      </div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="showToast('✓ تم حفظ مستوى المرونة: ${current}')">💾 حفظ الخيار</button>
        <button class="btn btn-outline" onclick="navigate('dashboard')">← العودة</button>
      </div>
    </div>
  </div>`;
}

function selectFlexibility(level) {
  AppState.marriageFlexibility = level;
  saveState();
  renderPage();
  showToast(`✓ تم اختيار المستوى: ${level}`);
}

/* ========== انتهاء صلاحية المحادثات (14 يوم) ========== */
// يتم استدعاؤها عند عرض المحادثات لفحص الصلاحية
function getChatExpiryDate(msgDate) {
  const expiryMs = (AppState.chatExpiryDays || 14) * 24 * 60 * 60 * 1000;
  return new Date(new Date(msgDate).getTime() + expiryMs);
}

function isChatExpired(msgDate) {
  return new Date() > getChatExpiryDate(msgDate);
}

function chatExpiryHTML(msgDate) {
  const expiryDate = getChatExpiryDate(msgDate);
  const now = new Date();
  if (now > expiryDate) {
    return '<span style="font-size:11px;color:#C62828;background:#FFEBEE;padding:2px 10px;border-radius:50px">⏰ منتهية الصلاحية</span>';
  }
  const remaining = expiryDate - now;
  const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
  const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  if (days > 0) {
    return `<span style="font-size:11px;color:var(--primary);background:var(--primary-light);padding:2px 10px;border-radius:50px">⏳ متبق ${days} يوم${days > 1 ? 'اً' : ''}</span>`;
  }
  return `<span style="font-size:11px;color:#E65100;background:#FFF3E0;padding:2px 10px;border-radius:50px">⏳ متبق ${hours} ساعة</span>`;
}

/* ========== تعديل دالة عرض الرسائل لإضافة صلاحية 14 يوم ========== */
// نعدل دالة openChat لإظهار حالة الصلاحية
function openChat(id) {
  const m = AppState.messages.find(x => x.id === id);
  if (!m) return;
  const expired = isChatExpired(m.date);
  showModal(`
    <div style="text-align:center;margin-bottom:16px">
      <div style="font-size:48px">🛡️</div>
      <h3 style="color:var(--primary)">الوسيط الذكي</h3>
      <p style="font-size:13px;color:var(--brown);opacity:0.7">محادثة تحت إشراف الوسيط · ${chatExpiryHTML(m.date)}</p>
    </div>
    <div style="background:var(--cream);border-radius:var(--radius-sm);padding:16px;margin-bottom:16px;max-height:300px;overflow-y:auto">
      <div style="text-align:center;font-size:12px;color:var(--brown);opacity:0.5;margin-bottom:12px">${new Date(m.date).toLocaleDateString('ar-SA')}</div>
      <div style="background:white;padding:12px;border-radius:12px 12px 12px 0;margin-bottom:8px;max-width:80%">
        <div style="font-size:12px;font-weight:600;color:var(--primary)">🛡️ الوسيط الذكي</div>
        <div style="font-size:13px;margin-top:4px">تم استلام طلب التواصل. سيقوم الوسيط بتنظيم الحوار بين الطرفين وفق الضوابط الشرعية.</div>
      </div>
      <div style="background:var(--primary-light);padding:12px;border-radius:12px 12px 0 12px;margin-bottom:8px;max-width:80%;margin-right:auto">
        <div style="font-size:12px;font-weight:600;color:var(--primary)">أنت</div>
        <div style="font-size:13px;margin-top:4px">${m.msg || 'طلب تواصل'}</div>
      </div>
      ${expired ? `
      <div style="text-align:center;font-size:12px;color:#C62828;background:#FFEBEE;padding:12px;border-radius:var(--radius-sm);margin-top:8px">
        ⏰ انتهت صلاحية هذه المحادثة (${AppState.chatExpiryDays || 14} يوم). يمكنك بدء محادثة جديدة من صفحة البحث.
      </div>` : `
      <div style="text-align:center;font-size:12px;color:var(--gold-dark);background:var(--gold-light);padding:12px;border-radius:var(--radius-sm);margin-top:8px">
        ⏳ في انتظار رد ${m.from} عبر الوسيط الذكي · ${chatExpiryHTML(m.date)}
      </div>`}
    </div>
    ${!expired ? `
    <div style="display:flex;gap:8px">
      <input class="form-input" placeholder="اكتب رداً..." style="flex:1">
      <button class="btn btn-primary" onclick="showToast('✓ تم إرسال الرد عبر الوسيط الذكي');hideModal()">إرسال</button>
    </div>` : `
    <div style="text-align:center">
      <button class="btn btn-primary" onclick="hideModal();navigate('search')">🔍 بدء محادثة جديدة</button>
    </div>`}
  `);
}

/* ========== CHAT FILTER (AI SMART FILTER) ========== */
const ChatFilter = {
  badWords: [
    'كس', 'أبوي', 'تمص', 'طيز', 'ني', 'شرج', 'قحبة', 'لوطي', 'سحاق', 'خول',
    'مقح', 'زب', 'بظر', 'عير', 'مني', 'متناك', 'شرموطة', 'عرص', 'ديوث',
    'يا غبي', 'يا حمار', 'يا كلب', 'انتحار', 'أكرهك', 'اللعنة',
    // Sexual harrassment
    'صورتك', 'جسمك', 'اجمل', 'طيزك', 'عيني', 'متعني',
    // Common insults in Arabic
    'متخلف', 'حقير', 'جبان', 'وسخ', 'نجس', 'فاشل'
  ],

  mediaExtensions: ['.jpg','.jpeg','.png','.gif','.bmp','.webp','.svg','.mp4','.avi','.mkv','.mov','.wmv','.flv',
    '.mp3','.wav','.ogg','.aac','.flac','.wma','.m4a','.webm','.3gp','.m4v'],
  
  imagePatterns: ['data:image/', 'data:video/', 'data:audio/', 'https?://[^\\s]+\\.(jpg|jpeg|png|gif|mp4|avi|mkv|mp3)', 'base64,'],

  socialPlatforms: [
    { name: 'واتساب', patterns: ['wa\\.me', 'whatsapp\\.com', 'واتس', 'واتساب', '\\+\\d{7,15}', '\\d{9,15}'] },
    { name: 'تلغرام', patterns: ['t\\.me', 'telegram\\.org', 'telegram\\.me', 'تلغرام', 'تليجرام', '@\\w{4,}'] },
    { name: 'سناب شات', patterns: ['snapchat\\.com', 'snapchat', 'سناب', '\\bsnap\\b', '\\bsn\\b'] },
    { name: 'إنستغرام', patterns: ['instagram\\.com', 'insta\\.com', 'instagram', 'انستقرام', 'انستا'] },
    { name: 'تويتر/X', patterns: ['twitter\\.com', 'x\\.com', 'تويتر', 'تويتر'] },
    { name: 'تيك توك', patterns: ['tiktok\\.com', 'tiktok', 'تيك توك', 'تيكتوك'] },
    { name: 'فيسبوك', patterns: ['facebook\\.com', 'fb\\.com', 'فيسبوك', 'فيس'] },
    { name: 'لينكدإن', patterns: ['linkedin\\.com', 'لينكد إن'] },
    { name: 'يوتيوب', patterns: ['youtube\\.com', 'youtu\\.be', 'يوتيوب'] },
    { name: 'سناب', patterns: ['snapchat', '\\bsc\\b'] }
  ],

  emailPattern: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,

  phonePatterns: [
    /(\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/g,
    /(٠٥|05)\d{8}/g,
    /(٩٧١|971|٠٠٩٧١)\d{9}/g,
    /\b(٥|5)\d{8}\b/g
  ],

  urlPattern: /https?:\/\/[^\s]+/g,

  detectBadWords(text) {
    const lower = text.toLowerCase();
    const found = this.badWords.filter(w => lower.includes(w));
    return found.length > 0 ? found : null;
  },

  detectMedia(text) {
    const lower = text.toLowerCase();
    for (const ext of this.mediaExtensions) {
      if (lower.includes(ext)) return true;
    }
    for (const pat of this.imagePatterns) {
      if (new RegExp(pat, 'i').test(text)) return true;
    }
    return false;
  },

  detectContacts(text) {
    const findings = [];
    // Emails
    const emails = text.match(this.emailPattern);
    if (emails) emails.forEach(e => findings.push({ type: 'بريد إلكتروني', value: e }));
    // Phones
    for (const pat of this.phonePatterns) {
      const matches = text.match(pat);
      if (matches) matches.forEach(m => findings.push({ type: 'رقم هاتف', value: m }));
    }
    // URLs
    const urls = text.match(this.urlPattern);
    if (urls) urls.forEach(u => findings.push({ type: 'رابط', value: u }));
    // Social platforms
    for (const platform of this.socialPlatforms) {
      const found = platform.patterns.some(p => new RegExp(p, 'i').test(text));
      if (found) findings.push({ type: platform.name, value: text.slice(0, 50) });
    }
    return findings.length > 0 ? findings : null;
  },

  severity(text) {
    const bad = this.detectBadWords(text);
    const media = this.detectMedia(text);
    const contacts = this.detectContacts(text);
    let level = 'low';
    if (bad) level = 'critical';
    else if (media) level = 'high';
    else if (contacts) level = 'high';
    const reasons = [];
    if (bad) reasons.push({ type: 'كلمات مسيئة', details: bad.join('، ') });
    if (media) reasons.push({ type: 'مشاركة ملفات وسائط' });
    if (contacts) reasons.push({ type: 'مشاركة معلومات تواصل', details: contacts.map(c => `${c.type}: ${c.value}`).join('؛ ') });
    return { flagged: reasons.length > 0, level, reasons };
  },

  filterMessage(msg, from, to, type = 'message') {
    const result = this.severity(msg);
    if (!result.flagged) return null;
    const entry = {
      id: Date.now() + Math.random() * 1000,
      from, to, message: msg, type,
      reasons: result.reasons,
      level: result.level,
      date: new Date().toISOString(),
      status: 'معلق', // pending, approved, blocked
      actionBy: null,
      actionDate: null
    };
    AppState.flaggedMessages = AppState.flaggedMessages || [];
    AppState.flaggedMessages.push(entry);
    saveState();
    return entry;
  }
};

/* ========== ADMIN PERMISSIONS ========== */
const ADMIN_PERMISSIONS = {
  overview: { label: 'نظرة عامة', icon: '📊' },
  users: { label: 'المستخدمين', icon: '👥' },
  subscriptions: { label: 'الاشتراكات', icon: '⚡' },
  reports: { label: 'البلاغات', icon: '⚠️' },
  warnings: { label: 'الإنذارات', icon: '🚨' },
  chatfilter: { label: 'فلترة المحادثات', icon: '🤖' },
  admins: { label: 'إدارة المشرفين', icon: '🔐' },
  settings: { label: 'إعدادات النظام', icon: '⚙️' },
  activity: { label: 'سجل النشاطات', icon: '📋' },
  notifications: { label: 'إشعارات جماعية', icon: '📢' },
  backup: { label: 'النسخ الاحتياطي', icon: '💾' },
  tickets: { label: 'تذاكر الدعم', icon: '🎫' },
  ai: { label: 'تحليلات الذكاء الاصطناعي', icon: '🧠' },
  verification: { label: 'إدارة التوثيق', icon: '🪪' },
  plans: { label: 'إدارة الباقات', icon: '📦' },
  payments: { label: 'المدفوعات', icon: '💳' },
  contentreview: { label: 'مراجعة المحتوى', icon: '🖼️' }
};
const ALL_PERMISSIONS = Object.keys(ADMIN_PERMISSIONS);
const SUPER_ONLY_PERMS = ['admins','settings','activity','notifications','backup','tickets','ai','verification','plans','payments','contentreview'];
const SUB_ADMIN_PERMS = ALL_PERMISSIONS.filter(k => !SUPER_ONLY_PERMS.includes(k));

function hasPerm(perm) {
  if (!isLoggedIn()) return false;
  const u = AppState.user;
  if (u.role === 'super_admin') return true;
  if (u.role === 'admin') {
    const adminRecord = (AppState.admins || []).find(a => a.phone === u.phone);
    return adminRecord ? !!adminRecord.permissions[perm] : false;
  }
  return false;
}

function getAdminNameByPhone(phone) {
  const a = (AppState.admins || []).find(x => x.phone === phone);
  return a ? a.name : null;
}

/* ========== ACTIVITY LOG ========== */
function logAdminAction(action, details) {
  const log = AppState.activityLog || [];
  log.unshift({
    id: Date.now(),
    user: AppState.user?.name || 'نظام',
    userRole: AppState.user?.role || 'system',
    action: action,
    details: details || '',
    date: new Date().toISOString()
  });
  if (log.length > 500) log.length = 500;
  AppState.activityLog = log;
  saveState();
}

/* ========== ADMIN PANEL ========== */
function getAdminStats() {
  const total = adminUsers.length;
  const active = adminUsers.filter(u => u.status === 'نشط').length;
  const blocked = adminUsers.filter(u => u.status === 'محظور').length;
  const free = adminUsers.filter(u => u.tier === 'free').length;
  const gold = adminUsers.filter(u => u.tier === 'gold').length;
  const platinum = adminUsers.filter(u => u.tier === 'platinum').length;
  const reports = (AppState.reports || []).length;
  const warnings = (AppState.warnings || []).filter(w => w.status !== 'cancelled').length;
  const appeals = (AppState.appeals || []).length;
  return { total, active, blocked, free, gold, platinum, reports, warnings, appeals };
}

function adminSidebarItem(label, key, icon, count) {
  const active = AppState.admin.activeTab === key;
  const badge = count !== undefined ? `<span class="nav-badge">${count}</span>` : '';
  return `<button class="admin-nav-item ${active ? 'active' : ''}" onclick="switchAdminTab('${key}')">
    <span class="nav-icon">${icon}</span><span>${label}</span>${badge}
  </button>`;
}

function switchAdminTab(tab) {
  AppState.admin.activeTab = tab;
  saveState();
  renderPage();
}

function renderAdmin() {
  if (!isAdmin()) return emptyState('🔒', 'غير مصرح', 'هذه الصفحة خاصة بالمشرفين فقط', 'home');
  initAdminFeatures();
  const stats = getAdminStats();
  const tab = AppState.admin.activeTab || 'overview';
  const isSuper = isSuperAdmin();
  let content = '', pageTitle = '', breadcrumb = '';

  switch(tab) {
    case 'overview':
      if (hasPerm('overview')) { content = renderAdminOverview(stats); pageTitle = 'نظرة عامة'; breadcrumb = 'لوحة المعلومات'; }
      break;
    case 'users':
      if (hasPerm('users')) { content = renderAdminUsers(); pageTitle = 'المستخدمين'; breadcrumb = 'إدارة المستخدمين'; }
      break;
    case 'subscriptions':
      if (hasPerm('subscriptions')) { content = renderAdminSubscriptions(); pageTitle = 'الاشتراكات'; breadcrumb = 'إدارة الباقات'; }
      break;
    case 'reports':
      if (hasPerm('reports')) { content = renderAdminReports(); pageTitle = 'البلاغات'; breadcrumb = 'إدارة البلاغات'; }
      break;
    case 'warnings':
      if (hasPerm('warnings')) { content = renderAdminWarnings(); pageTitle = 'الإنذارات'; breadcrumb = 'نظام الإنذارات'; }
      break;
    case 'chatfilter':
      if (hasPerm('chatfilter')) { content = renderAdminChatFilter(); pageTitle = 'فلترة المحادثات'; breadcrumb = 'الذكاء الاصطناعي للفلترة'; }
      break;
    case 'admins':
      if (isSuper) { content = renderAdminManageAdmins(); pageTitle = 'إدارة المشرفين'; breadcrumb = 'صلاحيات النظام'; }
      break;
    case 'settings':
      if (isSuper) { content = renderAdminSettings(); pageTitle = 'إعدادات النظام'; breadcrumb = 'الإعدادات المتقدمة'; }
      break;
    case 'activity':
      if (isSuper) { content = renderAdminActivity(); pageTitle = 'سجل النشاطات'; breadcrumb = 'نظام التدقيق'; }
      break;
    case 'notifications':
      if (isSuper) { content = renderAdminNotifications(); pageTitle = 'إشعارات جماعية'; breadcrumb = 'التواصل مع المستخدمين'; }
      break;
    case 'backup':
      if (isSuper) { content = renderAdminBackup(); pageTitle = 'النسخ الاحتياطي'; breadcrumb = 'إدارة البيانات'; }
      break;
    case 'tickets':
      if (isSuper) { content = renderAdminTickets(); pageTitle = 'تذاكر الدعم'; breadcrumb = 'خدمة العملاء'; }
      break;
    case 'ai':
      if (isSuper) { content = renderAdminAI(); pageTitle = 'تحليلات الذكاء الاصطناعي'; breadcrumb = 'التوافق والتحليلات'; }
      break;
    case 'verification':
      if (isSuper) { content = renderAdminVerification(); pageTitle = 'إدارة التوثيق'; breadcrumb = 'التحقق من الهوية'; }
      break;
    case 'plans':
      if (isSuper) { content = renderAdminPlans(); pageTitle = 'إدارة الباقات'; breadcrumb = 'الاشتراكات والباقات'; }
      break;
    case 'payments':
      if (isSuper) { content = renderAdminPayments(); pageTitle = 'تقارير المدفوعات'; breadcrumb = 'المعاملات المالية'; }
      break;
    case 'contentreview':
      if (isSuper) { content = renderAdminContentReview(); pageTitle = 'مراجعة المحتوى'; breadcrumb = 'الرقابة والمراجعة'; }
      break;
  }
  if (!content) { content = renderAdminOverview(stats); pageTitle = 'نظرة عامة'; breadcrumb = 'لوحة المعلومات'; }

  // Sidebar nav
  let navItems = '';
  if (hasPerm('overview')) navItems += adminSidebarItem('نظرة عامة', 'overview', '📊');
  if (hasPerm('users')) navItems += adminSidebarItem('المستخدمين', 'users', '👥', stats.total);
  if (hasPerm('subscriptions')) navItems += adminSidebarItem('الاشتراكات', 'subscriptions', '⚡');
  if (hasPerm('reports')) navItems += adminSidebarItem('البلاغات', 'reports', '⚠️', stats.reports);
  if (hasPerm('warnings')) navItems += adminSidebarItem('الإنذارات', 'warnings', '🚨', stats.warnings);
  if (hasPerm('chatfilter')) navItems += adminSidebarItem('فلترة المحادثات', 'chatfilter', '🤖');
  if (isSuper) navItems += adminSidebarItem('إدارة المشرفين', 'admins', '🔐');
  if (isSuper) navItems += adminSidebarItem('إعدادات النظام', 'settings', '⚙️');
  if (isSuper) navItems += adminSidebarItem('سجل النشاطات', 'activity', '📋');
  if (isSuper) navItems += adminSidebarItem('إشعارات جماعية', 'notifications', '📢');
  if (isSuper) navItems += adminSidebarItem('النسخ الاحتياطي', 'backup', '💾');
  if (isSuper) navItems += adminSidebarItem('تذاكر الدعم', 'tickets', '🎫');
  if (isSuper) navItems += adminSidebarItem('تحليلات AI', 'ai', '🧠');
  if (isSuper) navItems += adminSidebarItem('التوثيق', 'verification', '🪪');
  if (isSuper) navItems += adminSidebarItem('الباقات', 'plans', '📦');
  if (isSuper) navItems += adminSidebarItem('المدفوعات', 'payments', '💳');
  if (isSuper) navItems += adminSidebarItem('مراجعة المحتوى', 'contentreview', '🖼️');

  return `
  <div class="admin-wrapper">
    <aside class="admin-sidebar">
      <div class="admin-sidebar-header">
        <div class="logo-text">⚙️ لوحة الإدارة</div>
        <div class="logo-sub">${isSuper ? 'المدير العام' : 'مشرف'}</div>
      </div>
      <nav class="admin-nav">${navItems}</nav>
      <div class="admin-sidebar-footer">
        <div class="admin-avatar">${AppState.user.name?.charAt(0) || 'م'}</div>
        <div class="admin-info">
          <div class="admin-name">${AppState.user.name}</div>
          <div class="admin-role">${isSuper ? 'مدير عام ● كامل الصلاحيات' : 'مشرف ● صلاحيات محددة'}</div>
        </div>
      </div>
    </aside>
    <main class="admin-content">
      <div class="admin-header">
        <div class="admin-header-title">
          <h1>${pageTitle}</h1>
          <div class="breadcrumb">الرئيسية / ${breadcrumb} / <span>${pageTitle}</span></div>
        </div>
        <div class="admin-header-actions">
          <button class="btn btn-outline btn-sm" onclick="navigate('dashboard')" style="font-size:12px">⬅ العودة للمنصة</button>
          <button class="btn btn-outline btn-sm" onclick="setUser(null);navigate('home');showToast('تم تسجيل الخروج')" style="font-size:12px">🚪 خروج</button>
        </div>
      </div>
      <div class="admin-page page-enter">${content}</div>
    </main>
  </div>`;
}

function renderAdminOverview(stats) {
  return `
  <div class="admin-stat-row">
    <div class="admin-stat-card" style="border-right-color:var(--primary)">
      <div class="stat-icon" style="background:var(--primary-light)">👥</div>
      <div class="stat-body"><div class="stat-value">${stats.total}</div><div class="stat-label">إجمالي المستخدمين</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#4CAF50">
      <div class="stat-icon" style="background:#E8F5E9">✅</div>
      <div class="stat-body"><div class="stat-value">${stats.active}</div><div class="stat-label">نشط حالياً</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#C62828">
      <div class="stat-icon" style="background:#FFEBEE">🚫</div>
      <div class="stat-body"><div class="stat-value">${stats.blocked}</div><div class="stat-label">محظور</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:var(--gold)">
      <div class="stat-icon" style="background:var(--gold-light)">👑</div>
      <div class="stat-body"><div class="stat-value">${stats.platinum}</div><div class="stat-label">بلاتيني</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:var(--gold-dark)">
      <div class="stat-icon" style="background:var(--gold-light)">✦</div>
      <div class="stat-body"><div class="stat-value">${stats.gold}</div><div class="stat-label">ذهبي</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:var(--brown)">
      <div class="stat-icon" style="background:#F5F5F5">⭐</div>
      <div class="stat-body"><div class="stat-value">${stats.free}</div><div class="stat-label">مجاني</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#FF5722;cursor:pointer" onclick="switchAdminTab('reports')">
      <div class="stat-icon" style="background:#FFF3E0">⚠️</div>
      <div class="stat-body"><div class="stat-value">${stats.reports}</div><div class="stat-label">البلاغات</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#E65100;cursor:pointer" onclick="switchAdminTab('warnings')">
      <div class="stat-icon" style="background:#FFF8E1">🚨</div>
      <div class="stat-body"><div class="stat-value">${stats.warnings}</div><div class="stat-label">إنذارات نشطة</div></div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div class="admin-box">
      <div class="admin-box-header"><h3>📈 توزيع الباقات</h3></div>
      <div class="admin-box-body">
        <div style="display:flex;flex-direction:column;gap:12px">
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span class="tag tag-primary">مجاني</span><strong>${stats.free}</strong></div>
            <div style="height:8px;background:#E0D5C7;border-radius:4px;overflow:hidden"><div style="height:100%;width:${stats.free/stats.total*100}%;background:var(--brown);border-radius:4px;transition:width 0.8s"></div></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span class="tag tag-gold">ذهبي</span><strong>${stats.gold}</strong></div>
            <div style="height:8px;background:#E0D5C7;border-radius:4px;overflow:hidden"><div style="height:100%;width:${stats.gold/stats.total*100}%;background:var(--gold);border-radius:4px;transition:width 0.8s"></div></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span class="tag tag-accent">بلاتيني</span><strong>${stats.platinum}</strong></div>
            <div style="height:8px;background:#E0D5C7;border-radius:4px;overflow:hidden"><div style="height:100%;width:${stats.platinum/stats.total*100}%;background:var(--accent);border-radius:4px;transition:width 0.8s"></div></div>
          </div>
        </div>
      </div>
    </div>
    <div class="admin-box">
      <div class="admin-box-header"><h3>🛡️ حالة المنصة</h3></div>
      <div class="admin-box-body">
        <div style="display:flex;flex-direction:column;gap:12px;font-size:14px">
          <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f5f5f5"><span style="color:var(--brown)">إجمالي الرسائل</span><strong>${adminUsers.reduce((s,u) => s + u.messages, 0)}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f5f5f5"><span style="color:var(--brown)">إجمالي عمليات البحث</span><strong>${adminUsers.reduce((s,u) => s + u.searches, 0)}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:8px 0"><span style="color:var(--brown)">الاستئنافات المعلقة</span><strong>${stats.appeals}</strong></div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderAdminUsers() {
  return `
  <div class="admin-filters">
    <input id="adminSearchInput" placeholder="🔍 بحث بالاسم أو البريد..." oninput="adminFilterUsers()">
    <select id="adminFilterTier" onchange="adminFilterUsers()">
      <option value="">كل الباقات</option><option value="free">⭐ مجاني</option><option value="gold">✦ ذهبي</option><option value="platinum">👑 بلاتيني</option>
    </select>
    <select id="adminFilterStatus" onchange="adminFilterUsers()">
      <option value="">كل الحالات</option><option value="نشط">نشط</option><option value="محظور">محظور</option><option value="معلق">معلق</option>
    </select>
  </div>
  <div class="admin-box">
    <div class="admin-box-header">
      <h3>👥 قائمة المستخدمين</h3>
      <span style="font-size:12px;color:var(--brown)">إجمالي: ${adminUsers.length}</span>
    </div>
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr>
          <th>#</th><th>الاسم</th><th>البريد</th><th>الباقة</th><th>التوثيق</th><th>الحالة</th><th>الرسائل</th><th>عمليات البحث</th><th>إنذارات</th><th>إجراءات</th>
        </tr></thead>
        <tbody id="adminUsersBody">
          ${adminUsers.map(u => adminUserRow(u)).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function adminUserRow(u) {
  return `<tr>
    <td>${u.id}</td>
    <td><strong>${u.name}</strong></td>
    <td style="font-size:12px;direction:ltr;text-align:right">${u.email}</td>
    <td><span class="tag ${u.tier === 'platinum' ? 'tag-accent' : u.tier === 'gold' ? 'tag-gold' : 'tag-primary'}">${u.tier === 'platinum' ? '👑' : u.tier === 'gold' ? '✦' : '⭐'} ${u.tier === 'platinum' ? 'بلاتيني' : u.tier === 'gold' ? 'ذهبي' : 'مجاني'}</span></td>
    <td><span class="verification-tier tier-${u.verified}">${u.verified === 'platinum' ? '✦ بلاتيني' : u.verified === 'gold' ? '✦ ذهبي' : '✦ فضي'}</span></td>
    <td><span class="status-badge ${u.status === 'نشط' ? 'status-active' : u.status === 'محظور' ? 'status-blocked' : 'status-pending'}">${u.status}</span></td>
    <td>${u.messages}</td>
    <td>${u.searches}</td>
    <td>${u.warnings > 0 ? `<span style="color:#C62828;font-weight:700">${u.warnings}</span>` : '0'}</td>
    <td>
      <button class="btn btn-sm btn-ghost" onclick="adminEditUser(${u.id})" style="font-size:11px">✏️</button>
      <button class="btn btn-sm ${u.status === 'محظور' ? 'btn-primary' : 'btn-sm'}" style="background:${u.status === 'محظور' ? '' : '#FFEBEE;color:#C62828'};border:1px solid #FFCDD2;font-size:11px" onclick="adminToggleBlock(${u.id})">${u.status === 'محظور' ? '✓ إلغاء الحظر' : '🚫 حظر'}</button>
    </td>
  </tr>`;
}

function adminFilterUsers() {
  const q = (document.getElementById('adminSearchInput')?.value || '').toLowerCase();
  const tier = document.getElementById('adminFilterTier')?.value || '';
  const status = document.getElementById('adminFilterStatus')?.value || '';
  const filtered = adminUsers.filter(u => {
    if (q && !u.name.includes(q) && !u.email.toLowerCase().includes(q)) return false;
    if (tier && u.tier !== tier) return false;
    if (status && u.status !== status) return false;
    return true;
  });
  document.getElementById('adminUsersBody').innerHTML = filtered.map(u => adminUserRow(u)).join('');
}

function adminEditUser(id) {
  const u = adminUsers.find(x => x.id === id);
  if (!u) return;
  const newTier = prompt(`تغيير باقة المستخدم ${u.name}:\n( free / gold / platinum )`, u.tier);
  if (newTier && ['free','gold','platinum'].includes(newTier)) {
  u.tier = newTier;
  logAdminAction('تغيير باقة مستخدم', `${u.name} ← ${newTier === 'platinum' ? 'بلاتيني' : newTier === 'gold' ? 'ذهبي' : 'مجاني'}`);
    showToast(`✓ تم تغيير باقة ${u.name} إلى ${newTier === 'platinum' ? 'بلاتيني' : newTier === 'gold' ? 'ذهبي' : 'مجاني'}`);
    renderPage();
  }
}

function adminToggleBlock(id) {
  const u = adminUsers.find(x => x.id === id);
  if (!u) return;
  if (u.status === 'محظور') {
    u.status = 'نشط';
    showToast(`✓ تم إلغاء حظر ${u.name}`);
  } else {
    if (confirm(`هل أنت متأكد من حظر ${u.name}؟`)) {
      u.status = 'محظور';
      showToast(`🚫 تم حظر ${u.name}`);
    }
  }
  renderPage();
}

function renderAdminSubscriptions() {
  const tiers = ['free','gold','platinum'];
  const tierNames = { free: '⭐ مجاني', gold: '✦ ذهبي', platinum: '👑 بلاتيني' };
  const tierColors = { free: 'var(--brown)', gold: 'var(--gold-dark)', platinum: 'var(--accent-dark)' };
  return `
  <div class="admin-stat-row">
    ${tiers.map(t => {
      const count = adminUsers.filter(u => u.tier === t).length;
      return `
      <div class="admin-stat-card" style="border-right-color:${tierColors[t]}">
        <div class="stat-icon" style="background:${t === 'free' ? '#F5F5F5' : 'var(--gold-light)'}">${t === 'free' ? '⭐' : t === 'gold' ? '✦' : '👑'}</div>
        <div class="stat-body"><div class="stat-value" style="color:${tierColors[t]}">${count}</div><div class="stat-label">${tierNames[t]}</div></div>
      </div>`;
    }).join('')}
  </div>
  <div class="admin-box">
    <div class="admin-box-header"><h3>⚡ إدارة الاشتراكات</h3></div>
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>الاسم</th><th>الباقة الحالية</th><th>التوثيق</th><th>ترقية / تخفيض</th></tr></thead>
        <tbody>
          ${adminUsers.map(u => `
          <tr>
            <td>${u.id}</td>
    <td><strong><a href="#" onclick="showUserDetail(${u.id});return false" style="color:var(--brown-dark);text-decoration:none">${u.name}</a></strong></td>
            <td><span class="admin-badge ${u.tier === 'platinum' ? 'tag-accent' : u.tier === 'gold' ? 'tag-gold' : 'tag-primary'}">${tierNames[u.tier]}</span></td>
            <td><span class="verification-tier tier-${u.verified}" style="font-size:10px">${u.verified === 'platinum' ? '✦ بلاتيني' : u.verified === 'gold' ? '✦ ذهبي' : '✦ فضي'}</span></td>
            <td class="actions-cell">
              <select style="padding:6px 10px;border:1px solid #e0e0e0;border-radius:6px;font-size:12px;font-family:inherit;outline:none" onchange="adminSetTier(${u.id}, this.value)">
                <option value="">— اختر الباقة —</option>
                <option value="free" ${u.tier === 'free' ? 'disabled' : ''}>⭐ مجاني</option>
                <option value="gold" ${u.tier === 'gold' ? 'disabled' : ''}>✦ ذهبي</option>
                <option value="platinum" ${u.tier === 'platinum' ? 'disabled' : ''}>👑 بلاتيني</option>
              </select>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function adminSetTier(id, newTier) {
  if (!newTier) return;
  const u = adminUsers.find(x => x.id === id);
  if (!u) return;
  u.tier = newTier;
  showToast(`✓ تم تغيير باقة ${u.name} إلى ${newTier === 'platinum' ? 'بلاتيني' : newTier === 'gold' ? 'ذهبي' : 'مجاني'}`);
  renderPage();
}

function renderAdminReports() {
  const reports = AppState.reports || [];
  return `
  <div class="admin-box">
    <div class="admin-box-header"><h3>⚠️ البلاغات <span style="color:var(--primary)">(${reports.length})</span></h3></div>
    ${reports.length === 0 ? `
    <div class="admin-box-body">
      <div class="empty-state" style="padding:20px 0">
        <div class="icon" style="opacity:0.2;font-size:48px">🛡️</div>
        <h3>لا توجد بلاغات</h3>
        <p style="color:var(--brown);opacity:0.6">جميع المستخدمين ملتزمون بسياسات المنصة</p>
      </div>
    </div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>المبلغ</th><th>المبلغ عنه</th><th>السبب</th><th>التاريخ</th><th>الإجراءات</th></tr></thead>
        <tbody>
          ${reports.map((r, i) => `
          <tr>
            <td>${i+1}</td>
            <td>${r.reporter || '—'}</td>
            <td>${r.reported || '—'}</td>
            <td>${r.reason || r.message || '—'}</td>
            <td style="font-size:12px;white-space:nowrap">${r.date ? new Date(r.date).toLocaleDateString('ar-SA') : '—'}</td>
            <td class="actions-cell">
              <button class="btn btn-sm btn-primary" style="font-size:11px" onclick="adminResolveReport(${i})">✓ حل</button>
              <button class="btn btn-sm btn-ghost" style="font-size:11px" onclick="adminDismissReport(${i})">✗ تجاهل</button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>`;
}

function adminResolveReport(idx) {
  const reports = AppState.reports || [];
  if (reports[idx]) {
    logAdminAction('حل بلاغ', `${reports[idx].reporter || ''} ← ${reports[idx].reported || ''}: ${reports[idx].reason || ''}`);
    reports.splice(idx, 1);
    saveState();
    showToast('✓ تم حل البلاغ');
    renderPage();
  }
}

function adminDismissReport(idx) {
  const reports = AppState.reports || [];
  if (reports[idx]) {
    logAdminAction('تجاهل بلاغ', `${reports[idx].reporter || ''} ← ${reports[idx].reported || ''}`);
    reports.splice(idx, 1);
    saveState();
    showToast('✗ تم تجاهل البلاغ');
    renderPage();
  }
}

function renderAdminWarnings() {
  const warnings = AppState.warnings || [];
  const appeals = AppState.appeals || [];
  return `
  <div class="admin-stat-row">
    <div class="admin-stat-card" style="border-right-color:#E65100">
      <div class="stat-icon" style="background:#FFF3E0">🚨</div>
      <div class="stat-body"><div class="stat-value" style="color:#E65100">${warnings.filter(w => w.status !== 'cancelled').length}</div><div class="stat-label">إنذارات نشطة</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:var(--accent)">
      <div class="stat-icon" style="background:var(--primary-light)">📩</div>
      <div class="stat-body"><div class="stat-value" style="color:var(--accent)">${appeals.length}</div><div class="stat-label">استئنافات معلقة</div></div>
    </div>
  </div>

  <div class="admin-box">
    <div class="admin-box-header"><h3>🚨 الإنذارات</h3><span style="font-size:12px;color:var(--brown)">${warnings.length} إنذار</span></div>
    ${warnings.length === 0 ? `<div class="admin-box-body"><p style="text-align:center;color:var(--brown);opacity:0.6;padding:20px 0">لا توجد إنذارات</p></div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>المستخدم</th><th>السبب</th><th>التاريخ</th><th>الحالة</th></tr></thead>
        <tbody>
          ${warnings.map((w, i) => `
          <tr>
            <td>${i+1}</td>
            <td><strong>${w.user || w.userName || '—'}</strong></td>
            <td>${w.reason || w.message || '—'}</td>
            <td style="font-size:12px;white-space:nowrap">${w.date ? new Date(w.date).toLocaleDateString('ar-SA') : '—'}</td>
            <td><span class="admin-badge ${w.status === 'cancelled' ? 'tag-primary' : ''}">${w.status === 'cancelled' ? 'ملغي' : 'نشط'}</span></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>

  <div class="admin-box" style="margin-top:20px">
    <div class="admin-box-header"><h3>📩 الاستئنافات</h3><span style="font-size:12px;color:var(--brown)">${appeals.length} استئناف</span></div>
    ${appeals.length === 0 ? `<div class="admin-box-body"><p style="text-align:center;color:var(--brown);opacity:0.6;padding:20px 0">لا توجد استئنافات</p></div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>المستخدم</th><th>الرسالة</th><th>التاريخ</th><th>إجراءات</th></tr></thead>
        <tbody>
          ${appeals.map((a, i) => `
          <tr>
            <td>${i+1}</td>
            <td><strong>${a.user || a.userName || '—'}</strong></td>
            <td style="max-width:300px">${a.message || a.reason || '—'}</td>
            <td style="font-size:12px;white-space:nowrap">${a.date ? new Date(a.date).toLocaleDateString('ar-SA') : '—'}</td>
            <td class="actions-cell">
              <button class="btn btn-sm btn-primary" style="font-size:11px" onclick="adminApproveAppeal(${i})">✓ قبول</button>
              <button class="btn btn-sm btn-ghost" style="font-size:11px" onclick="adminRejectAppeal(${i})">✗ رفض</button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>`;
}

function adminApproveAppeal(idx) {
  const appeals = AppState.appeals || [];
  if (appeals[idx]) {
    const warningIdx = AppState.warnings.findIndex(w => w.user === appeals[idx].user || w.userName === appeals[idx].user);
    if (warningIdx > -1) AppState.warnings[warningIdx].status = 'cancelled';
    logAdminAction('قبول استئناف', `للمستخدم ${appeals[idx].user || appeals[idx].userName}`);
    appeals.splice(idx, 1);
    saveState();
    showToast('✓ تم قبول الاستئناف وإلغاء الإنذار');
    renderPage();
  }
}

function adminRejectAppeal(idx) {
  const appeals = AppState.appeals || [];
  if (appeals[idx]) {
    logAdminAction('رفض استئناف', `للمستخدم ${appeals[idx].user || appeals[idx].userName}`);
    appeals.splice(idx, 1);
    saveState();
    showToast('✗ تم رفض الاستئناف');
    renderPage();
  }
}

/* ========== ADMIN CHAT FILTER ========== */
function renderAdminChatFilter() {
  const flagged = AppState.flaggedMessages || [];
  const pending = flagged.filter(f => f.status === 'معلق');
  const approved = flagged.filter(f => f.status === 'تم السماح');
  const blocked = flagged.filter(f => f.status === 'محظور');
  return `
  <div class="admin-stat-row">
    <div class="admin-stat-card" style="border-right-color:#E65100">
      <div class="stat-icon" style="background:#FFF3E0">🚨</div>
      <div class="stat-body"><div class="stat-value" style="color:#E65100">${pending.length}</div><div class="stat-label">معلقة للمراجعة</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#4CAF50">
      <div class="stat-icon" style="background:#E8F5E9">✅</div>
      <div class="stat-body"><div class="stat-value" style="color:#4CAF50">${approved.length}</div><div class="stat-label">تم السماح</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#C62828">
      <div class="stat-icon" style="background:#FFEBEE">🚫</div>
      <div class="stat-body"><div class="stat-value" style="color:#C62828">${blocked.length}</div><div class="stat-label">محظور</div></div>
    </div>
  </div>

  <div class="admin-box">
    <div class="admin-box-header"><h3>🤖 فلترة المحادثات</h3><span style="font-size:12px;color:var(--brown)">${flagged.length} رسالة مفلترة</span></div>
    <div class="admin-box-body">
      <div style="background:var(--primary-light);padding:14px 16px;border-radius:var(--radius-sm);margin-bottom:16px;border:1px solid rgba(247,92,142,0.15);font-size:13px">
        <span style="font-weight:600;color:var(--primary)">🎯 النظام يكتشف تلقائياً:</span>
        <span style="color:var(--brown)"> الكلمات المسيئة · الصور والفيديوهات · أرقام الهواتف · البريد الإلكتروني · روابط التواصل الاجتماعي</span>
      </div>
      ${flagged.length === 0 ? `
      <div class="empty-state" style="padding:20px 0">
        <div class="icon" style="opacity:0.2;font-size:48px">🤖</div>
        <h3>لا توجد رسائل مفلترة</h3>
        <p style="color:var(--brown);opacity:0.6">جميع الرسائل تمر عبر الفلتر الذكي · سيتم عرض أي مخالفات هنا</p>
      </div>` : `
      <div style="overflow-x:auto">
        <table class="admin-table">
          <thead><tr>
            <th>#</th><th>التاريخ</th><th>المرسل</th><th>المستلم</th><th>الرسالة</th><th>سبب الفلترة</th><th>المستوى</th><th>الحالة</th><th>إجراءات</th>
          </tr></thead>
          <tbody>
            ${flagged.map((f, i) => `
            <tr style="${f.status === 'معلق' ? 'background:#FFF8E1' : f.status === 'محظور' ? 'background:#FFEBEE' : ''}">
              <td>${i+1}</td>
              <td style="font-size:11px;white-space:nowrap">${new Date(f.date).toLocaleDateString('ar-SA')}</td>
              <td><strong>${f.from || '—'}</strong></td>
              <td>${f.to || '—'}</td>
              <td style="max-width:250px;overflow:hidden;text-overflow:ellipsis;font-size:13px">${f.message || '—'}</td>
              <td>
                ${f.reasons.map(r => `<span class="admin-badge ${r.type === 'كلمات مسيئة' ? '' : ''}">${r.type}</span>`).join(' ')}
                ${f.reasons && f.reasons[0]?.details ? `<div style="font-size:10px;color:var(--brown);margin-top:4px;opacity:0.7">${f.reasons[0].details}</div>` : ''}
              </td>
              <td><span class="admin-badge ${f.level === 'critical' ? '' : ''}">${f.level === 'critical' ? '⚠️ خطير' : f.level === 'high' ? '🔶 عالي' : '🔵 منخفض'}</span></td>
              <td><span class="status-badge ${f.status === 'معلق' ? 'status-pending' : f.status === 'تم السماح' ? 'status-active' : 'status-blocked'}">${f.status}</span></td>
              <td class="actions-cell">
                ${f.status === 'معلق' ? `
                <button class="btn btn-sm btn-primary" style="font-size:10px;padding:4px 8px" onclick="adminApproveMessage(${i})">✓ سماح</button>
                <button class="btn btn-sm" style="font-size:10px;padding:4px 8px;background:#FFEBEE;color:#C62828;border:1px solid #FFCDD2" onclick="adminBlockMessage(${i})">🚫 حظر</button>
                <button class="btn btn-sm btn-ghost" style="font-size:10px;padding:4px 8px" onclick="adminWarnUser(${i})">⚠️ إنذار المرسل</button>
                ` : f.status === 'تم السماح' ? `
                <span style="font-size:11px;color:#4CAF50">✔ ${f.actionBy || 'مدير'}</span>
                ` : `
                <span style="font-size:11px;color:#C62828">✘ ${f.actionBy || 'مدير'}</span>
                `}
              </td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`}
    </div>
  </div>`;
}

function adminApproveMessage(idx) {
  const flagged = AppState.flaggedMessages || [];
  if (flagged[idx]) {
    flagged[idx].status = 'تم السماح';
    flagged[idx].actionBy = AppState.user?.name || 'مدير النظام';
    flagged[idx].actionDate = new Date().toISOString();
    logAdminAction('السماح برسالة مفلترة', `من ${flagged[idx].from} ← ${flagged[idx].to}: ${flagged[idx].reasons.map(r=>r.type).join(', ')}`);
    AppState.messages.push({
      id: Date.now(), from: flagged[idx].from, to: flagged[idx].to,
      msg: flagged[idx].message + ' 🛡️[تمت الموافقة بعد المراجعة]',
      date: new Date().toISOString(), status: 'مرسل', via: 'الوسيط الذكي'
    });
    saveState();
    showToast('✓ تم السماح بالرسالة وإرسالها');
    renderPage();
  }
}

function adminBlockMessage(idx) {
  const flagged = AppState.flaggedMessages || [];
  if (flagged[idx]) {
    flagged[idx].status = 'محظور';
    flagged[idx].actionBy = AppState.user?.name || 'مدير النظام';
    flagged[idx].actionDate = new Date().toISOString();
    logAdminAction('حظر رسالة مفلترة', `من ${flagged[idx].from}: ${flagged[idx].reasons.map(r=>r.type).join(', ')}`);
    saveState();
    showToast('🚫 تم حظر الرسالة');
    renderPage();
  }
}

function adminWarnUser(idx) {
  const flagged = AppState.flaggedMessages || [];
  if (flagged[idx]) {
    AppState.warnings = AppState.warnings || [];
    AppState.warnings.push({
      id: Date.now(), user: flagged[idx].from,
      reason: 'مخالفة ضوابط المحادثة: ' + flagged[idx].reasons.map(r => r.type).join('، '),
      date: new Date().toISOString(), status: 'active', flaggedMsgId: flagged[idx].id
    });
    logAdminAction('إنذار مرسل رسالة', `${flagged[idx].from}: ${flagged[idx].reasons.map(r=>r.type).join(', ')}`);
    showToast(`⚠️ تم إصدار إنذار لـ ${flagged[idx].from}`);
    saveState();
    renderPage();
  }
}

/* ========== ADMIN SUB-ADMIN MANAGEMENT ========== */
function renderAdminManageAdmins() {
  const admins = AppState.admins || [];
  return `
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px">
    <h3 style="color:var(--primary);margin:0;font-size:18px">🔐 إدارة المشرفين</h3>
    <button class="btn btn-primary" onclick="showAddAdminModal()">➕ إضافة مشرف جديد</button>
  </div>

  <div class="admin-box">
    <div class="admin-box-header"><h3>المشرفون</h3><span style="font-size:12px;color:var(--brown)">${admins.length} مشرف</span></div>
    ${admins.length === 0 ? `
    <div class="admin-box-body">
      <div class="empty-state" style="padding:20px 0">
        <div class="icon" style="opacity:0.2;font-size:48px">🔐</div>
        <h3>لا يوجد مشرفون بعد</h3>
        <p style="color:var(--brown);opacity:0.6">يمكنك إضافة مشرفين بصلاحيات محددة للتحكم بالمنصة</p>
      </div>
    </div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr>
          <th>#</th><th>الاسم</th><th>رقم الجوال</th><th>الحالة</th><th>الصلاحيات</th><th>آخر تسجيل</th><th>إجراءات</th>
        </tr></thead>
        <tbody>
          ${admins.map((a, i) => `
          <tr style="${a.isActive === false ? 'opacity:0.5' : ''}">
            <td>${i+1}</td>
            <td><strong>${a.name}</strong></td>
            <td dir="ltr" style="text-align:right">${a.phone}</td>
            <td><span class="status-badge ${a.isActive !== false ? 'status-active' : 'status-blocked'}">${a.isActive !== false ? 'نشط' : 'موقوف'}</span></td>
            <td><div style="display:flex;gap:4px;flex-wrap:wrap">${renderAdminPermBadges(a.permissions)}</div></td>
            <td style="font-size:12px;white-space:nowrap">${a.lastLogin ? new Date(a.lastLogin).toLocaleDateString('ar-SA') : '—'}</td>
            <td class="actions-cell">
              <button class="btn btn-sm btn-ghost" style="font-size:11px" onclick="showEditAdminModal(${i})">✏️ صلاحيات</button>
              <button class="btn btn-sm ${a.isActive !== false ? 'btn-sm' : 'btn-primary'}" style="font-size:11px;background:${a.isActive !== false ? '#FFF3E0;color:#E65100;border:1px solid #FFE0B2' : ''}" onclick="toggleAdminStatus(${i})">${a.isActive !== false ? '⏸ إيقاف' : '✓ تفعيل'}</button>
              <button class="btn btn-sm" style="font-size:11px;background:#FFEBEE;color:#C62828;border:1px solid #FFCDD2" onclick="deleteAdmin(${i})">✗ حذف</button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>

  <div class="admin-box" style="margin-top:20px">
    <div class="admin-box-header"><h3>💡 كيفية عمل المشرفين</h3></div>
    <div class="admin-box-body" style="font-size:13px;color:var(--brown);line-height:2">
      <ul style="margin:0;padding-right:20px">
        <li>يقوم المدير العام (<strong>admin@wed.com</strong>) بإنشاء حسابات مشرفين برقم الجوال</li>
        <li>كل مشرف يملك صلاحيات محددة يختارها المدير العام</li>
        <li>يسجل المشرف دخوله باستخدام <strong>رقم جواله</strong> في حقل البريد الإلكتروني</li>
        <li>يمكن إيقاف أو حذف أي مشرف في أي وقت</li>
      </ul>
    </div>
  </div>`;
}

function renderAdminPermBadges(perms) {
  if (!perms) return '<span class="tag tag-primary">بدون صلاحيات</span>';
  const html = [];
  for (const [key, val] of Object.entries(perms)) {
    if (val && ADMIN_PERMISSIONS[key]) {
      html.push(`<span class="tag tag-accent">${ADMIN_PERMISSIONS[key].icon} ${ADMIN_PERMISSIONS[key].label}</span>`);
    }
  }
  return html.length > 0 ? html.join(' ') : '<span class="tag tag-primary">بدون صلاحيات</span>';
}

/* ========== ADMIN SETTINGS ========== */
function renderAdminSettings() {
  const s = AppState.settings || {};
  return `
  <div class="admin-box">
    <div class="admin-box-header"><h3>⚙️ إعدادات المنصة</h3></div>
    <div class="admin-box-body">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
        <div class="form-group">
          <label class="form-label">اسم الموقع</label>
          <input class="form-input" id="set_siteName" value="${s.siteName || 'ود'}" style="width:100%">
        </div>
        <div class="form-group">
          <label class="form-label">وصف الموقع</label>
          <input class="form-input" id="set_siteDescription" value="${s.siteDescription || ''}" style="width:100%">
        </div>
        <div class="form-group">
          <label class="form-label">مدة صلاحية المحادثة (أيام)</label>
          <input class="form-input" id="set_chatDays" type="number" value="${s.defaultChatDays || 14}" style="width:100%">
        </div>
        <div class="form-group">
          <label class="form-label">الحد الأقصى لصور الملف الشخصي</label>
          <input class="form-input" id="set_maxImages" type="number" value="${s.maxProfileImages || 5}" style="width:100%">
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:20px">
        <label class="form-checkbox" style="font-size:14px;display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="set_maintenance" ${s.maintenanceMode ? 'checked' : ''}> وضع الصيانة
        </label>
        <label class="form-checkbox" style="font-size:14px;display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="set_registration" ${s.registrationOpen !== false ? 'checked' : ''}> التسجيل مفتوح
        </label>
        <label class="form-checkbox" style="font-size:14px;display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="set_chat" ${s.chatEnabled !== false ? 'checked' : ''}> المحادثات مفعلة
        </label>
        <label class="form-checkbox" style="font-size:14px;display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="set_compass" ${s.compassEnabled !== false ? 'checked' : ''}> بوصلة التوافق مفعلة
        </label>
        <label class="form-checkbox" style="font-size:14px;display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="set_deposits" ${s.depositsEnabled !== false ? 'checked' : ''}> الضمان المالي مفعل
        </label>
        <label class="form-checkbox" style="font-size:14px;display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="set_guardian" ${s.requireGuardian ? 'checked' : ''}> إلزامية ولي الأمر
        </label>
      </div>
      <div style="margin-top:20px">
        <button class="btn btn-primary" onclick="saveAdminSettings()">💾 حفظ الإعدادات</button>
      </div>
    </div>
  </div>`;
}

function saveAdminSettings() {
  AppState.settings = {
    siteName: document.getElementById('set_siteName')?.value || 'ود',
    siteDescription: document.getElementById('set_siteDescription')?.value || '',
    maintenanceMode: document.getElementById('set_maintenance')?.checked || false,
    registrationOpen: document.getElementById('set_registration')?.checked !== false,
    chatEnabled: document.getElementById('set_chat')?.checked !== false,
    compassEnabled: document.getElementById('set_compass')?.checked !== false,
    depositsEnabled: document.getElementById('set_deposits')?.checked !== false,
    requireGuardian: document.getElementById('set_guardian')?.checked || false,
    defaultChatDays: parseInt(document.getElementById('set_chatDays')?.value) || 14,
    maxProfileImages: parseInt(document.getElementById('set_maxImages')?.value) || 5,
    autoApproveWarnings: AppState.settings?.autoApproveWarnings || false
  };
  logAdminAction('تحديث إعدادات النظام', 'تم تعديل إعدادات المنصة');
  saveState();
  showToast('✓ تم حفظ إعدادات النظام بنجاح');
}

/* ========== ADMIN ACTIVITY LOG ========== */
function renderAdminActivity() {
  const log = AppState.activityLog || [];
  const filter = AppState.admin.activityFilter || '';
  const filtered = filter ? log.filter(e => e.action.includes(filter) || e.user.includes(filter)) : log;
  return `
  <div class="admin-filters">
    <input placeholder="🔍 بحث في النشاطات..." oninput="AppState.admin.activityFilter=this.value;renderPage()" value="${filter}">
    <button class="btn btn-ghost btn-sm" onclick="AppState.admin.activityFilter='';renderPage()" style="font-size:12px">✗ مسح</button>
    <span style="font-size:12px;color:var(--brown)">${filtered.length} نشاط</span>
  </div>
  <div class="admin-box">
    <div class="admin-box-header"><h3>📋 سجل النشاطات</h3></div>
    ${filtered.length === 0 ? `<div class="admin-box-body"><p style="text-align:center;color:var(--brown);opacity:0.6;padding:20px 0">لا توجد نشاطات مسجلة</p></div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>التاريخ</th><th>المستخدم</th><th>الدور</th><th>الإجراء</th><th>التفاصيل</th></tr></thead>
        <tbody>
          ${filtered.map((e, i) => `
          <tr>
            <td>${i+1}</td>
            <td style="font-size:11px;white-space:nowrap">${new Date(e.date).toLocaleDateString('ar-SA') + ' ' + new Date(e.date).toLocaleTimeString('ar-SA', {hour:'2-digit',minute:'2-digit'})}</td>
            <td><strong>${e.user}</strong></td>
            <td><span class="admin-badge ${e.userRole === 'super_admin' ? '' : ''}">${e.userRole === 'super_admin' ? 'مدير عام' : e.userRole === 'admin' ? 'مشرف' : 'نظام'}</span></td>
            <td>${e.action}</td>
            <td style="font-size:12px;max-width:250px">${e.details || '—'}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>`;
}

/* ========== ADMIN BULK NOTIFICATIONS ========== */
function renderAdminNotifications() {
  const sent = AppState.adminNotifications || [];
  return `
  <div class="admin-box">
    <div class="admin-box-header"><h3>📢 إرسال إشعار جماعي</h3></div>
    <div class="admin-box-body">
      <div class="form-group">
        <label class="form-label">عنوان الإشعار</label>
        <input class="form-input" id="notif_title" placeholder="مثال: تحديث جديد في المنصة" style="width:100%">
      </div>
      <div class="form-group" style="margin-top:12px">
        <label class="form-label">نص الإشعار</label>
        <textarea class="form-input" id="notif_message" rows="3" placeholder="اكتب محتوى الإشعار..." style="width:100%;resize:vertical"></textarea>
      </div>
      <div style="display:flex;gap:12px;align-items:center;margin-top:12px;flex-wrap:wrap">
        <label style="font-size:13px;display:flex;align-items:center;gap:6px">
          <input type="radio" name="notif_type" value="info" checked> 🔵 معلومات
        </label>
        <label style="font-size:13px;display:flex;align-items:center;gap:6px">
          <input type="radio" name="notif_type" value="warning"> 🟠 تحذير
        </label>
        <label style="font-size:13px;display:flex;align-items:center;gap:6px">
          <input type="radio" name="notif_type" value="success"> 🟢 نجاح
        </label>
        <label style="font-size:13px;display:flex;align-items:center;gap:6px">
          <input type="radio" name="notif_type" value="danger"> 🔴 مهم
        </label>
      </div>
      <div style="margin-top:16px">
        <button class="btn btn-primary" onclick="sendBulkNotification()">📨 إرسال للجميع</button>
        <span style="font-size:12px;color:var(--brown);margin-right:12px">${adminUsers.length} مستخدم سيستلمون الإشعار</span>
      </div>
    </div>
  </div>
  <div class="admin-box" style="margin-top:20px">
    <div class="admin-box-header"><h3>📨 الإشعارات المرسلة</h3><span style="font-size:12px;color:var(--brown)">${sent.length} إشعار</span></div>
    ${sent.length === 0 ? `<div class="admin-box-body"><p style="text-align:center;color:var(--brown);opacity:0.6;padding:20px 0">لم يتم إرسال أي إشعار بعد</p></div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>التاريخ</th><th>العنوان</th><th>النوع</th><th>عدد المستلمين</th></tr></thead>
        <tbody>
          ${sent.map((n, i) => `
          <tr>
            <td>${i+1}</td>
            <td style="font-size:11px;white-space:nowrap">${new Date(n.date).toLocaleDateString('ar-SA')}</td>
            <td><strong>${n.title}</strong></td>
            <td><span class="admin-badge">${n.type === 'warning' ? '🟠 تحذير' : n.type === 'success' ? '🟢 نجاح' : n.type === 'danger' ? '🔴 مهم' : '🔵 معلومات'}</span></td>
            <td>${n.recipients || 0}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>`;
}

function sendBulkNotification() {
  const title = document.getElementById('notif_title')?.value?.trim();
  const message = document.getElementById('notif_message')?.value?.trim();
  if (!title || !message) { showToast('⚠️ الرجاء إدخال عنوان ونص الإشعار'); return; }
  const typeEl = document.querySelector('input[name="notif_type"]:checked');
  const type = typeEl ? typeEl.value : 'info';
  const notif = { id: Date.now(), title, message, type, date: new Date().toISOString(), read: false };
  const count = adminUsers.length;
  adminUsers.forEach(u => {
    if (!u.notifications) u.notifications = [];
    u.notifications.push({ ...notif, userId: u.id });
  });
  const sent = AppState.adminNotifications || [];
  sent.unshift({ id: Date.now(), title, message, type, date: new Date().toISOString(), recipients: count });
  AppState.adminNotifications = sent;
  logAdminAction('إرسال إشعار جماعي', `"${title}" لـ ${count} مستخدم`);
  saveState();
  showToast(`📨 تم إرسال الإشعار إلى ${count} مستخدم`);
  renderPage();
}

/* ========== ADMIN BACKUP ========== */
function renderAdminBackup() {
  return `
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div class="admin-box">
      <div class="admin-box-header"><h3>💾 تصدير البيانات</h3></div>
      <div class="admin-box-body" style="text-align:center">
        <p style="font-size:14px;color:var(--brown);margin-bottom:16px">تصدير جميع بيانات المنصة (المستخدمون، الرسائل، الإعدادات، السجل) إلى ملف JSON</p>
        <button class="btn btn-primary" onclick="exportBackup()">📥 تحميل نسخة احتياطية</button>
      </div>
    </div>
    <div class="admin-box">
      <div class="admin-box-header"><h3>📂 استيراد البيانات</h3></div>
      <div class="admin-box-body" style="text-align:center">
        <p style="font-size:14px;color:var(--brown);margin-bottom:16px">استيراد بيانات من نسخة احتياطية سابقة (ملف JSON)</p>
        <input type="file" id="importBackupInput" accept=".json" style="display:none" onchange="importBackup(event)">
        <button class="btn btn-outline" onclick="document.getElementById('importBackupInput').click()">📤 اختيار ملف واستيراد</button>
      </div>
    </div>
  </div>
  <div class="admin-box" style="margin-top:20px">
    <div class="admin-box-header"><h3>📊 معلومات البيانات</h3></div>
    <div class="admin-box-body">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;font-size:14px">
        <div><span style="color:var(--brown)">المستخدمون:</span> <strong>${adminUsers.length}</strong></div>
        <div><span style="color:var(--brown)">الرسائل:</span> <strong>${adminUsers.reduce((s,u) => s + (u.messages||0), 0)}</strong></div>
        <div><span style="color:var(--brown)">الرسائل المفلترة:</span> <strong>${(AppState.flaggedMessages||[]).length}</strong></div>
        <div><span style="color:var(--brown)">النشاطات المسجلة:</span> <strong>${(AppState.activityLog||[]).length}</strong></div>
        <div><span style="color:var(--brown)">المشرفون:</span> <strong>${(AppState.admins||[]).length}</strong></div>
        <div><span style="color:var(--brown)">الإنذارات:</span> <strong>${(AppState.warnings||[]).length}</strong></div>
        <div><span style="color:var(--brown)">البلاغات:</span> <strong>${(AppState.reports||[]).length}</strong></div>
        <div><span style="color:var(--brown)">حجم التخزين:</span> <strong>${(new Blob([JSON.stringify(AppState)]).size / 1024).toFixed(1)} KB</strong></div>
      </div>
    </div>
  </div>`;
}

function exportBackup() {
  const data = JSON.stringify(AppState, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `wudd_backup_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  logAdminAction('تصدير نسخة احتياطية', `حجم ${(blob.size/1024).toFixed(1)}KB`);
  saveState();
  showToast('📥 تم تحميل النسخة الاحتياطية');
}

function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (!data.user && !data.users && !data.messages) {
        showToast('⚠️ الملف غير صالح - لم يتم العثور على بيانات المنصة');
        return;
      }
      Object.assign(AppState, data);
      saveState();
      logAdminAction('استيراد نسخة احتياطية', `تم استيراد البيانات من ${file.name}`);
      showToast(`📤 تم استيراد البيانات بنجاح من ${file.name}`);
      renderPage();
    } catch(err) {
      showToast('⚠️ فشل قراءة الملف - تأكد من أنه ملف JSON صالح');
    }
  };
  reader.readAsText(file);
}

/* ========== USER DETAIL VIEW ========== */
function showUserDetail(id) {
  const u = adminUsers.find(x => x.id === id);
  if (!u) return;
  const tierNames = { free: '⭐ مجاني', gold: '✦ ذهبي', platinum: '👑 بلاتيني' };
  const statusColors = { 'نشط': '#4CAF50', 'محظور': '#C62828', 'معلق': '#FF9800' };
  showModal(`
    <div style="text-align:right">
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px">
        <div style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;font-size:28px;color:white;font-weight:700">${u.name?.charAt(0) || '?'}</div>
        <div><h3 style="margin:0;font-size:20px">${u.name}</h3>
        <div style="font-size:13px;color:var(--brown)">${u.email} · ${tierNames[u.tier] || '⭐ مجاني'}</div>
        <div style="margin-top:4px"><span class="status-badge status-${u.status === 'نشط' ? 'active' : u.status === 'محظور' ? 'blocked' : 'pending'}" style="font-size:11px">${u.status}</span></div></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:14px;padding:16px;background:#f9f9f9;border-radius:10px;margin-bottom:16px">
        <div><span style="color:var(--brown)">الرسائل:</span> <strong>${u.messages}</strong></div>
        <div><span style="color:var(--brown)">عمليات البحث:</span> <strong>${u.searches}</strong></div>
        <div><span style="color:var(--brown)">الإنذارات:</span> <strong style="color:${u.warnings > 0 ? '#C62828' : '#4CAF50'}">${u.warnings}</strong></div>
        <div><span style="color:var(--brown)">التوثيق:</span> <strong>${u.verified === 'platinum' ? '✦ بلاتيني' : u.verified === 'gold' ? '✦ ذهبي' : '✦ فضي'}</strong></div>
        <div><span style="color:var(--brown)">آخر نشاط:</span> <strong>${new Date().toLocaleDateString('ar-SA')}</strong></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
        <button class="btn btn-sm btn-primary" onclick="adminToggleBlock(${u.id});hideModal()">${u.status === 'محظور' ? '✓ إلغاء الحظر' : '🚫 حظر المستخدم'}</button>
        <button class="btn btn-sm btn-ghost" onclick="adminWarnUserByName('${u.name}');hideModal()">⚠️ إصدار إنذار</button>
      </div>
    </div>
  `);
}

function adminWarnUserByName(name) {
  AppState.warnings = AppState.warnings || [];
  AppState.warnings.push({
    id: Date.now(), user: name,
    reason: 'مخالفة سياسات المنصة - إنذار من الإدارة',
    date: new Date().toISOString(), status: 'active'
  });
  logAdminAction('إصدار إنذار', `للمستخدم ${name}`);
  saveState();
  showToast(`⚠️ تم إصدار إنذار لـ ${name}`);
  renderPage();
}

/* ========== ADMIN TICKETS ========== */
function renderAdminTickets() {
  const tickets = AppState.supportTickets || [];
  const open = tickets.filter(t => t.status !== 'مغلقة').length;
  return `
  <div class="admin-stat-row">
    <div class="admin-stat-card" style="border-right-color:#E65100">
      <div class="stat-icon" style="background:#FFF3E0">🎫</div>
      <div class="stat-body"><div class="stat-value">${tickets.length}</div><div class="stat-label">إجمالي التذاكر</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#4CAF50">
      <div class="stat-icon" style="background:#E8F5E9">📨</div>
      <div class="stat-body"><div class="stat-value">${open}</div><div class="stat-label">مفتوحة</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:var(--primary)">
      <div class="stat-icon" style="background:var(--primary-light)">✅</div>
      <div class="stat-body"><div class="stat-value">${tickets.filter(t => t.status === 'مغلقة').length}</div><div class="stat-label">مغلقة</div></div>
    </div>
  </div>
  <div class="admin-box">
    <div class="admin-box-header"><h3>🎫 تذاكر الدعم</h3></div>
    ${tickets.length === 0 ? `<div class="admin-box-body"><p style="text-align:center;color:var(--brown);opacity:0.6;padding:20px 0">لا توجد تذاكر دعم</p></div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>التاريخ</th><th>المستخدم</th><th>الموضوع</th><th>القسم</th><th>الحالة</th><th>الأولوية</th><th>إجراءات</th></tr></thead>
        <tbody>
          ${tickets.map((t, i) => `
          <tr style="${t.status === 'مغلقة' ? 'opacity:0.5' : t.priority === 'عالية' ? 'background:#FFF3E0' : ''}">
            <td>${i+1}</td>
            <td style="font-size:11px;white-space:nowrap">${new Date(t.date).toLocaleDateString('ar-SA')}</td>
            <td><strong>${t.user || '—'}</strong></td>
            <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis">${t.subject || '—'}</td>
            <td><span class="admin-badge">${t.department || 'عام'}</span></td>
            <td><span class="status-badge ${t.status === 'مغلقة' ? 'status-blocked' : 'status-active'}">${t.status || 'مفتوحة'}</span></td>
            <td><span class="admin-badge" style="background:${t.priority === 'عالية' ? '#FFEBEE;color:#C62828' : t.priority === 'متوسطة' ? '#FFF8E1;color:#E65100' : '#E8F5E9;color:#2E7D32'}">${t.priority || 'عادية'}</span></td>
            <td class="actions-cell">
              ${t.status !== 'مغلقة' ? `<button class="btn btn-sm btn-primary" style="font-size:10px;padding:4px 8px" onclick="adminCloseTicket(${i})">✓ إغلاق</button>` : ''}
              <button class="btn btn-sm btn-ghost" style="font-size:10px;padding:4px 8px" onclick="showTicketDetail(${i})">📄 عرض</button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>`;
}

function adminCloseTicket(idx) {
  const tickets = AppState.supportTickets || [];
  if (tickets[idx]) {
    tickets[idx].status = 'مغلقة';
    logAdminAction('إغلاق تذكرة دعم', `${tickets[idx].subject} - ${tickets[idx].user}`);
    saveState();
    showToast('✓ تم إغلاق التذكرة');
    renderPage();
  }
}

function showTicketDetail(idx) {
  const t = (AppState.supportTickets || [])[idx];
  if (!t) return;
  showModal(`
    <div style="text-align:right">
      <h3 style="margin-bottom:8px">${t.subject}</h3>
      <div style="font-size:12px;color:var(--brown);margin-bottom:16px">${t.user} · ${new Date(t.date).toLocaleDateString('ar-SA')} · <span class="status-badge ${t.status === 'مغلقة' ? 'status-blocked' : 'status-active'}">${t.status}</span></div>
      <div style="padding:16px;background:#f9f9f9;border-radius:8px;font-size:14px;line-height:1.8">${t.message || '—'}</div>
      ${t.reply ? `<div style="margin-top:12px;padding:12px;background:#E8F5E9;border-radius:8px;font-size:13px"><strong style="color:#2E7D32">رد الإدارة:</strong><br>${t.reply}</div>` : ''}
      ${t.status !== 'مغلقة' ? `
      <div style="margin-top:16px">
        <textarea class="form-input" id="ticketReply_${idx}" rows="2" placeholder="اكتب ردك..." style="width:100%;resize:vertical;padding:8px 12px;border:1px solid #e0e0e0;border-radius:6px;font-family:inherit"></textarea>
        <button class="btn btn-primary btn-sm" style="margin-top:8px" onclick="adminReplyTicket(${idx})">📨 إرسال الرد</button>
        <button class="btn btn-ghost btn-sm" onclick="adminCloseTicket(${idx});hideModal()">✓ إغلاق التذكرة</button>
      </div>` : ''}
    </div>
  `);
}

function adminReplyTicket(idx) {
  const tickets = AppState.supportTickets || [];
  const t = tickets[idx];
  if (!t) return;
  const reply = document.getElementById(`ticketReply_${idx}`)?.value?.trim();
  if (!reply) { showToast('⚠️ الرجاء كتابة الرد'); return; }
  t.reply = reply;
  t.status = 'مغلقة';
  logAdminAction('الرد على تذكرة', `${t.subject} - ${t.user}`);
  saveState();
  hideModal();
  showToast('✓ تم إرسال الرد وإغلاق التذكرة');
  renderPage();
}

/* ========== ADMIN AI ANALYTICS ========== */
function renderAdminAI() {
  const users = adminUsers;
  const matched = users.filter(u => u.compassReady);
  const avgCompat = matched.length > 0 ? Math.round(matched.reduce((s,u) => s + (u.compatScore || 70), 0) / matched.length) : 0;
  const dist = {
    dini: matched.filter(u => (u.compatDims?.dini || 0) >= 70).length,
    emotional: matched.filter(u => (u.compatDims?.emotional || 0) >= 70).length,
    financial: matched.filter(u => (u.compatDims?.financial || 0) >= 70).length,
    social: matched.filter(u => (u.compatDims?.social || 0) >= 70).length
  };
  return `
  <div class="admin-stat-row">
    <div class="admin-stat-card" style="border-right-color:var(--primary)">
      <div class="stat-icon" style="background:var(--primary-light)">🧠</div>
      <div class="stat-body"><div class="stat-value">${matched.length}</div><div class="stat-label">مستخدم أكمل التوافق</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#4CAF50">
      <div class="stat-icon" style="background:#E8F5E9">📊</div>
      <div class="stat-body"><div class="stat-value">${avgCompat}%</div><div class="stat-label">متوسط التوافق</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:var(--gold)">
      <div class="stat-icon" style="background:var(--gold-light)">👥</div>
      <div class="stat-body"><div class="stat-value">${Math.round(matched.length/users.length*100)||0}%</div><div class="stat-label">نسبة الإكمال</div></div>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div class="admin-box">
      <div class="admin-box-header"><h3>📈 توزيع أبعاد التوافق</h3></div>
      <div class="admin-box-body">
        <div style="display:flex;flex-direction:column;gap:10px">
          ${['dini','emotional','financial','social'].map(d => {
            const pct = matched.length > 0 ? Math.round(dist[d]/matched.length*100) : 0;
            const labels = { dini: '🕌 ديني', emotional: '💚 عاطفي', financial: '💰 مالي', social: '🤝 اجتماعي' };
            const colors = { dini: 'var(--primary)', emotional: '#4CAF50', financial: 'var(--gold)', social: '#2196F3' };
            return `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>${labels[d]}</span><strong>${pct}%</strong></div>
              <div style="height:8px;background:#f0f0f0;border-radius:4px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${colors[d]};border-radius:4px;transition:width 0.8s"></div></div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>
    <div class="admin-box">
      <div class="admin-box-header"><h3>💡 توصيات ذكية</h3></div>
      <div class="admin-box-body" style="font-size:13px">
        <ul style="margin:0;padding-right:20px;line-height:2">
          <li>${matched.length < 5 ? 'نسبة إكمال التوافق منخفضة، يُنصح بتشجيع المستخدمين على استخدام البوصلة' : 'نسبة إكمال التوافق جيدة، استمر في تعزيز البوصلة'}</li>
          <li>${avgCompat < 60 ? 'متوسط التوافق منخفض، قد تحتاج معايير المطابقة إلى مراجعة' : 'متوسط التوافق جيد، خوارزميات المطابقة تعمل بكفاءة'}</li>
          <li>${dist.dini < 10 ? 'البعد الديني الأقل اختياراً، قد يحتاج إلى تعزيز في الواجهة' : 'البعد الديني يحظى باهتمام جيد'}</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="admin-box">
    <div class="admin-box-header"><h3>⚖️ تعديل معايير التوافق</h3></div>
    <div class="admin-box-body">
      <p style="font-size:13px;color:var(--brown);margin-bottom:12px">اضبط وزن كل بُعد في خوارزمية التوافق (المجموع = 100%)</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
        ${['dini','emotional','financial','social'].map(d => {
          const labels = { dini: '🕌 الجانب الديني', emotional: '💚 العاطفي', financial: '💰 المالي', social: '🤝 الاجتماعي' };
          const val = AppState.matchWeights?.[d] ?? 25;
          return `
          <div>
            <label style="font-size:13px;display:flex;justify-content:space-between">${labels[d]} <strong id="w_${d}_val">${val}%</strong></label>
            <input type="range" min="0" max="100" value="${val}" oninput="document.getElementById('w_${d}_val').textContent=this.value+'%'" id="w_${d}" style="width:100%">
          </div>`;
        }).join('')}
      </div>
      <button class="btn btn-primary btn-sm" style="margin-top:16px" onclick="saveMatchWeights()">💾 حفظ المعايير</button>
    </div>
  </div>`;
}

function saveMatchWeights() {
  AppState.matchWeights = {};
  ['dini','emotional','financial','social'].forEach(d => {
    const el = document.getElementById('w_' + d);
    AppState.matchWeights[d] = el ? parseInt(el.value) : 25;
  });
  logAdminAction('تعديل معايير التوافق', JSON.stringify(AppState.matchWeights));
  saveState();
  showToast('✓ تم حفظ معايير التوافق');
}

/* ========== VERIFICATION MANAGEMENT ========== */
function renderAdminVerification() {
  const docs = AppState.verificationDocs || [];
  const pending = docs.filter(d => d.status === 'قيد المراجعة');
  const approved = docs.filter(d => d.status === 'مقبول');
  const rejected = docs.filter(d => d.status === 'مرفوض');
  return `
  <div class="admin-stat-row">
    <div class="admin-stat-card" style="border-right-color:#FF9800">
      <div class="stat-icon" style="background:#FFF3E0">🕐</div>
      <div class="stat-body"><div class="stat-value">${pending.length}</div><div class="stat-label">قيد المراجعة</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#4CAF50">
      <div class="stat-icon" style="background:#E8F5E9">✅</div>
      <div class="stat-body"><div class="stat-value">${approved.length}</div><div class="stat-label">موثق</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#C62828">
      <div class="stat-icon" style="background:#FFEBEE">❌</div>
      <div class="stat-body"><div class="stat-value">${rejected.length}</div><div class="stat-label">مرفوض</div></div>
    </div>
  </div>
  <div class="admin-box">
    <div class="admin-box-header"><h3>🪪 طلبات التوثيق</h3></div>
    ${docs.length === 0 ? `<div class="admin-box-body"><p style="text-align:center;color:var(--brown);opacity:0.6;padding:20px 0">لا توجد طلبات توثيق</p></div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>التاريخ</th><th>المستخدم</th><th>نوع الوثيقة</th><th>الحالة</th><th>إجراءات</th></tr></thead>
        <tbody>
          ${docs.map((d, i) => `
          <tr style="${d.status === 'مرفوض' ? 'opacity:0.5' : d.status === 'قيد المراجعة' ? 'background:#FFF8E1' : ''}">
            <td>${i+1}</td>
            <td style="font-size:11px;white-space:nowrap">${new Date(d.date).toLocaleDateString('ar-SA')}</td>
            <td><strong>${d.user || '—'}</strong></td>
            <td>${d.type === 'id' ? '🪪 بطاقة هوية' : d.type === 'passport' ? '📘 جواز سفر' : d.type === 'contract' ? '📄 عقد عمل' : '📋 وثيقة'}</td>
            <td><span class="status-badge ${d.status === 'مقبول' ? 'status-active' : d.status === 'مرفوض' ? 'status-blocked' : 'status-pending'}">${d.status}</span></td>
            <td class="actions-cell">
              ${d.status === 'قيد المراجعة' ? `
              <button class="btn btn-sm btn-primary" style="font-size:10px;padding:4px 8px" onclick="adminApproveDoc(${i})">✓ قبول</button>
              <button class="btn btn-sm" style="font-size:10px;padding:4px 8px;background:#FFEBEE;color:#C62828;border:1px solid #FFCDD2" onclick="adminRejectDoc(${i})">✗ رفض</button>
              ` : d.status === 'مقبول' ? '✔' : '✘'}
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>
  ${pending.length > 0 ? `
  <div class="admin-box" style="margin-top:16px;background:#FFF8E1;border:1px solid #FFE0B2">
    <div class="admin-box-header"><h3 style="color:#E65100">⚡ إجراءات سريعة</h3></div>
    <div class="admin-box-body" style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-primary btn-sm" onclick="adminApproveAllDocs()">✓ قبول الكل</button>
      <button class="btn btn-ghost btn-sm" onclick="adminRejectAllDocs()">✗ رفض الكل</button>
    </div>
  </div>` : ''}`;
}

function adminApproveDoc(idx) {
  const docs = AppState.verificationDocs || [];
  if (docs[idx]) {
    docs[idx].status = 'مقبول';
    logAdminAction('قبول وثيقة توثيق', `${docs[idx].user} - ${docs[idx].type}`);
    saveState();
    showToast('✓ تم قبول وثيقة التوثيق');
    renderPage();
  }
}

function adminRejectDoc(idx) {
  const docs = AppState.verificationDocs || [];
  if (docs[idx]) {
    docs[idx].status = 'مرفوض';
    logAdminAction('رفض وثيقة توثيق', `${docs[idx].user} - ${docs[idx].type}`);
    saveState();
    showToast('✗ تم رفض وثيقة التوثيق');
    renderPage();
  }
}

function adminApproveAllDocs() {
  const docs = AppState.verificationDocs || [];
  let count = 0;
  docs.forEach(d => { if (d.status === 'قيد المراجعة') { d.status = 'مقبول'; count++; } });
  if (count > 0) {
    logAdminAction('قبول جميع وثائق التوثيق', "تم قبول " + count + " وثيقة");
    saveState();
    showToast(`✓ تم قبول ${count} وثيقة`);
    renderPage();
  }
}

function adminRejectAllDocs() {
  const docs = AppState.verificationDocs || [];
  let count = 0;
  docs.forEach(d => { if (d.status === 'قيد المراجعة') { d.status = 'مرفوض'; count++; } });
  if (count > 0) {
    logAdminAction('رفض جميع وثائق التوثيق', "تم رفض " + count + " وثيقة");
    saveState();
    showToast(`✗ تم رفض ${count} وثيقة`);
    renderPage();
  }
}

/* ========== ADMIN PLAN MANAGEMENT ========== */
function renderAdminPlans() {
  const plans = AppState.subscriptionPlans || [];
  const tierColors = { free: 'var(--brown)', gold: 'var(--gold-dark)', platinum: 'var(--accent-dark)' };
  const tierBg = { free: '#F5F5F5', gold: 'var(--gold-light)', platinum: 'var(--primary-light)' };
  return `
  <div class="admin-box">
    <div class="admin-box-header"><h3>📦 إدارة الباقات</h3><button class="btn btn-primary btn-sm" onclick="showAddPlanModal()">➕ إضافة باقة</button></div>
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>الباقة</th><th>السعر</th><th>المدة</th><th>المميزات</th><th>شائعة</th><th>حالة</th><th>إجراءات</th></tr></thead>
        <tbody>
          ${plans.map((p, i) => `
          <tr style="${!p.active ? 'opacity:0.4' : ''}">
            <td>${i+1}</td>
            <td><span class="admin-badge" style="background:${tierBg[p.id] || '#f0f0f0'};color:${tierColors[p.id] || 'var(--brown-dark)'}">${p.name}</span></td>
            <td>${p.price === 0 ? 'مجاني' : p.price + ' ريال'}</td>
            <td>${p.period || 'شهري'}</td>
            <td style="max-width:250px"><div style="display:flex;gap:4px;flex-wrap:wrap">${(p.features||[]).map(f => `<span class="admin-badge" style="background:#E8F5E9;color:#2E7D32;font-size:10px">✓ ${f}</span>`).join(' ')}</div></td>
            <td>${p.popular ? '⭐' : '—'}</td>
            <td><span class="status-badge ${p.active !== false ? 'status-active' : 'status-blocked'}">${p.active !== false ? 'فعالة' : 'ملغية'}</span></td>
            <td class="actions-cell">
              <button class="btn btn-sm btn-ghost" style="font-size:10px;padding:4px 8px" onclick="showEditPlanModal(${i})">✏️</button>
              <button class="btn btn-sm" style="font-size:10px;padding:4px 8px;background:${p.active !== false ? '#FFF3E0;color:#E65100' : '#E8F5E9;color:#2E7D32'};border:1px solid ${p.active !== false ? '#FFE0B2' : '#C8E6C9'}" onclick="togglePlanStatus(${i})">${p.active !== false ? '⏸ إيقاف' : '✓ تفعيل'}</button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function showAddPlanModal() {
  showModal(`
    <h3>➕ إضافة باقة جديدة</h3>
    <div class="form-group"><label class="form-label">اسم الباقة</label><input class="form-input" id="planName" style="width:100%"></div>
    <div class="form-group" style="margin-top:10px"><label class="form-label">السعر (ريال)</label><input class="form-input" id="planPrice" type="number" value="0" style="width:100%"></div>
    <div class="form-group" style="margin-top:10px"><label class="form-label">المدة</label>
      <select class="form-input" id="planPeriod" style="width:100%"><option value="شهري">شهري</option><option value="سنوي">سنوي</option><option value="مدى الحياة">مدى الحياة</option></select></div>
    <div class="form-group" style="margin-top:10px"><label class="form-label">المميزات (كل سطر ميزة)</label><textarea class="form-input" id="planFeatures" rows="4" placeholder="رسائل غير محدودة&#10;بحث متقدم&#10;دعم فني" style="width:100%;resize:vertical"></textarea></div>
    <label class="form-checkbox" style="margin-top:10px;display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" id="planPopular"> ⭐ باقة شائعة</label>
    <div style="display:flex;gap:12px;margin-top:16px">
      <button class="btn btn-primary" onclick="submitNewPlan()">✓ إضافة</button>
      <button class="btn btn-outline" onclick="hideModal()">إلغاء</button>
    </div>
  `);
}

function submitNewPlan() {
  const name = document.getElementById('planName')?.value?.trim();
  const price = parseInt(document.getElementById('planPrice')?.value) || 0;
  const period = document.getElementById('planPeriod')?.value || 'شهري';
  const featuresRaw = document.getElementById('planFeatures')?.value || '';
  const popular = document.getElementById('planPopular')?.checked || false;
  if (!name) { showToast('⚠️ الرجاء إدخال اسم الباقة'); return; }
  const id = name.toLowerCase().replace(/\s+/g, '_');
  AppState.subscriptionPlans = AppState.subscriptionPlans || [];
  AppState.subscriptionPlans.push({
    id, name, price, period, active: true, popular,
    features: featuresRaw.split('\n').map(f => f.trim()).filter(Boolean)
  });
  logAdminAction('إضافة باقة', name);
  saveState();
  hideModal();
  showToast(`✓ تمت إضافة باقة ${name}`);
  renderPage();
}

function showEditPlanModal(idx) {
  const p = (AppState.subscriptionPlans || [])[idx];
  if (!p) return;
  showModal(`
    <h3>✏️ تعديل الباقة</h3>
    <div class="form-group"><label class="form-label">اسم الباقة</label><input class="form-input" id="editPlanName" value="${p.name}" style="width:100%"></div>
    <div class="form-group" style="margin-top:10px"><label class="form-label">السعر (ريال)</label><input class="form-input" id="editPlanPrice" type="number" value="${p.price}" style="width:100%"></div>
    <div class="form-group" style="margin-top:10px"><label class="form-label">المميزات (كل سطر ميزة)</label>
      <textarea class="form-input" id="editPlanFeatures" rows="4" style="width:100%;resize:vertical">${(p.features||[]).join('\n')}</textarea></div>
    <label class="form-checkbox" style="margin-top:10px;display:flex;align-items:center;gap:8px;cursor:pointer">
      <input type="checkbox" id="editPlanPopular" ${p.popular ? 'checked' : ''}> ⭐ باقة شائعة</label>
    <div style="display:flex;gap:12px;margin-top:16px">
      <button class="btn btn-primary" onclick="submitEditPlan(${idx})">✓ حفظ</button>
      <button class="btn btn-outline" onclick="hideModal()">إلغاء</button>
    </div>
  `);
}

function submitEditPlan(idx) {
  const p = (AppState.subscriptionPlans || [])[idx];
  if (!p) return;
  p.name = document.getElementById('editPlanName')?.value?.trim() || p.name;
  p.price = parseInt(document.getElementById('editPlanPrice')?.value) || p.price;
  p.popular = document.getElementById('editPlanPopular')?.checked || false;
  const featuresRaw = document.getElementById('editPlanFeatures')?.value || '';
  p.features = featuresRaw.split('\n').map(f => f.trim()).filter(Boolean);
  logAdminAction('تعديل باقة', p.name);
  saveState();
  hideModal();
  showToast(`✓ تم تحديث باقة ${p.name}`);
  renderPage();
}

function togglePlanStatus(idx) {
  const p = (AppState.subscriptionPlans || [])[idx];
  if (!p) return;
  p.active = p.active === false ? true : false;
  logAdminAction(p.active ? 'تفعيل باقة' : 'إيقاف باقة', p.name);
  saveState();
  renderPage();
  showToast(p.active ? `✓ تم تفعيل ${p.name}` : `⏸ تم إيقاف ${p.name}`);
}

/* ========== ADMIN PAYMENT REPORTS ========== */
function renderAdminPayments() {
  const txns = AppState.paymentTransactions || [];
  const totalRev = txns.filter(t => t.status === 'مكتمل').reduce((s,t) => s + (t.amount||0), 0);
  // Add sample data
  if (txns.length === 0) {
    AppState.paymentTransactions = [
      { id: 1, user: 'أحمد محمد', plan: 'ذهبي', amount: 49, date: new Date(Date.now()-86400000*3).toISOString(), method: 'مدى', status: 'مكتمل' },
      { id: 2, user: 'سارة خالد', plan: 'بلاتيني', amount: 99, date: new Date(Date.now()-86400000*7).toISOString(), method: 'فيزا', status: 'مكتمل' },
      { id: 3, user: 'نورة عبدالله', plan: 'ذهبي', amount: 49, date: new Date(Date.now()-86400000*1).toISOString(), method: 'أبل باي', status: 'معلق' }
    ];
    saveState();
  }
  return `
  <div class="admin-stat-row">
    <div class="admin-stat-card" style="border-right-color:#4CAF50">
      <div class="stat-icon" style="background:#E8F5E9">💰</div>
      <div class="stat-body"><div class="stat-value">${totalRev} ريال</div><div class="stat-label">إجمالي الإيرادات</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:var(--primary)">
      <div class="stat-icon" style="background:var(--primary-light)">📊</div>
      <div class="stat-body"><div class="stat-value">${txns.length}</div><div class="stat-label">إجمالي المعاملات</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:var(--gold)">
      <div class="stat-icon" style="background:var(--gold-light)">✅</div>
      <div class="stat-body"><div class="stat-value">${txns.filter(t => t.status === 'مكتمل').length}</div><div class="stat-label">مكتملة</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#FF9800">
      <div class="stat-icon" style="background:#FFF3E0">⏳</div>
      <div class="stat-body"><div class="stat-value">${txns.filter(t => t.status === 'معلق').length}</div><div class="stat-label">معلقة</div></div>
    </div>
  </div>
  <div class="admin-box">
    <div class="admin-box-header"><h3>💳 سجل المعاملات المالية</h3></div>
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>التاريخ</th><th>المستخدم</th><th>الباقة</th><th>المبلغ</th><th>طريقة الدفع</th><th>الحالة</th></tr></thead>
        <tbody>
          ${txns.map((t, i) => `
          <tr style="${t.status === 'معلق' ? 'background:#FFF8E1' : t.status === 'مرفوض' ? 'opacity:0.5' : ''}">
            <td>${i+1}</td>
            <td style="font-size:11px;white-space:nowrap">${new Date(t.date).toLocaleDateString('ar-SA')}</td>
            <td><strong>${t.user}</strong></td>
            <td><span class="admin-badge">${t.plan}</span></td>
            <td><strong>${t.amount} ريال</strong></td>
            <td>${t.method || '—'}</td>
            <td><span class="status-badge ${t.status === 'مكتمل' ? 'status-active' : t.status === 'معلق' ? 'status-pending' : 'status-blocked'}">${t.status}</span></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

/* ========== ADMIN CONTENT REVIEW ========== */
function renderAdminContentReview() {
  const reviews = AppState.contentReviews || [];
  if (reviews.length === 0) {
    AppState.contentReviews = [
      { id: 1, user: 'أحمد محمد', type: 'صورة', date: new Date(Date.now()-86400000).toISOString(), status: 'قيد المراجعة', desc: 'صورة شخصية جديدة' },
      { id: 2, user: 'سارة خالد', type: 'السيرة الذاتية', date: new Date(Date.now()-86400000*2).toISOString(), status: 'قيد المراجعة', desc: 'تحديث السيرة الذاتية' },
      { id: 3, user: 'فهد علي', type: 'صورة', date: new Date(Date.now()-86400000*5).toISOString(), status: 'مقبول', desc: 'صورة هوية' }
    ];
    saveState();
  }
  const pending = reviews.filter(r => r.status === 'قيد المراجعة').length;
  const approved = reviews.filter(r => r.status === 'مقبول').length;
  return `
  <div class="admin-stat-row">
    <div class="admin-stat-card" style="border-right-color:#FF9800">
      <div class="stat-icon" style="background:#FFF3E0">🕐</div>
      <div class="stat-body"><div class="stat-value">${pending}</div><div class="stat-label">قيد المراجعة</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#4CAF50">
      <div class="stat-icon" style="background:#E8F5E9">✅</div>
      <div class="stat-body"><div class="stat-value">${approved}</div><div class="stat-label">مقبول</div></div>
    </div>
    <div class="admin-stat-card" style="border-right-color:#C62828">
      <div class="stat-icon" style="background:#FFEBEE">❌</div>
      <div class="stat-body"><div class="stat-value">${reviews.filter(r => r.status === 'مرفوض').length}</div><div class="stat-label">مرفوض</div></div>
    </div>
  </div>
  <div class="admin-box">
    <div class="admin-box-header"><h3>🖼️ محتوى يحتاج مراجعة</h3></div>
    ${reviews.length === 0 ? `<div class="admin-box-body"><p style="text-align:center;color:var(--brown);opacity:0.6;padding:20px 0">لا يوجد محتوى للمراجعة</p></div>` : `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead><tr><th>#</th><th>التاريخ</th><th>المستخدم</th><th>النوع</th><th>الوصف</th><th>الحالة</th><th>إجراءات</th></tr></thead>
        <tbody>
          ${reviews.map((r, i) => `
          <tr style="${r.status === 'مرفوض' ? 'opacity:0.5' : r.status === 'قيد المراجعة' ? 'background:#FFF8E1' : ''}">
            <td>${i+1}</td>
            <td style="font-size:11px;white-space:nowrap">${new Date(r.date).toLocaleDateString('ar-SA')}</td>
            <td><strong>${r.user}</strong></td>
            <td><span class="admin-badge">${r.type === 'صورة' ? '🖼️ صورة' : '📝 سيرة ذاتية'}</span></td>
            <td style="font-size:12px;max-width:200px">${r.desc || '—'}</td>
            <td><span class="status-badge ${r.status === 'مقبول' ? 'status-active' : r.status === 'مرفوض' ? 'status-blocked' : 'status-pending'}">${r.status}</span></td>
            <td class="actions-cell">
              ${r.status === 'قيد المراجعة' ? `
              <button class="btn btn-sm btn-primary" style="font-size:10px;padding:4px 8px" onclick="adminApproveReview(${i})">✓ قبول</button>
              <button class="btn btn-sm" style="font-size:10px;padding:4px 8px;background:#FFEBEE;color:#C62828;border:1px solid #FFCDD2" onclick="adminRejectReview(${i})">✗ رفض</button>
              ` : r.status === 'مقبول' ? '✔' : '✘'}
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`}
  </div>`;
}

function adminApproveReview(idx) {
  const reviews = AppState.contentReviews || [];
  if (reviews[idx]) { reviews[idx].status = 'مقبول'; logAdminAction('قبول محتوى', `${reviews[idx].user} - ${reviews[idx].type}`); saveState(); showToast('✓ تم قبول المحتوى'); renderPage(); }
}

function adminRejectReview(idx) {
  const reviews = AppState.contentReviews || [];
  if (reviews[idx]) { reviews[idx].status = 'مرفوض'; logAdminAction('رفض محتوى', `${reviews[idx].user} - ${reviews[idx].type}`); saveState(); showToast('✗ تم رفض المحتوى'); renderPage(); }
}

/* ========== USER SUPPORT TICKET (User-facing) ========== */
function renderUserSupport() {
  const tickets = (AppState.supportTickets || []).filter(t => t.user === AppState.user?.name);
  return `
  <div class="card card-soft" style="padding:24px;max-width:700px;margin:0 auto">
    <h2 style="color:var(--primary);margin-bottom:16px">🎫 مركز الدعم</h2>
    <div class="admin-box" style="margin-bottom:20px">
      <div class="admin-box-header"><h3>📨 إنشاء تذكرة جديدة</h3></div>
      <div class="admin-box-body">
        <div class="form-group"><input class="form-input" id="ticketSubject" placeholder="عنوان التذكرة" style="width:100%"></div>
        <div class="form-group" style="margin-top:10px">
          <select class="form-input" id="ticketDept" style="width:100%">
            <option value="عام">عام</option>
            <option value="مشكلة تقنية">مشكلة تقنية</option>
            <option value="شكوى">شكوى</option>
            <option value="اقتراح">اقتراح</option>
            <option value="استفسار اشتراك">استفسار اشتراك</option>
          </select>
        </div>
        <div class="form-group" style="margin-top:10px">
          <textarea class="form-input" id="ticketMessage" rows="4" placeholder="اشرح مشكلتك بالتفصيل..." style="width:100%;resize:vertical"></textarea>
        </div>
        <button class="btn btn-primary" onclick="submitUserTicket()" style="margin-top:10px">📨 إرسال التذكرة</button>
      </div>
    </div>
    ${tickets.length > 0 ? `
    <div class="admin-box">
      <div class="admin-box-header"><h3>تذاكرك السابقة</h3></div>
      <div style="overflow-x:auto">
        <table class="admin-table">
          <thead><tr><th>#</th><th>الموضوع</th><th>القسم</th><th>الحالة</th><th>الرد</th></tr></thead>
          <tbody>
            ${tickets.map((t, i) => `
            <tr style="${t.status === 'مغلقة' ? 'opacity:0.5' : ''}">
              <td>${i+1}</td>
              <td>${t.subject}</td>
              <td>${t.department || 'عام'}</td>
              <td><span class="status-badge ${t.status === 'مغلقة' ? 'status-blocked' : 'status-active'}">${t.status || 'مفتوحة'}</span></td>
              <td style="font-size:12px;max-width:200px">${t.reply ? '📩 ' + t.reply : '—'}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>` : ''}
  </div>`;
}

function submitUserTicket() {
  const subject = document.getElementById('ticketSubject')?.value?.trim();
  const message = document.getElementById('ticketMessage')?.value?.trim();
  const dept = document.getElementById('ticketDept')?.value || 'عام';
  if (!subject || !message) { showToast('⚠️ الرجاء إدخال عنوان ووصف للتذكرة'); return; }
  AppState.supportTickets = AppState.supportTickets || [];
  AppState.supportTickets.push({
    id: Date.now(), user: AppState.user?.name || 'مستخدم',
    subject, message, department: dept, priority: 'عادية',
    date: new Date().toISOString(), status: 'مفتوحة', reply: null
  });
  logAdminAction('تذكرة دعم جديدة', `${subject} - ${AppState.user?.name}`);
  saveState();
  showToast('📨 تم إرسال تذكرة الدعم بنجاح');
  renderPage();
}

/* ========== SAMPLE DATA HELPER ========== */
function addSampleVerificationDocs() {
  if ((AppState.verificationDocs || []).length > 0) return;
  AppState.verificationDocs = [
    { id: 1, user: 'أحمد محمد', type: 'id', date: new Date(Date.now() - 86400000*2).toISOString(), status: 'قيد المراجعة' },
    { id: 2, user: 'سارة خالد', type: 'passport', date: new Date(Date.now() - 86400000).toISOString(), status: 'قيد المراجعة' },
    { id: 3, user: 'نورة عبدالله', type: 'id', date: new Date(Date.now() - 86400000*5).toISOString(), status: 'مقبول' }
  ];
  saveState();
}

// Call on first admin visit
function initAdminFeatures() {
  addSampleVerificationDocs();
}

function defaultPermissions() {
  const p = {};
  ALL_PERMISSIONS.forEach(k => p[k] = false);
  return p;
}

function showAddAdminModal() {
  const permKeys = SUB_ADMIN_PERMS;
  showModal(`
    <h3>➕ إضافة مشرف جديد</h3>
    <div class="form-group">
      <label class="form-label">اسم المشرف</label>
      <input class="form-input" id="newAdminName" placeholder="مثال: أحمد المشرف" />
    </div>
    <div class="form-group">
      <label class="form-label">رقم الجوال (للتسجيل)</label>
      <input class="form-input" id="newAdminPhone" placeholder="مثال: 0555123456" dir="ltr" style="text-align:right" />
    </div>
    <div class="form-group">
      <label class="form-label">🔑 الصلاحيات (اختر ما يناسب)</label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
        ${permKeys.map(k => `
        <label class="form-checkbox" style="font-size:13px">
          <input type="checkbox" id="perm_${k}" checked />
          ${ADMIN_PERMISSIONS[k].icon} ${ADMIN_PERMISSIONS[k].label}
        </label>`).join('')}
      </div>
    </div>
    <div style="display:flex;gap:12px">
      <button class="btn btn-primary" onclick="submitNewAdmin()">✓ إنشاء المشرف</button>
      <button class="btn btn-outline" onclick="hideModal()">إلغاء</button>
    </div>
  `);
}

function submitNewAdmin() {
  const name = document.getElementById('newAdminName')?.value?.trim();
  const phone = document.getElementById('newAdminPhone')?.value?.trim();
  if (!name) { showToast('الرجاء إدخال اسم المشرف'); return; }
  if (!phone) { showToast('الرجاء إدخال رقم الجوال'); return; }
  if (phone.length < 8) { showToast('الرجاء إدخال رقم جوال صحيح'); return; }
  // Check for duplicate
  if ((AppState.admins || []).find(a => a.phone === phone)) {
    showToast('⚠️ هذا الرقم مستخدم لمشرف آخر'); return;
  }
  const permissions = {};
  const permKeys = SUB_ADMIN_PERMS;
  permKeys.forEach(k => {
    const el = document.getElementById(`perm_${k}`);
    permissions[k] = el ? el.checked : false;
  });
  AppState.admins = AppState.admins || [];
  AppState.admins.push({
    id: Date.now(), name, phone, isActive: true,
    permissions, createdAt: new Date().toISOString(), lastLogin: null
  });
  logAdminAction('إنشاء مشرف جديد', `${name} (${phone})`);
  saveState();
  hideModal();
  renderPage();
  showToast(`✓ تم إنشاء المشرف ${name} بنجاح`);
}

function showEditAdminModal(idx) {
  const admins = AppState.admins || [];
  const a = admins[idx];
  if (!a) return;
  const permKeys = SUB_ADMIN_PERMS;
  showModal(`
    <h3>✏️ تعديل صلاحيات: ${a.name}</h3>
    <p style="font-size:13px;color:var(--brown);margin-bottom:16px">رقم الجوال: <strong dir="ltr" style="text-align:right">${a.phone}</strong></p>
    <div class="form-group">
      <label class="form-label">🔑 الصلاحيات</label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
        ${permKeys.map(k => `
        <label class="form-checkbox" style="font-size:13px">
          <input type="checkbox" id="editPerm_${k}" ${a.permissions[k] ? 'checked' : ''} />
          ${ADMIN_PERMISSIONS[k].icon} ${ADMIN_PERMISSIONS[k].label}
        </label>`).join('')}
      </div>
    </div>
    <div style="display:flex;gap:12px">
      <button class="btn btn-primary" onclick="submitEditAdmin(${idx})">✓ حفظ التغييرات</button>
      <button class="btn btn-outline" onclick="hideModal()">إلغاء</button>
    </div>
  `);
}

function submitEditAdmin(idx) {
  const admins = AppState.admins || [];
  const a = admins[idx];
  if (!a) return;
  const permKeys = SUB_ADMIN_PERMS;
  permKeys.forEach(k => {
    const el = document.getElementById(`editPerm_${k}`);
    a.permissions[k] = el ? el.checked : false;
  });
  logAdminAction('تحديث صلاحيات مشرف', `للمشرف ${a.name}`);
  saveState();
  hideModal();
  renderPage();
  showToast(`✓ تم تحديث صلاحيات ${a.name}`);
}

function toggleAdminStatus(idx) {
  const admins = AppState.admins || [];
  const a = admins[idx];
  if (!a) return;
  a.isActive = a.isActive === false ? true : false;
  logAdminAction(a.isActive !== false ? 'تفعيل مشرف' : 'إيقاف مشرف', a.name);
  saveState();
  renderPage();
  showToast(a.isActive !== false ? `✓ تم تفعيل ${a.name}` : `⏸ تم إيقاف ${a.name}`);
}

function deleteAdmin(idx) {
  const admins = AppState.admins || [];
  const a = admins[idx];
  if (!a) return;
  if (!confirm(`هل أنت متأكد من حذف المشرف ${a.name}؟`)) return;
  logAdminAction('حذف مشرف', `${a.name} (${a.phone})`);
  AppState.admins.splice(idx, 1);
  saveState();
  renderPage();
  showToast(`✗ تم حذف ${a.name}`);
}

/* ========== UTILITIES ========== */
function emptyState(icon, title, desc, nav) {
  return `
  <div class="section">
    <div class="empty-state">
      <div class="icon">${icon}</div>
      <h3>${title}</h3>
      <p>${desc}</p>
      ${nav ? `<button class="btn btn-primary" onclick="navigate('${nav}')">${title === 'الرجاء تسجيل الدخول' ? 'تسجيل دخول' : 'ابدأ'}</button>` : ''}
    </div>
  </div>`;
}

/* ========== INITIAL LOAD HELPER ========== */
// If user is not logged in, redirect to home on certain pages
document.addEventListener('DOMContentLoaded', () => {
  const protectedPages = ['dashboard', 'proposal', 'academy', 'mentorship', 'notifications', 'deposit', 'warnings', 'guardian', 'flexibility', 'reports', 'admin'];
  const page = getPageFromHash();
  if (protectedPages.includes(page) && page !== 'subscription' && !isLoggedIn()) {
    navigate('home');
  }
  // Admin page requires admin role
  if (page === 'admin' && !isAdmin()) navigate('home');
});

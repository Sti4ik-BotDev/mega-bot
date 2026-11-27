// Family Space — полнофункциональное приложение с API
const API_BASE = window.location.origin;

// Иконки (SVG paths)
const iconPaths = {
  'briefcase-business':'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>',
  'house':'<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/>',
  'bot':'<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M8 12h.01M16 12h.01M9 16h6"/>',
  'book-open':'<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v18H5.5A2.5 2.5 0 0 0 3 23V5.5ZM21 5.5A2.5 2.5 0 0 0 18.5 3H12v18h6.5A2.5 2.5 0 0 1 21 23V5.5Z"/>',
  'notebook-pen':'<path d="M4 4h13a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2V4ZM8 8h7M8 12h7"/><path d="m16 16 4-4 2 2-4 4-2 1z"/>',
  'folder-kanban':'<path d="M3 5a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Z"/><path d="M7 11h3v5H7zM13 9h3v7h-3z"/>',
  'calendar':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  'check':'<path d="m5 12 4 4L19 6"/>',
  'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  'map':'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',
  'user':'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  'shopping-cart':'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  'credit-card':'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  'bell':'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
  'heart':'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'
};

function icon(name, size = 22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name] || iconPaths.calendar}</svg>`;
}

function haptic() {
  try { window.Telegram?.WebApp?.HapticFeedback?.impactOccurred('light'); } catch (e) { }
}

function toast(message) {
  const t = document.querySelector('.toast');
  if (!t) return;
  t.textContent = message;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 1800);
}

function nav(active, isMartin = true) {
  if (isMartin) {
    // Навигация для Мартина
    return `<nav class="bottom-nav">
      <a class="nav-item ${active === 'home' ? 'active' : ''}" href="index.html">${icon('house', 21)}<span>Домой</span></a>
      <a class="nav-item ${active === 'shopping' ? 'active' : ''}" href="shopping.html">${icon('shopping-cart', 21)}<span>Покупки</span></a>
      <a class="nav-item ${active === 'utilities' ? 'active' : ''}" href="utilities.html">${icon('credit-card', 21)}<span>Коммуналка</span></a>
      <a class="nav-item ${active === 'reminders' ? 'active' : ''}" href="reminders.html">${icon('bell', 21)}<span>Уведомления</span></a>
      <a class="nav-item ${active === 'work' ? 'active' : ''}" href="work-calendar.html">${icon('briefcase-business', 21)}<span>График</span></a>
    </nav>`;
  } else {
    // Навигация для Лены
    return `<nav class="bottom-nav">
      <a class="nav-item ${active === 'home' ? 'active' : ''}" href="index.html">${icon('house', 21)}<span>Домой</span></a>
      <a class="nav-item ${active === 'shopping' ? 'active' : ''}" href="shopping.html">${icon('shopping-cart', 21)}<span>Покупки</span></a>
      <a class="nav-item ${active === 'calendar' ? 'active' : ''}" href="work-calendar.html">${icon('calendar', 21)}<span>Календарь</span></a>
      <a class="nav-item ${active === 'study' ? 'active' : ''}" href="study.html">${icon('book-open', 21)}<span>Учёба</span></a>
      <a class="nav-item ${active === 'reminders' ? 'active' : ''}" href="reminders.html">${icon('bell', 21)}<span>Уведомления</span></a>
    </nav>`;
  }
}

function commonShell(content, active, isMartin = true) {
  document.body.innerHTML = `<div class="app">${content}</div>${nav(active, isMartin)}<div class="toast" role="status"></div>`;
}

// ========== ГЛАВНАЯ СТРАНИЦА ==========
async function homePage() {
  // Определяем пользователя
  const userId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id || 881304735;
  const userRes = await fetch(`${API_BASE}/api/user/${userId}`);
  const user = await userRes.json();
  const isMartin = user.role === 'martin';
  
  // Загружаем данные для виджета "Сегодня" (только для Лены)
  let todayWidget = '';
  if (!isMartin) {
    try {
      const today = new Date();
      
      // Загружаем расписание напрямую из файла (не через API!)
      const scheduleRes = await fetch('/schedule_data.json');
      const scheduleJson = await scheduleRes.json();
      const scheduleData = scheduleJson.schedule || [];
      
      // Форматируем сегодняшнюю дату как "DD.MM.YYYY"
      const day = String(today.getDate()).padStart(2, '0');
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const year = today.getFullYear();
      const todayStr = `${day}.${month}.${year}`;
      
      // Ищем пары на сегодня по точной дате
      const todayClasses = scheduleData.filter(item => item.date === todayStr);
      
      // Загружаем смены
      const shiftsRes = await fetch(`${API_BASE}/api/shifts/lena`);
      const shiftsData = await shiftsRes.json();
      const todayISO = today.toISOString().split('T')[0];
      const todayShifts = (shiftsData.shifts || []).filter(s => s.date === todayISO);
      
      if (todayClasses.length > 0 || todayShifts.length > 0) {
        todayWidget = `
          <div class="today-widget">
            <h2 class="today-title">🗓️ Сегодня, ${today.toLocaleDateString('ru-RU', {day:'numeric', month:'long'})}</h2>
            ${todayClasses.length > 0 ? `
              <div class="today-section">
                <div class="today-section-label">Пары</div>
                ${todayClasses.map(c => `
                  <div class="today-event study-event">
                    <div class="event-time">${c.time}</div>
                    <div class="event-content">
                      <div class="event-title">${c.subject}</div>
                      <div class="event-meta">${c.teacher ? c.teacher + ' · ' : ''}${c.room ? 'каб. ' + c.room : ''}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
            ${todayShifts.length > 0 ? `
              <div class="today-section">
                <div class="today-section-label">Смены</div>
                ${todayShifts.map(s => `
                  <div class="today-event work-event">
                    <div class="event-time">${s.from}–${s.to}</div>
                    <div class="event-content">
                      <div class="event-title">Wildberries</div>
                      <div class="event-meta">${s.addr || ''}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }
    } catch (err) {
      console.error('Ошибка загрузки виджета "Сегодня":', err);
    }
  }
  
  commonShell(`
    <div class="topbar">
      <div class="brand">
        <span class="brand-mark">${icon('house', 22)}</span>
        <span>Family Space</span>
      </div>
    </div>
    <section class="hero">
      <p class="eyebrow">Ваш уютный цифровой дом</p>
      <h1>Всё своё —<br>в одном месте ✨</h1>
      <p class="hero-sub">Покупки, коммуналка, напоминания${isMartin ? '' : ' и расписание'}.</p>
      <p style="font-size:11px;color:var(--muted);margin-top:8px;opacity:0.6">v1.3.0 · 28.11.2026</p>
    </section>
    ${todayWidget}
    <div class="grid">
      <a class="tile home" href="shopping.html">
        <span class="tile-icon">${icon('shopping-cart')}</span>
        <span>
          <span class="tile-title">Покупки</span>
          <span class="tile-sub">Список покупок</span>
        </span>
      </a>
      ${isMartin ? `<a class="tile business" href="utilities.html">
        <span class="tile-icon">${icon('credit-card')}</span>
        <span>
          <span class="tile-title">Коммуналка</span>
          <span class="tile-sub">Платежи и счета</span>
        </span>
      </a>` : ''}
      <a class="tile study" href="reminders.html">
        <span class="tile-icon">${icon('bell')}</span>
        <span>
          <span class="tile-title">Уведомления</span>
          <span class="tile-sub">Напоминания и записки</span>
        </span>
      </a>
      ${!isMartin ? `<a class="tile ai" href="study.html">
        <span class="tile-icon">${icon('book-open')}</span>
        <span>
          <span class="tile-title">Учёба</span>
          <span class="tile-sub">Задания и дедлайны</span>
        </span>
      </a>` : ''}
      <a class="tile home" href="work-calendar.html">
        <span class="tile-icon">${icon('briefcase-business')}</span>
        <span>
          <span class="tile-title">${isMartin ? 'График работы' : 'Календарь'}</span>
          <span class="tile-sub">${isMartin ? 'Практика и Озон' : 'Смены и пары'}</span>
        </span>
      </a>
    </div>
  `, 'home', isMartin);
}

// ========== СТРАНИЦА ПОКУПОК ==========
async function shoppingPage() {
  const data = await fetch(`${API_BASE}/api/shopping`).then(r => r.json());
  
  commonShell(`
    <div class="topbar">
      <a class="icon-button" href="index.html" aria-label="Назад">
        ${icon('arrow-left')}
      </a>
      <div class="brand">
        <span class="brand-mark">${icon('shopping-cart')}</span>
        Family Space
      </div>
      <div style="width:43px"></div>
    </div>
    <section class="hero">
      <h1>Список покупок 🛒</h1>
      <p class="hero-sub">Мартин и Лена · общий список</p>
    </section>
    <div id="shopping-list"></div>
    <button class="fab" onclick="addShoppingItem()" aria-label="Добавить покупку">+</button>
  `, 'shopping');
  
  renderShoppingList(data.items);
}

function renderShoppingList(items) {
  const container = document.getElementById('shopping-list');
  if (items.length === 0) {
    container.innerHTML = '<div class="panel empty"><div class="empty-emoji">🛒</div><strong>Список пуст!</strong><p>Нажми + чтобы добавить покупку</p></div>';
    return;
  }
  
  container.innerHTML = items.map(item => `
    <article class="panel task-card ${item.bought ? 'done' : ''}">
      <button class="task-check ${item.bought ? 'checked' : ''}" onclick="toggleShopping(${item.id}, ${!item.bought})" aria-label="Отметить">
        ${item.bought ? icon('check', 16) : ''}
      </button>
      <div style="flex:1">
        <div class="task-name">${item.name}</div>
        <div class="task-due green">Добавил: ${item.addedBy}</div>
      </div>
      <button class="icon-button" style="width:34px;height:34px" onclick="removeShopping(${item.id})" aria-label="Удалить">×</button>
    </article>
  `).join('');
}

window.toggleShopping = async (id, bought) => {
  haptic();
  await fetch(`${API_BASE}/api/shopping/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bought })
  });
  const data = await fetch(`${API_BASE}/api/shopping`).then(r => r.json());
  renderShoppingList(data.items);
  toast(bought ? 'Куплено ✓' : 'Отменено');
};

window.removeShopping = async (id) => {
  haptic();
  await fetch(`${API_BASE}/api/shopping/${id}`, { method: 'DELETE' });
  const data = await fetch(`${API_BASE}/api/shopping`).then(r => r.json());
  renderShoppingList(data.items);
  toast('Удалено');
};

window.addShoppingItem = async () => {
  const name = prompt('Что купить?');
  if (!name) return;
  
  const addedBy = prompt('Кто добавил? (Мартин/Лена)', 'Мартин');
  if (!addedBy) return;
  
  haptic();
  await fetch(`${API_BASE}/api/shopping`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, addedBy })
  });
  
  const data = await fetch(`${API_BASE}/api/shopping`).then(r => r.json());
  renderShoppingList(data.items);
  toast('Добавлено!');
};

// ========== СТРАНИЦА КОММУНАЛКИ ==========
async function utilitiesPage() {
  const data = await fetch(`${API_BASE}/api/utilities`).then(r => r.json());
  
  const total = data.bills.reduce((sum, b) => sum + b.amount, 0);
  const pending = data.bills.filter(b => b.status === 'pending').reduce((sum, b) => sum + b.amount, 0);
  const paid = data.bills.filter(b => b.status === 'paid').length;
  
  commonShell(`
    <div class="topbar">
      <a class="brand" href="index.html">
        <span class="brand-mark">${icon('credit-card')}</span>
        Family Space
      </a>
    </div>
    <section class="hero">
      <h1>Коммунальные платежи 💳</h1>
      <p class="hero-sub">Мартин и Лена · ведут учёт</p>
    </section>
    <div class="panel task-summary">
      <div class="progress-ring"><strong>${paid}/${data.bills.length}</strong></div>
      <div>
        <strong>К оплате: ${pending} ₽</strong>
        <p class="hero-sub" style="margin:5px 0 0">Всего за месяц: ${total} ₽</p>
      </div>
    </div>
    <div id="utilities-list"></div>
  `, 'utilities');
  
  renderUtilitiesList(data.bills);
}

function renderUtilitiesList(bills) {
  const container = document.getElementById('utilities-list');
  
  container.innerHTML = bills.map(bill => {
    const daysLeft = Math.ceil((new Date(bill.dueDate) - new Date()) / 86400000);
    const isPaid = bill.status === 'paid';
    const dateLabel = isPaid ? 'Оплачено' : daysLeft < 0 ? 'Просрочено!' : daysLeft === 0 ? 'Сегодня!' : `Через ${daysLeft} дн.`;
    const cls = isPaid ? 'green' : daysLeft < 3 ? 'red' : daysLeft < 7 ? 'yellow' : 'green';
    
    return `
      <article class="panel task-card ${isPaid ? 'done' : ''}">
        <button class="task-check ${isPaid ? 'checked' : ''}" onclick="${isPaid ? '' : `payUtility(${bill.id})`}" aria-label="Оплатить" ${isPaid ? 'disabled' : ''}>
          ${isPaid ? icon('check', 16) : ''}
        </button>
        <div style="flex:1">
          <div class="task-name">${bill.name}</div>
          <div class="task-due ${cls}">${dateLabel} · ${bill.amount} ₽</div>
          ${isPaid ? `<div class="tile-sub">Оплатил: ${bill.paidBy}</div>` : ''}
        </div>
      </article>
    `;
  }).join('');
}

window.payUtility = async (id) => {
  const paidBy = prompt('Кто оплатил? (Мартин/Лена)', 'Мартин');
  if (!paidBy) return;
  
  haptic();
  await fetch(`${API_BASE}/api/utilities/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ paidBy })
  });
  
  const data = await fetch(`${API_BASE}/api/utilities`).then(r => r.json());
  renderUtilitiesList(data.bills);
  toast('Оплачено ✓');
};

// ========== СТРАНИЦА НАПОМИНАНИЙ И ЗАПИСОК ==========
async function remindersPage() {
  const data = await fetch(`${API_BASE}/api/reminders`).then(r => r.json());
  
  commonShell(`
    <div class="topbar">
      <a class="icon-button" href="index.html" aria-label="Назад">
        ${icon('arrow-left')}
      </a>
      <div class="brand">
        <span class="brand-mark">${icon('bell')}</span>
        Family Space
      </div>
      <div style="width:43px"></div>
    </div>
    <section class="hero">
      <h1>Уведомления 🔔</h1>
      <p class="hero-sub">Напоминания и милые записки</p>
    </section>
    
    <div class="task-tabs">
      <button class="task-tab active" data-tab="reminders" onclick="switchReminderTab('reminders')">⏰ Напоминания</button>
      <button class="task-tab" data-tab="notes" onclick="switchReminderTab('notes')">💕 Записки</button>
    </div>
    
    <div id="reminders-content"></div>
    
    <button class="fab" onclick="addReminder()" aria-label="Добавить">+</button>
  `, 'reminders');
  
  window.remindersData = data;
  window.activeReminderTab = 'reminders';
  renderReminders();
}

window.switchReminderTab = (tab) => {
  window.activeReminderTab = tab;
  document.querySelectorAll('.task-tab').forEach(el => 
    el.classList.toggle('active', el.dataset.tab === tab)
  );
  renderReminders();
};

function renderReminders() {
  const container = document.getElementById('reminders-content');
  const data = window.remindersData;
  
  if (window.activeReminderTab === 'reminders') {
    if (data.reminders.length === 0) {
      container.innerHTML = '<div class="panel empty"><div class="empty-emoji">⏰</div><strong>Нет напоминаний</strong><p>Добавьте напоминание нажав +</p></div>';
      return;
    }
    
    container.innerHTML = data.reminders.map(r => `
      <article class="panel task-card ${r.completed ? 'done' : ''}">
        <button class="task-check ${r.completed ? 'checked' : ''}" onclick="toggleReminder(${r.id}, ${!r.completed})" aria-label="Отметить">
          ${r.completed ? icon('check', 16) : ''}
        </button>
        <div style="flex:1">
          <div class="task-name">${r.text}</div>
          <div class="task-due green">Для: ${r.for} · От: ${r.from}</div>
          <div class="tile-sub">${new Date(r.time).toLocaleString('ru-RU')}</div>
        </div>
        <button class="btn-icon-danger" onclick="deleteReminder(${r.id})" aria-label="Удалить" title="Удалить">
          🗑️
        </button>
      </article>
    `).join('');
  } else {
    if (data.notes.length === 0) {
      container.innerHTML = '<div class="panel empty"><div class="empty-emoji">💕</div><strong>Нет записок</strong><p>Напишите милую записку друг другу!</p></div>';
      return;
    }
    
    container.innerHTML = data.notes.map(n => `
      <article class="panel">
        <div style="display:flex;gap:12px;align-items:center">
          <div style="font-size:32px">${icon('heart', 32)}</div>
          <div style="flex:1">
            <strong>${n.text}</strong>
            <div class="tile-sub">От ${n.from} для ${n.to} · ${new Date(n.createdAt).toLocaleDateString('ru-RU')}</div>
          </div>
          <button class="btn-icon-danger" onclick="deleteNote(${n.id})" aria-label="Удалить" title="Удалить">
            🗑️
          </button>
        </div>
      </article>
    `).join('');
  }
}

window.toggleReminder = async (id, completed) => {
  haptic();
  await fetch(`${API_BASE}/api/reminders/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });
  
  const data = await fetch(`${API_BASE}/api/reminders`).then(r => r.json());
  window.remindersData = data;
  renderReminders();
  toast(completed ? 'Выполнено ✓' : 'Отменено');
};

window.deleteReminder = async (id) => {
  if (!confirm('Удалить это напоминание?')) return;
  
  haptic();
  await fetch(`${API_BASE}/api/reminders/${id}`, {
    method: 'DELETE'
  });
  
  const data = await fetch(`${API_BASE}/api/reminders`).then(r => r.json());
  window.remindersData = data;
  renderReminders();
  toast('Удалено 🗑️');
};

window.deleteNote = async (id) => {
  if (!confirm('Удалить эту записку?')) return;
  
  haptic();
  await fetch(`${API_BASE}/api/notes/${id}`, {
    method: 'DELETE'
  });
  
  const data = await fetch(`${API_BASE}/api/reminders`).then(r => r.json());
  window.remindersData = data;
  renderReminders();
  toast('Записка удалена 🗑️');
};

window.addReminder = async () => {
  showReminderModal();
};

// Показать модальное окно для добавления
function showReminderModal() {
  const isNote = window.activeReminderTab === 'notes';
  
  const modalHTML = `
    <div class="modal-overlay show" id="reminderModal" onclick="if(event.target === this) hideReminderModal()">
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title">${isNote ? '💕 Новая записка' : '⏰ Новое напоминание'}</h3>
        </div>
        <div class="modal-body">
          <form id="reminderForm">
            <div class="form-group">
              <label class="form-label">Текст ${isNote ? 'записки' : 'напоминания'}</label>
              <textarea class="form-textarea" name="text" required placeholder="${isNote ? 'Например: Люблю тебя ❤️' : 'Например: Оплатить электричество'}"></textarea>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${isNote ? 'От кого' : 'Для кого'}</label>
                <select class="form-select" name="${isNote ? 'from' : 'for'}" required>
                  <option value="Мартин">Мартин</option>
                  <option value="Лена">Лена</option>
                </select>
              </div>
              
              <div class="form-group">
                <label class="form-label">${isNote ? 'Кому' : 'От кого'}</label>
                <select class="form-select" name="${isNote ? 'to' : 'from'}" required>
                  <option value="Лена">Лена</option>
                  <option value="Мартин">Мартин</option>
                </select>
              </div>
            </div>
            
            ${!isNote ? `
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Через сколько дней</label>
                  <input class="form-input" type="number" name="days" min="0" value="0" required>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Время</label>
                  <input class="form-input" type="time" name="time" value="12:00" required>
                </div>
              </div>
            ` : ''}
          </form>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="hideReminderModal()">Отмена</button>
          <button class="btn btn-primary" onclick="submitReminderForm()">Добавить</button>
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function hideReminderModal() {
  const modal = document.getElementById('reminderModal');
  if (modal) modal.remove();
}

async function submitReminderForm() {
  const form = document.getElementById('reminderForm');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  
  const formData = new FormData(form);
  const isNote = window.activeReminderTab === 'notes';
  
  haptic();
  
  if (isNote) {
    await fetch(`${API_BASE}/api/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: formData.get('text'),
        from: formData.get('from'),
        to: formData.get('to')
      })
    });
    toast('Записка добавлена 💕');
  } else {
    const days = parseInt(formData.get('days')) || 0;
    const timeStr = formData.get('time');
    
    const reminderDate = new Date();
    reminderDate.setDate(reminderDate.getDate() + days);
    const [hours, minutes] = timeStr.split(':').map(n => parseInt(n) || 0);
    reminderDate.setHours(hours, minutes, 0, 0);
    
    await fetch(`${API_BASE}/api/reminders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: formData.get('text'),
        for: formData.get('for'),
        from: formData.get('from'),
        time: reminderDate.toISOString()
      })
    });
    toast('Напоминание добавлено ⏰');
  }
  
  hideReminderModal();
  
  const data = await fetch(`${API_BASE}/api/reminders`).then(r => r.json());
  window.remindersData = data;
  renderReminders();
}

window.hideReminderModal = hideReminderModal;
window.submitReminderForm = submitReminderForm;

// ========== СТРАНИЦА УЧЁБЫ ==========
async function studyPage() {
  try {
    const tasksRes = await fetch(`${API_BASE}/api/tasks`);
    const tasksData = await tasksRes.json();
    const tasks = tasksData.tasks || [];
    
    const activeTasks = tasks.filter(t => !t.done);
    const doneTasks = tasks.filter(t => t.done);
    
    let tasksHTML = '';
    
    if (activeTasks.length > 0) {
      tasksHTML += '<div class="card"><h2>Активные задания</h2>';
      activeTasks.forEach(task => {
        const dueDate = new Date(task.due);
        const daysLeft = Math.ceil((dueDate - new Date()) / (1000 * 60 * 60 * 24));
        const urgent = daysLeft <= 3;
        
        tasksHTML += `
          <div style="padding:16px;margin-top:12px;background:var(--panel-soft);border-radius:16px;border:1px solid ${urgent ? 'rgba(248,113,113,.3)' : 'rgba(255,255,255,.08)'}">
            <div style="font-weight:700;margin-bottom:4px">${task.title}</div>
            <div style="font-size:13px;color:var(--muted)">до ${dueDate.toLocaleDateString('ru-RU', {day:'numeric', month:'long'})}</div>
            ${task.progress ? `
              <div style="margin-top:8px">
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
                  <span style="color:var(--muted)">Прогресс</span>
                  <span style="color:var(--blue)">${task.progress}%</span>
                </div>
                <div style="height:6px;background:var(--panel);border-radius:3px;overflow:hidden">
                  <div style="width:${task.progress}%;height:100%;background:var(--blue)"></div>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      });
      tasksHTML += '</div>';
    } else {
      tasksHTML += '<div class="card"><h2>Активные задания</h2><p style="text-align:center;padding:20px 0;color:var(--muted)">Нет активных заданий 🎉</p></div>';
    }
    
    if (doneTasks.length > 0) {
      tasksHTML += '<div class="card"><h2>Выполненные</h2>';
      doneTasks.forEach(task => {
        tasksHTML += `
          <div style="padding:12px;margin-top:8px;background:var(--panel-soft);border-radius:12px;opacity:0.6">
            <div style="font-weight:600">${task.title}</div>
            <div style="font-size:12px;margin-top:2px;color:var(--muted)">✓ Выполнено</div>
          </div>
        `;
      });
      tasksHTML += '</div>';
    }
    
    commonShell(`
      <div class="topbar">
        <a class="icon-button" href="index.html" aria-label="Назад">
          ${icon('arrow-left')}
        </a>
        <div class="brand">
          <span class="brand-mark">${icon('book-open')}</span>
          Family Space
        </div>
        <div style="width:43px"></div>
      </div>
      <section class="hero">
        <h1>Учёба 📚</h1>
        <p class="hero-sub">Задания и дедлайны</p>
      </section>
      ${tasksHTML}
    `, 'study', false);
  } catch (err) {
    console.error('Ошибка загрузки страницы Учёбы:', err);
    document.body.innerHTML = `
      <div style="padding:40px;text-align:center">
        <h2>Ошибка загрузки</h2>
        <p style="color:var(--muted);margin:16px 0">${err.message}</p>
        <a href="index.html" style="display:inline-block;padding:12px 24px;background:var(--purple);color:white;text-decoration:none;border-radius:12px;margin-top:16px">На главную</a>
      </div>
    `;
  }
}

window.studyPage = studyPage;

// ========== СТРАНИЦА РАСПИСАНИЯ ==========
async function schedulePage() {
  const data = await fetch(`${API_BASE}/api/schedule`).then(r => r.json());
  
  commonShell(`
    <div class="topbar">
      <a class="brand" href="index.html">
        <span class="brand-mark">${icon('calendar')}</span>
        Family Space
      </a>
    </div>
    <section class="hero">
      <h1>Расписание Лены 📚</h1>
      <p class="hero-sub">Учебная неделя · ТП1-926</p>
    </section>
    <div id="week" class="date-strip"></div>
    <div id="classes"></div>
  `, 'schedule');
  
  let selected = 0;
  const week = document.getElementById('week');
  const classes = document.getElementById('classes');
  
  function renderDays() {
    week.innerHTML = data.schedule.map((d, i) => `
      <button class="day-pill ${i === selected ? 'selected' : ''}" onclick="window.selectDay(${i})">
        <span class="weekday">${d.day}</span>
        <strong>${d.date}</strong>
      </button>
    `).join('');
  }
  
  window.selectDay = (i) => {
    selected = i;
    haptic();
    renderDays();
    renderClasses();
  };
  
  function renderClasses() {
    const list = data.schedule[selected].classes;
    if (!list || list.length === 0) {
      classes.innerHTML = '<div class="panel empty"><div class="empty-emoji">☁️</div><strong>День свободен!</strong><p>Можно передохнуть или заняться своими проектами.</p></div>';
      return;
    }
    
    classes.innerHTML = list.map(c => `
      <article class="panel class-card">
        <div class="class-line ${c.kind || 'lecture'}"></div>
        <div style="flex:1">
          <div class="class-time">${c.time}</div>
          <div class="class-title">${c.title}</div>
          <div class="class-meta">
            ${icon('user', 15)} ${c.teacher}
            <span>·</span>
            ${icon('map', 15)} ${c.room}
          </div>
        </div>
      </article>
    `).join('');
  }
  
  renderDays();
  renderClasses();
}

// ========== РОУТИНГ ==========
(async () => {
  try {
    const page = location.pathname.split('/').pop() || 'index.html';
    
    if (page === 'shopping.html') await shoppingPage();
    else if (page === 'utilities.html') await utilitiesPage();
    else if (page === 'reminders.html') await remindersPage();
    else if (page === 'schedule.html') await schedulePage();
    else homePage();
    
    // Telegram Mini App API
    try {
      const tg = window.Telegram?.WebApp;
      tg?.ready();
      tg?.expand();
      tg?.setHeaderColor?.('#1A1625');
      tg?.setBackgroundColor?.('#1A1625');
    } catch (e) { }
  } catch (err) {
    console.error(err);
    document.body.innerHTML = '<main class="app panel"><h2>Ошибка загрузки</h2><p>' + err.message + '</p></main>';
  }
})();

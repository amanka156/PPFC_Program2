// ===== Topic Data =====
const modules = [
  {
    id: 1,
    title: "Основні поняття та означення",
    topics: [
      { id: "1.1", title: "Мова програмування, інтегроване середовище розробки. Історія і класифікація мов програмування", image: "topic-history.png" },
      { id: "1.2", title: "Компілятор, інтерпретатор, компонувальник. Структура і способи опису мов програмування високого рівня", image: "topic-compiler.png" }
    ]
  },
  {
    id: 2,
    title: "Вступ у програмування",
    topics: [
      { id: "2.1", title: "Вступ в програмування. Найпростіші програми", image: "topic-functions.png" },
      { id: "2.2", title: "Типи даних і змінні. Знаходження суми двох чисел (ввід і вивід)", image: "topic-variables.png" },
      { id: "2.3", title: "Арифметичні вирази. Формати для виводу даних", image: "topic-variables.png" }
    ]
  },
  {
    id: 3,
    title: "Алгоритмічний вибір альтернатив",
    topics: [
      { id: "3.1", title: "Алгоритмічний вибір альтернатив (Умовний оператор if-else. Множинний вибір switch)", image: "topic-conditions.png" }
    ]
  },
  {
    id: 4,
    title: "Підпрограми та структура програм",
    topics: [
      { id: "4.1", title: "Підпрограми, їх різновиди та способи використання (Процедури. Функції користувача)", image: "topic-functions.png" },
      { id: "4.2", title: "Структура програм. Складові частини програми. Глобальні та локальні змінні", image: "topic-functions.png" }
    ]
  },
  {
    id: 5,
    title: "Алгоритми і величини",
    topics: [
      { id: "5.1", title: "Алгоритми і величини. Лінійні обчислювальні алгоритми", image: "topic-loops.png" },
      { id: "5.2", title: "Розгалуження і цикли в обчислювальних алгоритмах. Допоміжні алгоритми і процедури", image: "topic-loops.png" }
    ]
  },
  {
    id: 6,
    title: "Масиви та рядки",
    topics: [
      { id: "6.1", title: "Одновимірні масиви", image: "topic-arrays.png" },
      { id: "6.2", title: "Символьні строки. Стандартний ввід-вивід. Функції для роботи зі строками", image: "topic-files.png" },
      { id: "6.3", title: "Багатовимірні масиви", image: "topic-arrays.png" },
      { id: "6.4", title: "Масиви символьних строк. Оголошення і ініціалізація. Ввід-вивід. Сортування", image: "topic-arrays.png" }
    ]
  },
  {
    id: 7,
    title: "Структури",
    topics: [
      { id: "7.1", title: "Структури", image: "topic-structures.png" },
      { id: "7.2", title: "Масиви структур", image: "topic-structures.png" }
    ]
  },
  {
    id: 8,
    title: "Покажчики",
    topics: [
      { id: "8.1", title: "Оголошення і ініціалізація змінної покажчика", image: "topic-pointers.png" },
      { id: "8.2", title: "Масиви покажчиків. Покажчики на функцію", image: "topic-pointers.png" }
    ]
  },
  {
    id: 9,
    title: "Робота з файлами",
    topics: [
      { id: "9.1", title: "Робота з текстовими файлами", image: "topic-files.png" },
      { id: "9.2", title: "Створення файлу послідовного доступу", image: "topic-files.png" },
      { id: "9.3", title: "Створення файлу довільного доступу", image: "topic-files.png" },
      { id: "9.4", title: "Робота з двійковими файлами", image: "topic-files.png" }
    ]
  },
  {
    id: 10,
    title: "Динамічні структури даних",
    topics: [
      { id: "10.1", title: "Списки. Зв'язаний список", image: "topic-linked-list.png" },
      { id: "10.2", title: "Стеки, черги, деки", image: "topic-stack.png" },
      { id: "10.3", title: "Дерева", image: "topic-trees.png" },
      { id: "10.4", title: "Графи", image: "topic-trees.png" }
    ]
  }
];

// Get topic by ID
function getTopic(topicId) {
  for (const mod of modules) {
    const topic = mod.topics.find(t => t.id === topicId);
    if (topic) return { ...topic, moduleId: mod.id, moduleTitle: mod.title };
  }
  return null;
}

// Get previous topic
function getPrevTopic(topicId) {
  const allTopics = modules.flatMap(m => m.topics);
  const idx = allTopics.findIndex(t => t.id === topicId);
  return idx > 0 ? allTopics[idx - 1] : null;
}

// Get next topic
function getNextTopic(topicId) {
  const allTopics = modules.flatMap(m => m.topics);
  const idx = allTopics.findIndex(t => t.id === topicId);
  return idx < allTopics.length - 1 ? allTopics[idx + 1] : null;
}

// Build module cards HTML
function buildModuleCards() {
  const container = document.getElementById('modules-container');
  if (!container) return;
  
  container.innerHTML = modules.map(mod => `
    <div class="module-card">
      <div class="module-header" onclick="toggleModule(this)">
        <div style="display:flex;align-items:center;gap:16px;">
          <span class="topic-number">${mod.id}</span>
          <span class="module-title">${mod.title}</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="module-count">${mod.topics.length} тем</span>
          <svg class="module-toggle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>
      </div>
      <div class="module-content">
        ${mod.topics.map(topic => `
          <div class="topic-item">
            <div class="topic-info">
              <span class="topic-number">${topic.id}</span>
              <span class="topic-name">${topic.title}</span>
            </div>
            <div class="topic-actions">
              <a href="topics/topic-${topic.id}.html" class="topic-btn lecture">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                Лекція
              </a>
              <a href="tests/test-${topic.id}.html" class="topic-btn test">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path></svg>
                Тест
              </a>
              <a href="practice/practice-${topic.id}.html" class="topic-btn practice">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                Практика
              </a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// Toggle module accordion
function toggleModule(header) {
  const content = header.nextElementSibling;
  const toggle = header.querySelector('.module-toggle');
  content.classList.toggle('open');
  toggle.classList.toggle('open');
}

// Build sidebar navigation
function buildSidebar(currentTopicId) {
  const sidebar = document.getElementById('topic-sidebar');
  if (!sidebar) return;
  
  const topic = getTopic(currentTopicId);
  if (!topic) return;
  
  const mod = modules.find(m => m.id === topic.moduleId);
  
  sidebar.innerHTML = `
    <div class="sidebar-card">
      <div class="sidebar-title">Модуль ${mod.id}: ${mod.title}</div>
      <ul class="sidebar-nav">
        ${mod.topics.map(t => `
          <li>
            <a href="topic-${t.id}.html" class="${t.id === currentTopicId ? 'active' : ''}">
              ${t.id} - ${t.title.length > 40 ? t.title.substring(0, 40) + '...' : t.title}
            </a>
          </li>
        `).join('')}
      </ul>
    </div>
    <div class="sidebar-card">
      <div class="sidebar-title">Швидкі дії</div>
      <ul class="sidebar-nav">
        <li><a href="../tests/test-${currentTopicId}.html">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-right:6px;"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path></svg>
          Пройти тест
        </a></li>
        <li><a href="../practice/practice-${currentTopicId}.html">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-right:6px;"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          Практичні завдання
        </a></li>
      </ul>
    </div>
  `;
}

// Build bottom navigation
function buildBottomNav(currentTopicId) {
  const container = document.getElementById('bottom-nav');
  if (!container) return;
  
  const prev = getPrevTopic(currentTopicId);
  const next = getNextTopic(currentTopicId);
  
  container.innerHTML = `
    ${prev ? `<a href="topic-${prev.id}.html" class="bottom-nav-btn">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
      ${prev.id} - ${prev.title.substring(0, 30)}...
    </a>` : '<div></div>'}
    ${next ? `<a href="topic-${next.id}.html" class="bottom-nav-btn">
      ${next.id} - ${next.title.substring(0, 30)}...
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </a>` : '<div></div>'}
  `;
}

// Build breadcrumb
function buildBreadcrumb(currentTopicId) {
  const container = document.getElementById('breadcrumb');
  if (!container) return;
  
  const topic = getTopic(currentTopicId);
  if (!topic) return;
  
  container.innerHTML = `
    <a href="../index.html">Головна</a>
    <span class="breadcrumb-sep">/</span>
    <span>Модуль ${topic.moduleId}</span>
    <span class="breadcrumb-sep">/</span>
    <span class="breadcrumb-current">Тема ${topic.id}</span>
  `;
}

// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-menu-overlay');
  menu.classList.toggle('open');
  overlay.classList.toggle('open');
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  buildModuleCards();
  
  // Fade in animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});

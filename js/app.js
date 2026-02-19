// CS Manual Application
let currentArticle = null;
let searchQuery = '';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  renderSidebar();
  renderArticlesList();
  setupEventListeners();
  
  // Check if there's a hash in URL
  const hash = window.location.hash.substring(1);
  if (hash && ARTICLES[hash]) {
    showArticle(hash);
  }
});

// Render sidebar navigation
function renderSidebar() {
  const sidebar = document.getElementById('sidebar-nav');
  let html = '';
  
  Object.values(CATEGORIES).forEach(cat => {
    const articles = Object.values(ARTICLES).filter(a => a.category === cat.id);
    html += `
      <div class="nav-section">
        <div class="nav-section-title">${cat.icon} ${cat.name}</div>
        ${articles.map(article => `
          <a href="#${article.id}" class="nav-item" onclick="showArticle('${article.id}'); return false;">
            ${article.title}
            <span class="count">${countSteps(article.steps)}</span>
          </a>
        `).join('')}
      </div>
    `;
  });
  
  sidebar.innerHTML = html;
}

// Count total steps in an article
function countSteps(steps) {
  let count = 0;
  steps.forEach(step => {
    if (step.type === 'step') count++;
    if (step.type === 'decision' && step.options) {
      step.options.forEach(opt => {
        if (opt.steps) count += countSteps(opt.steps);
      });
    }
  });
  return count;
}

// Render articles list page
function renderArticlesList() {
  const grid = document.getElementById('articles-grid');
  const filtered = Object.values(ARTICLES).filter(article => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return article.title.toLowerCase().includes(q) ||
           article.tags.some(t => t.toLowerCase().includes(q));
  });
  
  let html = filtered.map(article => {
    const badgeClass = article.category === 'paypal' ? 'badge-paypal' : 
                       article.category === 'credit' ? 'badge-credit' : 'badge-general';
    return `
      <div class="article-card" onclick="showArticle('${article.id}')">
        <div class="article-card-header">
          <div class="article-card-title">${article.title}</div>
          <span class="article-card-badge ${badgeClass}">${CATEGORIES[article.category].name}</span>
        </div>
        <div class="article-card-meta">${countSteps(article.steps)} steps • ${article.tags.slice(0, 3).join(', ')}</div>
      </div>
    `;
  }).join('');
  
  if (filtered.length === 0) {
    html = '<div style="text-align:center;padding:40px;color:var(--text-light)">No articles found</div>';
  }
  
  grid.innerHTML = html;
}

// Show article view
function showArticle(id) {
  const article = ARTICLES[id];
  if (!article) return;
  
  currentArticle = id;
  window.location.hash = id;
  
  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const navItem = document.querySelector(`.nav-item[onclick*="${id}"]`);
  if (navItem) navItem.classList.add('active');
  
  // Switch pages
  document.getElementById('page-home').classList.remove('active');
  document.getElementById('page-article').classList.add('active');
  
  // Render article
  renderArticleView(article);
}

// Render article view
function renderArticleView(article) {
  const container = document.getElementById('article-content');
  const badgeClass = article.category === 'paypal' ? 'badge-paypal' : 
                     article.category === 'credit' ? 'badge-credit' : 'badge-general';
  
  let html = `
    <div class="article-view">
      <h1 class="article-title">${article.title}</h1>
      <div class="article-meta">
        <span class="article-card-badge ${badgeClass}">${CATEGORIES[article.category].name}</span>
        <span>${countSteps(article.steps)} total steps</span>
        <span>Tags: ${article.tags.join(', ')}</span>
      </div>
      <div class="article-actions">
        <button class="btn btn-secondary" onclick="goHome()">← Back to List</button>
        <button class="btn btn-secondary" onclick="window.print()">🖨 Print</button>
        <button class="btn btn-secondary" onclick="editArticle('${article.id}')">✏️ Edit</button>
      </div>
      
      ${renderSteps(article.steps, 1)}
    </div>
  `;
  
  container.innerHTML = html;
}

// Render steps recursively
function renderSteps(steps, startNum = 1, indent = 0) {
  let html = '';
  let stepNumber = startNum;
  
  steps.forEach((step, idx) => {
    if (step.type === 'step') {
      html += `
        <div class="step" style="margin-left: ${indent * 20}px">
          <div class="step-number">${stepNumber}</div>
          <div class="step-content">
            <div class="step-title">${step.title}</div>
            <div class="step-description">${step.description}</div>
          </div>
        </div>
      `;
      stepNumber++;
      
      // Arrow before next step/decision (if not last)
      if (idx < steps.length - 1) {
        html += '<div class="step-arrow">↓</div>';
      }
    }
    
    if (step.type === 'decision') {
      html += `
        <div class="decision" style="margin-left: ${indent * 20}px">
          <div class="decision-title">${step.title}</div>
          <div class="decision-options">
            ${step.options.map(opt => `
              <div class="decision-option">
                <div class="decision-option-label">${opt.label}</div>
                ${opt.steps ? `
                  <div style="margin-top: 12px;">
                    ${renderSteps(opt.steps, stepNumber, indent + 1)}
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      `;
      
      // Update step number based on longest path
      const maxSteps = Math.max(...step.options.map(opt => 
        opt.steps ? countSteps(opt.steps) : 0
      ));
      stepNumber += maxSteps;
      
      // Arrow after decision (if not last)
      if (idx < steps.length - 1) {
        html += '<div class="step-arrow">↓</div>';
      }
    }
  });
  
  return html;
}

// Go back to home
function goHome() {
  document.getElementById('page-article').classList.remove('active');
  document.getElementById('page-home').classList.add('active');
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  window.location.hash = '';
  currentArticle = null;
}

// Search functionality
function setupEventListeners() {
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderArticlesList();
  });
  
  // Add article button
  document.getElementById('add-article-btn').addEventListener('click', showAddArticleModal);
}

// Show add article modal
function showAddArticleModal() {
  document.getElementById('add-article-modal').classList.add('active');
  document.getElementById('article-form').reset();
}

// Close modal
function closeModal() {
  document.getElementById('add-article-modal').classList.remove('active');
}

// Save new article
function saveArticle() {
  const form = document.getElementById('article-form');
  const formData = new FormData(form);
  
  const id = `custom-${Date.now()}`;
  const title = formData.get('title');
  const category = formData.get('category');
  const tagsInput = formData.get('tags');
  const stepsInput = formData.get('steps');
  
  // Parse steps (simple format: one step per line)
  const stepsLines = stepsInput.split('\n').filter(line => line.trim());
  const steps = stepsLines.map(line => ({
    type: 'step',
    title: line.trim(),
    description: line.trim()
  }));
  
  // Create new article
  ARTICLES[id] = {
    id,
    title,
    category,
    tags: tagsInput.split(',').map(t => t.trim()),
    steps
  };
  
  // Save to localStorage
  saveToLocalStorage();
  
  // Re-render
  renderSidebar();
  renderArticlesList();
  closeModal();
  
  // Show success message
  alert('Article added successfully! Note: This is stored locally and will be lost if you clear browser data.');
}

// Edit article (simplified - opens modal with current data)
function editArticle(id) {
  alert('Edit functionality: In a full implementation, this would open the modal with the current article data pre-filled. For now, you can add new articles or manually edit the data/articles.js file.');
}

// Save/load from localStorage
function saveToLocalStorage() {
  const customArticles = Object.values(ARTICLES).filter(a => a.id.startsWith('custom-'));
  localStorage.setItem('cs-manual-custom-articles', JSON.stringify(customArticles));
}

function loadFromLocalStorage() {
  const stored = localStorage.getItem('cs-manual-custom-articles');
  if (stored) {
    const customArticles = JSON.parse(stored);
    customArticles.forEach(article => {
      ARTICLES[article.id] = article;
    });
  }
}

// Load custom articles on startup
loadFromLocalStorage();

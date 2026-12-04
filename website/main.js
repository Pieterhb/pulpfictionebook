// Navigation, Legacy Hash Redirects, and Interactive Search Logic for Iconic Vintage Pulp Fiction

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const searchInput = document.getElementById('live-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const searchResultsSection = document.getElementById('search-results-section');
  const searchResultsGrid = document.getElementById('search-results-grid');
  const searchResultsCount = document.getElementById('search-results-count');
  const homeMainContent = document.getElementById('home-main-content');

  // 0. Dynamic Banner Height Calculation
  function updateBannerHeight() {
    const banner = document.querySelector('.top-announcement-bar');
    if (banner) {
      document.documentElement.style.setProperty('--banner-height', `${banner.offsetHeight}px`);
    }
  }
  updateBannerHeight();
  window.addEventListener('resize', updateBannerHeight);

  // 1. Legacy Hash URL Redirects (#series-slug -> /series-slug/)
  const rawHash = window.location.hash.replace(/^#/, '');
  if (rawHash && rawHash !== 'home') {
    const matchingNav = document.querySelector(`.nav-list a[href="/${rawHash}/"]`);
    if (matchingNav) {
      window.location.replace(`/${rawHash}/`);
      return;
    }
  }

  // 2. Live Search (backed by /books-index.json)
  let booksIndex = null;
  let indexPromise = null;

  async function loadBooksIndex() {
    if (booksIndex) return booksIndex;
    if (!indexPromise) {
      indexPromise = fetch('/books-index.json')
        .then(res => (res.ok ? res.json() : []))
        .then(data => {
          booksIndex = Array.isArray(data) ? data : [];
          return booksIndex;
        })
        .catch(() => {
          booksIndex = [];
          return booksIndex;
        });
    }
    return indexPromise;
  }

  async function handleSearch() {
    if (!searchInput) return;
    const rawQuery = searchInput.value;
    const query = rawQuery.trim().toLowerCase();

    if (!query) {
      if (searchClearBtn) searchClearBtn.style.display = 'none';
      if (searchResultsSection) searchResultsSection.style.display = 'none';
      if (homeMainContent) homeMainContent.style.display = 'block';
      return;
    }

    if (searchClearBtn) searchClearBtn.style.display = 'flex';
    if (homeMainContent) homeMainContent.style.display = 'none';
    if (searchResultsSection) searchResultsSection.style.display = 'block';

    const index = await loadBooksIndex();
    const terms = query.split(/\s+/).filter(t => t.length > 0);
    const matched = index.filter(b => {
      const searchStr = `${b.title} ${b.author} ${b.lang} ${b.series}`.toLowerCase();
      return terms.every(term => searchStr.includes(term));
    });

    if (searchResultsCount) {
      searchResultsCount.textContent = `Found ${matched.length} book${matched.length === 1 ? '' : 's'} matching "${rawQuery}"`;
    }

    if (searchResultsGrid) {
      if (matched.length === 0) {
        searchResultsGrid.innerHTML = `
          <div class="no-results-msg" style="grid-column: 1 / -1;">
            <p>🏜️ No vintage books found matching <strong>"${rawQuery}"</strong>.</p>
            <p style="font-size: 0.9rem; margin-top: 0.5rem; color: #a89070;">Try searching for series names like <em>Sahara</em>, <em>Swart Luiperd</em>, <em>Oloff</em>, or authors like <em>Venter</em>.</p>
          </div>
        `;
      } else {
        searchResultsGrid.innerHTML = matched.map(b => b.html).join('');
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener('focus', loadBooksIndex, { once: true });
    searchInput.addEventListener('input', handleSearch);
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
        handleSearch();
      }
    });
  }

  // Support URL query parameter ?q= for Schema.org SearchAction
  const urlParams = new URLSearchParams(window.location.search);
  const qParam = urlParams.get('q');
  if (qParam && searchInput) {
    searchInput.value = qParam;
    handleSearch();
  }

  // 3. Mobile menu toggle
  if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        if (!e.target.closest('#sidebar') && !e.target.closest('#mobile-menu-btn')) {
          sidebar.classList.remove('open');
        }
      }
    });
  }
});

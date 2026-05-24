/* ========================================
   YOUTUBE CLONE — script.js
   ======================================== */

// ─── FILTER CHIPS ────────────────────────
const chips = document.querySelectorAll('.chip');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');

    // Animate grid on filter change
    const grid = document.getElementById('videoGrid');
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(8px)';
    setTimeout(() => {
      grid.style.transition = 'opacity .25s ease, transform .25s ease';
      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
    }, 80);
  });
});


// ─── HAMBURGER / SIDEBAR TOGGLE ──────────
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');

let sidebarExpanded = false;

menuBtn.addEventListener('click', () => {
  sidebarExpanded = !sidebarExpanded;

  if (sidebarExpanded) {
    sidebar.style.width = '240px';
    sidebar.querySelectorAll('.sidebar-item').forEach(item => {
      item.style.flexDirection = 'row';
      item.style.justifyContent = 'flex-start';
      item.style.padding = '10px 20px';
      item.style.gap = '18px';
      item.style.fontSize = '14px';
    });
    mainContent.style.marginLeft = '240px';
  } else {
    sidebar.style.width = '72px';
    sidebar.querySelectorAll('.sidebar-item').forEach(item => {
      item.style.flexDirection = 'column';
      item.style.justifyContent = 'center';
      item.style.padding = '14px 0';
      item.style.gap = '4px';
      item.style.fontSize = '10px';
    });
    mainContent.style.marginLeft = '72px';
  }
});

sidebar.style.transition = 'width .22s ease';
mainContent.style.transition = 'margin-left .22s ease';


// ─── SEARCH INPUT FOCUS EFFECT ───────────
const searchInput = document.querySelector('.search-input');
const searchBar = document.querySelector('.search-bar');

searchInput.addEventListener('focus', () => {
  searchBar.style.borderColor = '#1c62b9';
  searchBar.style.boxShadow = '0 0 0 2px rgba(28,98,185,.35)';
});
searchInput.addEventListener('blur', () => {
  searchBar.style.borderColor = 'var(--border)';
  searchBar.style.boxShadow = 'none';
});
searchInput.style.transition = 'border-color .15s, box-shadow .15s';
searchBar.style.transition = 'border-color .15s, box-shadow .15s';


// ─── VIDEO CARD CLICK ────────────────────
const videoCards = document.querySelectorAll('.video-card');

videoCards.forEach(card => {
  card.addEventListener('click', (e) => {
    // Ignore clicks on the more-button
    if (e.target.closest('.more-btn')) return;

    // Simple ripple effect on card
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(255,255,255,.12);
      width:80px;height:80px;
      top:50%;left:50%;
      transform:translate(-50%,-50%) scale(0);
      animation:rippleAnim .45s ease forwards;
      pointer-events:none;
      z-index:10;
    `;
    card.style.position = 'relative';
    card.style.overflow = 'hidden';
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Inject ripple keyframe
const styleSheet = document.styleSheets[0];
try {
  styleSheet.insertRule(`
    @keyframes rippleAnim {
      to { transform: translate(-50%,-50%) scale(6); opacity: 0; }
    }
  `, styleSheet.cssRules.length);
} catch (e) {}


// ─── MORE BUTTON (⋮) TOOLTIP ─────────────
const moreBtns = document.querySelectorAll('.more-btn');

moreBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();

    // Remove any existing menus
    document.querySelectorAll('.context-menu').forEach(m => m.remove());

    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.innerHTML = `
      <div class="ctx-item"><i class="fa-solid fa-clock-rotate-left"></i> Simpan ke Tonton Nanti</div>
      <div class="ctx-item"><i class="fa-solid fa-list"></i> Simpan ke Playlist</div>
      <div class="ctx-item"><i class="fa-solid fa-share-nodes"></i> Bagikan</div>
      <div class="ctx-item"><i class="fa-solid fa-ban"></i> Jangan Rekomendasikan Channel</div>
    `;
    menu.style.cssText = `
      position:fixed;
      background:#282828;
      border:1px solid #404040;
      border-radius:8px;
      padding:8px 0;
      z-index:999;
      box-shadow:0 8px 32px rgba(0,0,0,.7);
      min-width:220px;
      animation:fadeIn .12s ease;
    `;

    const rect = btn.getBoundingClientRect();
    menu.style.top = rect.bottom + 4 + 'px';
    menu.style.left = rect.left - 180 + 'px';

    document.body.appendChild(menu);

    // Style items
    menu.querySelectorAll('.ctx-item').forEach(item => {
      item.style.cssText = `
        padding:10px 16px;
        font-size:14px;
        color:#f1f1f1;
        cursor:pointer;
        display:flex;
        align-items:center;
        gap:12px;
        transition:background .12s;
      `;
      item.addEventListener('mouseenter', () => item.style.background = '#404040');
      item.addEventListener('mouseleave', () => item.style.background = 'transparent');
    });

    // Close on outside click
    setTimeout(() => {
      document.addEventListener('click', () => menu.remove(), { once: true });
    }, 0);
  });
});

// Fade-in keyframe
try {
  styleSheet.insertRule(`
    @keyframes fadeIn {
      from { opacity:0; transform:translateY(-4px); }
      to   { opacity:1; transform:translateY(0); }
    }
  `, styleSheet.cssRules.length);
} catch (e) {}


// ─── NOTIFICATION BELL WOBBLE ────────────
const bellBtn = document.querySelector('.notif-btn');
bellBtn.addEventListener('click', () => {
  bellBtn.style.animation = 'none';
  void bellBtn.offsetWidth;
  bellBtn.style.animation = 'bellWobble .5s ease';
});

try {
  styleSheet.insertRule(`
    @keyframes bellWobble {
      0%,100%{ transform:rotate(0); }
      20%{ transform:rotate(-20deg); }
      40%{ transform:rotate(18deg); }
      60%{ transform:rotate(-14deg); }
      80%{ transform:rotate(10deg); }
    }
  `, styleSheet.cssRules.length);
} catch (e) {}


// ─── SMOOTH ENTRANCE ANIMATION ───────────
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.video-card, .short-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(16px)';
    setTimeout(() => {
      card.style.transition = 'opacity .3s ease, transform .3s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 60 + i * 60);
  });
});


// ─── SEARCH SUBMIT ───────────────────────
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && searchInput.value.trim()) {
    const query = searchInput.value.trim();
    // Toast notification
    showToast(`🔍 Mencari: "${query}"`);
  }
});

function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed;
    bottom:24px;left:50%;
    transform:translateX(-50%) translateY(40px);
    background:#272727;
    color:#f1f1f1;
    padding:10px 20px;
    border-radius:8px;
    font-size:14px;
    z-index:9999;
    box-shadow:0 4px 20px rgba(0,0,0,.6);
    transition:transform .25s ease, opacity .25s ease;
    opacity:0;
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
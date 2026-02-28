// =====================================================
//  DEMAND-POOL TRAVEL MARKETPLACE — App Utilities
// =====================================================

// ---- Toast Notifications ----
function showToast(message, type = 'info', duration = 4000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const icons = {
        success: `<svg class="toast-icon" fill="none" viewBox="0 0 24 24" stroke="#22c55e" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
        warning: `<svg class="toast-icon" fill="none" viewBox="0 0 24 24" stroke="#f59e0b" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
        info: `<svg class="toast-icon" fill="none" viewBox="0 0 24 24" stroke="#00c9a7" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `${icons[type] || icons.info}<div><div style="font-size:.9rem;font-weight:600;margin-bottom:2px">${message}</div></div><span class="toast-close" onclick="this.parentElement.remove()">×</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
}

// ---- Pool Fill Ring (SVG) ----
function createPoolRing(current, max, size = 80) {
    const pct = Math.min(1, current / max);
    const r = (size / 2) - 6;
    const circ = 2 * Math.PI * r;
    const filled = circ * pct;
    const color = pct >= 1 ? '#22c55e' : pct >= 0.6 ? '#00c9a7' : '#f59e0b';
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="5"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="5"
      stroke-dasharray="${filled} ${circ}" stroke-linecap="round"
      transform="rotate(-90 ${size / 2} ${size / 2})" style="transition:stroke-dasharray .8s ease"/>
    <text x="${size / 2}" y="${size / 2}" text-anchor="middle" dominant-baseline="middle"
      fill="${color}" font-size="${size === 80 ? '1.1rem' : '0.8rem'}" font-weight="700" font-family="Outfit,sans-serif">${current}/${max}</text>
  </svg>`;
}

// ---- Animated Counter ----
function animateCounter(el, target, prefix = '', suffix = '', duration = 1200) {
    const start = performance.now();
    function update(time) {
        const progress = Math.min((time - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + Math.floor(eased * target).toLocaleString('en-IN') + suffix;
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ---- Pool Progress Bar ----
function renderFillBar(current, min, max) {
    const pct = getFillPercent(current, min);
    const color = pct >= 100 ? 'gold' : pct >= 60 ? '' : 'accent';
    return `
    <div class="pool-fill-label">
      <span style="color:var(--c-text-2);font-size:.85rem">${current} / ${min} seats to unlock</span>
      <span style="color:${pct >= 100 ? 'var(--c-gold)' : pct >= 60 ? 'var(--c-primary)' : 'var(--c-accent)'};font-weight:700">${pct}%</span>
    </div>
    <div class="progress-wrap"><div class="progress-bar ${color}" style="width:${pct}%"></div></div>
  `;
}

// ---- Render Pool Card ----
function renderPoolCard(pool, clickable = true) {
    const pct = getFillPercent(pool.current, pool.min);
    const statusColor = getStatusColor(pool.status);
    const href = clickable ? `href="pool-detail.html?id=${pool.id}"` : '';
    return `
    <a ${href} class="card pool-card" style="display:block;${clickable ? 'text-decoration:none;color:inherit;' : ''}">
      <div class="pool-card-header">
        <div>
          <div class="pool-destination">${pool.emoji} ${pool.destination}</div>
          <div class="pool-dates" style="margin-top:4px">📅 ${formatDateShort(pool.dateStart)} – ${formatDateShort(pool.dateEnd)}</div>
        </div>
        <span class="badge badge-${statusColor}">${getStatusLabel(pool.status)}</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        ${pool.tags.map(t => `<span class="feature-chip">${t}</span>`).join('')}
      </div>
      <div class="pool-fill-label" style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:.85rem">
        <div class="flex items-center gap-sm">
          <div class="pool-members-avatars flex">
            ${pool.members.slice(0, 4).map(m => `<div class="avatar avatar-sm" style="background:${m.color};color:#080c14;font-weight:700;font-size:.65rem;margin-left:-6px;border:2px solid var(--c-bg-2)">${m.initials}</div>`).join('')}
            ${pool.members.length > 4 ? `<div class="avatar avatar-sm" style="background:var(--c-surface-2);margin-left:-6px;border:2px solid var(--c-bg-2);font-size:.65rem;color:var(--c-text-2)">+${pool.members.length - 4}</div>` : ''}
          </div>
          <span style="color:var(--c-text-2)">${pool.current} joined</span>
        </div>
        <span style="color:${pct >= 100 ? 'var(--c-gold)' : pct >= 60 ? 'var(--c-primary)' : 'var(--c-accent)'};font-weight:700">${pct}% filled</span>
      </div>
      <div class="progress-wrap"><div class="progress-bar ${pct >= 100 ? 'gold' : pct >= 60 ? '' : 'accent'}" style="width:${pct}%"></div></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px">
        <div>
          <div style="font-size:.8rem;color:var(--c-text-3)">Budget Range</div>
          <div style="font-weight:700;font-size:.95rem">${formatINR(pool.budgetMin)} – ${formatINR(pool.budgetMax)}</div>
        </div>
        <div style="text-align:right">
          <div style="font-size:.8rem;color:var(--c-text-3)">${pool.proposals > 0 ? pool.proposals + ' Proposal' + (pool.proposals > 1 ? 's' : '') : 'Awaiting Proposals'}</div>
          <div style="font-size:.8rem;color:var(--c-text-2)">${pool.daysLeft}d left to join</div>
        </div>
      </div>
    </a>
  `;
}

// ---- Render Destination Card ----
function renderDestCard(dest) {
    return `
    <div class="dest-card" onclick="window.location='traveler-dashboard.html?dest=${encodeURIComponent(dest.name)}'">
      <div class="dest-card-img" style="background:linear-gradient(135deg,${dest.color}33,${dest.color}11);display:flex;align-items:center;justify-content:center;font-size:5rem">${dest.emoji}</div>
      <div class="dest-card-overlay"></div>
      <div class="dest-card-body">
        ${dest.trending ? '<span class="badge badge-accent" style="margin-bottom:6px">🔥 Trending</span>' : ''}
        <div class="title-3" style="color:#fff">${dest.name}</div>
        <div class="dest-pool-count">
          <div class="live-dot"></div>
          <span>${dest.pools} active pools</span>
        </div>
      </div>
    </div>
  `;
}

// ---- Operator Card ----
function renderOperatorCard(op) {
    const tierColors = { premium: 'gold', verified: 'primary', basic: 'neutral' };
    const tierLabels = { premium: '🏆 Trusted', verified: '🔵 Verified', basic: '⚪ Listed' };
    return `
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div class="flex items-center gap-md">
        <div class="avatar avatar-lg" style="background:${op.color}22;color:${op.color};font-weight:800;font-size:1rem;border:2px solid ${op.color}44">${op.avatar}</div>
        <div>
          <div class="title-3">${op.name}</div>
          <span class="badge badge-${tierColors[op.tier]}">${tierLabels[op.tier]}</span>
        </div>
      </div>
      <p style="font-size:.875rem;color:var(--c-text-2);line-height:1.5">${op.description}</p>
      <div style="display:flex;gap:16px">
        <div><div style="font-size:.75rem;color:var(--c-text-3)">Rating</div><div style="font-weight:700;color:var(--c-gold)">★ ${op.rating}</div></div>
        <div><div style="font-size:.75rem;color:var(--c-text-3)">Trips</div><div style="font-weight:700">${op.trips}+</div></div>
        <div><div style="font-size:.75rem;color:var(--c-text-3)">Responds</div><div style="font-weight:700;color:var(--c-primary)">${op.response}</div></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${op.regions.map(r => `<span class="feature-chip">${r}</span>`).join('')}</div>
    </div>
  `;
}

// ---- Tab switching ----
function initTabs(container = document) {
    container.querySelectorAll('[data-tab-group]').forEach(group => {
        const name = group.dataset.tabGroup;
        const btns = container.querySelectorAll(`[data-tab-btn="${name}"]`);
        const panes = container.querySelectorAll(`[data-tab-pane="${name}"]`);
        btns.forEach((btn, i) => {
            btn.addEventListener('click', () => {
                btns.forEach(b => b.classList.remove('active'));
                panes.forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                panes[i].classList.add('active');
            });
        });
    });
}

// ---- Intersection Observer — fade in elements ----
function initScrollAnimations() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in-up').forEach(el => obs.observe(el));
}

// ---- Navigation active link ----
function initNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link[data-page]').forEach(link => {
        if (link.dataset.page === currentPage) link.classList.add('active');
    });
}

// ---- Run on DOM ready ----
document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initTabs();
    initScrollAnimations();
});

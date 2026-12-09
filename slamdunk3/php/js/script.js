   
function runPreloader() {
  const preloader = document.getElementById('preloader');
  const bar = preloader.querySelector('.loader-bar-fill');

  document.body.classList.add('loading');
  document.body.classList.remove('ready');
  preloader.classList.remove('hidden');

  bar.style.animation = 'none';
  void bar.offsetWidth;
  bar.style.animation = 'fillProgress 1.35s ease-out forwards';

  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.classList.remove('loading');
    document.body.classList.add('ready');
  }, 1450);
}

window.addEventListener('DOMContentLoaded', () => {
  runPreloader();
  renderCharacters();
  initCompareSelectors();
  renderLineup();
});


window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  document.getElementById('scrollProgress').style.width = `${progress}%`;

  const backBtn = document.getElementById('backToTop');
  if (scrollTop > 450) {
    backBtn.classList.add('visible');
  } else {
    backBtn.classList.remove('visible');
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(sec => revealObserver.observe(sec));



document.getElementById('editionTabs').addEventListener('click', (e) => {
  if (!e.target.classList.contains('edition-tab-btn')) return;
  document.querySelectorAll('.edition-tab-btn').forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');

  const selected = e.target.dataset.edition;
  document.querySelectorAll('[data-edition-card]').forEach(card => {
    const type = card.dataset.editionCard;
    if (selected === 'all') {
      card.classList.remove('dimmed');
      card.classList.toggle('featured', type === 'manga');
    } else {
      const isMatch = type === selected;
      card.classList.toggle('featured', isMatch);
      card.classList.toggle('dimmed', !isMatch);
    }
  });
});



// "characters" is provided by PHP (data/characters.php) from index.php

   
let activeCategory = 'all';
let searchQuery = '';
let dreamLineup = [];
let currentModalId = null;

function getFilteredCharacters() {
  return characters.filter(char => {
    const matchesCat = activeCategory === 'all' || char.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      char.name.toLowerCase().includes(q) ||
      char.team.toLowerCase().includes(q) ||
      char.position.toLowerCase().includes(q) ||
      char.jersey.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });
}

function scoutSchool(category) {
  activeCategory = category;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === category);
  });
  renderCharacters();
  document.getElementById('roster').scrollIntoView({ behavior: 'smooth' });
}

function renderCharacters() {
  const grid = document.getElementById('rosterGrid');
  const countLabel = document.getElementById('resultsCount');
  const filtered = getFilteredCharacters();

  countLabel.textContent = `Showing ${filtered.length} of ${characters.length} characters`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color: var(--text-secondary); grid-column: 1 / -1;">No characters matched your search. Try another name or team filter.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(char => {
    const isDrafted = dreamLineup.includes(char.id);
    const portraitContent = char.imageUrl
      ? `<img src="${char.imageUrl}" alt="${char.name}">`
      : `<div class="portrait-placeholder">
           <span class="slot-jersey">${char.jersey}</span>
           <span class="slot-hint">Image Slot Ready</span>
         </div>`;

    return `
      <article class="player-card" onclick="openCharacterModal('${char.id}')">
        <div class="card-portrait">
          <span class="team-tag">${char.team}</span>
          <span class="jersey-badge">${char.jersey}</span>
          ${portraitContent}
        </div>
        <div class="card-body">
          <span class="player-pos">${char.position}</span>
          <h3>${char.name}</h3>
          <p class="card-summary">${char.summary}</p>
          <div class="card-footer">
            <span class="view-profile-link">Profile &rarr;</span>
            <button
              type="button"
              class="draft-btn ${isDrafted ? 'drafted' : ''}"
              onclick="event.stopPropagation(); toggleDraftPlayer('${char.id}')"
            >
              ${isDrafted ? '✓ Drafted' : '+ Draft'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

document.getElementById('filterButtons').addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  activeCategory = e.target.dataset.filter;
  renderCharacters();
});

document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderCharacters();
});

function openCharacterModal(id) {
  const char = characters.find(c => c.id === id);
  if (!char) return;

  currentModalId = id;

  const modalPortrait = char.imageUrl
    ? `<img src="${char.imageUrl}" alt="${char.name}">`
    : `<div class="portrait-placeholder">
         <span class="slot-jersey">${char.jersey}</span>
         <span class="slot-hint">Add imageUrl in JS</span>
       </div>`;

  const attrs = char.attrs || { offense: 75, defense: 75, reboundIq: 75 };

  const modalContent = document.getElementById('modalContent');
  modalContent.innerHTML = `
    <div class="modal-portrait-box">
      ${modalPortrait}
    </div>
    <div class="modal-details">
      <div class="modal-meta">${char.team} &bull; Jersey ${char.jersey}</div>
      <h2>${char.name}</h2>

      <div class="stats-strip">
        <div class="stat-pill">
          <span>Position</span>
          <strong>${char.position}</strong>
        </div>
        <div class="stat-pill">
          <span>Height</span>
          <strong>${char.height}</strong>
        </div>
        <div class="stat-pill">
          <span>Grade / Role</span>
          <strong>${char.year}</strong>
        </div>
      </div>

      <div class="attr-bars-box">
        <div class="attr-bar-row">
          <div class="attr-bar-header">
            <span class="attr-bar-label">Offense</span>
            <span class="attr-bar-value">${attrs.offense} / 100</span>
          </div>
          <div class="attr-bar-track">
            <div class="attr-bar-fill" style="width: ${attrs.offense}%"></div>
          </div>
        </div>
        <div class="attr-bar-row">
          <div class="attr-bar-header">
            <span class="attr-bar-label">Defense</span>
            <span class="attr-bar-value">${attrs.defense} / 100</span>
          </div>
          <div class="attr-bar-track">
            <div class="attr-bar-fill" style="width: ${attrs.defense}%"></div>
          </div>
        </div>
        <div class="attr-bar-row">
          <div class="attr-bar-header">
            <span class="attr-bar-label">Rebounding / IQ</span>
            <span class="attr-bar-value">${attrs.reboundIq} / 100</span>
          </div>
          <div class="attr-bar-track">
            <div class="attr-bar-fill" style="width: ${attrs.reboundIq}%"></div>
          </div>
        </div>
      </div>

      <div class="detail-block">
        <h4>Biography</h4>
        <p>${char.bio}</p>
      </div>

      <div class="detail-block">
        <h4>Signature Moves &amp; Strengths</h4>
        <p>${char.signature}</p>
      </div>

      <div class="detail-block">
        <h4>Key Achievements &amp; Highlights</h4>
        <ul class="achievements-list">
          ${char.achievements.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;

  renderModalNavigation(id);

  document.getElementById('charModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderModalNavigation(id) {
  const navBar = document.getElementById('modalNavBar');
  const filtered = getFilteredCharacters();
  const pool = filtered.some(c => c.id === id) ? filtered : characters;
  const currentIndex = pool.findIndex(c => c.id === id);

  if (pool.length <= 1 || currentIndex === -1) {
    navBar.innerHTML = '';
    return;
  }

  const prevChar = pool[(currentIndex - 1 + pool.length) % pool.length];
  const nextChar = pool[(currentIndex + 1) % pool.length];

  navBar.innerHTML = `
    <button type="button" class="modal-nav-btn" onclick="openCharacterModal('${prevChar.id}')">
      &larr; Prev: ${prevChar.name}
    </button>
    <button type="button" class="modal-nav-btn" onclick="openCharacterModal('${nextChar.id}')">
      Next: ${nextChar.name} &rarr;
    </button>
  `;
}

function closeModal() {
  document.getElementById('charModal').classList.remove('open');
  document.body.style.overflow = '';
  currentModalId = null;
}

function closeModalOnBackdrop(event) {
  if (event.target.id === 'charModal') closeModal();
}

document.addEventListener('keydown', (e) => {
  const modalOpen = document.getElementById('charModal').classList.contains('open');
  if (!modalOpen) return;

  if (e.key === 'Escape') {
    closeModal();
  } else if (e.key === 'ArrowRight' && currentModalId) {
    const filtered = getFilteredCharacters();
    const pool = filtered.some(c => c.id === currentModalId) ? filtered : characters;
    const idx = pool.findIndex(c => c.id === currentModalId);
    if (idx !== -1) openCharacterModal(pool[(idx + 1) % pool.length].id);
  } else if (e.key === 'ArrowLeft' && currentModalId) {
    const filtered = getFilteredCharacters();
    const pool = filtered.some(c => c.id === currentModalId) ? filtered : characters;
    const idx = pool.findIndex(c => c.id === currentModalId);
    if (idx !== -1) openCharacterModal(pool[(idx - 1 + pool.length) % pool.length].id);
  }
});

  
function initCompareSelectors() {
  const leftSel = document.getElementById('compareLeftSelect');
  const rightSel = document.getElementById('compareRightSelect');

  const optionsHtml = characters
    .map(c => `<option value="${c.id}">${c.name} (${c.team} &bull; ${c.jersey})</option>`)
    .join('');

  leftSel.innerHTML = optionsHtml;
  rightSel.innerHTML = optionsHtml;

  leftSel.value = 'sakuragi';
  rightSel.value = 'sendoh';
  renderComparison();
}

function setComparePair(leftId, rightId) {
  document.getElementById('compareLeftSelect').value = leftId;
  document.getElementById('compareRightSelect').value = rightId;
  renderComparison();
}

function renderComparison() {
  const leftId = document.getElementById('compareLeftSelect').value;
  const rightId = document.getElementById('compareRightSelect').value;
  const left = characters.find(c => c.id === leftId) || characters[0];
  const right = characters.find(c => c.id === rightId) || characters[1];

  const lAttr = left.attrs || { offense: 75, defense: 75, reboundIq: 75 };
  const rAttr = right.attrs || { offense: 75, defense: 75, reboundIq: 75 };

  const lTotal = lAttr.offense + lAttr.defense + lAttr.reboundIq;
  const rTotal = rAttr.offense + rAttr.defense + rAttr.reboundIq;

  const leftAvatar = left.imageUrl
    ? `<img src="${left.imageUrl}" alt="${left.name}">`
    : left.jersey;

  const rightAvatar = right.imageUrl
    ? `<img src="${right.imageUrl}" alt="${right.name}">`
    : right.jersey;

  document.getElementById('compareArena').innerHTML = `
    <div class="compare-fighter-card left-side">
      <div class="compare-fighter-top">
        <div class="compare-avatar">${leftAvatar}</div>
        <div>
          <div class="compare-fighter-team">${left.team} &bull; ${left.jersey}</div>
          <div class="compare-fighter-name">${left.name}</div>
        </div>
      </div>
      <div class="compare-bio-row"><span>Position</span><strong>${left.position}</strong></div>
      <div class="compare-bio-row"><span>Height / Grade</span><strong>${left.height} &bull; ${left.year}</strong></div>
      <div class="compare-sig-box">
        <strong>Signature Strengths</strong>
        ${left.signature}
      </div>
    </div>

    <div class="compare-bars-center">
      <div class="duel-stat-row">
        <div class="duel-stat-labels">
          <span class="duel-val-left">${lAttr.offense}</span>
          <span class="duel-stat-title">Offense</span>
          <span class="duel-val-right">${rAttr.offense}</span>
        </div>
        <div class="duel-split-track">
          <div class="duel-half-left"><div class="duel-fill-left" style="width: ${lAttr.offense}%"></div></div>
          <div class="duel-half-right"><div class="duel-fill-right" style="width: ${rAttr.offense}%"></div></div>
        </div>
      </div>

      <div class="duel-stat-row">
        <div class="duel-stat-labels">
          <span class="duel-val-left">${lAttr.defense}</span>
          <span class="duel-stat-title">Defense</span>
          <span class="duel-val-right">${rAttr.defense}</span>
        </div>
        <div class="duel-split-track">
          <div class="duel-half-left"><div class="duel-fill-left" style="width: ${lAttr.defense}%"></div></div>
          <div class="duel-half-right"><div class="duel-fill-right" style="width: ${rAttr.defense}%"></div></div>
        </div>
      </div>

      <div class="duel-stat-row">
        <div class="duel-stat-labels">
          <span class="duel-val-left">${lAttr.reboundIq}</span>
          <span class="duel-stat-title">Rebounding / IQ</span>
          <span class="duel-val-right">${rAttr.reboundIq}</span>
        </div>
        <div class="duel-split-track">
          <div class="duel-half-left"><div class="duel-fill-left" style="width: ${lAttr.reboundIq}%"></div></div>
          <div class="duel-half-right"><div class="duel-fill-right" style="width: ${rAttr.reboundIq}%"></div></div>
        </div>
      </div>

      <div class="duel-total-summary">
        <span class="duel-val-left">Total: ${lTotal} / 300</span>
        <span style="color: var(--text-secondary); font-size: 0.75rem; text-transform: uppercase;">Overall Rating</span>
        <span class="duel-val-right">Total: ${rTotal} / 300</span>
      </div>
    </div>

    <div class="compare-fighter-card right-side">
      <div class="compare-fighter-top">
        <div class="compare-avatar">${rightAvatar}</div>
        <div>
          <div class="compare-fighter-team">${right.team} &bull; ${right.jersey}</div>
          <div class="compare-fighter-name">${right.name}</div>
        </div>
      </div>
      <div class="compare-bio-row"><span>Position</span><strong>${right.position}</strong></div>
      <div class="compare-bio-row"><span>Height / Grade</span><strong>${right.height} &bull; ${right.year}</strong></div>
      <div class="compare-sig-box">
        <strong>Signature Strengths</strong>
        ${right.signature}
      </div>
    </div>
  `;
}

 
const courtPositions = [
  { key: 'PG', label: 'Point Guard', cssClass: 'pos-pg' },
  { key: 'SG', label: 'Shooting Guard', cssClass: 'pos-sg' },
  { key: 'SF', label: 'Small Forward', cssClass: 'pos-sf' },
  { key: 'PF', label: 'Power Forward', cssClass: 'pos-pf' },
  { key: 'C',  label: 'Center', cssClass: 'pos-c' }
];

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function toggleDraftPlayer(id) {
  const char = characters.find(c => c.id === id);
  if (!char) return;

  const idx = dreamLineup.indexOf(id);
  if (idx > -1) {
    dreamLineup.splice(idx, 1);
    showToast(`Removed ${char.name} from your Starting 5.`);
  } else {
    if (dreamLineup.length >= 5) {
      showToast('Your Starting 5 is full! Remove a player first.');
      return;
    }
    dreamLineup.push(id);
    showToast(`Drafted ${char.name} (${char.team})!`);
  }

  renderCharacters();
  renderLineup();
}

function loadShohokuPreset() {
  dreamLineup = ['miyagi', 'mitsui', 'rukawa', 'sakuragi', 'akagi'];
  renderCharacters();
  renderLineup();
  showToast('Loaded Shohoku High Starting 5!');
}

function clearLineup() {
  dreamLineup = [];
  renderCharacters();
  renderLineup();
  showToast('Dream Starting 5 cleared.');
}

function assignPlayersToCourt(draftedPlayers) {
  const slots = { PG: null, SG: null, SF: null, PF: null, C: null };
  const unassigned = [];

  draftedPlayers.forEach(player => {
    const role = player.courtRole;
    if (role && !slots[role]) {
      slots[role] = player;
    } else {
      unassigned.push(player);
    }
  });

  const order = ['PG', 'SG', 'SF', 'PF', 'C'];
  unassigned.forEach(player => {
    const openKey = order.find(k => !slots[k]);
    if (openKey) slots[openKey] = player;
  });

  return slots;
}

function calculateTeamChemistry(draftedPlayers, courtAssignment) {
  if (draftedPlayers.length === 0) {
    return {
      score: 0,
      note: 'Draft players from the Character Archive above (or click "Load Shohoku 5") to see positional fit, school synergy, and offense/defense balance.'
    };
  }

  let naturalFitCount = 0;
  Object.entries(courtAssignment).forEach(([posKey, player]) => {
    if (player && player.courtRole === posKey) naturalFitCount++;
  });
  const positionScore = Math.round((naturalFitCount / 5) * 40);

  const teamCounts = {};
  draftedPlayers.forEach(p => {
    teamCounts[p.team] = (teamCounts[p.team] || 0) + 1;
  });
  const maxSameSchool = Math.max(...Object.values(teamCounts));
  const schoolScore = maxSameSchool >= 5 ? 25 : maxSameSchool === 4 ? 20 : maxSameSchool === 3 ? 15 : maxSameSchool === 2 ? 10 : 5;

  const avgOff = draftedPlayers.reduce((sum, p) => sum + (p.attrs?.offense || 75), 0) / draftedPlayers.length;
  const avgDef = draftedPlayers.reduce((sum, p) => sum + (p.attrs?.defense || 75), 0) / draftedPlayers.length;
  const avgIq  = draftedPlayers.reduce((sum, p) => sum + (p.attrs?.reboundIq || 75), 0) / draftedPlayers.length;
  const overallAvg = (avgOff + avgDef + avgIq) / 3;
  const balanceScore = Math.min(35, Math.round((overallAvg / 100) * 35));

  const total = Math.min(100, positionScore + schoolScore + balanceScore);

  const notes = [];
  if (draftedPlayers.length < 5) {
    notes.push(`${5 - draftedPlayers.length} spot${5 - draftedPlayers.length > 1 ? 's' : ''} remaining.`);
  } else if (naturalFitCount === 5) {
    notes.push('Ideal 5-position alignment (PG–C).');
  } else {
    notes.push(`${naturalFitCount}/5 playing natural positions.`);
  }

  if (maxSameSchool >= 3) {
    const topSchool = Object.keys(teamCounts).find(k => teamCounts[k] === maxSameSchool);
    notes.push(`Strong ${topSchool} core (${maxSameSchool} players).`);
  }

  if (avgOff >= 88 && avgDef >= 85) {
    notes.push('Elite two-way championship balance.');
  } else if (avgOff > avgDef + 6) {
    notes.push('High-octane offensive lineup.');
  } else if (avgDef > avgOff + 6) {
    notes.push('Lockdown defensive & rebounding wall.');
  } else {
    notes.push(`Balanced Offense (${Math.round(avgOff)}) & Defense (${Math.round(avgDef)}).`);
  }

  return { score: total, note: notes.join(' ') };
}

function renderLineup() {
  const container = document.getElementById('lineupSlots');
  const countEl = document.getElementById('lineupCount');
  const avgHeightEl = document.getElementById('lineupAvgHeight');
  const teamRatingEl = document.getElementById('lineupTeamRating');
  const courtNodesLayer = document.getElementById('courtNodesLayer');
  const courtCoverageLabel = document.getElementById('courtCoverageLabel');
  const chemBadge = document.getElementById('chemistryScoreBadge');
  const chemBar = document.getElementById('chemistryBarFill');
  const chemNotes = document.getElementById('chemistryNotes');

  countEl.textContent = `${dreamLineup.length} / 5`;
  courtCoverageLabel.textContent = `${dreamLineup.length} / 5 Positions Filled`;

  const draftedPlayers = dreamLineup
    .map(id => characters.find(c => c.id === id))
    .filter(Boolean);

  const numericHeights = draftedPlayers
    .map(p => parseFloat(p.height))
    .filter(h => !isNaN(h));

  avgHeightEl.textContent = numericHeights.length > 0
    ? `${(numericHeights.reduce((a, b) => a + b, 0) / numericHeights.length).toFixed(1)} cm`
    : '—';

  if (draftedPlayers.length > 0) {
    const avgOvr = Math.round(
      draftedPlayers.reduce((sum, p) => {
        const a = p.attrs || { offense: 75, defense: 75, reboundIq: 75 };
        return sum + (a.offense + a.defense + a.reboundIq) / 3;
      }, 0) / draftedPlayers.length
    );
    teamRatingEl.textContent = `${avgOvr} OVR`;
  } else {
    teamRatingEl.textContent = '—';
  }

  const courtMap = assignPlayersToCourt(draftedPlayers);

  courtNodesLayer.innerHTML = courtPositions.map(pos => {
    const player = courtMap[pos.key];
    if (player) {
      const shortName = player.name.split(' ').pop();
      const tokenInner = player.imageUrl
        ? `<img src="${player.imageUrl}" alt="${player.name}">`
        : `<span>${player.jersey}</span>`;

      return `
        <div class="court-player-node ${pos.cssClass} active" title="${player.name} (${player.team})">
          <div class="court-token">${tokenInner}</div>
          <span class="court-pos-pill">${pos.key}</span>
          <div class="court-player-label">${shortName}</div>
        </div>
      `;
    }

    return `
      <div class="court-player-node ${pos.cssClass}">
        <div class="court-token">${pos.key}</div>
        <span class="court-pos-pill">OPEN</span>
        <div class="court-player-label">${pos.label}</div>
      </div>
    `;
  }).join('');

  const chemistry = calculateTeamChemistry(draftedPlayers, courtMap);
  chemBadge.textContent = `${chemistry.score}% Chemistry`;
  chemBar.style.width = `${chemistry.score}%`;
  chemNotes.textContent = chemistry.note;

  container.innerHTML = courtPositions.map(pos => {
    const player = courtMap[pos.key];
    if (player) {
      const fitTag = player.courtRole === pos.key ? 'Natural Fit' : `Flex (${player.courtRole})`;
      return `
        <div class="lineup-slot filled">
          <button class="remove-slot-btn" onclick="toggleDraftPlayer('${player.id}')" title="Remove">&times;</button>
          <div class="slot-number">${pos.key} &bull; ${pos.label} (${fitTag})</div>
          <div class="slot-player-name">${player.name} (${player.jersey})</div>
          <div class="slot-player-meta">${player.team} &bull; ${player.height}</div>
        </div>
      `;
    }

    return `
      <div class="lineup-slot">
        <div class="slot-number">${pos.key} &bull; ${pos.label}</div>
        <div class="slot-empty-text">Click "+ Draft" on any character card above</div>
      </div>
    `;
  }).join('');
}

  
function toggleMatch(card) {
  card.classList.toggle('open');
  const indicator = card.querySelector('.match-toggle-icon');
  indicator.textContent = card.classList.contains('open') ? 'Hide ▲' : 'Details ▼';
}

   

// "quotes" is provided by PHP (data/quotes.php) from index.php

let quoteIndex = 0;
function newQuote() {
  const textEl = document.getElementById('quoteText');
  const authorEl = document.getElementById('quoteAuthor');
  textEl.style.opacity = 0;

  setTimeout(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    textEl.textContent = quotes[quoteIndex].text;
    authorEl.textContent = quotes[quoteIndex].author;
    textEl.style.opacity = 1;
  }, 180);
}

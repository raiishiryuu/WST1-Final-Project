<?php


$pageTitle  = 'SLAM DUNK | Complete Character & Basketball Archive';
$footerText = 'SLAM DUNK Complete Character &amp; Basketball Archive | Web Development Finals Project';

$characters = require __DIR__ . '/data/characters.php';
$quotes     = require __DIR__ . '/data/quotes.php';
$editions   = require __DIR__ . '/data/editions.php';
$schools    = require __DIR__ . '/data/schools.php';
$matches    = require __DIR__ . '/data/matches.php';
$navigation = require __DIR__ . '/data/navigation.php';

require __DIR__ . '/includes/header.php';
?>

  <div class="hero">
    <span class="badge hero-animate delay-1">Shohoku High School Basketball Archive</span>
    <h1 class="hero-animate delay-2">"WHEN YOU GIVE UP, THAT'S WHEN THE GAME IS OVER."</h1>
    <p class="hero-animate delay-3">
      Explore the complete encyclopedia of Takehiko Inoue's legendary basketball masterpiece featuring Shohoku's starting five, bench squad, rival aces, head to head matchup analyzer, interactive half court Dream 5 builder, and iconic quotes.
    </p>
    <div class="hero-actions hero-animate delay-4">
      <a href="#roster" class="btn">Explore All 40 Characters</a>
      <a href="#lineup" class="btn btn-outline">Build Dream Starting 5</a>
      <a href="https://youtu.be/OJ7bV-fqnjg?si=oKbloN68XAB5sg53" target="_blank" rel="noopener" class="btn btn-outline">Theme Song</a>
    </div>
  </div>

  <section id="about" class="reveal">
    <div class="section-header">
      <h2 class="section-title">Series Overview</h2>
      <p class="section-subtitle">How a delinquent with 50 rejections became Kanagawa's Rebound King.</p>
    </div>

    <div class="overview-grid">
      <div class="overview-text">
        <p>
          <strong>Slam Dunk</strong> follows <strong>Hanamichi Sakuragi</strong>, an infamous freshman delinquent at Shohoku High School who joins the basketball club solely to impress Haruko Akagi. Starting with zero fundamentals, Sakuragi discovers natural leaping power, relentless stamina, and unmatched rebounding instincts.
        </p>
        <p>
          Alongside stoic super rookie <strong>Kaede Rukawa</strong>, captain <strong>Takenori Akagi</strong>, three point specialist <strong>Hisashi Mitsui</strong>, and lightning fast point guard <strong>Ryota Miyagi</strong>, Shohoku rises from Kanagawa underdogs to defeat reigning national champions Sannoh Kogyo at the Inter-High.
        </p>
      </div>

      <div class="stats-grid">
<?php foreach ($navigation['stats'] as $stat): ?>
        <div class="stat-card">
          <div class="stat-number"><?= $stat['number'] ?></div>
          <div class="stat-label"><?= $stat['label'] ?></div>
        </div>
<?php endforeach; ?>
      </div>
    </div>
  </section>

  
  <section id="editions" class="reveal">
    <div class="section-header">
      <h2 class="section-title">Manga vs. Anime vs. The First Slam Dunk</h2>
      <p class="section-subtitle">Compare the three iconic ways to experience Takehiko Inoue's basketball epic.</p>
    </div>

    <div class="editions-tabs" id="editionTabs">
<?php foreach ($editions['tabs'] as $i => $tab): ?>
      <button type="button" class="edition-tab-btn<?= $i === 0 ? ' active' : '' ?>" data-edition="<?= $tab['key'] ?>"><?= $tab['label'] ?></button>
<?php endforeach; ?>
    </div>

    <div class="editions-grid" id="editionsGrid">
<?php foreach ($editions['cards'] as $card): ?>
      <article class="edition-card<?= $card['key'] === 'manga' ? ' featured' : '' ?>" data-edition-card="<?= $card['key'] ?>">
        <div>
          <span class="edition-years"><?= $card['years'] ?></span>
          <h3><?= $card['title'] ?></h3>
          <p class="edition-desc">
            <?= $card['desc'] ?>
          </p>
          <ul class="edition-highlights">
<?php foreach ($card['highlights'] as $point): ?>
            <li><?= $point ?></li>
<?php endforeach; ?>
          </ul>
        </div>
        <div class="edition-coverage-pill"><?= $card['pill'] ?></div>
      </article>

<?php endforeach; ?>
    </div>
  </section>


  <section id="scouting" class="reveal">
    <div class="section-header">
      <h2 class="section-title">School &amp; Rival Scouting Cards</h2>
      <p class="section-subtitle">Comparing Kanagawa and Inter-High powerhouses by playing style and key threats.</p>
    </div>

    <div class="schools-grid">
<?php foreach ($schools as $school): ?>
      <div class="school-card">
        <div>
          <div class="school-tier"><?= $school['tier'] ?></div>
          <h3><?= $school['name'] ?></h3>
          <div class="school-meta-list">
            <div><strong>Playing Style:</strong> <?= $school['style'] ?></div>
            <div><strong>Key Threats:</strong> <?= $school['threats'] ?></div>
          </div>
        </div>
        <button type="button" class="school-scout-btn" onclick="scoutSchool('<?= $school['scout'] ?>')"><?= $school['button'] ?></button>
      </div>

<?php endforeach; ?>
    </div>
  </section>

  
  <section id="roster" class="reveal">
    <div class="section-header">
      <h2 class="section-title">Complete Character Archive</h2>
      <p class="section-subtitle">Click any card to view full stats, signature moves, and achievements—or click "+ Draft" to place them on your Dream 5 half-court.</p>
    </div>

    <div class="controls-bar">
      <div class="filter-buttons" id="filterButtons">
<?php foreach ($navigation['filters'] as $i => $filter): ?>
        <button class="filter-btn<?= $i === 0 ? ' active' : '' ?>" data-filter="<?= $filter['key'] ?>"><?= $filter['label'] ?></button>
<?php endforeach; ?>
      </div>

      <div class="search-box">
        <input type="text" id="searchInput" placeholder="Search name, school, or position..." />
      </div>
    </div>

    <div class="results-count" id="resultsCount">Showing 40 characters</div>
    <div class="roster-grid" id="rosterGrid"></div>
  </section>

  
  <section id="compare" class="reveal">
    <div class="section-header">
      <h2 class="section-title">Head-to-Head Matchup Compare</h2>
      <p class="section-subtitle">Pit any two players against each other to compare Offense, Defense, Rebounding/IQ, and signature strengths.</p>
    </div>

    <div class="compare-panel">
      <div class="compare-presets">
        <span>Iconic Rivalries:</span>
<?php foreach ($navigation['presets'] as $preset): ?>
        <button type="button" class="preset-chip" onclick="setComparePair('<?= $preset['left'] ?>', '<?= $preset['right'] ?>')"><?= $preset['label'] ?></button>
<?php endforeach; ?>
      </div>

      <div class="compare-controls">
        <div class="compare-select-group">
          <label for="compareLeftSelect">Challenger 1 (Red Corner)</label>
          <select id="compareLeftSelect" onchange="renderComparison()"></select>
        </div>
        <div class="compare-vs-badge">VS</div>
        <div class="compare-select-group">
          <label for="compareRightSelect">Challenger 2 (Gold Corner)</label>
          <select id="compareRightSelect" onchange="renderComparison()"></select>
        </div>
      </div>

      <div class="compare-arena" id="compareArena"></div>
    </div>
  </section>


  <section id="lineup" class="reveal">
    <div class="section-header">
      <h2 class="section-title">Dream Starting 5 &amp; Court Diagram</h2>
      <p class="section-subtitle">Draft up to 5 players from any school—watch them auto-assign to PG, SG, SF, PF, and C on the half-court with live team chemistry.</p>
    </div>

    <div class="lineup-panel">
      <div class="lineup-top">
        <div class="lineup-metrics">
          <div class="metric-pill">Roster Spots: <span id="lineupCount">0 / 5</span></div>
          <div class="metric-pill">Average Height: <span id="lineupAvgHeight">—</span></div>
          <div class="metric-pill">Team Rating: <span id="lineupTeamRating">—</span></div>
        </div>
        <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
          <button type="button" class="btn btn-outline" onclick="loadShohokuPreset()">Load Shohoku 5</button>
          <button type="button" class="btn btn-outline" onclick="clearLineup()">Reset Lineup</button>
        </div>
      </div>

      <div class="lineup-workspace">
        <div class="half-court-card">
          <div class="half-court-header">
            <span>Half-Court Tactical Alignment</span>
            <span id="courtCoverageLabel">0 / 5 Positions Filled</span>
          </div>

          <div class="half-court-stage" id="halfCourtStage">
            <svg class="court-svg" viewBox="0 0 400 275" preserveAspectRatio="none" aria-hidden="true">
              <rect x="10" y="10" width="380" height="255" rx="6" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
              <line x1="172" y1="24" x2="228" y2="24" stroke="rgba(255,255,255,0.38)" stroke-width="3" />
              <circle cx="200" cy="34" r="7" fill="none" stroke="#d91e2a" stroke-width="2" />
              <rect x="148" y="10" width="104" height="106" fill="rgba(217,30,42,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="2" />
              <circle cx="200" cy="116" r="36" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2" />
              <path d="M 42 10 L 42 92 A 164 164 0 0 0 358 92 L 358 10" fill="none" stroke="rgba(250,204,21,0.28)" stroke-width="2" />
              <path d="M 156 265 A 44 44 0 0 1 244 265" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2" />
            </svg>
            <div id="courtNodesLayer"></div>
          </div>

          <div class="chemistry-box">
            <div class="chemistry-top">
              <span class="chemistry-title">Live Team Chemistry &amp; Balance</span>
              <span class="chemistry-badge" id="chemistryScoreBadge">0% Chemistry</span>
            </div>
            <div class="chemistry-bar-track">
              <div class="chemistry-bar-fill" id="chemistryBarFill"></div>
            </div>
            <p class="chemistry-notes" id="chemistryNotes">
              Draft players from the Character Archive above (or click "Load Shohoku 5") to see positional fit, school synergy, and offense/defense balance.
            </p>
          </div>
        </div>

        <div class="lineup-slots" id="lineupSlots"></div>
      </div>
    </div>
  </section>

  <!-- ICONIC MATCHES -->
  <section id="matches" class="reveal">
    <div class="section-header">
      <h2 class="section-title">Iconic Matches</h2>
      <p class="section-subtitle">Click any match to expand key turning points, MVPs, and clutch plays.</p>
    </div>

    <div class="match-list">
<?php foreach ($matches as $match): ?>
      <div class="match-item" onclick="toggleMatch(this)">
        <div class="match-main">
          <div>
            <h3><?= $match['title'] ?></h3>
            <p><?= $match['desc'] ?></p>
          </div>
          <div class="match-right">
            <div class="score-pill"><?= $match['score'] ?></div>
            <span class="match-toggle-icon">Details ▼</span>
          </div>
        </div>
        <div class="match-details">
          <div class="match-detail-box">
            <strong>Match MVP</strong>
            <?= $match['mvp'] ?>
          </div>
          <div class="match-detail-box">
            <strong>Turning Point</strong>
            <?= $match['turning'] ?>
          </div>
          <div class="match-detail-box">
            <strong>Iconic Moment</strong>
            <?= $match['iconic'] ?>
          </div>
        </div>
      </div>

<?php endforeach; ?>
    </div>
  </section>


  <section id="quotes" class="reveal">
    <div class="section-header">
      <h2 class="section-title">Memorable Quotes</h2>
      <p class="section-subtitle">Cycle through iconic lines from the court.</p>
    </div>

    <div class="quote-box">
      <p class="quote-text" id="quoteText"><?= htmlspecialchars($quotes[0]['text'], ENT_NOQUOTES) ?></p>
      <p class="quote-author" id="quoteAuthor"><?= htmlspecialchars($quotes[0]['author'], ENT_NOQUOTES) ?></p>
      <button class="btn" onclick="newQuote()">Next Quote</button>
    </div>
  </section>

 
  <div class="modal-backdrop" id="charModal" onclick="closeModalOnBackdrop(event)">
    <div class="modal-card">
      <button class="modal-close" onclick="closeModal()" aria-label="Close modal">&times;</button>
      <div class="modal-content" id="modalContent"></div>
      <div class="modal-nav-bar" id="modalNavBar"></div>
    </div>
  </div>


  <div id="toast"></div>
  <button id="backToTop" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })" title="Back to top">↑</button>

 
<?php require __DIR__ . '/includes/footer.php'; ?>

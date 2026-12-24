// Snow Strike: Sınıf Arenası — Tam Oyun Motoru (Akıcı Girdi/Odak, Engel Aşan NPC Yapay Zekası, Silahlar, Emre Hoca Boss, TR/EN)

const stageArea = document.getElementById('stage-area');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const radarCanvas = document.getElementById('radarCanvas');
const hudWeaponCanvas = document.getElementById('hudWeaponCanvas');

const BOSS_SPAWN_SCORE = 150;
const WEAPON_ORDER = ['special', 'm4', 'pistol', 'punch'];
const MAX_PURPLE_COVERS = 3;
const COVER_COOLDOWN_SEC = 2.5;
const COVER_MAX_HP = 6;
const COVER_LIFETIME_SEC = 18;
const EASY_NPC_IDS = new Set(['aral', 'beyza', 'duru']);

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let prefersReducedMotion = reducedMotionQuery.matches;
reducedMotionQuery.addEventListener('change', (e) => {
  prefersReducedMotion = e.matches;
  initSnowflakes();
});

const screens = {
  title: document.getElementById('screen-title'),
  select: document.getElementById('screen-select'),
  hud: document.getElementById('hud-overlay'),
  gameover: document.getElementById('screen-gameover')
};

const ui = {
  menuTopBar: document.getElementById('menu-top-bar'),
  btnMusicMenu: document.getElementById('btn-music-menu'),
  btnSfxMenu: document.getElementById('btn-sfx-menu'),
  btnMusicHud: document.getElementById('btn-music-hud'),
  btnSfxHud: document.getElementById('btn-sfx-hud'),
  btnLangMenu: document.getElementById('btn-lang-menu'),
  btnLangHud: document.getElementById('btn-lang-hud'),
  btnSummonBoss: document.getElementById('btn-summon-boss'),
  btnPlaceCover: document.getElementById('btn-place-cover'),
  hudCoverLabel: document.getElementById('hud-cover-label'),
  hudCoverCount: document.getElementById('hud-cover-count'),
  langIndTr: document.getElementById('lang-ind-tr'),
  langIndEn: document.getElementById('lang-ind-en'),
  charGrid: document.getElementById('char-grid'),
  selectedPreviewName: document.getElementById('selected-char-name'),
  selectedPreviewWeapon: document.getElementById('selected-char-weapon'),
  hudPortrait: document.getElementById('hud-portrait'),
  hudName: document.getElementById('hud-name'),
  hudHpBar: document.getElementById('hud-hp-bar'),
  hudHpText: document.getElementById('hud-hp-text'),
  hudScore: document.getElementById('hud-score'),
  hudEnemiesLeft: document.getElementById('hud-enemies-left'),
  hudWeaponName: document.getElementById('hud-weapon-name'),
  hudCooldownBar: document.getElementById('hud-cooldown-bar'),
  bossHudBar: document.getElementById('boss-hud-bar'),
  bossHpText: document.getElementById('boss-hp-text'),
  bossHpFill: document.getElementById('boss-hp-fill'),
  bossAlertBanner: document.getElementById('boss-alert-banner'),
  killFeed: document.getElementById('kill-feed'),
  damageFlash: document.getElementById('damage-flash'),
  endBadge: document.getElementById('end-badge'),
  endTitle: document.getElementById('end-title'),
  endSubtitle: document.getElementById('end-subtitle'),
  endScore: document.getElementById('end-score'),
  endKills: document.getElementById('end-kills'),
  endBossResult: document.getElementById('end-boss-result')
};

// =========================================================================
// AUDIO MANAGER (ROYALTY-FREE MP3 BACKGROUND MUSIC + WEB AUDIO API SFX)
// =========================================================================
let musicEnabled = true;
let sfxEnabled = true;
let musicStarted = false;
let audioCtx = null;

const bgMusic = document.getElementById('bg-music') || new Audio('./alex-morgan-techno-warehouse-537487.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.32;
bgMusic.preload = 'auto';

function ensureAudioContext() {
  if (!sfxEnabled) return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playClickSfx() {
  if (!sfxEnabled) return;
  const ctxAudio = ensureAudioContext();
  if (!ctxAudio) return;
  try {
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  } catch (_) {
    // ignore audio errors
  }
}

function playShootSfx(mode = 'special') {
  if (!sfxEnabled) return;
  const ctxAudio = ensureAudioContext();
  if (!ctxAudio) return;
  try {
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();

    if (mode === 'm4') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.065);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(now);
      osc.stop(now + 0.075);
    } else if (mode === 'pistol') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(560, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.08);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (mode === 'punch') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.09);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(now);
      osc.stop(now + 0.105);
    } else if (mode === 'cover') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(now);
      osc.stop(now + 0.105);
    } else {
      // Special object throw whoosh/pop
      osc.type = 'square';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.095);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(now);
      osc.stop(now + 0.105);
    }
  } catch (_) {
    // ignore audio errors
  }
}

function tryStartMusicOnGesture() {
  if (!musicEnabled || musicStarted) return;
  const playPromise = bgMusic.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        musicStarted = true;
      })
      .catch(() => {
        // Browser may still block until direct click; will retry on next gesture
      });
  } else {
    musicStarted = true;
  }
}

function refreshAudioButtons() {
  const musicLabel = musicEnabled ? t('musicOn') : t('musicOff');
  const sfxLabel = sfxEnabled ? t('sfxOn') : t('sfxOff');

  [ui.btnMusicMenu, ui.btnMusicHud].forEach((btn) => {
    if (!btn) return;
    btn.textContent = musicLabel;
    btn.style.borderColor = musicEnabled ? '#39FF14' : '#6D5299';
    btn.style.color = musicEnabled ? '#39FF14' : '#C8A2FF';
  });

  [ui.btnSfxMenu, ui.btnSfxHud].forEach((btn) => {
    if (!btn) return;
    btn.textContent = sfxLabel;
    btn.style.borderColor = sfxEnabled ? '#39FF14' : '#6D5299';
    btn.style.color = sfxEnabled ? '#39FF14' : '#C8A2FF';
  });
}

function toggleMusic() {
  // Enabled but not yet playing (autoplay blocked): first press starts it
  musicEnabled = (musicEnabled && bgMusic.paused) ? true : !musicEnabled;
  if (musicEnabled) {
    try {
      const p = bgMusic.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          musicStarted = true;
        }).catch(() => {
          musicStarted = false;
        });
      } else {
        musicStarted = true;
      }
    } catch (_) {
      musicStarted = false;
    }
  } else {
    bgMusic.pause();
    musicStarted = false;
  }
  refreshAudioButtons();
  if (gameState === 'PLAYING') focusArenaCanvas();
}

function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  refreshAudioButtons();
  if (sfxEnabled) playClickSfx();
  if (gameState === 'PLAYING') focusArenaCanvas();
}

let gameState = 'TITLE'; // TITLE | SELECT | PLAYING | GAMEOVER
let selectedCharId = 'beyza';
let lastMatchVictory = false;

let player = null;
let enemies = [];
let boss = null;
let bossSpawned = false;
let bossDefeated = false;
let bossAlertTimer = 0;
let bossAlertHideTimeout = null;
let bossAlertFadeTimeout = null;

function hideBossAlertBanner() {
  clearTimeout(bossAlertHideTimeout);
  clearTimeout(bossAlertFadeTimeout);
  bossAlertHideTimeout = null;
  bossAlertFadeTimeout = null;
  bossAlertTimer = 0;
  ui.bossAlertBanner.classList.add('hidden');
  ui.bossAlertBanner.style.opacity = '';
}

// Show "Emre Hoca arrived" banner once; fades out after ~3.5s, never stacks
function showBossAlertBanner() {
  hideBossAlertBanner();
  const banner = ui.bossAlertBanner;
  banner.style.transition = prefersReducedMotion ? 'none' : 'opacity 0.4s ease';
  banner.style.opacity = '1';
  banner.classList.remove('hidden');
  bossAlertHideTimeout = setTimeout(() => {
    if (prefersReducedMotion) {
      hideBossAlertBanner();
      return;
    }
    banner.style.opacity = '0';
    bossAlertFadeTimeout = setTimeout(hideBossAlertBanner, 420);
  }, 3500);
}

let projectiles = [];
let purpleCovers = [];
let coverCooldown = 0;
let punchEffects = [];
let particles = [];
let floatingTexts = [];
let footprints = [];
let pickups = [];
let snowflakes = [];

let score = 0;
let killsCount = 0;
let totalTime = 0;
let lastTimestamp = 0;
let screenShake = 0;

const camera = { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight };

// Unified input state tracking BOTH physical key codes (e.code) AND character keys (e.key) + touch D-Pad
const activeCodes = new Set();
const activeKeys = new Set();
const touchDirs = { up: false, down: false, left: false, right: false };

const mouse = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  worldX: WORLD_W / 2,
  worldY: WORLD_H / 2,
  down: false,
  hasMoved: false,
  usingTouch: false
};

function focusArenaCanvas() {
  if (document.activeElement && document.activeElement !== canvas && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }
  try {
    window.focus();
  } catch (_) {
    // ignore cross-origin window focus restrictions
  }
  if (canvas && typeof canvas.focus === 'function') {
    canvas.focus({ preventScroll: true });
  }
}

function clearAllInputs() {
  activeCodes.clear();
  activeKeys.clear();
  touchDirs.up = false;
  touchDirs.down = false;
  touchDirs.left = false;
  touchDirs.right = false;
  mouse.down = false;
}

window.addEventListener('blur', clearAllInputs);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearAllInputs();
});

function resizeCanvas() {
  const rect = stageArea ? stageArea.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
  canvas.width = Math.max(320, Math.round(rect.width || window.innerWidth));
  canvas.height = Math.max(240, Math.round(rect.height || window.innerHeight));
  ctx.imageSmoothingEnabled = false;
  camera.w = canvas.width;
  camera.h = canvas.height;
  camera.x = Math.max(0, Math.min(Math.max(0, WORLD_W - camera.w), camera.x));
  camera.y = Math.max(0, Math.min(Math.max(0, WORLD_H - camera.h), camera.y));
}
window.addEventListener('resize', resizeCanvas);
if (stageArea && typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(resizeCanvas).observe(stageArea);
}
resizeCanvas();

function initSnowflakes() {
  snowflakes = [];
  const count = prefersReducedMotion ? 45 : 130;
  for (let i = 0; i < count; i++) {
    snowflakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() < 0.7 ? 2 : 4,
      speedY: prefersReducedMotion ? (12 + Math.random() * 14) : (32 + Math.random() * 46),
      driftX: prefersReducedMotion ? -4 : (-14 - Math.random() * 18),
      phase: Math.random() * Math.PI * 2,
      alpha: 0.4 + Math.random() * 0.5
    });
  }
}
initSnowflakes();

// =========================================================================
// LANGUAGE (TR / EN)
// =========================================================================
function setLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'tr';
  document.documentElement.lang = currentLang;

  ui.langIndTr.className = currentLang === 'tr' ? 'text-[#39FF14]' : 'text-[#C8A2FF]';
  ui.langIndEn.className = currentLang === 'en' ? 'text-[#39FF14]' : 'text-[#C8A2FF]';
  if (ui.btnLangHud) {
    ui.btnLangHud.textContent = currentLang === 'tr' ? 'TR | EN' : 'EN | TR';
  }

  const textBindings = {
    'txt-badge-title': 'badgeTitle',
    'txt-game-title': 'gameTitle',
    'txt-game-subtitle': 'gameSubtitle',
    'txt-title-desc': 'titleDesc',
    'txt-ctrl-move-key': 'ctrlMoveKey',
    'txt-ctrl-move-desc': 'ctrlMoveDesc',
    'txt-ctrl-wpn-key': 'ctrlWeaponKey',
    'txt-ctrl-wpn-desc': 'ctrlWeaponDesc',
    'txt-ctrl-fire-key': 'ctrlFireKey',
    'txt-ctrl-fire-desc': 'ctrlFireDesc',
    'btn-start': 'btnStart',
    'txt-select-title': 'selectTitle',
    'txt-select-subtitle': 'selectSubtitle',
    'btn-back-title': 'btnBack',
    'txt-lbl-selected': 'lblSelected',
    'txt-lbl-special': 'lblSpecialItem',
    'btn-deploy': 'btnDeploy',
    'txt-hud-score': 'hudScore',
    'txt-hud-rivals': 'hudRivals',
    'txt-slot-special': 'slotSpecial',
    'txt-slot-m4': 'slotM4',
    'txt-slot-pistol': 'slotPistol',
    'txt-slot-punch': 'slotPunch',
    'txt-boss-bar-title': 'bossBarTitle',
    'txt-boss-alert-title': 'bossAlertTitle',
    'txt-boss-alert-sub': 'bossAlertSub',
    'txt-radar-title': 'radarTitle',
    'txt-radar-you': 'radarYou',
    'txt-radar-foe': 'radarFoe',
    'txt-radar-boss': 'radarBoss',
    'txt-hint-1': 'controlsHint1',
    'txt-hint-2': 'controlsHint2',
    'txt-touch-wpn': 'touchWeapon',
    'txt-touch-cover': 'touchCover',
    'txt-touch-jump': 'touchJump',
    'txt-touch-punch': 'touchPunch',
    'txt-touch-fire': 'touchFire',
    'txt-end-score': 'endFinalScore',
    'txt-end-kills': 'endEliminated',
    'txt-end-boss': 'endBossStatus',
    'btn-retry': 'btnRetry',
    'btn-reselect': 'btnReselect'
  };

  Object.entries(textBindings).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key);
  });

  refreshAudioButtons();
  buildCharacterCards();

  if (player) {
    refreshWeaponHUD();
    updateHUD();
  }
  if (gameState === 'GAMEOVER') {
    populateGameOverTexts(lastMatchVictory);
  }
}

function toggleLanguage() {
  setLanguage(currentLang === 'tr' ? 'en' : 'tr');
  if (gameState === 'PLAYING') {
    focusArenaCanvas();
  }
}

// =========================================================================
// CHARACTER SELECTION CARDS (ONLY NAME, SPECIAL ITEM & BALANCED STAT BARS)
// =========================================================================
function computeStatBarPercentages(char) {
  const hpPct = Math.max(20, Math.min(100, Math.round((char.maxHp / 125) * 100)));
  const dmgPct = Math.max(20, Math.min(100, Math.round((char.damage / 32) * 100)));
  // Calibrated speed scale (130..275): Yücekurt = 95% (highest), Boys = 68-77%, Girls (Duru/Beyza) = 43-46% (clearly lower)
  const spdPct = Math.max(20, Math.min(100, Math.round(((char.speed - 130) / (275 - 130)) * 100)));
  return { hpPct, dmgPct, spdPct };
}

function buildCharacterCards() {
  ui.charGrid.innerHTML = '';
  CHARACTERS.forEach((char) => {
    const loc = getCharLocalized(char.id);
    const displayName = getDisplayCharName(char);
    const card = document.createElement('div');
    card.id = `char-card-${char.id}`;
    card.className = `char-card flex flex-row items-stretch overflow-hidden min-h-[146px] ${char.id === selectedCharId ? 'selected' : ''}`;
    card.onclick = () => selectCharacter(char.id);

    const { hpPct, dmgPct, spdPct } = computeStatBarPercentages(char);

    card.innerHTML = `
      <div class="portrait-frame relative w-28 sm:w-36 shrink-0 bg-[#120822]">
        <img src="${char.portrait}" alt="${displayName}" class="portrait-img" />
      </div>
      <div class="p-3 flex-1 min-w-0 flex flex-col justify-between gap-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <h3 class="text-xs sm:text-sm text-white tracking-wider truncate">${displayName}</h3>
            <div class="text-[8px] sm:text-[9px] text-[#39FF14] mt-1.5 truncate">+ ${loc.weaponName}</div>
          </div>
          <canvas id="card-weapon-${char.id}" width="40" height="40"
            class="shrink-0 bg-[#110720] border-2 border-[#C8A2FF]"></canvas>
        </div>
        <div class="space-y-1.5 pt-2 border-t border-[#C8A2FF]/25 text-[8px] text-[#C8A2FF]">
          <div class="flex items-center gap-2">
            <span class="w-9">${t('statHp')}</span>
            <div class="flex-1 h-2 bg-[#0E061A] border border-[#C8A2FF]/40">
              <div class="h-full bg-[#39FF14]" style="width:${hpPct}%"></div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-9">${t('statPwr')}</span>
            <div class="flex-1 h-2 bg-[#0E061A] border border-[#C8A2FF]/40">
              <div class="h-full bg-[#C8A2FF]" style="width:${dmgPct}%"></div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-9">${t('statSpd')}</span>
            <div class="flex-1 h-2 bg-[#0E061A] border border-[#C8A2FF]/40">
              <div class="h-full bg-[#38BDF8]" style="width:${spdPct}%"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    ui.charGrid.appendChild(card);
    renderWeaponIconToCanvas(document.getElementById(`card-weapon-${char.id}`), char.weaponId);
  });

  updateSelectionFooter();
}

function selectCharacter(charId) {
  selectedCharId = charId;
  CHARACTERS.forEach((c) => {
    const el = document.getElementById(`char-card-${c.id}`);
    if (el) el.classList.toggle('selected', c.id === charId);
  });
  updateSelectionFooter();
}

function updateSelectionFooter() {
  const char = getCharacterById(selectedCharId);
  const loc = getCharLocalized(selectedCharId);
  if (ui.selectedPreviewName) ui.selectedPreviewName.textContent = getDisplayCharName(char);
  if (ui.selectedPreviewWeapon) ui.selectedPreviewWeapon.textContent = loc.weaponName.toUpperCase();
}

function showScreen(name) {
  gameState = name;
  screens.title.classList.toggle('hidden', name !== 'TITLE');
  screens.select.classList.toggle('hidden', name !== 'SELECT');
  screens.hud.classList.toggle('hidden', name !== 'PLAYING');
  screens.gameover.classList.toggle('hidden', name !== 'GAMEOVER');
  if (ui.menuTopBar) {
    ui.menuTopBar.classList.toggle('hidden', name === 'PLAYING');
  } else if (ui.btnLangMenu) {
    ui.btnLangMenu.classList.toggle('hidden', name === 'PLAYING');
  }
  if (name === 'PLAYING') {
    focusArenaCanvas();
    requestAnimationFrame(focusArenaCanvas);
  }
}

// =========================================================================
// MATCH SETUP, WEAPONS & SMART OBSTACLE-STEERING AI
// =========================================================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isPositionBlocked(x, y, radius, ignoreIce = false) {
  if (x < 46 || x > WORLD_W - 46 || y < 46 || y > WORLD_H - 46) return true;
  for (const obs of MAP_OBSTACLES) {
    if (ignoreIce && obs.type === 'iceblock') continue;
    if (circleIntersectsRect(x, y, radius, obs)) return true;
  }
  return false;
}

function ensureSafeSpawnPosition(entity) {
  if (!isPositionBlocked(entity.x, entity.y, entity.radius + 4, false)) return;
  for (const sp of SPAWN_POINTS) {
    if (!isPositionBlocked(sp.x, sp.y, entity.radius + 4, false)) {
      entity.x = sp.x;
      entity.y = sp.y;
      return;
    }
  }
}

function createEntity(charDef, x, y, isPlayer = false) {
  const ent = {
    charDef,
    isPlayer,
    isBoss: false,
    weaponMode: 'special',
    punchAnimTimer: 0,
    x,
    y,
    z: 0,
    vz: 0,
    radius: 15,
    hp: charDef.maxHp,
    maxHp: charDef.maxHp,
    aimAngle: 0,
    fireTimer: isPlayer ? 0 : 0.35 + Math.random() * 0.55,
    animTime: Math.random() * 10,
    isMoving: false,
    hitFlashTimer: 0,
    footprintTimer: 0,
    aiTarget: { x, y },
    aiRetargetTimer: 0,
    aiStrafeDir: Math.random() < 0.5 ? 1 : -1,
    aiJumpTimer: 1.8 + Math.random() * 3.0,
    stuckTimer: 0,
    lastProgressX: x,
    lastProgressY: y
  };
  ensureSafeSpawnPosition(ent);
  return ent;
}

function startMatch() {
  clearAllInputs();
  const playerDef = getCharacterById(selectedCharId);
  const shuffledSpawns = shuffleArray(SPAWN_POINTS);

  // Pick a well-connected central/courtyard starting point for smooth immediate action
  const playerSpawn = shuffledSpawns[0];
  player = createEntity(playerDef, playerSpawn.x, playerSpawn.y, true);
  // Start facing straight right (0 rad) — aim always follows last WASD/Arrow movement direction
  player.aimAngle = 0;

  // Spread rivals across the map calmly so they don't all rush the player at once
  const candidateSpawns = shuffledSpawns
    .slice(1)
    .filter((sp) => Math.hypot(sp.x - player.x, sp.y - player.y) >= 280);

  const nearMidSpawns = shuffleArray(
    candidateSpawns.filter((sp) => Math.hypot(sp.x - player.x, sp.y - player.y) <= 640)
  );
  const fartherSpawns = shuffleArray(
    candidateSpawns.filter((sp) => Math.hypot(sp.x - player.x, sp.y - player.y) > 640)
  );
  const balancedRandomSpawns = [...nearMidSpawns.slice(0, 2), ...fartherSpawns, ...nearMidSpawns.slice(2)];

  const remainingChars = shuffleArray(CHARACTERS.filter((c) => c.id !== selectedCharId));
  enemies = remainingChars.map((charDef, idx) => {
    const sp = balancedRandomSpawns[idx % balancedRandomSpawns.length] || SPAWN_POINTS[(idx + 1) % SPAWN_POINTS.length];
    const npc = createEntity(charDef, sp.x, sp.y, false);
    // Aral, Beyza and Duru are easy to eliminate: exactly 2 special-object hits empty their red HP bar
    if (EASY_NPC_IDS.has(charDef.id)) {
      npc.maxHp = Math.max(40, playerDef.damage * 2 - 2);
      npc.hp = npc.maxHp;
    } else {
      npc.maxHp = Math.max(82, playerDef.damage * 3 + 4);
      npc.hp = npc.maxHp;
    }
    npc.fireTimer = 0.9 + idx * 0.45 + Math.random() * 0.6;
    npc.aiPatrolIndex = (idx * 2) % SPAWN_POINTS.length;
    npc.aiTarget = SPAWN_POINTS[npc.aiPatrolIndex];
    npc.aimAngle = Math.atan2(player.y - npc.y, player.x - npc.x);
    return npc;
  });

  boss = null;
  bossSpawned = false;
  bossDefeated = false;
  ui.bossHudBar.classList.add('hidden');
  hideBossAlertBanner();

  projectiles = [];
  purpleCovers = [];
  coverCooldown = 0;
  punchEffects = [];
  particles = [];
  floatingTexts = [];
  footprints = [];
  pickups = [];
  score = 0;
  killsCount = 0;
  ui.killFeed.innerHTML = '';

  resizeCanvas();
  camera.x = Math.max(0, Math.min(Math.max(0, WORLD_W - camera.w), player.x - camera.w / 2));
  camera.y = Math.max(0, Math.min(Math.max(0, WORLD_H - camera.h), player.y - camera.h / 2));

  ui.hudPortrait.src = playerDef.portrait;
  setPlayerWeaponMode('special');
  updateHUD();

  showScreen('PLAYING');
}

function setPlayerWeaponMode(mode) {
  if (!player || !WEAPON_MODES[mode]) return;
  player.weaponMode = mode;
  refreshWeaponHUD();
}

function cyclePlayerWeapon() {
  if (!player) return;
  const idx = WEAPON_ORDER.indexOf(player.weaponMode);
  const next = WEAPON_ORDER[(idx + 1) % WEAPON_ORDER.length];
  setPlayerWeaponMode(next);
}

function getActiveWeaponCooldown(entity) {
  const mode = entity.weaponMode || 'special';
  if (mode === 'special') return entity.charDef.cooldown;
  return WEAPON_MODES[mode].cooldown;
}

function refreshWeaponHUD() {
  if (!player) return;
  ui.hudName.textContent = getDisplayCharName(player.charDef);

  const mode = player.weaponMode || 'special';
  if (mode === 'special') {
    const loc = getCharLocalized(player.charDef.id);
    ui.hudWeaponName.textContent = loc.weaponName.toUpperCase();
    renderWeaponIconToCanvas(hudWeaponCanvas, player.charDef.weaponId);
  } else {
    ui.hudWeaponName.textContent = t(WEAPON_MODES[mode].labelKey).toUpperCase();
    renderWeaponIconToCanvas(hudWeaponCanvas, mode);
  }

  WEAPON_ORDER.forEach((m) => {
    const btn = document.getElementById(`slot-btn-${m}`);
    if (btn) btn.classList.toggle('active', m === mode);
  });
}

function spawnEmreHocaBoss() {
  if (bossSpawned || !player) return;
  bossSpawned = true;

  const bossCandidates = [...SPAWN_POINTS].filter(
    (pt) => Math.hypot(pt.x - player.x, pt.y - player.y) >= 220
  );
  bossCandidates.sort(
    (a, b) =>
      Math.abs(Math.hypot(a.x - player.x, a.y - player.y) - 320) -
      Math.abs(Math.hypot(b.x - player.x, b.y - player.y) - 320)
  );
  const sp = bossCandidates[0] || { x: 880, y: 145 };

  // Toughest enemy in the arena, balanced to be fun and beatable in a 5-minute presentation
  boss = {
    isBoss: true,
    isPlayer: false,
    name: 'EMRE HOCA',
    x: sp.x,
    y: sp.y,
    z: 0,
    vz: 0,
    radius: 24,
    hp: 260,
    maxHp: 260,
    speed: 148,
    aimAngle: Math.atan2(player.y - sp.y, player.x - sp.x),
    fireTimer: 0.9,
    animTime: 0,
    isMoving: false,
    hitFlashTimer: 0,
    nextCoverIdx: 0,
    volleyCount: 0,
    aiStrafeDir: 1,
    aiRetargetTimer: 1.4,
    aiTarget: { x: player.x, y: player.y },
    stuckTimer: 0,
    lastProgressX: sp.x,
    lastProgressY: sp.y
  };

  ui.bossHudBar.classList.remove('hidden');
  showBossAlertBanner();
  spawnBurst(boss.x, boss.y, '#FFCC00', 24, 180);
  if (!prefersReducedMotion) screenShake = 10;
  updateHUD();
}

function checkBossSpawnCondition() {
  if (bossSpawned || gameState !== 'PLAYING') return;
  const aliveEnemies = enemies.filter((e) => e.hp > 0).length;
  if (score >= BOSS_SPAWN_SCORE || aliveEnemies === 0) {
    spawnEmreHocaBoss();
  }
}

function checkVictoryCondition() {
  if (gameState !== 'PLAYING') return;
  const aliveEnemies = enemies.filter((e) => e.hp > 0).length;
  if (aliveEnemies === 0 && !bossSpawned) {
    spawnEmreHocaBoss();
    return;
  }
  if (aliveEnemies === 0 && bossSpawned && bossDefeated) {
    setTimeout(() => finishMatch(true), 650);
  }
}

function triggerJump(entity) {
  if (entity.z === 0) {
    entity.vz = 265;
    spawnBurst(entity.x, entity.y + 10, '#FFFFFF', 7, 65);
  }
}

function placePurpleCover() {
  if (!player || player.hp <= 0 || gameState !== 'PLAYING') return;
  if (coverCooldown > 0) return;

  const angle = player.aimAngle || 0;
  const horizontalAim = Math.abs(Math.cos(angle)) >= Math.abs(Math.sin(angle));
  const w = horizontalAim ? 22 : 64;
  const h = horizontalAim ? 64 : 22;

  const dist = 42;
  const cx = Math.max(54 + w / 2, Math.min(WORLD_W - 54 - w / 2, player.x + Math.cos(angle) * dist));
  const cy = Math.max(54 + h / 2, Math.min(WORLD_H - 54 - h / 2, player.y + Math.sin(angle) * dist));

  // Enforce max active blocks (oldest dissolves cleanly)
  if (purpleCovers.length >= MAX_PURPLE_COVERS) {
    const oldest = purpleCovers.shift();
    if (oldest) {
      spawnBurst(oldest.x + oldest.w / 2, oldest.y + oldest.h / 2, '#C8A2FF', 8, 90);
    }
  }

  purpleCovers.push({
    x: cx - w / 2,
    y: cy - h / 2,
    w,
    h,
    hp: COVER_MAX_HP,
    maxHp: COVER_MAX_HP,
    life: COVER_LIFETIME_SEC,
    hitFlashTimer: 0
  });

  coverCooldown = COVER_COOLDOWN_SEC;
  spawnBurst(cx, cy, '#C084FC', 12, 110);
  playShootSfx('cover');
  updateHUD();
}

function updatePurpleCovers(dt) {
  if (coverCooldown > 0) {
    coverCooldown = Math.max(0, coverCooldown - dt);
  }
  for (let i = purpleCovers.length - 1; i >= 0; i--) {
    const blk = purpleCovers[i];
    blk.life -= dt;
    if (blk.hitFlashTimer > 0) blk.hitFlashTimer = Math.max(0, blk.hitFlashTimer - dt);
    if (blk.life <= 0 || blk.hp <= 0) {
      spawnBurst(blk.x + blk.w / 2, blk.y + blk.h / 2, '#C8A2FF', 10, 105);
      purpleCovers.splice(i, 1);
    }
  }
}

function performPlayerAttack(forcePunch = false) {
  if (!player || player.hp <= 0) return;
  if (player.fireTimer > 0) return;

  const mode = forcePunch ? 'punch' : (player.weaponMode || 'special');

  if (mode === 'punch') {
    performPunchAttack(player);
    return;
  }

  if (mode === 'special') {
    fireSignatureObject(player);
    return;
  }

  const wpn = WEAPON_MODES[mode];
  player.fireTimer = wpn.cooldown;
  // Dead-straight firing strictly along player's movement aimAngle (zero diagonal drift/spread)
  const angle = player.aimAngle;
  const sx = player.x + Math.cos(angle) * 20;
  const sy = player.y + Math.sin(angle) * 20;

  projectiles.push({
    ownerIsPlayer: true,
    ownerId: player.charDef.id,
    ownerName: getDisplayCharName(player.charDef),
    weaponName: mode.toUpperCase(),
    weaponId: mode,
    accent: wpn.accent,
    x: sx,
    y: sy,
    vx: Math.cos(angle) * wpn.projSpeed,
    vy: Math.sin(angle) * wpn.projSpeed,
    angle,
    radius: wpn.projRadius,
    damage: wpn.damage,
    bouncesLeft: 0,
    life: 1.4,
    spinTime: 0
  });

  playShootSfx(mode);
  spawnBurst(sx, sy, wpn.accent, 4, 75);
}

function performPunchAttack(attacker) {
  const wpn = WEAPON_MODES.punch;
  attacker.fireTimer = wpn.cooldown;
  attacker.punchAnimTimer = 0.18;
  if (attacker.isPlayer) playShootSfx('punch');

  const dirX = Math.cos(attacker.aimAngle);
  const dirY = Math.sin(attacker.aimAngle);

  punchEffects.push({
    x: attacker.x + dirX * 26,
    y: attacker.y + dirY * 22 - 4,
    angle: attacker.aimAngle,
    life: 0.2,
    maxLife: 0.2
  });

  const targets = [...enemies.filter((e) => e.hp > 0)];
  if (boss && boss.hp > 0) targets.push(boss);

  let landedHit = false;
  for (const tgt of targets) {
    const dx = tgt.x - attacker.x;
    const dy = tgt.y - attacker.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= wpn.range + tgt.radius) {
      const dot = dist < 26 ? 1 : (dx / dist) * dirX + (dy / dist) * dirY;
      if (dot >= 0.1) {
        landedHit = true;
        const pushDist = tgt.isBoss ? 18 : 34;
        moveEntityWithCollisions(tgt, dirX * pushDist, dirY * pushDist);
        applyPlayerDamageToTarget(tgt, wpn.damage, t('slotPunch').toUpperCase(), '#FACC15');
      }
    }
  }

  if (landedHit && !prefersReducedMotion) {
    screenShake = 7;
  }
}

function fireSignatureObject(shooter) {
  if (shooter.fireTimer > 0) return;

  const def = shooter.charDef;
  const loc = getCharLocalized(def.id);
  shooter.fireTimer = shooter.isPlayer
    ? def.cooldown
    : (def.cooldown * 3.4 + 0.55 + Math.random() * 0.65);

  const angle = shooter.aimAngle;
  const sx = shooter.x + Math.cos(angle) * 20;
  const sy = shooter.y + Math.sin(angle) * 20;
  const projSpd = shooter.isPlayer ? def.projSpeed : Math.round(def.projSpeed * 0.78);

  projectiles.push({
    ownerIsPlayer: shooter.isPlayer,
    ownerId: def.id,
    ownerName: getDisplayCharName(def),
    weaponName: loc.weaponName,
    weaponId: def.weaponId,
    accent: def.accent,
    x: sx,
    y: sy,
    vx: Math.cos(angle) * projSpd,
    vy: Math.sin(angle) * projSpd,
    angle,
    radius: def.projRadius,
    damage: shooter.isPlayer ? def.damage : Math.round(def.damage * 0.42),
    bouncesLeft: def.bounces || 0,
    life: 1.8,
    spinTime: 0
  });

  if (shooter.isPlayer) playShootSfx('special');
  spawnBurst(sx, sy, def.accent, 5, 85);
}

function fireBossAICover() {
  if (!boss || boss.hp <= 0 || boss.fireTimer > 0) return;

  boss.volleyCount += 1;
  const isTripleSpread = boss.volleyCount % 3 === 0;
  boss.fireTimer = isTripleSpread ? 1.85 : 1.25;

  if (isTripleSpread) {
    const spreadAngles = [-0.26, 0, 0.26];
    spreadAngles.forEach((offset, idx) => {
      const cover = BOSS_AI_COVERS[idx % BOSS_AI_COVERS.length];
      spawnSingleBossCover(cover, boss.aimAngle + offset, 345);
    });
    boss.nextCoverIdx = (boss.nextCoverIdx + 1) % BOSS_AI_COVERS.length;
  } else {
    const cover = BOSS_AI_COVERS[boss.nextCoverIdx % BOSS_AI_COVERS.length];
    spawnSingleBossCover(cover, boss.aimAngle, 365);
    boss.nextCoverIdx = (boss.nextCoverIdx + 1) % BOSS_AI_COVERS.length;
  }
}

function spawnSingleBossCover(cover, angle, speed) {
  const sx = boss.x + Math.cos(angle) * 28;
  const sy = boss.y + Math.sin(angle) * 24 - 6;

  projectiles.push({
    ownerIsPlayer: false,
    ownerId: 'emrehoca',
    isBossProj: true,
    ownerName: 'EMRE HOCA',
    weaponName: cover.label,
    weaponId: cover.id,
    accent: cover.borderColor,
    x: sx,
    y: sy,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    angle,
    radius: 13,
    damage: 14,
    bouncesLeft: 0,
    life: 2.3,
    spinTime: 0
  });

  spawnBurst(sx, sy, cover.borderColor, 6, 95);
}

function applyPlayerDamageToTarget(target, dmg, weaponLabel, burstColor) {
  target.hp = Math.max(0, target.hp - dmg);
  target.hitFlashTimer = 0.12;
  score += 15;
  if (!prefersReducedMotion) screenShake = Math.max(screenShake, 4);

  spawnBurst(target.x, target.y, burstColor, 10, 140);
  addFloatingText(target.x, target.y - (target.isBoss ? 52 : 30), `-${dmg}`, '#FFCC00');

  if (target.hp <= 0) {
    if (target.isBoss) {
      bossDefeated = true;
      score += 500;
      if (!prefersReducedMotion) screenShake = 12;
      spawnBurst(target.x, target.y, '#FFCC00', 28, 210);
      spawnBurst(target.x, target.y, '#39FF14', 18, 170);
      addFloatingText(target.x, target.y - 60, t('bossDownPopup'), '#39FF14');
      pushKillFeed(getDisplayCharName(player.charDef), weaponLabel, 'EMRE HOCA', true);
      pickups.push({ x: target.x, y: target.y, pulse: 0 });
    } else {
      killsCount += 1;
      score += 100;
      if (!prefersReducedMotion) screenShake = 8;
      spawnBurst(target.x, target.y, target.charDef.accent, 20, 180);
      addFloatingText(target.x, target.y - 42, `+100 ${t('scorePopup')}`, '#39FF14');
      pushKillFeed(getDisplayCharName(player.charDef), weaponLabel, getDisplayCharName(target.charDef), true);
      pickups.push({ x: target.x, y: target.y, pulse: 0 });
    }
  }

  checkBossSpawnCondition();
  updateHUD();
  checkVictoryCondition();
}

function spawnBurst(x, y, color, count = 10, maxSpeed = 130) {
  const actualCount = prefersReducedMotion ? Math.max(2, Math.floor(count * 0.35)) : count;
  const speedCap = prefersReducedMotion ? maxSpeed * 0.45 : maxSpeed;
  for (let i = 0; i < actualCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const spd = 20 + Math.random() * speedCap;
    particles.push({
      x,
      y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      size: 3 + Math.floor(Math.random() * 4),
      color,
      life: 0.24 + Math.random() * 0.28,
      maxLife: 0.52
    });
  }
}

function addFloatingText(x, y, text, color = '#39FF14') {
  floatingTexts.push({
    x,
    y,
    text,
    color,
    life: 0.85,
    maxLife: 0.85
  });
}

function pushKillFeed(killerName, weaponName, victimName, isPlayerKill) {
  const item = document.createElement('div');
  item.className = `px-2 py-1 text-[8px] border-2 bg-[#140A24]/92 flex items-center gap-1.5 ${
    isPlayerKill ? 'border-[#39FF14] text-[#39FF14]' : 'border-[#FF3355] text-[#FFD1DC]'
  }`;
  item.innerHTML = `<span>${killerName}</span><span class="text-[#C8A2FF]">[${weaponName}]</span><span>-&gt; ${victimName}</span>`;
  ui.killFeed.prepend(item);

  setTimeout(() => {
    if (item.parentNode) item.remove();
  }, 4200);
}

// =========================================================================
// PLAYER MOVEMENT (ALL KEYBOARD LAYOUTS + ARROWS + TOUCH) & OBSTACLE STEERING
// =========================================================================
function isMoveUpActive() {
  return touchDirs.up || activeCodes.has('KeyW') || activeCodes.has('ArrowUp') || activeKeys.has('w') || activeKeys.has('arrowup');
}
function isMoveDownActive() {
  return touchDirs.down || activeCodes.has('KeyS') || activeCodes.has('ArrowDown') || activeKeys.has('s') || activeKeys.has('arrowdown');
}
function isMoveLeftActive() {
  return touchDirs.left || activeCodes.has('KeyA') || activeCodes.has('ArrowLeft') || activeKeys.has('a') || activeKeys.has('arrowleft');
}
function isMoveRightActive() {
  return touchDirs.right || activeCodes.has('KeyD') || activeCodes.has('ArrowRight') || activeKeys.has('d') || activeKeys.has('arrowright');
}
function isAttackKeyActive() {
  return activeCodes.has('KeyF') || activeCodes.has('Enter') || activeKeys.has('f') || activeKeys.has('enter');
}

function findNearestThreatForAutoAim() {
  if (!player) return null;
  let best = null;
  let bestDist = Infinity;
  if (boss && boss.hp > 0) {
    const d = Math.hypot(boss.x - player.x, boss.y - player.y);
    if (d < bestDist) {
      bestDist = d;
      best = boss;
    }
  }
  for (const e of enemies) {
    if (e.hp <= 0) continue;
    const d = Math.hypot(e.x - player.x, e.y - player.y);
    if (d < bestDist) {
      bestDist = d;
      best = e;
    }
  }
  return best;
}

function updatePlayer(dt) {
  if (!player || player.hp <= 0) return;

  let mx = 0;
  let my = 0;
  if (isMoveUpActive()) my -= 1;
  if (isMoveDownActive()) my += 1;
  if (isMoveLeftActive()) mx -= 1;
  if (isMoveRightActive()) mx += 1;

  if (mx !== 0 && my !== 0) {
    const inv = 1 / Math.SQRT2;
    mx *= inv;
    my *= inv;
  }

  player.isMoving = mx !== 0 || my !== 0;
  if (player.isMoving) {
    // Always aim strictly along movement direction (straight up/down/left/right or exact diagonal)
    player.aimAngle = Math.atan2(my, mx);
    player.animTime += dt;
    moveEntityWithCollisions(player, mx * player.charDef.speed * dt, my * player.charDef.speed * dt);

    player.footprintTimer -= dt;
    if (player.z === 0 && player.footprintTimer <= 0) {
      footprints.push({ x: player.x, y: player.y + 14, life: 5.0 });
      if (footprints.length > 85) footprints.shift();
      player.footprintTimer = 0.16;
    }
  }

  updateJumpPhysics(player, dt);

  if (player.fireTimer > 0) player.fireTimer = Math.max(0, player.fireTimer - dt);
  if (player.hitFlashTimer > 0) player.hitFlashTimer = Math.max(0, player.hitFlashTimer - dt);
  if (player.punchAnimTimer > 0) player.punchAnimTimer = Math.max(0, player.punchAnimTimer - dt);

  if (mouse.down || isAttackKeyActive()) {
    performPlayerAttack(false);
  }

  for (let i = pickups.length - 1; i >= 0; i--) {
    const pk = pickups[i];
    if (Math.hypot(player.x - pk.x, player.y - pk.y) < player.radius + 16) {
      if (player.hp < player.maxHp) {
        const heal = Math.min(25, player.maxHp - player.hp);
        player.hp += heal;
        addFloatingText(player.x, player.y - 28, `+${heal} ${t('pickupHeal')}`, '#39FF14');
        spawnBurst(pk.x, pk.y, '#39FF14', 10, 100);
        pickups.splice(i, 1);
      }
    }
  }
}

function updateJumpPhysics(entity, dt) {
  if (entity.z > 0 || entity.vz > 0) {
    entity.z += entity.vz * dt;
    entity.vz -= 780 * dt;
    if (entity.z <= 0) {
      entity.z = 0;
      entity.vz = 0;
      spawnBurst(entity.x, entity.y + 12, '#E2E8F0', 5, 50);
    }
  }
}

/**
 * Multi-ray obstacle-steering movement for NPCs & Boss:
 * Prevents NPCs from getting stuck against house roofs, crates, or corridor L-walls!
 */
function steerEntityAroundObstacles(entity, desiredX, desiredY, speed, dt) {
  const mag = Math.hypot(desiredX, desiredY);
  if (mag < 0.04) {
    entity.isMoving = false;
    return;
  }

  const baseAngle = Math.atan2(desiredY, desiredX);
  const sDir = entity.aiStrafeDir || 1;
  const candidateOffsets = [
    0,
    0.45 * sDir,
    -0.45 * sDir,
    0.92 * sDir,
    -0.92 * sDir,
    1.4 * sDir,
    -1.4 * sDir,
    2.1 * sDir
  ];

  let chosenAngle = baseAngle;
  const lookAhead = entity.radius + 20;
  const ignoreIce = entity.z > 14;

  for (const offset of candidateOffsets) {
    const testAngle = baseAngle + offset;
    const probeX = entity.x + Math.cos(testAngle) * lookAhead;
    const probeY = entity.y + Math.sin(testAngle) * lookAhead;
    if (!isPositionBlocked(probeX, probeY, entity.radius * 0.85, ignoreIce)) {
      chosenAngle = testAngle;
      break;
    }
  }

  entity.isMoving = true;
  entity.animTime += dt;
  moveEntityWithCollisions(
    entity,
    Math.cos(chosenAngle) * speed * dt,
    Math.sin(chosenAngle) * speed * dt
  );

  // Periodic stuck detector: if barely displaced over 0.45s, hop & re-route through open lane
  entity.stuckTimer = (entity.stuckTimer || 0) + dt;
  if (entity.stuckTimer >= 0.45) {
    const movedDist = Math.hypot(entity.x - entity.lastProgressX, entity.y - entity.lastProgressY);
    if (movedDist < 16) {
      entity.aiStrafeDir *= -1;
      if (!entity.isBoss && entity.z === 0) triggerJump(entity);
      // Pick a clear nearby spawn waypoint with line of sight
      const openWaypoints = SPAWN_POINTS.filter((pt) => hasLineOfSight(entity.x, entity.y, pt.x, pt.y));
      const pool = openWaypoints.length > 0 ? openWaypoints : SPAWN_POINTS;
      entity.aiTarget = pool[Math.floor(Math.random() * pool.length)];
    }
    entity.lastProgressX = entity.x;
    entity.lastProgressY = entity.y;
    entity.stuckTimer = 0;
  }
}

function updateEnemies(dt) {
  if (!player) return;

  // Staggered engagement: at most 2 alive NPCs actively engage/approach the player at a time
  const aliveList = enemies.filter((e) => e.hp > 0);
  const sortedByDist = [...aliveList].sort(
    (a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y)
  );
  const activeEngagers = new Set(sortedByDist.slice(0, 2));

  for (const enemy of aliveList) {
    if (enemy.fireTimer > 0) enemy.fireTimer = Math.max(0, enemy.fireTimer - dt);
    if (enemy.hitFlashTimer > 0) enemy.hitFlashTimer = Math.max(0, enemy.hitFlashTimer - dt);
    updateJumpPhysics(enemy, dt);

    const dxToPlayer = player.x - enemy.x;
    const dyToPlayer = player.y - enemy.y;
    const distToPlayer = Math.hypot(dxToPlayer, dyToPlayer);
    const isActiveEngager = activeEngagers.has(enemy);
    const seesPlayer = player.hp > 0 && distToPlayer < 560 && hasLineOfSight(enemy.x, enemy.y, player.x, player.y);

    let moveX = 0;
    let moveY = 0;

    if (isActiveEngager && seesPlayer) {
      enemy.aimAngle = Math.atan2(dyToPlayer, dxToPlayer);

      enemy.aiRetargetTimer -= dt;
      if (enemy.aiRetargetTimer <= 0) {
        enemy.aiStrafeDir = Math.random() < 0.5 ? 1 : -1;
        enemy.aiRetargetTimer = 1.25 + Math.random() * 1.1;
      }

      const normX = dxToPlayer / (distToPlayer || 1);
      const normY = dyToPlayer / (distToPlayer || 1);
      const strafeX = -normY * enemy.aiStrafeDir;
      const strafeY = normX * enemy.aiStrafeDir;

      if (distToPlayer > 320) {
        moveX = normX * 0.65 + strafeX * 0.45;
        moveY = normY * 0.65 + strafeY * 0.45;
      } else if (distToPlayer < 210) {
        moveX = -normX * 0.55 + strafeX * 0.72;
        moveY = -normY * 0.55 + strafeY * 0.72;
      } else {
        moveX = strafeX;
        moveY = strafeY;
      }

      if (distToPlayer < 480) {
        const savedAim = enemy.aimAngle;
        enemy.aimAngle += (Math.random() - 0.5) * 0.16;
        fireSignatureObject(enemy);
        enemy.aimAngle = savedAim;
      }
    } else if (isActiveEngager) {
      // Calmly approach a medium-range waypoint near the player
      enemy.aiRetargetTimer -= dt;
      const distToTarget = Math.hypot(enemy.aiTarget.x - enemy.x, enemy.aiTarget.y - enemy.y);

      if (enemy.aiRetargetTimer <= 0 || distToTarget < 46) {
        const visibleToEnemy = SPAWN_POINTS.filter((pt) => hasLineOfSight(enemy.x, enemy.y, pt.x, pt.y));
        const pool = visibleToEnemy.length > 0 ? visibleToEnemy : SPAWN_POINTS;
        const sorted = [...pool].sort(
          (a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y)
        );
        enemy.aiTarget = sorted[Math.floor(Math.random() * Math.min(3, sorted.length))];
        enemy.aiRetargetTimer = 2.0 + Math.random() * 1.3;
      }

      const tx = enemy.aiTarget.x - enemy.x;
      const ty = enemy.aiTarget.y - enemy.y;
      const td = Math.hypot(tx, ty) || 1;
      moveX = tx / td;
      moveY = ty / td;
      enemy.aimAngle = Math.atan2(moveY, moveX);
    } else {
      // Non-active NPCs stay spread out & patrol calmly around distant sectors
      enemy.aiRetargetTimer -= dt;
      const distToTarget = Math.hypot(enemy.aiTarget.x - enemy.x, enemy.aiTarget.y - enemy.y);

      if (enemy.aiRetargetTimer <= 0 || distToTarget < 48) {
        const farPoints = SPAWN_POINTS.filter((pt) => Math.hypot(pt.x - player.x, pt.y - player.y) > 360);
        const pool = farPoints.length > 0 ? farPoints : SPAWN_POINTS;
        enemy.aiTarget = pool[Math.floor(Math.random() * pool.length)];
        enemy.aiRetargetTimer = 2.6 + Math.random() * 1.8;
      }

      const tx = enemy.aiTarget.x - enemy.x;
      const ty = enemy.aiTarget.y - enemy.y;
      const td = Math.hypot(tx, ty) || 1;
      moveX = tx / td;
      moveY = ty / td;

      if (seesPlayer && distToPlayer < 240) {
        // Defensive shot only if the player walks right up to a patrolling NPC
        enemy.aimAngle = Math.atan2(dyToPlayer, dxToPlayer);
        fireSignatureObject(enemy);
      } else {
        enemy.aimAngle = Math.atan2(moveY, moveX);
      }
    }

    enemy.aiJumpTimer -= dt;
    if (enemy.aiJumpTimer <= 0) {
      if (isActiveEngager && seesPlayer && Math.random() < 0.3) triggerJump(enemy);
      enemy.aiJumpTimer = 3.2 + Math.random() * 3.5;
    }

    const paceFactor = isActiveEngager ? 0.64 : 0.48;
    steerEntityAroundObstacles(enemy, moveX, moveY, enemy.charDef.speed * paceFactor, dt);
  }
}

function updateBoss(dt) {
  if (bossAlertTimer > 0) {
    bossAlertTimer -= dt;
    if (bossAlertTimer <= 0) {
      ui.bossAlertBanner.classList.add('hidden');
    }
  }

  if (!boss || boss.hp <= 0 || !player) return;

  if (boss.fireTimer > 0) boss.fireTimer = Math.max(0, boss.fireTimer - dt);
  if (boss.hitFlashTimer > 0) boss.hitFlashTimer = Math.max(0, boss.hitFlashTimer - dt);

  const dx = player.x - boss.x;
  const dy = player.y - boss.y;
  const dist = Math.hypot(dx, dy) || 1;
  const seesPlayer = dist < 820 && hasLineOfSight(boss.x, boss.y, player.x, player.y);

  boss.aimAngle = Math.atan2(dy, dx);

  boss.aiRetargetTimer -= dt;
  if (boss.aiRetargetTimer <= 0) {
    boss.aiStrafeDir *= -1;
    const sorted = [...SPAWN_POINTS].sort(
      (a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y)
    );
    boss.aiTarget = sorted[0];
    boss.aiRetargetTimer = 1.2 + Math.random() * 0.8;
  }

  let mx = 0;
  let my = 0;
  if (seesPlayer) {
    const nx = dx / dist;
    const ny = dy / dist;
    const sx = -ny * boss.aiStrafeDir;
    const sy = nx * boss.aiStrafeDir;

    if (dist > 320) {
      mx = nx * 0.75 + sx * 0.45;
      my = ny * 0.75 + sy * 0.45;
    } else if (dist < 190) {
      mx = -nx * 0.45 + sx * 0.75;
      my = -ny * 0.45 + sy * 0.75;
    } else {
      mx = sx;
      my = sy;
    }

    if (dist < 680) {
      fireBossAICover();
    }
  } else {
    const tx = boss.aiTarget.x - boss.x;
    const ty = boss.aiTarget.y - boss.y;
    const td = Math.hypot(tx, ty) || 1;
    mx = tx / td;
    my = ty / td;
  }

  steerEntityAroundObstacles(boss, mx, my, boss.speed, dt);
}

function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.life -= dt;
    if (!prefersReducedMotion) p.spinTime += dt;
    if (p.life <= 0) {
      projectiles.splice(i, 1);
      continue;
    }

    const nextX = p.x + p.vx * dt;
    const nextY = p.y + p.vy * dt;

    if (!prefersReducedMotion && Math.random() < 0.42) {
      particles.push({
        x: p.x,
        y: p.y,
        vx: (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.5) * 18,
        size: 3,
        color: p.accent,
        life: 0.15,
        maxLife: 0.15
      });
    }

    let hitWall = false;
    for (const obs of MAP_OBSTACLES) {
      if (obs.type === 'iceblock') continue;
      if (circleIntersectsRect(nextX, nextY, p.radius * 0.75, obs)) {
        if (p.bouncesLeft > 0) {
          const hitX = circleIntersectsRect(nextX, p.y, p.radius * 0.75, obs);
          const hitY = circleIntersectsRect(p.x, nextY, p.radius * 0.75, obs);
          if (hitX) p.vx *= -1;
          if (hitY) p.vy *= -1;
          if (!hitX && !hitY) {
            p.vx *= -1;
            p.vy *= -1;
          }
          p.angle = Math.atan2(p.vy, p.vx);
          p.bouncesLeft -= 1;
          spawnBurst(p.x, p.y, p.accent, 5, 80);
        } else {
          hitWall = true;
        }
        break;
      }
    }

    if (hitWall) {
      spawnBurst(p.x, p.y, '#FFFFFF', 6, 85);
      spawnBurst(p.x, p.y, p.accent, 5, 95);
      projectiles.splice(i, 1);
      continue;
    }

    // Purple Cover Blocks (Mor Siper) stop enemy & boss projectiles!
    if (!p.ownerIsPlayer && purpleCovers.length > 0) {
      let blockedByCover = false;
      for (const blk of purpleCovers) {
        if (circleIntersectsRect(nextX, nextY, p.radius * 0.85, blk)) {
          blk.hp = Math.max(0, blk.hp - 1);
          blk.hitFlashTimer = 0.14;
          spawnBurst(nextX, nextY, '#C8A2FF', 9, 110);
          spawnBurst(nextX, nextY, p.accent, 5, 95);
          blockedByCover = true;
          break;
        }
      }
      if (blockedByCover) {
        projectiles.splice(i, 1);
        continue;
      }
    }

    p.x = nextX;
    p.y = nextY;

    if (p.ownerIsPlayer) {
      let hitTarget = null;

      if (boss && boss.hp > 0 && Math.hypot(p.x - boss.x, p.y - boss.y) < p.radius + boss.radius) {
        hitTarget = boss;
      }

      if (!hitTarget) {
        for (const enemy of enemies) {
          if (enemy.hp <= 0 || enemy.z > 28) continue;
          if (Math.hypot(p.x - enemy.x, p.y - enemy.y) < p.radius + enemy.radius) {
            hitTarget = enemy;
            break;
          }
        }
      }

      if (hitTarget) {
        applyPlayerDamageToTarget(hitTarget, p.damage, p.weaponName, p.accent);
        projectiles.splice(i, 1);
        continue;
      }
    } else {
      // Check hit on Player
      if (player && player.hp > 0 && player.z <= 24 && Math.hypot(p.x - player.x, p.y - player.y) < p.radius + player.radius - 1) {
        player.hp = Math.max(0, player.hp - p.damage);
        player.hitFlashTimer = 0.14;
        if (!prefersReducedMotion) screenShake = 7;

        spawnBurst(p.x, p.y, p.isBossProj ? p.accent : '#FF3355', 11, 135);
        addFloatingText(player.x, player.y - 32, `-${p.damage}`, '#FF3355');
        triggerDamageFlash();
        projectiles.splice(i, 1);
        updateHUD();

        if (player.hp <= 0) {
          pushKillFeed(p.ownerName, p.weaponName, getDisplayCharName(player.charDef), false);
          spawnBurst(player.x, player.y, '#FF3355', 22, 185);
          setTimeout(() => finishMatch(false), 600);
        }
        continue;
      }

      // Friendly skirmish hits between rival NPCs (non-lethal chip damage above 25 HP so player claims all eliminations)
      if (!p.isBossProj) {
        let hitOtherNpc = false;
        for (const enemy of enemies) {
          if (enemy.hp <= 0 || enemy.charDef.id === p.ownerId) continue;
          if (Math.hypot(p.x - enemy.x, p.y - enemy.y) < p.radius + enemy.radius - 2) {
            enemy.hp = Math.max(25, enemy.hp - 5);
            enemy.hitFlashTimer = 0.1;
            spawnBurst(p.x, p.y, p.accent, 6, 95);
            hitOtherNpc = true;
            break;
          }
        }
        if (hitOtherNpc) {
          projectiles.splice(i, 1);
          continue;
        }
      }
    }
  }
}

function triggerDamageFlash() {
  if (prefersReducedMotion) return;
  ui.damageFlash.style.opacity = '0.45';
  setTimeout(() => {
    ui.damageFlash.style.opacity = '0';
  }, 130);
}

function updateEffects(dt) {
  for (let i = punchEffects.length - 1; i >= 0; i--) {
    punchEffects[i].life -= dt;
    if (punchEffects[i].life <= 0) punchEffects.splice(i, 1);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.life -= dt;
    if (pt.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vx *= 0.92;
    pt.vy *= 0.92;
  }

  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.life -= dt;
    ft.y -= 32 * dt;
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }

  for (let i = footprints.length - 1; i >= 0; i--) {
    footprints[i].life -= dt;
    if (footprints[i].life <= 0) footprints.splice(i, 1);
  }

  for (const pk of pickups) {
    pk.pulse += dt * (prefersReducedMotion ? 1.5 : 5);
  }

  for (const sf of snowflakes) {
    sf.y += sf.speedY * dt;
    const wave = prefersReducedMotion ? 0 : Math.sin(totalTime * 1.8 + sf.phase) * 14;
    sf.x += (sf.driftX + wave) * dt;
    if (sf.y > canvas.height + 6) {
      sf.y = -6;
      sf.x = Math.random() * canvas.width;
    }
    if (sf.x < -6) sf.x = canvas.width + 6;
    if (sf.x > canvas.width + 6) sf.x = -6;
  }

  if (screenShake > 0) {
    screenShake = prefersReducedMotion ? 0 : Math.max(0, screenShake - 28 * dt);
  }
}

function updateCamera(dt) {
  const maxCamX = Math.max(0, WORLD_W - camera.w);
  const maxCamY = Math.max(0, WORLD_H - camera.h);
  if (gameState === 'PLAYING' && player) {
    const targetX = Math.max(0, Math.min(maxCamX, player.x - camera.w / 2));
    const targetY = Math.max(0, Math.min(maxCamY, player.y - camera.h / 2));
    camera.x += (targetX - camera.x) * Math.min(1, dt * 10);
    camera.y += (targetY - camera.y) * Math.min(1, dt * 10);
  } else {
    const panRate = prefersReducedMotion ? 0.02 : 0.14;
    camera.x = maxCamX * (0.5 + 0.35 * Math.sin(totalTime * panRate));
    camera.y = maxCamY * (0.5 + 0.32 * Math.cos(totalTime * panRate * 0.8));
    camera.x = Math.max(0, Math.min(maxCamX, camera.x));
    camera.y = Math.max(0, Math.min(maxCamY, camera.y));
  }
}

function updateHUD() {
  if (!player) return;
  const hpPct = Math.max(0, Math.round((player.hp / player.maxHp) * 100));
  ui.hudHpBar.style.width = `${hpPct}%`;
  ui.hudHpBar.style.backgroundColor = hpPct > 35 ? '#39FF14' : '#FF3355';
  ui.hudHpText.textContent = `${player.hp}/${player.maxHp}`;
  ui.hudScore.textContent = String(score).padStart(4, '0');

  const aliveEnemies = enemies.filter((e) => e.hp > 0).length;
  ui.hudEnemiesLeft.textContent = `${aliveEnemies} / 5`;

  if (ui.btnSummonBoss) {
    if (!bossSpawned) {
      ui.btnSummonBoss.textContent = t('hudBossWait');
      ui.btnSummonBoss.disabled = false;
      ui.btnSummonBoss.className = 'pointer-events-auto px-1.5 py-0.5 bg-[#271447] border border-[#FFCC00] text-[7px] sm:text-[8px] text-[#FFCC00] hover:bg-[#FFCC00] hover:text-[#140A24] cursor-pointer';
    } else if (!bossDefeated) {
      ui.btnSummonBoss.textContent = t('hudBossActive');
      ui.btnSummonBoss.disabled = true;
      ui.btnSummonBoss.className = 'px-1.5 py-0.5 bg-[#3B1728] border border-[#FFCC00] text-[7px] sm:text-[8px] text-[#FFCC00]';
    } else {
      ui.btnSummonBoss.textContent = t('hudBossDown');
      ui.btnSummonBoss.disabled = true;
      ui.btnSummonBoss.className = 'px-1.5 py-0.5 bg-[#193520] border border-[#39FF14] text-[7px] sm:text-[8px] text-[#39FF14]';
    }
  }

  if (ui.hudCoverLabel && ui.hudCoverCount) {
    ui.hudCoverCount.textContent = `${purpleCovers.length}/${MAX_PURPLE_COVERS}`;
    if (coverCooldown > 0) {
      ui.hudCoverLabel.textContent = `${t('coverCooldown')} (${coverCooldown.toFixed(1)}s)`;
      if (ui.btnPlaceCover) ui.btnPlaceCover.style.opacity = '0.6';
    } else {
      ui.hudCoverLabel.textContent = t('coverReady');
      if (ui.btnPlaceCover) ui.btnPlaceCover.style.opacity = '1';
    }
  }

  if (bossSpawned && boss) {
    if (boss.hp > 0) {
      const bossPct = Math.max(0, Math.round((boss.hp / boss.maxHp) * 100));
      ui.bossHpFill.style.width = `${bossPct}%`;
      ui.bossHpText.textContent = `${boss.hp}/${boss.maxHp}`;
    } else {
      ui.bossHpFill.style.width = '0%';
      ui.bossHpText.textContent = `0/${boss.maxHp}`;
    }
  }
}

function populateGameOverTexts(victory) {
  const pName = player ? getDisplayCharName(player.charDef) : '';
  if (victory) {
    ui.endBadge.textContent = t('endVictoryBadge');
    ui.endBadge.className = 'inline-block px-3 py-1 text-[9px] sm:text-[10px] border-2 border-[#39FF14] text-[#39FF14] bg-[#140A24]';
    ui.endTitle.textContent = t('endVictoryTitle');
    ui.endTitle.style.color = '#39FF14';
    ui.endSubtitle.textContent = t('endVictorySub').replace('{name}', pName);
  } else {
    ui.endBadge.textContent = t('endDefeatBadge');
    ui.endBadge.className = 'inline-block px-3 py-1 text-[9px] sm:text-[10px] border-2 border-[#FF3355] text-[#FF3355] bg-[#140A24]';
    ui.endTitle.textContent = t('endDefeatTitle');
    ui.endTitle.style.color = '#FF3355';
    ui.endSubtitle.textContent = t('endDefeatSub');
  }

  ui.endScore.textContent = String(score).padStart(4, '0');
  ui.endKills.textContent = `${killsCount} / 5`;
  if (bossDefeated) {
    ui.endBossResult.textContent = t('endBossDefeated');
    ui.endBossResult.className = 'text-xs sm:text-sm text-[#39FF14]';
  } else if (bossSpawned) {
    ui.endBossResult.textContent = t('endBossSurvived');
    ui.endBossResult.className = 'text-xs sm:text-sm text-[#FFCC00]';
  } else {
    ui.endBossResult.textContent = t('endBossPending');
    ui.endBossResult.className = 'text-xs sm:text-sm text-[#C8A2FF]';
  }
}

function finishMatch(victory) {
  hideBossAlertBanner();
  if (gameState !== 'PLAYING') return;
  clearAllInputs();
  lastMatchVictory = victory;
  populateGameOverTexts(victory);
  showScreen('GAMEOVER');
}

// =========================================================================
// WORLD RENDERING & SAFE 60 FPS GAME LOOP
// =========================================================================
function drawPlayerAimIndicator(ctx, ent) {
  const angle = ent.aimAngle || 0;
  const dist = 28;
  const ax = Math.round(ent.x + Math.cos(angle) * dist);
  const ay = Math.round(ent.y - ent.z + Math.sin(angle) * dist);

  ctx.save();
  ctx.translate(ax, ay);
  ctx.rotate(angle);
  // Crisp neon-green directional arrow showing exact straight firing direction
  ctx.fillStyle = '#140A24';
  ctx.beginPath();
  ctx.moveTo(8, 0);
  ctx.lineTo(-4, -6);
  ctx.lineTo(-4, 6);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#39FF14';
  ctx.beginPath();
  ctx.moveTo(6, 0);
  ctx.lineTo(-3, -4);
  ctx.lineTo(-3, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function renderWorld() {
  ctx.fillStyle = '#140A24';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  const shakeX = (!prefersReducedMotion && screenShake > 0) ? (Math.random() - 0.5) * screenShake : 0;
  const shakeY = (!prefersReducedMotion && screenShake > 0) ? (Math.random() - 0.5) * screenShake : 0;
  ctx.translate(-Math.round(camera.x - shakeX), -Math.round(camera.y - shakeY));

  drawSnowMap(ctx, camera, prefersReducedMotion ? 0 : totalTime);

  for (const fp of footprints) {
    const alpha = Math.min(0.32, fp.life * 0.08);
    ctx.fillStyle = `rgba(128, 154, 190, ${alpha})`;
    ctx.fillRect(Math.round(fp.x - 5), Math.round(fp.y - 2), 4, 3);
    ctx.fillRect(Math.round(fp.x + 2), Math.round(fp.y), 4, 3);
  }

  // Render player-placed Purple Cover Blocks (Mor Siper)
  for (const blk of purpleCovers) {
    drawPurpleCoverBlock(ctx, blk, prefersReducedMotion);
  }

  for (const pk of pickups) {
    const bob = prefersReducedMotion ? 0 : Math.sin(pk.pulse) * 3;
    const px = Math.round(pk.x);
    const py = Math.round(pk.y + bob);
    ctx.fillStyle = 'rgba(57, 255, 20, 0.28)';
    ctx.fillRect(px - 12, py - 12, 24, 24);
    ctx.fillStyle = '#140A24';
    ctx.fillRect(px - 9, py - 9, 18, 18);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(px - 7, py - 7, 14, 14);
    ctx.fillStyle = '#39FF14';
    ctx.fillRect(px - 2, py - 5, 4, 10);
    ctx.fillRect(px - 5, py - 2, 10, 4);
  }

  if (gameState === 'PLAYING' || gameState === 'GAMEOVER') {
    // 1) Draw eliminated NPCs & defeated Boss first (faded in place with ELENDİ / ELIMINATED caption)
    const eliminatedQueue = [];
    for (const e of enemies) {
      if (e.hp <= 0) eliminatedQueue.push(e);
    }
    if (boss && boss.hp <= 0) eliminatedQueue.push(boss);
    eliminatedQueue.sort((a, b) => a.y - b.y);
    for (const deadEnt of eliminatedQueue) {
      drawCharacterSprite(ctx, deadEnt, prefersReducedMotion);
    }

    // 2) Draw active living characters
    const renderQueue = [];
    if (player && player.hp > 0) renderQueue.push(player);
    for (const e of enemies) {
      if (e.hp > 0) renderQueue.push(e);
    }
    if (boss && boss.hp > 0) renderQueue.push(boss);
    renderQueue.sort((a, b) => a.y - b.y);

    for (const ent of renderQueue) {
      drawCharacterSprite(ctx, ent, prefersReducedMotion);
    }

    // Directional aim chevron ahead of player
    if (gameState === 'PLAYING' && player && player.hp > 0) {
      drawPlayerAimIndicator(ctx, player);
    }

    for (const pf of punchEffects) {
      const ratio = pf.life / pf.maxLife;
      ctx.save();
      ctx.translate(Math.round(pf.x), Math.round(pf.y));
      ctx.rotate(pf.angle);
      ctx.strokeStyle = `rgba(250, 204, 21, ${ratio})`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 24 + (1 - ratio) * 16, -0.95, 0.95);
      ctx.stroke();

      ctx.strokeStyle = `rgba(57, 255, 20, ${ratio * 0.85})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(4, 0, 18 + (1 - ratio) * 14, -0.75, 0.75);
      ctx.stroke();
      ctx.restore();
    }

    for (const p of projectiles) {
      ctx.fillStyle = 'rgba(18, 24, 42, 0.26)';
      ctx.fillRect(Math.round(p.x - 6), Math.round(p.y + 14), 12, 4);
      drawSignatureProjectile(
        ctx,
        p.weaponId,
        Math.round(p.x),
        Math.round(p.y),
        p.angle,
        p.spinTime,
        p.isBossProj ? 1.05 : 1.1
      );
    }

    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    ctx.font = '10px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    for (const ft of floatingTexts) {
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.fillStyle = '#0D0818';
      ctx.fillText(ft.text, Math.round(ft.x) + 2, Math.round(ft.y) + 2);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    }
    ctx.globalAlpha = 1;
  }

  ctx.restore();

  for (const sf of snowflakes) {
    ctx.fillStyle = `rgba(245, 250, 255, ${sf.alpha})`;
    ctx.fillRect(Math.round(sf.x), Math.round(sf.y), sf.size, sf.size);
  }
}

function gameLoop(timestamp) {
  try {
    const now = typeof timestamp === 'number' ? timestamp : performance.now();
    if (!lastTimestamp) lastTimestamp = now;
    const dt = Math.max(0.001, Math.min(0.05, (now - lastTimestamp) / 1000));
    lastTimestamp = now;
    totalTime += dt;

    if (gameState === 'PLAYING') {
      updatePlayer(dt);
      updatePurpleCovers(dt);
      updateEnemies(dt);
      updateBoss(dt);
      updateProjectiles(dt);

      if (player) {
        const cd = getActiveWeaponCooldown(player);
        const readyRatio = 1 - Math.min(1, player.fireTimer / (cd || 0.3));
        ui.hudCooldownBar.style.width = `${Math.round(readyRatio * 100)}%`;
        updateHUD();
      }

      renderMinimapRadar(radarCanvas, player, enemies, boss, camera, totalTime, prefersReducedMotion, purpleCovers);
    }

    updateEffects(dt);
    updateCamera(dt);
    renderWorld();
  } catch (err) {
    console.error('Game loop frame error:', err);
  }

  requestAnimationFrame(gameLoop);
}

// =========================================================================
// KEYBOARD, POINTER/MOUSE & MOBILE TOUCH CONTROLS (CAPTURE-PHASE SAFE)
// =========================================================================
function normalizeEventKey(e) {
  return (e.key || '').toLowerCase();
}

window.addEventListener('keydown', (e) => {
  const k = normalizeEventKey(e);
  if (e.code) activeCodes.add(e.code);
  if (k) activeKeys.add(k);

  if (gameState === 'PLAYING' && player) {
    const isGameNavKey =
      e.code === 'Space' ||
      e.code === 'ArrowUp' ||
      e.code === 'ArrowDown' ||
      e.code === 'ArrowLeft' ||
      e.code === 'ArrowRight' ||
      k === ' ';

    if (isGameNavKey) {
      e.preventDefault();
    }

    if (e.code === 'Space' || k === ' ') {
      triggerJump(player);
    } else if (e.code === 'Digit1' || k === '1') {
      setPlayerWeaponMode('special');
    } else if (e.code === 'Digit2' || k === '2') {
      setPlayerWeaponMode('m4');
    } else if (e.code === 'Digit3' || k === '3') {
      setPlayerWeaponMode('pistol');
    } else if (e.code === 'Digit4' || k === '4') {
      setPlayerWeaponMode('punch');
    } else if (e.code === 'KeyQ' || k === 'q') {
      cyclePlayerWeapon();
    } else if (e.code === 'KeyE' || k === 'e') {
      placePurpleCover();
    } else if (e.code === 'KeyV' || k === 'v') {
      performPlayerAttack(true);
    } else if (e.code === 'KeyF' || e.code === 'Enter' || k === 'f' || k === 'enter') {
      performPlayerAttack(false);
    } else if (e.code === 'KeyB' || k === 'b') {
      spawnEmreHocaBoss();
    }
  } else if (gameState === 'GAMEOVER' && (e.code === 'KeyR' || k === 'r')) {
    startMatch();
  }
}, { capture: true });

window.addEventListener('keyup', (e) => {
  const k = normalizeEventKey(e);
  if (e.code) activeCodes.delete(e.code);
  if (k) activeKeys.delete(k);
}, { capture: true });

// Start royalty-free background music on the very first user click on the page (never forcing autoplay)
document.addEventListener('pointerdown', (e) => {
  const onMusicBtn = e.target && e.target.closest && e.target.closest('#btn-music-menu, #btn-music-hud');
  if (!onMusicBtn) tryStartMusicOnGesture();
  if (e.target && e.target.closest('button, .char-card')) {
    playClickSfx();
  }
}, { capture: true });

stageArea.addEventListener('pointerdown', (e) => {
  // Let HUD buttons handle their own clicks without firing shots
  if (e.target && e.target.closest('button')) return;

  if (gameState === 'PLAYING') {
    focusArenaCanvas();
    if (e.pointerType === 'touch' || e.button === 0) {
      // Fire strictly in character's current movement aimAngle (mouse cursor never overrides aim!)
      mouse.down = true;
      if (player) {
        performPlayerAttack(false);
      }
    }
  }
});

window.addEventListener('pointerup', () => {
  mouse.down = false;
});
window.addEventListener('pointercancel', () => {
  mouse.down = false;
});
window.addEventListener('mouseup', () => {
  mouse.down = false;
});

// Weapon Slot HUD Click Bindings (always return focus to arena canvas!)
WEAPON_ORDER.forEach((mode) => {
  const btn = document.getElementById(`slot-btn-${mode}`);
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPlayerWeaponMode(mode);
      focusArenaCanvas();
    });
  }
});

// Purple Cover HUD Click Binding
if (ui.btnPlaceCover) {
  ui.btnPlaceCover.addEventListener('click', (e) => {
    e.stopPropagation();
    placePurpleCover();
    focusArenaCanvas();
  });
}

// Mobile Virtual D-Pad & Action Buttons
document.querySelectorAll('[data-touch-key]').forEach((btn) => {
  const dir = btn.getAttribute('data-touch-key');
  const press = (e) => {
    e.preventDefault();
    mouse.usingTouch = true;
    touchDirs[dir] = true;
    btn.classList.add('pressed');
  };
  const release = (e) => {
    e.preventDefault();
    touchDirs[dir] = false;
    btn.classList.remove('pressed');
  };
  btn.addEventListener('touchstart', press, { passive: false });
  btn.addEventListener('touchend', release, { passive: false });
  btn.addEventListener('touchcancel', release, { passive: false });
  btn.addEventListener('mousedown', press);
  btn.addEventListener('mouseup', release);
  btn.addEventListener('mouseleave', release);
});

const touchCoverBtn = document.getElementById('touch-btn-cover');
if (touchCoverBtn) {
  touchCoverBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    mouse.usingTouch = true;
    placePurpleCover();
  }, { passive: false });
  touchCoverBtn.addEventListener('click', () => {
    placePurpleCover();
    focusArenaCanvas();
  });
}

const touchJumpBtn = document.getElementById('touch-btn-jump');
if (touchJumpBtn) {
  touchJumpBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    mouse.usingTouch = true;
    if (player) triggerJump(player);
  }, { passive: false });
  touchJumpBtn.addEventListener('click', () => {
    if (player) triggerJump(player);
    focusArenaCanvas();
  });
}

const touchWpnBtn = document.getElementById('touch-btn-weapon');
if (touchWpnBtn) {
  touchWpnBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    mouse.usingTouch = true;
    cyclePlayerWeapon();
  }, { passive: false });
  touchWpnBtn.addEventListener('click', () => {
    cyclePlayerWeapon();
    focusArenaCanvas();
  });
}

const touchPunchBtn = document.getElementById('touch-btn-punch');
if (touchPunchBtn) {
  touchPunchBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    mouse.usingTouch = true;
    performPlayerAttack(true);
  }, { passive: false });
  touchPunchBtn.addEventListener('click', () => {
    performPlayerAttack(true);
    focusArenaCanvas();
  });
}

const touchFireBtn = document.getElementById('touch-btn-fire');
if (touchFireBtn) {
  const startFire = (e) => {
    e.preventDefault();
    mouse.usingTouch = true;
    mouse.down = true;
    performPlayerAttack(false);
  };
  const stopFire = (e) => {
    e.preventDefault();
    mouse.down = false;
  };
  touchFireBtn.addEventListener('touchstart', startFire, { passive: false });
  touchFireBtn.addEventListener('touchend', stopFire, { passive: false });
  touchFireBtn.addEventListener('touchcancel', stopFire, { passive: false });
  touchFireBtn.addEventListener('mousedown', startFire);
  touchFireBtn.addEventListener('mouseup', stopFire);
}

// Audio Toggle Buttons (Music & SFX — Separate Controls on Menu & HUD)
[ui.btnMusicMenu, ui.btnMusicHud].forEach((btn) => {
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMusic();
    });
  }
});

[ui.btnSfxMenu, ui.btnSfxHud].forEach((btn) => {
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSfx();
    });
  }
});

// Navigation, Boss Summon & Language Buttons
ui.btnLangMenu.addEventListener('click', toggleLanguage);
ui.btnLangHud.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleLanguage();
  focusArenaCanvas();
});
if (ui.btnSummonBoss) {
  ui.btnSummonBoss.addEventListener('click', (e) => {
    e.stopPropagation();
    spawnEmreHocaBoss();
    focusArenaCanvas();
  });
}

document.getElementById('btn-start').addEventListener('click', () => {
  buildCharacterCards();
  showScreen('SELECT');
});

document.getElementById('btn-back-title').addEventListener('click', () => {
  showScreen('TITLE');
});

document.getElementById('btn-deploy').addEventListener('click', () => {
  startMatch();
});

document.getElementById('btn-retry').addEventListener('click', () => {
  startMatch();
});

document.getElementById('btn-reselect').addEventListener('click', () => {
  buildCharacterCards();
  showScreen('SELECT');
});

// Boot Game
setLanguage('tr');
showScreen('TITLE');
requestAnimationFrame(gameLoop);

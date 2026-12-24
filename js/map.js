// Snow Strike: Sınıf Arenası — Karlı Mini-CS Haritası, Evler, Siperler ve Radar (Minimap)

const WORLD_W = 1760;
const WORLD_H = 1200;

/**
 * Obstacle types:
 * - 'house': Snowy pitched-roof building (blocks movement & projectiles)
 * - 'wall': Snowy stone CS tactical corridor wall (blocks movement & projectiles)
 * - 'crate': Frost-covered wooden tactical CS crate (blocks movement & projectiles)
 * - 'iceblock': Low packed-snow barricade (can be jumped over when z > 14, projectiles fly over!)
 */
const MAP_OBSTACLES = [
  // Outer Perimeter Fortress Walls
  { x: 0, y: 0, w: WORLD_W, h: 36, type: 'wall' },
  { x: 0, y: WORLD_H - 36, w: WORLD_W, h: 36, type: 'wall' },
  { x: 0, y: 36, w: 36, h: WORLD_H - 72, type: 'wall' },
  { x: WORLD_W - 36, y: 36, w: 36, h: WORLD_H - 72, type: 'wall' },

  // 4 Snowy Mini-CS Houses / Cabins
  { x: 150, y: 140, w: 230, h: 170, type: 'house', label: 'A EVI', labelKey: 'houseA', roofColor: '#5B3A4E' },
  { x: 1370, y: 140, w: 240, h: 175, type: 'house', label: 'KUZEY KOSK', labelKey: 'houseNorth', roofColor: '#3B4D6B' },
  { x: 160, y: 880, w: 240, h: 175, type: 'house', label: 'GUNEY KULUBE', labelKey: 'houseSouth', roofColor: '#4E3E63' },
  { x: 1360, y: 875, w: 240, h: 180, type: 'house', label: 'B DEPO', labelKey: 'houseB', roofColor: '#5E3C47' },

  // Central Mini-CS Tactical Courtyard ("MID") Walls
  { x: 640, y: 260, w: 170, h: 42, type: 'wall' },
  { x: 950, y: 260, w: 170, h: 42, type: 'wall' },
  { x: 640, y: 898, w: 170, h: 42, type: 'wall' },
  { x: 950, y: 898, w: 170, h: 42, type: 'wall' },

  // Side Corridor L-Walls (CS fy_iceworld style)
  { x: 480, y: 470, w: 44, h: 260, type: 'wall' },
  { x: 1236, y: 470, w: 44, h: 260, type: 'wall' },

  // Center Mid Cabin / Watchtower
  { x: 810, y: 530, w: 140, h: 140, type: 'house', label: 'MID KULE', labelKey: 'houseMid', roofColor: '#3A4866' },

  // CS Wooden Snow-Dusted Crates for Cover
  { x: 340, y: 520, w: 64, h: 64, type: 'crate' },
  { x: 340, y: 600, w: 64, h: 64, type: 'crate' },
  { x: 1356, y: 520, w: 64, h: 64, type: 'crate' },
  { x: 1356, y: 600, w: 64, h: 64, type: 'crate' },
  { x: 848, y: 365, w: 64, h: 64, type: 'crate' },
  { x: 848, y: 770, w: 64, h: 64, type: 'crate' },

  // Low Ice / Snow Barricades (Jumpable with SPACE!)
  { x: 605, y: 578, w: 120, h: 36, type: 'iceblock' },
  { x: 1035, y: 578, w: 120, h: 36, type: 'iceblock' },
  { x: 540, y: 155, w: 110, h: 36, type: 'iceblock' },
  { x: 1110, y: 1010, w: 110, h: 36, type: 'iceblock' }
];

// Decorative snowy pine trees (non-blocking peripheral visual polish or small trunks)
const SNOW_PINES = [
  { x: 88, y: 92 }, { x: 445, y: 105 }, { x: 1290, y: 100 }, { x: 1675, y: 95 },
  { x: 95, y: 600 }, { x: 1670, y: 600 },
  { x: 92, y: 1105 }, { x: 465, y: 1100 }, { x: 1285, y: 1105 }, { x: 1670, y: 1105 }
];

// Safe, well-distributed tactical spawn points across the snowy Mini-CS map
const SPAWN_POINTS = [
  { x: 115, y: 410 },   // West A-Long
  { x: 270, y: 390 },   // South of A House
  { x: 880, y: 140 },   // North Mid Spawn
  { x: 1490, y: 395 },  // South of North Mansion
  { x: 1630, y: 780 },  // East B-Alley
  { x: 1480, y: 790 },  // North of B Depot
  { x: 880, y: 1060 },  // South Mid Spawn
  { x: 275, y: 800 },   // North of South Cabin
  { x: 615, y: 430 },   // Upper Mid Left
  { x: 1145, y: 760 },  // Lower Mid Right
  { x: 615, y: 760 },   // Lower Mid Left
  { x: 1145, y: 430 }   // Upper Mid Right
];

let cachedGroundCanvas = null;

/**
 * Pre-renders the snowy ground tiles, cobblestone tactical lanes, and frost patches
 * once onto an offscreen canvas for crisp 60 FPS rendering.
 */
function buildSnowGroundCache() {
  const c = document.createElement('canvas');
  c.width = WORLD_W;
  c.height = WORLD_H;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;

  const tile = 40;
  for (let ty = 0; ty < WORLD_H; ty += tile) {
    for (let tx = 0; tx < WORLD_W; tx += tile) {
      const hash = ((tx * 73856093) ^ (ty * 19349663)) >>> 0;
      const shades = ['#DCE8F6', '#D3E2F2', '#E4EEF9', '#CADBEE'];
      g.fillStyle = shades[hash % shades.length];
      g.fillRect(tx, ty, tile, tile);

      // Subtle snow tile grid bevel
      g.fillStyle = 'rgba(255, 255, 255, 0.35)';
      g.fillRect(tx, ty, tile, 2);
      g.fillStyle = 'rgba(148, 175, 210, 0.25)';
      g.fillRect(tx, ty + tile - 2, tile, 2);

      // Small pixel snow pebbles / sparkles
      if (hash % 5 === 0) {
        g.fillStyle = '#FFFFFF';
        g.fillRect(tx + (hash % 24) + 6, ty + ((hash >> 4) % 24) + 6, 4, 4);
      } else if (hash % 7 === 0) {
        g.fillStyle = '#B5CAE3';
        g.fillRect(tx + (hash % 22) + 8, ty + ((hash >> 3) % 22) + 8, 6, 3);
      }
    }
  }

  // Snowy cobblestone tactical lanes through Mid (Counter-Strike courtyard roads)
  g.fillStyle = 'rgba(155, 176, 204, 0.38)';
  g.fillRect(835, 40, 90, WORLD_H - 80); // North-South Mid lane
  g.fillRect(40, 555, WORLD_W - 80, 90); // West-East Mid lane

  // Cobblestone pixel bricks along lanes
  g.fillStyle = 'rgba(116, 138, 168, 0.32)';
  for (let y = 50; y < WORLD_H - 50; y += 24) {
    for (let x = 842; x < 918; x += 26) {
      g.fillRect(x + ((y / 24) % 2) * 8, y, 18, 12);
    }
  }
  for (let x = 50; x < WORLD_W - 50; x += 26) {
    for (let y = 562; y < 638; y += 24) {
      g.fillRect(x, y + ((x / 26) % 2) * 8, 18, 12);
    }
  }

  cachedGroundCanvas = c;
}

function drawSnowMap(ctx, camera, timeSec) {
  if (!cachedGroundCanvas) {
    buildSnowGroundCache();
  }

  // Draw pre-rendered snowy ground in world space (camera translation already applied)
  ctx.drawImage(cachedGroundCanvas, 0, 0);

  // Draw obstacles in viewport
  for (const obs of MAP_OBSTACLES) {
    if (
      obs.x + obs.w < camera.x - 40 ||
      obs.x > camera.x + camera.w + 40 ||
      obs.y + obs.h < camera.y - 40 ||
      obs.y > camera.y + camera.h + 40
    ) {
      continue;
    }

    if (obs.type === 'wall') {
      drawSnowWall(ctx, obs);
    } else if (obs.type === 'crate') {
      drawSnowCrate(ctx, obs);
    } else if (obs.type === 'iceblock') {
      drawIceBarricade(ctx, obs);
    } else if (obs.type === 'house') {
      drawSnowHouse(ctx, obs, timeSec);
    }
  }

  // Draw snowy pine trees
  for (const tree of SNOW_PINES) {
    drawSnowPine(ctx, tree.x, tree.y);
  }
}

function drawSnowWall(ctx, obs) {
  // Drop shadow on snow
  ctx.fillStyle = 'rgba(72, 95, 128, 0.35)';
  ctx.fillRect(obs.x + 6, obs.y + 8, obs.w, obs.h);

  // Stone wall base
  ctx.fillStyle = '#2B3548';
  ctx.fillRect(obs.x, obs.y, obs.w, obs.h);

  ctx.fillStyle = '#4A5873';
  ctx.fillRect(obs.x + 3, obs.y + 3, obs.w - 6, obs.h - 6);

  // Brick mortar lines
  ctx.fillStyle = '#364156';
  for (let by = obs.y + 12; by < obs.y + obs.h - 4; by += 14) {
    ctx.fillRect(obs.x + 3, by, obs.w - 6, 2);
  }

  // Thick snow cap on top edge of wall
  ctx.fillStyle = '#F8FBFF';
  ctx.fillRect(obs.x + 2, obs.y + 2, obs.w - 4, Math.min(12, obs.h - 6));
  ctx.fillStyle = '#C6D9F0';
  ctx.fillRect(obs.x + 2, obs.y + Math.min(12, obs.h - 6), obs.w - 4, 3);
}

function drawSnowCrate(ctx, obs) {
  ctx.fillStyle = 'rgba(55, 72, 102, 0.36)';
  ctx.fillRect(obs.x + 6, obs.y + 7, obs.w, obs.h);

  // Dark pixel border
  ctx.fillStyle = '#1E162B';
  ctx.fillRect(obs.x, obs.y, obs.w, obs.h);

  // Wooden CS crate planks
  ctx.fillStyle = '#8C5E3C';
  ctx.fillRect(obs.x + 3, obs.y + 3, obs.w - 6, obs.h - 6);

  ctx.fillStyle = '#6E472B';
  ctx.fillRect(obs.x + 9, obs.y + 9, obs.w - 18, obs.h - 18);

  // Diagonal / cross wood brace
  ctx.fillStyle = '#A47149';
  for (let i = 10; i < obs.w - 14; i += 4) {
    ctx.fillRect(obs.x + i, obs.y + i, 6, 6);
  }

  // Snow pile resting on top of crate
  ctx.fillStyle = '#F5FAFF';
  ctx.fillRect(obs.x + 3, obs.y + 3, obs.w - 6, 12);
  ctx.fillRect(obs.x + 8, obs.y + 15, 18, 4);
  ctx.fillRect(obs.x + obs.w - 24, obs.y + 15, 14, 3);
}

function drawIceBarricade(ctx, obs) {
  ctx.fillStyle = 'rgba(72, 118, 168, 0.28)';
  ctx.fillRect(obs.x + 4, obs.y + 5, obs.w, obs.h);

  ctx.fillStyle = '#26476E';
  ctx.fillRect(obs.x, obs.y, obs.w, obs.h);

  ctx.fillStyle = '#7CC4FA';
  ctx.fillRect(obs.x + 3, obs.y + 3, obs.w - 6, obs.h - 6);

  // Frost shine & snow crest (visual cue that it is a low jumpable barricade)
  ctx.fillStyle = '#F0F9FF';
  ctx.fillRect(obs.x + 5, obs.y + 4, obs.w - 10, 8);
  ctx.fillStyle = '#BAE6FD';
  ctx.fillRect(obs.x + 10, obs.y + 15, obs.w - 20, 4);
}

function drawSnowHouse(ctx, obs, timeSec) {
  // Building cast shadow on snow
  ctx.fillStyle = 'rgba(42, 56, 84, 0.42)';
  ctx.fillRect(obs.x + 10, obs.y + 12, obs.w, obs.h);

  // Outer pixel frame
  ctx.fillStyle = '#181226';
  ctx.fillRect(obs.x, obs.y, obs.w, obs.h);

  const facadeH = 44;
  const roofH = obs.h - facadeH;

  // Pitched roof body
  ctx.fillStyle = obs.roofColor || '#4A3B5C';
  ctx.fillRect(obs.x + 3, obs.y + 3, obs.w - 6, roofH);

  // Roof snow blankets
  ctx.fillStyle = '#F4F9FF';
  ctx.fillRect(obs.x + 6, obs.y + 6, obs.w - 12, Math.floor(roofH * 0.48));
  ctx.fillStyle = '#D5E5F7';
  ctx.fillRect(obs.x + 6, obs.y + 6 + Math.floor(roofH * 0.45), obs.w - 12, 6);

  // Roof ridge beam
  ctx.fillStyle = '#241B35';
  ctx.fillRect(obs.x + 4, obs.y + Math.floor(roofH * 0.5), obs.w - 8, 6);

  // Snowdrift patches on lower roof slope
  ctx.fillStyle = '#F4F9FF';
  ctx.fillRect(obs.x + 12, obs.y + roofH - 18, Math.floor(obs.w * 0.38), 12);
  ctx.fillRect(obs.x + Math.floor(obs.w * 0.56), obs.y + roofH - 16, Math.floor(obs.w * 0.34), 10);

  // Front stone/timber facade wall (2.5D top-down RPG/arcade house look!)
  const fy = obs.y + roofH;
  ctx.fillStyle = '#383E56';
  ctx.fillRect(obs.x + 3, fy, obs.w - 6, facadeH - 3);

  // Snow icicles along roof eaves
  ctx.fillStyle = '#E0F2FE';
  for (let ix = obs.x + 8; ix < obs.x + obs.w - 10; ix += 14) {
    const icicleLen = ((ix * 17) % 7) + 4;
    ctx.fillRect(ix, fy, 4, icicleLen);
  }

  // Wooden door in center of facade
  const doorX = obs.x + Math.floor(obs.w / 2) - 13;
  ctx.fillStyle = '#1E152A';
  ctx.fillRect(doorX - 2, fy + 12, 30, facadeH - 15);
  ctx.fillStyle = '#6D4428';
  ctx.fillRect(doorX, fy + 14, 26, facadeH - 17);
  ctx.fillStyle = '#FACC15';
  ctx.fillRect(doorX + 20, fy + 26, 3, 3); // doorknob

  // Glowing warm arcade pixel windows on left & right of door
  if (obs.w >= 180) {
    drawHouseWindow(ctx, obs.x + 24, fy + 14);
    drawHouseWindow(ctx, obs.x + obs.w - 54, fy + 14);
  }

  // Chimney with animated pixel smoke puffs!
  const chimX = obs.x + obs.w - 38;
  const chimY = obs.y + 12;
  ctx.fillStyle = '#181226';
  ctx.fillRect(chimX - 2, chimY - 2, 22, 22);
  ctx.fillStyle = '#7C3AED';
  ctx.fillRect(chimX, chimY, 18, 18);
  ctx.fillStyle = '#F8FBFF';
  ctx.fillRect(chimX, chimY, 18, 5);

  // Rising smoke pixels
  for (let s = 0; s < 3; s++) {
    const phase = (timeSec * 0.9 + s * 0.33) % 1;
    const sx = chimX + 6 + Math.sin(timeSec * 2 + s) * 6;
    const sy = chimY - 6 - phase * 24;
    const size = 5 + Math.floor(phase * 5);
    ctx.fillStyle = `rgba(226, 232, 240, ${(1 - phase) * 0.55})`;
    ctx.fillRect(Math.round(sx), Math.round(sy), size, size);
  }

  // Tactical CS callout plate on roof (offset left of chimney, localized TR/EN)
  const roofText = (obs.labelKey && typeof I18N !== 'undefined' && I18N[currentLang] && I18N[currentLang].mapLabels)
    ? I18N[currentLang].mapLabels[obs.labelKey]
    : obs.label;
  if (roofText) {
    ctx.save();
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(20, 10, 36, 0.82)';
    const tw = roofText.length * 8 + 12;
    const labelCX = obs.w >= 180 ? obs.x + obs.w / 2 - 14 : obs.x + obs.w / 2 - 16;
    ctx.fillRect(labelCX - tw / 2, obs.y + 18, tw, 15);
    ctx.fillStyle = '#C8A2FF';
    ctx.fillText(roofText, labelCX, obs.y + 29);
    ctx.restore();
  }
}

function drawHouseWindow(ctx, wx, wy) {
  ctx.fillStyle = '#181226';
  ctx.fillRect(wx - 2, wy - 2, 30, 22);
  ctx.fillStyle = '#FDE047';
  ctx.fillRect(wx, wy, 26, 18);
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(wx + 2, wy + 2, 9, 6);
  // Window cross frame
  ctx.fillStyle = '#383E56';
  ctx.fillRect(wx + 12, wy, 2, 18);
  ctx.fillRect(wx, wy + 8, 26, 2);
}

function drawSnowPine(ctx, x, y) {
  // Shadow
  ctx.fillStyle = 'rgba(30, 48, 74, 0.32)';
  ctx.fillRect(x - 14, y + 10, 28, 10);
  // Trunk
  ctx.fillStyle = '#5C3A21';
  ctx.fillRect(x - 4, y + 4, 8, 10);
  // Layered pixel pine needles + snow tips
  const tiers = [
    { dy: -2, w: 30, h: 10 },
    { dy: -11, w: 22, h: 9 },
    { dy: -19, w: 14, h: 8 }
  ];
  for (const t of tiers) {
    ctx.fillStyle = '#143D3B';
    ctx.fillRect(x - t.w / 2, y + t.dy, t.w, t.h);
    ctx.fillStyle = '#F1F8FF';
    ctx.fillRect(x - t.w / 2 + 2, y + t.dy, t.w - 4, 4);
  }
}

/**
 * Collision check between circle (entity or projectile) and axis-aligned rectangle
 */
function circleIntersectsRect(cx, cy, r, rect) {
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < r * r;
}

/**
 * Resolves entity movement against map obstacles.
 * Note: 'iceblock' low barricades can be jumped over when entity.z > 14!
 */
function moveEntityWithCollisions(entity, dx, dy) {
  const r = entity.radius;

  // Move X
  entity.x += dx;
  for (const obs of MAP_OBSTACLES) {
    if (obs.type === 'iceblock' && entity.z > 14) continue;
    if (circleIntersectsRect(entity.x, entity.y, r, obs)) {
      if (dx > 0) entity.x = obs.x - r;
      else if (dx < 0) entity.x = obs.x + obs.w + r;
    }
  }

  // Move Y
  entity.y += dy;
  for (const obs of MAP_OBSTACLES) {
    if (obs.type === 'iceblock' && entity.z > 14) continue;
    if (circleIntersectsRect(entity.x, entity.y, r, obs)) {
      if (dy > 0) entity.y = obs.y - r;
      else if (dy < 0) entity.y = obs.y + obs.h + r;
    }
  }

  // Clamp inside outer bounds
  entity.x = Math.max(48, Math.min(WORLD_W - 48, entity.x));
  entity.y = Math.max(48, Math.min(WORLD_H - 48, entity.y));
}

/**
 * Checks line-of-sight between two points (blocked by houses, walls, crates, NOT low iceblocks)
 */
function hasLineOfSight(x1, y1, x2, y2) {
  const steps = 16;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t;
    for (const obs of MAP_OBSTACLES) {
      if (obs.type === 'iceblock') continue;
      if (px >= obs.x && px <= obs.x + obs.w && py >= obs.y && py <= obs.y + obs.h) {
        return false;
      }
    }
  }
  return true;
}

/**
 * Renders the bottom live Tactical Minimap / Radar:
 * - Snowy buildings & walls shown in lilac/ice blocks
 * - Player shown as bright neon green dot (#39FF14) + facing direction beam
 * - Enemy NPCs shown as red dots
 * - Boss (Emre Hoca) shown as high-contrast exclamation mark (!)
 */
function renderMinimapRadar(radarCanvas, player, enemies, boss, camera, timeSec, reducedMotion = false, purpleCovers = []) {
  if (!radarCanvas) return;
  const rctx = radarCanvas.getContext('2d');
  const rw = radarCanvas.width;
  const rh = radarCanvas.height;
  const sx = rw / WORLD_W;
  const sy = rh / WORLD_H;

  rctx.imageSmoothingEnabled = false;

  // Dark purple radar screen base
  rctx.fillStyle = '#0F071C';
  rctx.fillRect(0, 0, rw, rh);

  // Subtle tactical radar grid lines
  rctx.strokeStyle = 'rgba(200, 162, 255, 0.14)';
  rctx.lineWidth = 1;
  for (let gx = 0; gx < rw; gx += 28) {
    rctx.beginPath();
    rctx.moveTo(gx, 0);
    rctx.lineTo(gx, rh);
    rctx.stroke();
  }
  for (let gy = 0; gy < rh; gy += 22) {
    rctx.beginPath();
    rctx.moveTo(0, gy);
    rctx.lineTo(rw, gy);
    rctx.stroke();
  }

  // Draw map structures on radar
  for (const obs of MAP_OBSTACLES) {
    if (obs.type === 'house') {
      rctx.fillStyle = '#6D5299';
    } else if (obs.type === 'wall') {
      rctx.fillStyle = '#4B396B';
    } else if (obs.type === 'crate') {
      rctx.fillStyle = '#8F73BA';
    } else {
      rctx.fillStyle = '#38BDF8';
    }
    rctx.fillRect(
      Math.round(obs.x * sx),
      Math.round(obs.y * sy),
      Math.max(2, Math.round(obs.w * sx)),
      Math.max(2, Math.round(obs.h * sy))
    );
  }

  // Player-placed Purple Cover Blocks on radar
  if (purpleCovers && purpleCovers.length > 0) {
    rctx.fillStyle = '#C084FC';
    for (const blk of purpleCovers) {
      rctx.fillRect(
        Math.round(blk.x * sx),
        Math.round(blk.y * sy),
        Math.max(3, Math.round(blk.w * sx)),
        Math.max(3, Math.round(blk.h * sy))
      );
    }
  }

  // Camera viewport rectangle on radar
  if (camera) {
    rctx.strokeStyle = 'rgba(200, 162, 255, 0.38)';
    rctx.lineWidth = 1;
    rctx.strokeRect(
      Math.round(camera.x * sx),
      Math.round(camera.y * sy),
      Math.round(camera.w * sx),
      Math.round(camera.h * sy)
    );
  }

  // Enemy NPCs -> Red dots
  const pulse = reducedMotion ? 1 : (0.7 + 0.3 * Math.sin(timeSec * 7));
  for (const enemy of enemies) {
    if (enemy.hp <= 0) continue;
    const ex = Math.round(enemy.x * sx);
    const ey = Math.round(enemy.y * sy);

    rctx.fillStyle = `rgba(255, 51, 85, ${0.32 * pulse})`;
    rctx.fillRect(ex - 4, ey - 4, 9, 9);

    rctx.fillStyle = '#FF2A4B';
    rctx.fillRect(ex - 2, ey - 2, 5, 5);
  }

  // Boss (Emre Hoca) -> Attention-grabbing Exclamation Mark (!)
  if (boss && boss.hp > 0) {
    const bx = Math.round(boss.x * sx);
    const by = Math.round(boss.y * sy);
    rctx.fillStyle = 'rgba(255, 204, 0, 0.28)';
    rctx.fillRect(bx - 8, by - 9, 16, 17);
    rctx.fillStyle = '#140A24';
    rctx.fillRect(bx - 6, by - 7, 12, 14);
    rctx.strokeStyle = '#FF3355';
    rctx.lineWidth = 1;
    rctx.strokeRect(bx - 6, by - 7, 12, 14);
    rctx.fillStyle = '#FFCC00';
    rctx.font = 'bold 11px "Press Start 2P", monospace';
    rctx.textAlign = 'center';
    rctx.fillText('!', bx + 1, by + 5);
  }

  // Player -> Neon green dot (#39FF14) + aim cone
  if (player && player.hp > 0) {
    const px = Math.round(player.x * sx);
    const py = Math.round(player.y * sy);

    // Aim direction beam
    rctx.strokeStyle = 'rgba(57, 255, 20, 0.45)';
    rctx.lineWidth = 2;
    rctx.beginPath();
    rctx.moveTo(px, py);
    rctx.lineTo(
      px + Math.cos(player.aimAngle) * 14,
      py + Math.sin(player.aimAngle) * 14
    );
    rctx.stroke();

    rctx.fillStyle = '#39FF14';
    rctx.fillRect(px - 3, py - 3, 6, 6);
  }
}

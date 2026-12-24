// Snow Strike: Sinif Arenasi — Karakterler, Silahlar (M4/Pistol/Yumruk), Emre Hoca Boss ve AI Kapaklari

// Preload Boss & AI Cover images from resimler/ folder
const BOSS_IMAGES = {
  portrait: new Image(),
  claude: new Image(),
  gemini: new Image(),
  antigravity: new Image()
};
BOSS_IMAGES.portrait.src = 'resimler/emrehoca.png';
BOSS_IMAGES.claude.src = 'resimler/kapak_claude.jpg';
BOSS_IMAGES.gemini.src = 'resimler/kapak_gemini.jpg';
BOSS_IMAGES.antigravity.src = 'resimler/kapak_antigravity.jpg';

const BOSS_AI_COVERS = [
  {
    id: 'ai_claude',
    label: 'CLAUDE AI',
    imgKey: 'claude',
    borderColor: '#FB923C',
    glowColor: 'rgba(251, 146, 60, 0.42)'
  },
  {
    id: 'ai_gemini',
    label: 'GEMINI',
    imgKey: 'gemini',
    borderColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.42)'
  },
  {
    id: 'ai_antigravity',
    label: 'ANTIGRAVITY',
    imgKey: 'antigravity',
    borderColor: '#39FF14',
    glowColor: 'rgba(57, 255, 20, 0.42)'
  }
];

const WEAPON_MODES = {
  special: {
    slot: 1,
    id: 'special',
    labelKey: 'slotSpecial'
  },
  m4: {
    slot: 2,
    id: 'm4',
    labelKey: 'slotM4',
    damage: 12,
    cooldown: 0.14,
    projSpeed: 760,
    projRadius: 6,
    accent: '#39FF14'
  },
  pistol: {
    slot: 3,
    id: 'pistol',
    labelKey: 'slotPistol',
    damage: 19,
    cooldown: 0.29,
    projSpeed: 660,
    projRadius: 7,
    accent: '#C8A2FF'
  },
  punch: {
    slot: 4,
    id: 'punch',
    labelKey: 'slotPunch',
    damage: 38,
    cooldown: 0.36,
    range: 72,
    accent: '#FACC15'
  }
};

const CHARACTERS = [
  {
    id: 'yucekurt',
    name: 'YUCEKURT',
    displayTr: 'YÜCEKURT',
    displayEn: 'YUCEKURT',
    weaponId: 'soccer',
    portrait: 'resimler/yucekurt.jpg',
    accent: '#38BDF8',
    maxHp: 115,
    speed: 268, // En yüksek HIZ Yücekurt'ta!
    damage: 28, // Erkeklerde GÜÇ birbirine çok yakın (27-29)
    cooldown: 0.42,
    projSpeed: 550,
    projRadius: 10,
    palette: {
      hair: '#1F1B24',
      skin: '#E6AF8B',
      tattoo: '#233044',
      jacket: '#1F2430',
      jacketTrim: '#3A4358',
      shirt: '#12151C',
      pants: '#283044',
      shoes: '#E2E8F0',
      beard: null,
      longHair: false
    }
  },
  {
    id: 'aral',
    name: 'ARAL',
    displayTr: 'ARAL',
    displayEn: 'ARAL',
    weaponId: 'basketball',
    portrait: 'resimler/aral.jpg',
    accent: '#FB923C',
    maxHp: 120,
    speed: 232,
    damage: 28, // Erkeklerde GÜÇ birbirine çok yakın
    cooldown: 0.46,
    projSpeed: 480,
    projRadius: 11,
    bounces: 1,
    palette: {
      hair: '#221712',
      skin: '#C98E63',
      jacket: '#1E6F72',
      jacketTrim: '#2CA0A4',
      shirt: '#1A1C24',
      pants: '#252B3D',
      shoes: '#F97316',
      beard: '#1D130E',
      longHair: false
    }
  },
  {
    id: 'duru',
    name: 'DURU',
    displayTr: 'DURU',
    displayEn: 'DURU',
    weaponId: 'nailpolish',
    portrait: 'resimler/duru.jpg',
    accent: '#F472B6',
    maxHp: 105,
    speed: 192, // Kızlarda HIZ barı belirgin şekilde daha düşük
    damage: 23,
    cooldown: 0.32,
    projSpeed: 565,
    projRadius: 9,
    palette: {
      hair: '#FFE066',
      hairShade: '#E0AC1C',
      skin: '#FAD1B8',
      jacket: '#365880',
      jacketTrim: '#5EEAD4',
      shirt: '#221933',
      pants: '#2B2540',
      shoes: '#F472B6',
      beard: null,
      longHair: false
    }
  },
  {
    id: 'beyza',
    name: 'BEYZA',
    displayTr: 'BEYZA',
    displayEn: 'BEYZA',
    weaponId: 'terea',
    portrait: 'resimler/beyza.jpg',
    accent: '#C084FC',
    maxHp: 108,
    speed: 196, // Kızlarda HIZ barı belirgin şekilde daha düşük
    damage: 25,
    cooldown: 0.36,
    projSpeed: 590,
    projRadius: 9,
    palette: {
      hair: '#6B3E23',
      hairShade: '#4A2916',
      skin: '#F5C6A8',
      jacket: '#2E6266',
      jacketTrim: '#E2D1B3',
      shirt: '#A98E78',
      pants: '#232238',
      shoes: '#C084FC',
      beard: null,
      longHair: true
    }
  },
  {
    id: 'omer',
    name: 'OMER',
    displayTr: 'ÖMER',
    displayEn: 'OMER',
    weaponId: 'football',
    portrait: 'resimler/omer.jpg',
    accent: '#FACC15',
    maxHp: 120,
    speed: 228,
    damage: 29, // Erkeklerde GÜÇ birbirine çok yakın
    cooldown: 0.48,
    projSpeed: 610,
    projRadius: 10,
    palette: {
      hair: '#231A18',
      skin: '#EAAC86',
      jacket: '#22214A',
      varsitySleeves: '#F3E7CC',
      jacketTrim: '#FACC15',
      shirt: '#171A26',
      pants: '#23293A',
      shoes: '#F3E7CC',
      beard: null,
      longHair: false
    }
  },
  {
    id: 'aliozgur',
    name: 'ALI OZGUR',
    displayTr: 'ALİ ÖZGÜR',
    displayEn: 'ALI OZGUR',
    weaponId: 'dancehoop',
    portrait: 'resimler/aliozgur.jpg',
    accent: '#22D3EE',
    maxHp: 112,
    speed: 242,
    damage: 27, // Erkeklerde GÜÇ birbirine çok yakın
    cooldown: 0.38,
    projSpeed: 530,
    projRadius: 12,
    palette: {
      hair: '#1D1A24',
      skin: '#EBB38E',
      jacket: '#262736',
      jacketTrim: '#525675',
      shirt: '#161722',
      pants: '#1D1E2B',
      shoes: '#E11D48',
      shoeStripe: '#FFFFFF',
      beard: null,
      longHair: false
    }
  }
];

function getCharacterById(id) {
  return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
}

function getDisplayCharName(charDef) {
  if (!charDef) return '';
  return (typeof currentLang !== 'undefined' && currentLang === 'en')
    ? (charDef.displayEn || charDef.name)
    : (charDef.displayTr || charDef.name);
}

/**
 * Draws a crisp 16-bit pixel character on Canvas with character-specific traits
 * and currently equipped weapon (Special item, M4 rifle, Pistol, or Punch gloves).
 */
function drawCharacterSprite(ctx, entity, reducedMotion = false) {
  if (entity.isBoss) {
    drawEmreHocaBossSprite(ctx, entity, reducedMotion);
    return;
  }

  const charDef = entity.charDef;
  const p = charDef.palette;
  const px = 2;
  const isEliminated = entity.hp <= 0;

  const walkCycle = (!isEliminated && entity.isMoving && !reducedMotion) ? Math.sin(entity.animTime * 14) : 0;
  const legOffsetL = Math.round(walkCycle * 2);
  const legOffsetR = Math.round(-walkCycle * 2);
  const bob = (!isEliminated && entity.isMoving && !reducedMotion) ? Math.abs(Math.round(Math.sin(entity.animTime * 14))) : 0;

  ctx.save();
  ctx.translate(Math.round(entity.x), Math.round(entity.y));

  if (isEliminated) {
    ctx.globalAlpha = 0.48;
    if ('filter' in ctx) {
      ctx.filter = 'grayscale(92%) brightness(0.8)';
    }
  }

  const jumpScale = isEliminated ? 1 : Math.max(0.55, 1 - entity.z / 75);
  ctx.fillStyle = 'rgba(14, 20, 38, 0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 16, 13 * jumpScale, 6 * jumpScale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = isEliminated
    ? 'rgba(148, 163, 184, 0.55)'
    : (entity.isPlayer ? '#39FF14' : 'rgba(255, 51, 85, 0.78)');
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 16, 15 * jumpScale, 7 * jumpScale, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.translate(0, isEliminated ? 0 : (-Math.round(entity.z) - bob));

  const hitFlash = !isEliminated && entity.hitFlashTimer > 0 && !reducedMotion;
  const fillRectPx = (gx, gy, gw, gh, color) => {
    ctx.fillStyle = hitFlash ? '#FFFFFF' : color;
    ctx.fillRect(gx * px, gy * px, gw * px, gh * px);
  };

  const facingLeft = Math.cos(entity.aimAngle) < 0;
  ctx.save();
  if (facingLeft) ctx.scale(-1, 1);

  ctx.fillStyle = '#0D0818';
  ctx.fillRect(-7 * px, -13 * px, 14 * px, 21 * px);

  if (p.longHair) {
    fillRectPx(-6, -9, 12, 11, p.hairShade || p.hair);
    fillRectPx(-7, -6, 2, 9, p.hair);
    fillRectPx(5, -6, 2, 9, p.hair);
  }

  fillRectPx(-4, 3, 3, 4 + (legOffsetL > 0 ? 1 : 0), p.pants);
  fillRectPx(1, 3, 3, 4 + (legOffsetR > 0 ? 1 : 0), p.pants);

  const shoeYL = 6 + (legOffsetL > 0 ? 1 : 0);
  const shoeYR = 6 + (legOffsetR > 0 ? 1 : 0);
  fillRectPx(-5, shoeYL, 4, 2, p.shoes);
  fillRectPx(1, shoeYR, 5, 2, p.shoes);
  if (p.shoeStripe) {
    fillRectPx(-4, shoeYL, 2, 1, p.shoeStripe);
    fillRectPx(2, shoeYR, 2, 1, p.shoeStripe);
  }

  fillRectPx(-5, -4, 10, 7, p.jacket);
  fillRectPx(-2, -4, 4, 7, p.shirt);
  fillRectPx(-3, -4, 1, 6, p.jacketTrim);
  fillRectPx(2, -4, 1, 6, p.jacketTrim);

  if (charDef.id === 'omer') {
    fillRectPx(3, -2, 2, 2, '#F3E7CC');
    fillRectPx(-5, 2, 10, 1, '#FACC15');
  }
  if (charDef.id === 'duru') {
    fillRectPx(-6, -5, 12, 2, '#E2E8F0');
  }

  const sleeveColor = p.varsitySleeves || p.jacket;
  if (p.tattoo) {
    fillRectPx(-7, -4, 2, 3, sleeveColor);
    fillRectPx(5, -4, 2, 3, sleeveColor);
    fillRectPx(-7, -1, 2, 4, p.skin);
    fillRectPx(5, -1, 2, 4, p.skin);
    fillRectPx(-7, -1, 1, 1, p.tattoo);
    fillRectPx(-6, 0, 1, 1, p.tattoo);
    fillRectPx(-7, 1, 1, 1, p.tattoo);
    fillRectPx(5, -1, 1, 1, p.tattoo);
    fillRectPx(6, 0, 1, 1, p.tattoo);
    fillRectPx(5, 1, 1, 1, p.tattoo);
  } else {
    fillRectPx(-7, -4, 2, 6, sleeveColor);
    fillRectPx(5, -4, 2, 6, sleeveColor);
    fillRectPx(-7, 2, 2, 1, p.skin);
    fillRectPx(5, 2, 2, 1, p.skin);
  }

  fillRectPx(-4, -11, 8, 7, p.skin);
  fillRectPx(-2, -8, 1, 2, '#140A24');
  fillRectPx(2, -8, 1, 2, '#140A24');
  fillRectPx(-3, -9, 2, 1, p.hair);
  fillRectPx(1, -9, 2, 1, p.hair);

  if (p.beard) {
    fillRectPx(-2, -6, 4, 1, p.beard);
    fillRectPx(-2, -5, 1, 2, p.beard);
    fillRectPx(1, -5, 1, 2, p.beard);
    fillRectPx(-1, -4, 2, 1, p.beard);
  }

  fillRectPx(-5, -13, 10, 3, p.hair);
  fillRectPx(-5, -11, 2, 3, p.hair);
  fillRectPx(4, -11, 1, 2, p.hair);
  if (charDef.id === 'duru') {
    fillRectPx(-5, -10, 2, 5, p.hair);
    fillRectPx(3, -10, 2, 5, p.hairShade);
  }
  if (p.longHair) {
    fillRectPx(-6, -11, 2, 9, p.hair);
    fillRectPx(4, -11, 2, 8, p.hair);
  }

  ctx.restore();

  // Equipped weapon rendered in character's hands toward aimAngle (hidden when eliminated)
  if (!isEliminated) {
    const activeMode = entity.weaponMode || 'special';
    const handX = Math.cos(entity.aimAngle) * 14;
    const handY = Math.sin(entity.aimAngle) * 10 - 2;

    if (activeMode === 'm4') {
      drawHeldGunPixel(ctx, 'm4', handX, handY, entity.aimAngle);
    } else if (activeMode === 'pistol') {
      drawHeldGunPixel(ctx, 'pistol', handX, handY, entity.aimAngle);
    } else if (activeMode === 'punch') {
      const punchReach = entity.punchAnimTimer > 0 ? 11 : 0;
      const fx = Math.cos(entity.aimAngle) * (13 + punchReach);
      const fy = Math.sin(entity.aimAngle) * (10 + punchReach) - 2;
      drawPixelFist(ctx, fx, fy, entity.aimAngle, 0.9);
    } else {
      drawSignatureProjectile(
        ctx,
        charDef.weaponId,
        handX,
        handY,
        entity.aimAngle,
        reducedMotion ? 0 : entity.animTime,
        0.72
      );
    }
  }

  ctx.restore();
  drawEntityOverheadHUD(ctx, entity);
}

/**
 * Draws EMRE HOCA (Boss):
 * - Noticeably LARGER than student characters (px = 3 instead of 2 -> 1.55x larger!)
 * - Neat black hair, distinct stylish eyeglasses with cyan lens shine, dark blazer & lilac turtleneck
 */
function drawEmreHocaBossSprite(ctx, boss, reducedMotion = false) {
  const px = 3; // 1.5x pixel scale = larger boss!
  const isEliminated = boss.hp <= 0;
  const walkCycle = (!isEliminated && boss.isMoving && !reducedMotion) ? Math.sin(boss.animTime * 10) : 0;
  const legL = Math.round(walkCycle * 1.5);
  const legR = Math.round(-walkCycle * 1.5);
  const bob = (!isEliminated && boss.isMoving && !reducedMotion) ? Math.abs(Math.round(Math.sin(boss.animTime * 10))) : 0;

  ctx.save();
  ctx.translate(Math.round(boss.x), Math.round(boss.y));

  if (isEliminated) {
    ctx.globalAlpha = 0.45;
    if ('filter' in ctx) {
      ctx.filter = 'grayscale(92%) brightness(0.78)';
    }
  }

  // Boss glowing aura ring on snow
  ctx.fillStyle = 'rgba(20, 10, 36, 0.48)';
  ctx.beginPath();
  ctx.ellipse(0, 24, 24, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = isEliminated ? 'rgba(148, 163, 184, 0.55)' : '#FFCC00';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 24, 26, 11, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.translate(0, isEliminated ? 0 : (-Math.round(boss.z) - bob));

  const hitFlash = !isEliminated && boss.hitFlashTimer > 0 && !reducedMotion;
  const fillPx = (gx, gy, gw, gh, color) => {
    ctx.fillStyle = hitFlash ? '#FFFFFF' : color;
    ctx.fillRect(gx * px, gy * px, gw * px, gh * px);
  };

  const facingLeft = Math.cos(boss.aimAngle) < 0;
  ctx.save();
  if (facingLeft) ctx.scale(-1, 1);

  // Dark pixel silhouette border
  ctx.fillStyle = '#0B0614';
  ctx.fillRect(-8 * px, -15 * px, 16 * px, 24 * px);

  // Boss trousers & winter boots
  fillPx(-5, 3, 4, 4 + (legL > 0 ? 1 : 0), '#1E2436');
  fillPx(1, 3, 4, 4 + (legR > 0 ? 1 : 0), '#1E2436');
  fillPx(-5, 7 + (legL > 0 ? 1 : 0), 4, 2, '#111827');
  fillPx(1, 7 + (legR > 0 ? 1 : 0), 5, 2, '#111827');

  // Smart dark blazer & purple turtleneck
  fillPx(-6, -5, 12, 8, '#262E45');
  fillPx(-2, -5, 4, 8, '#5B2E91'); // purple turtleneck
  fillPx(-3, -5, 1, 7, '#C8A2FF'); // lapel trim
  fillPx(2, -5, 1, 7, '#C8A2FF');

  // Arms
  fillPx(-8, -5, 2, 7, '#262E45');
  fillPx(6, -5, 2, 7, '#262E45');
  fillPx(-8, 2, 2, 2, '#E6AF8B');
  fillPx(6, 2, 2, 2, '#E6AF8B');

  // Head
  fillPx(-5, -13, 10, 8, '#E6AF8B');

  // Siyah Sacli (Short neat black hair)
  fillPx(-6, -15, 12, 3, '#12131C');
  fillPx(-6, -13, 2, 4, '#12131C');
  fillPx(4, -13, 2, 3, '#12131C');
  fillPx(-3, -15, 5, 1, '#333952'); // subtle highlight

  // Gozluklu (Distinct thick-rimmed pixel eyeglasses + cyan lens + white shine!)
  fillPx(-5, -10, 4, 3, '#11131F'); // left frame
  fillPx(1, -10, 4, 3, '#11131F');  // right frame
  fillPx(-1, -9, 2, 1, '#C8A2FF');  // glasses bridge
  fillPx(-4, -9, 2, 2, '#BAE6FD');  // left lens
  fillPx(2, -9, 2, 2, '#BAE6FD');   // right lens
  fillPx(-4, -9, 1, 1, '#FFFFFF');  // lens glint
  fillPx(2, -9, 1, 1, '#FFFFFF');   // lens glint

  // Confident professor smile
  fillPx(-2, -6, 4, 1, '#8C4A3E');

  ctx.restore();

  // Floating mini AI cover orbiting boss hand before firing (hidden when defeated)
  if (!isEliminated) {
    const coverIdx = boss.nextCoverIdx || 0;
    const nextCover = BOSS_AI_COVERS[coverIdx % BOSS_AI_COVERS.length];
    const hx = Math.cos(boss.aimAngle) * 22;
    const hy = Math.sin(boss.aimAngle) * 16 - 4;
    drawAICoverProjectile(ctx, nextCover.id, hx, hy, 0, 0.65);
  }

  ctx.restore();

  // Overhead Boss tag & HP bar (or eliminated caption)
  const x = Math.round(boss.x);
  const y = Math.round(boss.y - boss.z - 54);
  ctx.save();
  ctx.font = '9px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  if (isEliminated) {
    ctx.fillStyle = '#0D0818';
    ctx.fillText('EMRE HOCA', x + 1, y - 5);
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('EMRE HOCA', x, y - 6);

    const caption = typeof t === 'function' ? t('eliminatedLabel') : 'ELENDİ';
    const cy = Math.round(boss.y + 38);
    ctx.font = '8px "Press Start 2P", monospace';
    const tw = Math.max(66, ctx.measureText(caption).width + 12);
    ctx.fillStyle = 'rgba(20, 10, 36, 0.88)';
    ctx.fillRect(Math.round(x - tw / 2), cy - 10, tw, 15);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1;
    ctx.strokeRect(Math.round(x - tw / 2), cy - 10, tw, 15);
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText(caption, x, cy + 1);
  } else {
    ctx.fillStyle = '#0D0818';
    ctx.fillText('! EMRE HOCA !', x + 1, y - 9);
    ctx.fillStyle = '#FFCC00';
    ctx.fillText('! EMRE HOCA !', x, y - 10);

    const barW = 58;
    const barH = 7;
    const bx = x - Math.floor(barW / 2);
    ctx.fillStyle = '#0D0818';
    ctx.fillRect(bx - 2, y - 4, barW + 4, barH + 4);
    ctx.fillStyle = '#2B173D';
    ctx.fillRect(bx, y - 2, barW, barH);
    const hpRatio = Math.max(0, boss.hp / boss.maxHp);
    ctx.fillStyle = '#FFCC00';
    ctx.fillRect(bx, y - 2, Math.round(barW * hpRatio), barH);
  }
  ctx.restore();
}

function drawHeldGunPixel(ctx, gunType, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  const flipY = Math.cos(angle) < 0;
  ctx.rotate(angle);
  if (flipY) ctx.scale(1, -1);

  if (gunType === 'm4') {
    // Pixel M4 Assault Rifle (stock, receiver, magazine, long barrel)
    ctx.fillStyle = '#0B0B14';
    ctx.fillRect(-10, -4, 26, 9);
    ctx.fillStyle = '#334155';
    ctx.fillRect(-9, -3, 7, 5); // stock
    ctx.fillStyle = '#475569';
    ctx.fillRect(-2, -3, 11, 5); // receiver
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(2, 2, 4, 5); // curved magazine
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(9, -2, 8, 3); // barrel
    ctx.fillStyle = '#39FF14';
    ctx.fillRect(0, -4, 4, 1); // neon optic sight
  } else {
    // Pixel Tactical Pistol
    ctx.fillStyle = '#0B0B14';
    ctx.fillRect(-5, -4, 15, 10);
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(-4, -3, 13, 4); // slide
    ctx.fillStyle = '#334155';
    ctx.fillRect(-3, 1, 4, 5); // grip
    ctx.fillStyle = '#C8A2FF';
    ctx.fillRect(5, -3, 3, 1); // sight accent
  }
  ctx.restore();
}

function drawPixelFist(ctx, x, y, angle, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#140A24';
  ctx.fillRect(-7, -7, 14, 14);
  ctx.fillStyle = '#FACC15';
  ctx.fillRect(-5, -5, 10, 10);
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(-3, -4, 6, 3);
  ctx.restore();
}

function drawEntityOverheadHUD(ctx, entity) {
  const x = Math.round(entity.x);
  const y = Math.round(entity.y - entity.z - 38);
  const displayName = getDisplayCharName(entity.charDef);
  const isEliminated = entity.hp <= 0;

  ctx.save();
  ctx.font = '8px "Press Start 2P", monospace';
  ctx.textAlign = 'center';

  if (isEliminated) {
    ctx.fillStyle = '#0D0818';
    ctx.fillText(displayName, x + 1, y - 3);
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(displayName, x, y - 4);

    // Short TR/EN eliminated caption below the character
    const caption = typeof t === 'function' ? t('eliminatedLabel') : 'ELENDİ';
    const cy = Math.round(entity.y + 30);
    ctx.font = '7px "Press Start 2P", monospace';
    const tw = Math.max(58, ctx.measureText(caption).width + 10);
    ctx.fillStyle = 'rgba(20, 10, 36, 0.88)';
    ctx.fillRect(Math.round(x - tw / 2), cy - 9, tw, 13);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1;
    ctx.strokeRect(Math.round(x - tw / 2), cy - 9, tw, 13);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(caption, x, cy + 1);
    ctx.restore();
    return;
  }

  ctx.fillStyle = '#0D0818';
  ctx.fillText(displayName, x + 1, y - 7);
  ctx.fillStyle = entity.isPlayer ? '#39FF14' : '#FFD1DC';
  ctx.fillText(displayName, x, y - 8);

  const barW = 38;
  const barH = 6;
  const bx = x - Math.floor(barW / 2);
  ctx.fillStyle = '#0D0818';
  ctx.fillRect(bx - 1, y - 3, barW + 2, barH + 2);
  ctx.fillStyle = '#2B173D';
  ctx.fillRect(bx, y - 2, barW, barH);

  const hpRatio = Math.max(0, entity.hp / entity.maxHp);
  ctx.fillStyle = entity.isPlayer
    ? (hpRatio > 0.35 ? '#39FF14' : '#FF3355')
    : '#FF3355';
  ctx.fillRect(bx, y - 2, Math.round(barW * hpRatio), barH);
  ctx.restore();
}

/**
 * Draws Emre Hoca's thrown AI Cover art projectiles (Claude AI, Gemini, Antigravity)
 * using the generated cover art from resimler/ framed as an arcade cartridge!
 */
function drawAICoverProjectile(ctx, weaponId, x, y, spinTime, scale = 1) {
  const cover = BOSS_AI_COVERS.find((c) => c.id === weaponId) || BOSS_AI_COVERS[0];
  const img = BOSS_IMAGES[cover.imgKey];

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Outer glow
  ctx.fillStyle = cover.glowColor;
  ctx.fillRect(-19, -19, 38, 38);

  ctx.save();
  ctx.rotate(Math.sin(spinTime * 7) * 0.18);

  // Cartridge outer dark pixel border + colored neon frame
  ctx.fillStyle = '#0E071B';
  ctx.fillRect(-16, -16, 32, 32);
  ctx.fillStyle = cover.borderColor;
  ctx.fillRect(-14, -14, 28, 28);

  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, -12, -12, 24, 24);
  } else {
    ctx.fillStyle = '#1D0F36';
    ctx.fillRect(-12, -12, 24, 24);
  }
  ctx.restore();

  // Readable mini label tag beneath cover when full-size in flight
  if (scale >= 0.9) {
    ctx.font = '6px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0E071B';
    ctx.fillRect(-24, 15, 48, 10);
    ctx.fillStyle = cover.borderColor;
    ctx.fillText(cover.label, 0, 23);
  }

  ctx.restore();
}

/**
 * Draws all projectile types:
 * - 6 student signature projectiles
 * - M4 & Pistol bullets
 * - Emre Hoca's 3 AI Cover projectiles (ai_claude, ai_gemini, ai_antigravity)
 */
function drawSignatureProjectile(ctx, weaponId, x, y, angle, spinTime, scale = 1) {
  if (weaponId && weaponId.startsWith('ai_')) {
    drawAICoverProjectile(ctx, weaponId, x, y, spinTime, scale);
    return;
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  switch (weaponId) {
    case 'm4': {
      ctx.rotate(angle);
      ctx.fillStyle = 'rgba(57, 255, 20, 0.35)';
      ctx.fillRect(-11, -4, 20, 8);
      ctx.fillStyle = '#0B0B14';
      ctx.fillRect(-7, -3, 14, 6);
      ctx.fillStyle = '#39FF14';
      ctx.fillRect(-6, -2, 12, 4);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(2, -1, 4, 2);
      break;
    }

    case 'pistol': {
      ctx.rotate(angle);
      ctx.fillStyle = '#0B0B14';
      ctx.fillRect(-6, -4, 12, 8);
      ctx.fillStyle = '#C8A2FF';
      ctx.fillRect(-5, -3, 10, 6);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(1, -2, 3, 3);
      break;
    }

    case 'soccer': {
      ctx.rotate(spinTime * 11);
      ctx.fillStyle = '#0B0B14';
      ctx.fillRect(-9, -9, 18, 18);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(-7, -8, 14, 16);
      ctx.fillRect(-8, -7, 16, 14);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-3, -3, 6, 6);
      ctx.fillRect(-7, -6, 3, 3);
      ctx.fillRect(4, -6, 3, 3);
      ctx.fillRect(-6, 4, 3, 3);
      ctx.fillRect(4, 4, 3, 3);
      break;
    }

    case 'basketball': {
      ctx.rotate(spinTime * 9);
      ctx.fillStyle = '#1C0D06';
      ctx.fillRect(-10, -10, 20, 20);
      ctx.fillStyle = '#F97316';
      ctx.fillRect(-8, -9, 16, 18);
      ctx.fillRect(-9, -8, 18, 16);
      ctx.fillStyle = '#FDBA74';
      ctx.fillRect(-5, -6, 4, 3);
      ctx.fillStyle = '#1C0D06';
      ctx.fillRect(-8, -1, 16, 2);
      ctx.fillRect(-1, -8, 2, 16);
      ctx.fillRect(-6, -6, 2, 12);
      ctx.fillRect(4, -6, 2, 12);
      break;
    }

    case 'nailpolish': {
      ctx.rotate(spinTime * 10);
      ctx.fillStyle = 'rgba(244, 114, 182, 0.35)';
      ctx.fillRect(-10, -10, 20, 20);
      ctx.fillStyle = '#140A24';
      ctx.fillRect(-6, -3, 12, 12);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-3, -10, 6, 7);
      ctx.fillStyle = '#4B5563';
      ctx.fillRect(-2, -9, 2, 5);
      ctx.fillStyle = '#EC4899';
      ctx.fillRect(-5, -2, 10, 10);
      ctx.fillStyle = '#F9A8D4';
      ctx.fillRect(-4, -1, 3, 7);
      break;
    }

    case 'terea': {
      ctx.rotate(angle + spinTime * 6);
      ctx.fillStyle = 'rgba(192, 132, 252, 0.4)';
      ctx.fillRect(-12, -8, 24, 16);
      ctx.fillStyle = '#140A24';
      ctx.fillRect(-9, -6, 18, 12);
      ctx.fillStyle = '#7E22CE';
      ctx.fillRect(-8, -5, 16, 10);
      ctx.fillStyle = '#C084FC';
      ctx.fillRect(-6, -4, 8, 8);
      ctx.fillStyle = '#F3E8FF';
      ctx.fillRect(3, -4, 4, 8);
      break;
    }

    case 'football': {
      ctx.rotate(angle);
      ctx.fillStyle = '#1A0C06';
      ctx.fillRect(-11, -7, 22, 14);
      ctx.fillStyle = '#9A461D';
      ctx.fillRect(-9, -5, 18, 10);
      ctx.fillRect(-11, -3, 22, 6);
      ctx.fillStyle = '#B85B2E';
      ctx.fillRect(-6, -4, 12, 3);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(-7, -4, 2, 8);
      ctx.fillRect(5, -4, 2, 8);
      ctx.fillRect(-3, -1, 6, 2);
      ctx.fillRect(-2, -3, 1, 5);
      ctx.fillRect(0, -3, 1, 5);
      ctx.fillRect(2, -3, 1, 5);
      break;
    }

    case 'dancehoop': {
      ctx.rotate(spinTime * 12);
      ctx.strokeStyle = '#F472B6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(-16, Math.sin(spinTime * 20) * 6);
      ctx.stroke();

      ctx.strokeStyle = '#0B0B1A';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#E879F9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI);
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}

/**
 * Renders a static pixel preview icon of any weapon (signature object, M4, Pistol, or Punch)
 * onto a small UI canvas.
 */
function renderWeaponIconToCanvas(canvas, weaponId) {
  if (!canvas) return;
  const cctx = canvas.getContext('2d');
  cctx.imageSmoothingEnabled = false;
  cctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  if (weaponId === 'm4') {
    cctx.save();
    cctx.scale(1.25, 1.25);
    drawHeldGunPixel(cctx, 'm4', cx / 1.25 - 3, cy / 1.25, -0.25);
    cctx.restore();
  } else if (weaponId === 'pistol') {
    cctx.save();
    cctx.scale(1.45, 1.45);
    drawHeldGunPixel(cctx, 'pistol', cx / 1.45 - 2, cy / 1.45, -0.25);
    cctx.restore();
  } else if (weaponId === 'punch') {
    drawPixelFist(cctx, cx, cy, -0.3, 1.65);
  } else {
    drawSignatureProjectile(cctx, weaponId, cx, cy, -0.35, 0.2, 1.45);
  }
}

/**
 * Draws a player-placed defensive Purple Cover Block (Mor Siper) that stops enemy projectiles.
 */
function drawPurpleCoverBlock(ctx, block, reducedMotion = false) {
  const x = Math.round(block.x);
  const y = Math.round(block.y);
  const w = Math.round(block.w);
  const h = Math.round(block.h);
  const flash = !reducedMotion && block.hitFlashTimer > 0;

  ctx.save();
  // Ground shadow
  ctx.fillStyle = 'rgba(20, 10, 36, 0.42)';
  ctx.fillRect(x + 3, y + 4, w, h);

  // Outer glowing border
  ctx.fillStyle = flash ? '#FFFFFF' : '#140A24';
  ctx.fillRect(x - 2, y - 2, w + 4, h + 4);

  // Main rich purple cover fill
  ctx.fillStyle = flash ? '#E9DCFF' : '#7E22CE';
  ctx.fillRect(x, y, w, h);

  // Top/left neon lilac highlight & pixel energy brick lines
  ctx.fillStyle = '#C8A2FF';
  ctx.fillRect(x, y, w, 3);
  ctx.fillRect(x, y, 3, h);

  ctx.fillStyle = '#581C87';
  ctx.fillRect(x, y + h - 4, w, 4);
  ctx.fillRect(x + w - 3, y, 3, h);

  // Inner pixel energy grid
  ctx.fillStyle = 'rgba(233, 220, 255, 0.35)';
  if (w >= h) {
    for (let gx = x + 12; gx < x + w - 6; gx += 14) {
      ctx.fillRect(gx, y + 4, 2, h - 8);
    }
  } else {
    for (let gy = y + 12; gy < y + h - 6; gy += 14) {
      ctx.fillRect(x + 4, gy, w - 8, 2);
    }
  }

  // Small HP bar above the purple cover block
  const barW = Math.min(44, w);
  const bx = Math.round(x + (w - barW) / 2);
  const by = y - 8;
  ctx.fillStyle = '#140A24';
  ctx.fillRect(bx - 1, by - 1, barW + 2, 5);
  const ratio = Math.max(0, block.hp / block.maxHp);
  ctx.fillStyle = '#C8A2FF';
  ctx.fillRect(bx, by, Math.round(barW * ratio), 3);

  ctx.restore();
}

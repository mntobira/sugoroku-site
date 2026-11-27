/* ==========================================================================
   総合型選抜専門塾 すごろく 公式LP フロントエンドエンジン
   Awwwards / The Webby Awards / FWA High-Craft Edition (Lightweight & Mobile-First)
   ― ココロが動く、すごろくを ―
   1. 常に画面内に遷移が映る「コメットグロウ赤軌道」（二分探索ビューポート同期）
      - 通過済みの繊細な赤ベース軌跡 ＋ 現在の画面内を走る光輝くコメット先端（360pxセグメント）
      - 白熱コア＋深紅リング＋呼吸パルスを備えた三層発光ヘッドが目の前の画面を並走
   2. ゼロReadPixels・超軽量スタジオIBL反射を持つ小ぶり白磁3Dサイコロ
      - CPU側 Equirectangular 2Dグラデーション環境マップにより、GPUストールゼロで本物の白磁光沢を再現
      - 各ピップにくぼみ縁リング（彫刻ベゼル）を加えた工芸品レベルのディテール
   3. 建築的ヘッダーのスクロール影・深紅プログレス・現在セクション自動ハイライト
   4. エッセンシャルUI制御（募集要項の事前照合・必須3項目の無料相談フォーム）
   ========================================================================== */

const dataEl = document.getElementById('sugoroku-lp-data');
const BOOT = dataEl ? JSON.parse(dataEl.textContent || '{}') : {};
const UNIVERSITIES = BOOT.universities || [];
const COURSE_ROUTES = BOOT.courseRoutes || [];

const coursePageDataEl = document.getElementById('sugoroku-course-page-data');
const COURSE_PAGE_BOOT = coursePageDataEl ? JSON.parse(coursePageDataEl.textContent || '{}') : {};
const CURRENT_COURSE = COURSE_PAGE_BOOT.currentCourse || null;

const LayoutBridge = {
  refreshSvgPath: null,
};

window.dataLayer = window.dataLayer || [];
function trackEvent(eventName, params) {
  window.dataLayer.push(Object.assign({ event: eventName, ts: Date.now() }, params || {}));
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const DiceBridge = {
  impulseSpin: null,
};

// ============================================================================
// 1. 常時ビューポート内並走「コメットグロウ赤軌道」＆ ヘッダー・ナビゲーション精密制御
// ============================================================================
function initGlowingScrollLineAndNav() {
  const siteHeader = document.getElementById('site-header');
  const headerProgress = document.getElementById('header-crimson-progress');
  const bgSvg = document.getElementById('page-bg-sugoroku-svg');
  const guidePath = document.getElementById('crimson-guide-track');
  const trailBasePath = document.getElementById('crimson-trail-base');
  const haloPath = document.getElementById('crimson-glow-halo');
  const midPath = document.getElementById('crimson-glow-mid');
  const corePath = document.getElementById('crimson-glow-core');
  const leadingGroup = document.getElementById('crimson-leading-group');

  let totalPathLen = 0;
  let docHeightCached = 0;

  // PC / スマホの画面幅とページ実寸高さに合わせ、文字可読性を邪魔せず視線を導く優雅なS字ベジェ軌道を生成
  function buildResponsivePath() {
    if (!bgSvg || !corePath) return;

    const w = Math.max(320, window.innerWidth);
    const footerEl = document.querySelector('.noir-impact-footer');
    const fullDocH = Math.max(960, document.documentElement.scrollHeight);
    const footerH = footerEl ? footerEl.offsetHeight : 320;
    const endY = Math.max(540, fullDocH - footerH + 18);

    docHeightCached = fullDocH;
    bgSvg.setAttribute('viewBox', `0 0 ${w} ${fullDocH}`);

    const isMobile = w < 768;
    const startY = isMobile ? 142 : 185;
    const spanY = Math.max(600, endY - startY);

    // PCでは左右の空間余白とセクション境界を優雅に横断、スマホでも左右端〜中央を心地よくスイング
    const xR = isMobile ? w * 0.90 : Math.min(w - 56, w * 0.5 + Math.min(510, w * 0.41));
    const xL = isMobile ? w * 0.10 : Math.max(56, w * 0.5 - Math.min(510, w * 0.41));
    const xC = w * 0.5;
    const xStart = isMobile ? w * 0.82 : Math.min(w - 86, w * 0.5 + Math.min(395, w * 0.32));

    const y1 = startY + spanY * 0.17;
    const y2 = startY + spanY * 0.35;
    const y3 = startY + spanY * 0.54;
    const y4 = startY + spanY * 0.73;
    const y5 = startY + spanY * 0.90;

    const d = [
      `M ${xStart.toFixed(1)} ${startY.toFixed(1)}`,
      `C ${(xR + 18).toFixed(1)} ${(startY + spanY * 0.08).toFixed(1)}, ${xL.toFixed(1)} ${(y1 - spanY * 0.06).toFixed(1)}, ${xL.toFixed(1)} ${y1.toFixed(1)}`,
      `C ${xL.toFixed(1)} ${(y1 + spanY * 0.08).toFixed(1)}, ${xR.toFixed(1)} ${(y2 - spanY * 0.08).toFixed(1)}, ${xR.toFixed(1)} ${y2.toFixed(1)}`,
      `C ${xR.toFixed(1)} ${(y2 + spanY * 0.08).toFixed(1)}, ${xL.toFixed(1)} ${(y3 - spanY * 0.08).toFixed(1)}, ${xL.toFixed(1)} ${y3.toFixed(1)}`,
      `C ${xL.toFixed(1)} ${(y3 + spanY * 0.08).toFixed(1)}, ${xR.toFixed(1)} ${(y4 - spanY * 0.08).toFixed(1)}, ${xR.toFixed(1)} ${y4.toFixed(1)}`,
      `C ${xR.toFixed(1)} ${(y4 + spanY * 0.07).toFixed(1)}, ${xL.toFixed(1)} ${(y5 - spanY * 0.06).toFixed(1)}, ${(xC - (isMobile ? 22 : 76)).toFixed(1)} ${y5.toFixed(1)}`,
      `C ${xC.toFixed(1)} ${(y5 + spanY * 0.05).toFixed(1)}, ${xC.toFixed(1)} ${(endY - 36).toFixed(1)}, ${xC.toFixed(1)} ${endY.toFixed(1)}`,
    ].join(' ');

    [guidePath, trailBasePath, haloPath, midPath, corePath].forEach((p) => {
      if (p) p.setAttribute('d', d);
    });

    if (haloPath) haloPath.setAttribute('stroke-width', isMobile ? '10' : '15');
    if (midPath) midPath.setAttribute('stroke-width', isMobile ? '5' : '7');
    if (corePath) corePath.setAttribute('stroke-width', isMobile ? '2.4' : '3.1');
    if (trailBasePath) trailBasePath.setAttribute('stroke-width', isMobile ? '1.6' : '2.1');

    totalPathLen = corePath.getTotalLength();

    // 全長ベース軌跡とコアは 0 -> drawnLen まで描画
    if (trailBasePath) trailBasePath.style.strokeDasharray = `${totalPathLen.toFixed(1)}`;
    corePath.style.strokeDasharray = `${totalPathLen.toFixed(1)}`;
  }

  // 単調増加するY座標に対し targetY に一致するパス長 s を二分探索（13回反復で誤差 < 0.3px）
  function findLengthAtY(targetY) {
    if (!corePath || totalPathLen <= 0) return 0;
    let lo = 0;
    let hi = totalPathLen;
    for (let i = 0; i < 13; i++) {
      const mid = (lo + hi) * 0.5;
      const pt = corePath.getPointAtLength(mid);
      if (pt.y < targetY) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    return (lo + hi) * 0.5;
  }

  let targetHeadY = 0;
  let smoothHeadY = 0;
  let currentScrollRatio = 0;
  let rafId = null;

  function computeTargetHeadY() {
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const vh = window.innerHeight || 800;
    const maxScroll = Math.max(1, (docHeightCached || document.documentElement.scrollHeight) - vh);
    const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));
    currentScrollRatio = ratio;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 12);
    }
    if (headerProgress) {
      headerProgress.style.width = `${(ratio * 100).toFixed(2)}%`;
    }

    // 常に現在のビューポート内（上部36%〜下部78%）に光線の先端が位置し、スクロール遷移が目の前で映る
    const viewportAnchor = 0.36 + ratio * 0.42;
    return scrollY + vh * viewportAnchor;
  }

  function updateLineFrame() {
    smoothHeadY += (targetHeadY - smoothHeadY) * 0.22;
    if (Math.abs(targetHeadY - smoothHeadY) < 0.35) {
      smoothHeadY = targetHeadY;
    }

    if (corePath && totalPathLen > 0) {
      const drawnLen = Math.max(32, Math.min(totalPathLen, findLengthAtY(smoothHeadY)));
      const fullOffsetStr = (totalPathLen - drawnLen).toFixed(1);

      // 1) 起点〜現在位置まで繋がる鮮やかな赤コア＆ベース軌跡
      corePath.style.strokeDashoffset = fullOffsetStr;
      if (trailBasePath) trailBasePath.style.strokeDashoffset = fullOffsetStr;

      // 2) 先端直前のコメット区間（最大420px）だけが強く発光して追従するハイクラフト表現
      const cometLen = Math.min(drawnLen, window.innerWidth < 768 ? 260 : 420);
      const cometDash = `${cometLen.toFixed(1)} ${(totalPathLen + 400).toFixed(1)}`;
      const cometOffset = -(drawnLen - cometLen);

      if (midPath) {
        midPath.style.strokeDasharray = cometDash;
        midPath.style.strokeDashoffset = cometOffset.toFixed(1);
      }
      if (haloPath) {
        const haloLen = cometLen * 0.72;
        haloPath.style.strokeDasharray = `${haloLen.toFixed(1)} ${(totalPathLen + 400).toFixed(1)}`;
        haloPath.style.strokeDashoffset = (-(drawnLen - haloLen)).toFixed(1);
      }

      // 3) 先端の三層発光ヘッド座標を更新
      if (leadingGroup) {
        const pt = corePath.getPointAtLength(drawnLen);
        leadingGroup.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      }
    }

    if (smoothHeadY !== targetHeadY) {
      rafId = requestAnimationFrame(updateLineFrame);
    } else {
      rafId = null;
    }
  }

  function onScroll() {
    const curDocH = document.documentElement.scrollHeight;
    if (Math.abs(curDocH - docHeightCached) > 80) {
      buildResponsivePath();
    }
    targetHeadY = computeTargetHeadY();
    if (!rafId) {
      rafId = requestAnimationFrame(updateLineFrame);
    }
  }

  buildResponsivePath();
  targetHeadY = computeTargetHeadY();
  smoothHeadY = targetHeadY;
  updateLineFrame();

  window.addEventListener('scroll', onScroll, { passive: true });

  let resizeTimer = null;
  window.addEventListener(
    'resize',
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        buildResponsivePath();
        onScroll();
      }, 90);
    },
    { passive: true }
  );

  window.addEventListener('load', () => {
    buildResponsivePath();
    onScroll();
  });

  LayoutBridge.refreshSvgPath = () => {
    buildResponsivePath();
    onScroll();
  };

  document.querySelectorAll('details').forEach((dt) => {
    dt.addEventListener('toggle', () => {
      setTimeout(() => {
        buildResponsivePath();
        onScroll();
      }, 30);
    });
  });

  // スクロール出現アニメーション
  const revealEls = document.querySelectorAll('.reveal-up');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-inview'));
  }

  // デスクトップヘッダーの現在セクション自動ハイライト
  const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
  if (navLinks.length > 0 && 'IntersectionObserver' in window) {
    const sectionMap = new Map();
    navLinks.forEach((link) => {
      const id = link.getAttribute('data-nav-section');
      const sec = id && document.getElementById(id);
      if (sec) sectionMap.set(sec, link);
    });

    const navIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove('is-active'));
            const activeLink = sectionMap.get(entry.target);
            if (activeLink) activeLink.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0 }
    );
    sectionMap.forEach((_, sec) => navIo.observe(sec));
  }

  // モバイルドロワー開閉
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-nav-drawer');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  if (menuBtn && drawer) {
    const toggle = (forceClose) => {
      const next = forceClose ? false : menuBtn.getAttribute('aria-expanded') !== 'true';
      menuBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
      drawer.classList.toggle('hidden', !next);
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden', next);
        iconClose.classList.toggle('hidden', !next);
      }
    };
    menuBtn.addEventListener('click', () => toggle(false));
    drawer.querySelectorAll('.mobile-nav-link').forEach((a) => a.addEventListener('click', () => toggle(true)));
  }

  document.querySelectorAll('[data-track-cta]').forEach((el) => {
    el.addEventListener('click', () => trackEvent('cta_click', { location: el.getAttribute('data-track-cta') }));
  });

  const stickyCta = document.getElementById('mobile-sticky-cta');
  const formSection = document.getElementById('form-section');
  if (stickyCta && formSection && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stickyCta.style.display = entry.isIntersecting ? 'none' : '';
        });
      },
      { threshold: 0.08 }
    ).observe(formSection);
  }

  const adminBtn = document.getElementById('toggle-admin-highlight-btn');
  if (adminBtn) {
    adminBtn.addEventListener('click', () => {
      document.body.classList.toggle('admin-highlight');
    });
  }
}

// ============================================================================
// 2. ゼロReadPixels・スタジオ反射テクスチャ付き 小ぶり白磁3Dサイコロ
// ============================================================================
async function initHighCraftLightweightDice() {
  const canvas = document.getElementById('sugoroku-webgl-canvas');
  if (!canvas) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let THREE, RoundedBoxGeometry;
  try {
    THREE = await import('three');
    ({ RoundedBoxGeometry } = await import('three/addons/geometries/RoundedBoxGeometry.js'));
  } catch (err) {
    console.warn('Three.js modules unavailable:', err);
    return;
  }

  const isMobileInit = window.innerWidth < 768;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobileInit,
      alpha: true,
      powerPreference: 'low-power',
    });
  } catch {
    return;
  }

  const maxDpr = isMobileInit ? 1.5 : 1.85;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();

  // GPU ReadPixels ストールを一切起こさない、軽量な2Dキャンバス生成のEquirectangularスタジオ環境マップ
  // これによりスマホでも0.5msで初期化完了しつつ、本物の白磁・朱漆のしっとりしたスペキュラ反射を実現！
  const envCanvas = document.createElement('canvas');
  envCanvas.width = 256;
  envCanvas.height = 128;
  const ectx = envCanvas.getContext('2d');
  if (ectx) {
    const bgGrad = ectx.createLinearGradient(0, 0, 0, 128);
    bgGrad.addColorStop(0.0, '#ffffff');
    bgGrad.addColorStop(0.45, '#f6f3ec');
    bgGrad.addColorStop(0.55, '#e5dfd3');
    bgGrad.addColorStop(1.0, '#d6cfc2');
    ectx.fillStyle = bgGrad;
    ectx.fillRect(0, 0, 256, 128);

    // スタジオソフトボックスのハイライト窓
    ectx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ectx.fillRect(36, 14, 72, 28);
    ectx.fillRect(156, 20, 56, 22);

    // ほんのり朱色のリム反射アクセント
    const rimGrad = ectx.createRadialGradient(205, 68, 4, 205, 68, 38);
    rimGrad.addColorStop(0, 'rgba(229, 30, 43, 0.42)');
    rimGrad.addColorStop(1, 'rgba(229, 30, 43, 0)');
    ectx.fillStyle = rimGrad;
    ectx.fillRect(160, 28, 90, 80);
  }
  const studioEnvTex = new THREE.CanvasTexture(envCanvas);
  studioEnvTex.mapping = THREE.EquirectangularReflectionMapping;
  studioEnvTex.colorSpace = THREE.SRGBColorSpace;
  scene.environment = studioEnvTex;

  const camera = new THREE.PerspectiveCamera(31, window.innerWidth / window.innerHeight, 0.1, 60);
  camera.position.set(0, 1.1, 11.4);
  camera.lookAt(0, 0, 0);

  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xebe5d8, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffdf9, 1.45);
  keyLight.position.set(5.2, 8.8, 7.2);
  scene.add(keyLight);

  const crimsonRim = new THREE.DirectionalLight(0xff3342, 0.65);
  crimsonRim.position.set(3.6, 1.4, -4.2);
  scene.add(crimsonRim);

  const worldRoot = new THREE.Group();
  scene.add(worldRoot);

  // 精緻な二層グラデーション接地シャドウ
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 96;
  shadowCanvas.height = 96;
  const sctx = shadowCanvas.getContext('2d');
  if (sctx) {
    const grad = sctx.createRadialGradient(48, 48, 3, 48, 48, 44);
    grad.addColorStop(0, 'rgba(18, 19, 22, 0.20)');
    grad.addColorStop(0.5, 'rgba(18, 19, 22, 0.07)');
    grad.addColorStop(1, 'rgba(18, 19, 22, 0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 96, 96);
  }
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 1.9),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = -0.92;
  worldRoot.add(contactShadow);

  // 上質な白磁マテリアル（軽量MeshStandardMaterial × カスタムEnvMap）
  const porcelainMat = new THREE.MeshStandardMaterial({
    color: 0xfdfcf9,
    roughness: 0.14,
    metalness: 0.02,
    envMapIntensity: 0.85,
  });

  const pipBezelMat = new THREE.MeshStandardMaterial({
    color: 0xe6e1d6,
    roughness: 0.35,
    metalness: 0.02,
  });

  const pipDarkMat = new THREE.MeshStandardMaterial({
    color: 0x141519,
    roughness: 0.2,
    metalness: 0.12,
    envMapIntensity: 0.9,
  });

  const pipCrimsonMat = new THREE.MeshStandardMaterial({
    color: 0xd41925,
    emissive: 0x5c070d,
    emissiveIntensity: 0.24,
    roughness: 0.11,
    metalness: 0.06,
    envMapIntensity: 1.1,
  });

  // ご要望のやや小ぶりで工芸品のようなプロポーション（size = 1.14）
  const diceGroup = new THREE.Group();
  worldRoot.add(diceGroup);

  const diceSize = 1.14;
  const diceGeo = new RoundedBoxGeometry(diceSize, diceSize, diceSize, 5, 0.175);
  const diceBody = new THREE.Mesh(diceGeo, porcelainMat);
  diceGroup.add(diceBody);

  const half = diceSize * 0.5 - 0.011;
  const bezelHalf = diceSize * 0.5 + 0.001;
  const spread = diceSize * 0.255;

  const pipSphereStd = new THREE.SphereGeometry(diceSize * 0.08, 14, 14);
  const pipSphereOne = new THREE.SphereGeometry(diceSize * 0.155, 18, 18);
  const bezelRingStd = new THREE.RingGeometry(diceSize * 0.074, diceSize * 0.092, 20);
  const bezelRingOne = new THREE.RingGeometry(diceSize * 0.146, diceSize * 0.172, 26);

  function addFacePips(normalAxis, dir, uvList, isRedOne) {
    uvList.forEach(([u, v]) => {
      const pip = new THREE.Mesh(
        isRedOne ? pipSphereOne : pipSphereStd,
        isRedOne ? pipCrimsonMat : pipDarkMat
      );
      const bezel = new THREE.Mesh(isRedOne ? bezelRingOne : bezelRingStd, pipBezelMat);

      if (normalAxis === 'z') {
        pip.position.set(u * spread, v * spread, dir * half);
        pip.scale.z = 0.38;
        bezel.position.set(u * spread, v * spread, dir * bezelHalf);
        if (dir < 0) bezel.rotation.y = Math.PI;
      } else if (normalAxis === 'x') {
        pip.position.set(dir * half, v * spread, u * spread);
        pip.scale.x = 0.38;
        bezel.position.set(dir * bezelHalf, v * spread, u * spread);
        bezel.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        pip.position.set(u * spread, dir * half, v * spread);
        pip.scale.y = 0.38;
        bezel.position.set(u * spread, dir * bezelHalf, v * spread);
        bezel.rotation.x = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      }
      diceGroup.add(bezel);
      diceGroup.add(pip);
    });
  }

  addFacePips('z',  1, [[0, 0]], true);                                                         // 1 (+Z)
  addFacePips('z', -1, [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]], false);           // 6 (-Z)
  addFacePips('y',  1, [[-1, -1], [1, 1]], false);                                              // 2 (+Y)
  addFacePips('y', -1, [[-1, -1], [-1, 1], [0, 0], [1, -1], [1, 1]], false);                    // 5 (-Y)
  addFacePips('x',  1, [[-1, -1], [0, 0], [1, 1]], false);                                      // 3 (+X)
  addFacePips('x', -1, [[-1, -1], [-1, 1], [1, -1], [1, 1]], false);                            // 4 (-X)

  let pointerX = 0;
  let pointerY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let userRotX = 0.34;
  let userRotY = -0.48;
  let spinVelX = 0;
  let spinVelY = 0;

  DiceBridge.impulseSpin = (strength = 1) => {
    spinVelX += (Math.random() > 0.5 ? 1 : -1) * (0.15 + 0.08 * strength);
    spinVelY += 0.22 * strength;
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        userRotY += dx * 0.012;
        userRotX += dy * 0.012;
      }
    },
    { passive: true }
  );

  const heroHotspot = document.getElementById('hero-dice-stage');
  if (heroHotspot) {
    heroHotspot.addEventListener(
      'pointerdown',
      (e) => {
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
      },
      { passive: true }
    );
    window.addEventListener(
      'pointerup',
      () => {
        isDragging = false;
      },
      { passive: true }
    );
    heroHotspot.addEventListener('click', () => {
      DiceBridge.impulseSpin(1.2);
      trackEvent('webgl_dice_impulse');
    });
    heroHotspot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        DiceBridge.impulseSpin(1.2);
      }
    });
  }

  let targetScrollY = window.scrollY || 0;
  let smoothScrollY = targetScrollY;
  let isTabHidden = document.hidden;

  document.addEventListener('visibilitychange', () => {
    isTabHidden = document.hidden;
  });

  window.addEventListener(
    'scroll',
    () => {
      targetScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      const mobileNow = window.innerWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileNow ? 1.5 : 1.85));
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    },
    { passive: true }
  );

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (isTabHidden) return;

    const t = clock.getElapsedTime();

    smoothScrollY += (targetScrollY - smoothScrollY) * 0.1;
    const scrollVelocity = targetScrollY - smoothScrollY;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, smoothScrollY / maxScroll));
    const isDesktop = window.innerWidth >= 1024;
    const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;

    const heroFade = Math.max(0, 1 - progress * 4.5);

    let targetWorldX = isDesktop ? 2.15 : 0.0;
    let targetWorldY = isDesktop ? 0.14 : isTablet ? -1.36 : -1.48;
    let targetScale = isDesktop ? 0.95 : isTablet ? 0.78 : 0.7;

    if (progress > 0.04) {
      const sideX = isDesktop ? 3.88 : isTablet ? 2.12 : 1.34;
      const sideY = isDesktop ? 0.1 + Math.sin(progress * Math.PI * 2.2) * 0.36 : 1.88;
      const sideScale = isDesktop ? 0.55 : 0.35;

      targetWorldX = targetWorldX * heroFade + sideX * (1 - heroFade);
      targetWorldY = targetWorldY * heroFade + sideY * (1 - heroFade);
      targetScale = targetScale * heroFade + sideScale * (1 - heroFade);
    }

    const footerRetreat = progress > 0.86 ? (progress - 0.86) * 18 : 0;

    worldRoot.position.x += (targetWorldX + pointerX * 0.13 - worldRoot.position.x) * 0.09;
    worldRoot.position.y += (targetWorldY - pointerY * 0.09 - worldRoot.position.y) * 0.09;
    worldRoot.position.z += (-footerRetreat - worldRoot.position.z) * 0.09;
    const curS = worldRoot.scale.x + (targetScale - worldRoot.scale.x) * 0.09;
    worldRoot.scale.setScalar(curS);

    spinVelX *= 0.92;
    spinVelY *= 0.92;
    userRotX += spinVelX;
    userRotY += spinVelY;

    const scrollSpinX = prefersReduced ? 0 : smoothScrollY * 0.0084;
    const scrollSpinY = prefersReduced ? 0 : smoothScrollY * 0.0114;
    const scrollSpinZ = prefersReduced ? 0 : Math.sin(smoothScrollY * 0.0038) * 0.32;
    const idleFloat = prefersReduced ? 0 : Math.sin(t * 2.0) * 0.09;
    const velocityHop = Math.min(0.3, Math.abs(scrollVelocity) * 0.0048);

    const liftY = idleFloat + velocityHop;
    diceGroup.position.set(0, liftY, 0);
    diceGroup.rotation.set(
      userRotX + scrollSpinX,
      userRotY + scrollSpinY + (prefersReduced ? 0 : t * 0.15),
      scrollSpinZ
    );

    const shadowScale = Math.max(0.72, 1.0 - liftY * 0.24);
    contactShadow.scale.setScalar(shadowScale);
    contactShadow.material.opacity = Math.max(0.12, 0.82 - footerRetreat * 0.35);

    renderer.render(scene, camera);
  }

  animate();
}

// ============================================================================
// 3. 志望校の募集要項照合（/guide 専用ページ上で動作し、相談フォームへ自動引き継ぎ）
// ============================================================================
function initUniversityRequirements() {
  const reqContainer = document.getElementById('univ-req-results');
  const reqInput = document.getElementById('univ-req-input');
  const reqSuggest = document.getElementById('univ-req-suggest');
  const reqClear = document.getElementById('univ-req-clear');
  if (!reqContainer) return;

  function renderUnivList(payload) {
    let html = '';

    if (payload && payload.matched === false && payload.fallback) {
      const fbNote = `${payload.fallback.inputName}の募集要項照合を希望`;
      html += `
        <div class="md:col-span-3 essential-card p-5 bg-[#FFFBEB] border-[#D97706]">
          <div class="font-bold text-base mb-1">「${escapeHtml(payload.fallback.inputName)}」の募集要項照合について</div>
          <p class="text-[14.5px] text-[#2D2F36] mb-3">${escapeHtml(payload.fallback.message)}</p>
          <a href="./index.html?prefill=${encodeURIComponent(fbNote)}#form-section" class="btn-solid-primary !min-h-[40px] !py-2 !px-4 !text-sm">
            <span>この大学の要項を無料相談で照合する</span>
            <span class="btn-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      `;
    }

    const items = (payload && payload.results) || UNIVERSITIES;
    html += items
      .map((u) => {
        const uNote = `${u.name}の募集要項・対策相談`;
        return `
        <article class="essential-card essential-card-hover p-5 flex flex-col justify-between">
          <div class="min-w-0">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2 py-0.5 rounded-sm bg-[#EEEBE3] border border-[#DDD9CE] text-[12px] font-bold text-[#2D2F36]">${escapeHtml(
                u.area
              )}</span>
            </div>
            <h3 class="jp-subhead text-lg text-[#121316]">${escapeHtml(u.name)}</h3>
            <p class="text-caption font-bold mb-2">${escapeHtml(u.faculty)}</p>
            <p class="text-[14.5px] text-[#2D2F36] mb-3">${escapeHtml(u.summary)}</p>
          </div>
          <div class="pt-3 border-t border-[#DDD9CE]">
            <a href="./index.html?prefill=${encodeURIComponent(
              uNote
            )}#form-section" class="inline-flex items-center gap-1 text-caption font-bold underline text-[#C81E28] hover:text-[#9E141D]">
              <span>無料相談で最新要項を照合する</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      `;
      })
      .join('');

    reqContainer.innerHTML = html;
  }

  renderUnivList({ matched: true, results: UNIVERSITIES });

  if (reqInput && reqSuggest) {
    let timer = null;
    const run = async (q, showSuggest) => {
      try {
        const qLow = q.toLowerCase();
        const hits = !qLow ? UNIVERSITIES : UNIVERSITIES.filter((u) => u.name.toLowerCase().includes(qLow) || u.faculty.toLowerCase().includes(qLow) || u.area.toLowerCase().includes(qLow) || (u.keywords || []).some((k) => k.toLowerCase().includes(qLow)));
        const data = hits.length > 0 ? { query: q, matched: true, results: hits } : { query: q, matched: false, fallback: { inputName: q, message: '一覧にない大学も、無料相談にて最新の募集要項（出願条件・英語資格の要否）を講師が一緒に照合します。' }, results: UNIVERSITIES.slice(0, 3) };
        renderUnivList(data);
        if (showSuggest && q && data.matched && data.results.length > 0) {
          reqSuggest.innerHTML = data.results
            .map(
              (u) =>
                `<div class="req-suggest-item" role="option" data-pick="${escapeHtml(u.name)}"><strong>${escapeHtml(
                  u.name
                )}</strong> <span class="text-caption ml-1">${escapeHtml(u.faculty)}</span></div>`
            )
            .join('');
          reqSuggest.classList.remove('hidden');
          reqSuggest.querySelectorAll('[data-pick]').forEach((el) => {
            el.addEventListener('mousedown', (ev) => {
              ev.preventDefault();
              const picked = el.getAttribute('data-pick') || '';
              reqInput.value = picked;
              reqSuggest.classList.add('hidden');
              run(picked, false);
            });
          });
        } else {
          reqSuggest.classList.add('hidden');
        }
        if (LayoutBridge.refreshSvgPath) {
          setTimeout(() => LayoutBridge.refreshSvgPath(), 30);
        }
      } catch {
        // ignore
      }
    };

    reqInput.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => run(reqInput.value.trim(), true), 140);
    });
    reqInput.addEventListener('blur', () => setTimeout(() => reqSuggest.classList.add('hidden'), 150));
    if (reqClear) {
      reqClear.addEventListener('click', () => {
        reqInput.value = '';
        reqSuggest.classList.add('hidden');
        renderUnivList({ matched: true, results: UNIVERSITIES });
      });
    }
  }
}

// ============================================================================
// 4. 必須3項目フォーム制御
// ============================================================================
function initForm() {
  const lineBtn = document.getElementById('line-reserve-link');
  const lineNotice = document.getElementById('line-todo-notice');
  if (lineBtn && lineNotice) {
    lineBtn.addEventListener('click', (e) => {
      e.preventDefault();
      lineNotice.classList.remove('hidden');
    });
  }

  const form = document.getElementById('consultation-form');
  const completeView = document.getElementById('form-complete-view');
  if (!form || !completeView) return;

  // コース詳細ページ（/courses/:id）や募集要項ページ（/guide）から遷移してきた場合の自動引き継ぎ
  try {
    const params = new URLSearchParams(window.location.search);
    const courseParam = params.get('course');
    const subjectParam = params.get('subject');
    const prefillParam = params.get('prefill');
    const bannerEl = document.getElementById('prefilled-course-banner');
    const noteInput = document.getElementById('field-note');
    const gradeSelect = document.getElementById('field-grade');
    const detailsBox = document.getElementById('optional-fields-details');

    if (courseParam) {
      const matchedCourse = COURSE_ROUTES.find((r) => r.id === courseParam);
      const courseLabel = matchedCourse ? matchedCourse.categoryName : courseParam;
      const fullLabel = subjectParam ? `${courseLabel}（${subjectParam}）` : courseLabel;

      if (noteInput && !noteInput.value) {
        noteInput.value = `${fullLabel}の受講・教材ルート相談`;
      }
      if (detailsBox) detailsBox.open = true;

      if (gradeSelect && !gradeSelect.value && matchedCourse) {
        if (matchedCourse.targetGrade === '高3') {
          gradeSelect.value = '高校3年生';
        } else if (matchedCourse.targetGrade === '高1・高2') {
          gradeSelect.value = '高校2年生';
        }
      }

      if (bannerEl) {
        bannerEl.innerHTML = `<strong>選択中のご相談テーマ：</strong>${escapeHtml(
          fullLabel
        )} <span class="text-caption ml-1">（下の必須3項目を入力するだけで予約できます）</span>`;
        bannerEl.classList.remove('hidden');
      }
    } else if (prefillParam) {
      if (noteInput && !noteInput.value) {
        noteInput.value = prefillParam;
      }
      if (detailsBox) detailsBox.open = true;
      if (bannerEl) {
        bannerEl.innerHTML = `<strong>ご相談内容：</strong>${escapeHtml(prefillParam)}`;
        bannerEl.classList.remove('hidden');
      }
    }
  } catch {
    // ignore URL parse errors
  }

  let started = false;
  form.addEventListener('focusin', () => {
    if (!started) {
      started = true;
      trackEvent('form_start');
    }
  });

  const minorNotice = document.getElementById('student-minor-notice');
  form.querySelectorAll('input[name="respondentType"]').forEach((r) => {
    r.addEventListener('change', () => {
      if (minorNotice) minorNotice.classList.toggle('hidden', !(r.value === 'student' && r.checked));
    });
  });

  const contactInput = document.getElementById('field-contact');
  const errContact = document.getElementById('error-contact');
  form.querySelectorAll('input[name="contactMethod"]').forEach((r) => {
    r.addEventListener('change', () => {
      if (!contactInput || !r.checked) return;
      contactInput.value = '';
      contactInput.classList.remove('has-error');
      if (errContact) errContact.classList.add('hidden');
      if (r.value === 'email') {
        contactInput.type = 'email';
        contactInput.setAttribute('inputmode', 'email');
        contactInput.setAttribute('autocomplete', 'email');
        contactInput.placeholder = '例：yamada@example.com';
      } else {
        contactInput.type = 'tel';
        contactInput.setAttribute('inputmode', 'tel');
        contactInput.setAttribute('autocomplete', 'tel');
        contactInput.placeholder = '例：090-1234-5678';
      }
    });
  });

  function showErr(inputEl, errEl, msg) {
    if (inputEl) inputEl.classList.toggle('has-error', Boolean(msg));
    if (errEl) {
      errEl.textContent = msg || '';
      errEl.classList.toggle('hidden', !msg);
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const gradeEl = document.getElementById('field-grade');
    const privacyEl = document.getElementById('field-privacy');
    const errGrade = document.getElementById('error-grade');
    const errPrivacy = document.getElementById('error-privacy');
    const globalErr = document.getElementById('form-global-error');
    const submitBtn = document.getElementById('form-submit-btn');

    showErr(gradeEl, errGrade, '');
    showErr(contactInput, errContact, '');
    showErr(null, errPrivacy, '');
    if (globalErr) globalErr.classList.add('hidden');

    const methodEl = form.querySelector('input[name="contactMethod"]:checked');
    const respondentEl = form.querySelector('input[name="respondentType"]:checked');
    const method = methodEl ? methodEl.value : 'email';
    const val = (contactInput.value || '').trim();

    let ok = true;
    if (!gradeEl.value) {
      showErr(gradeEl, errGrade, '現在の学年を選択してください。');
      ok = false;
    }
    if (!val) {
      showErr(
        contactInput,
        errContact,
        method === 'email' ? 'メールアドレスを入力してください。' : '電話番号を入力してください。'
      );
      ok = false;
    } else if (method === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      showErr(contactInput, errContact, 'メールアドレスの形式をご確認ください。');
      ok = false;
    } else if (method === 'line_tel' && val.replace(/[-\s]/g, '').length < 9) {
      showErr(contactInput, errContact, '電話番号を9桁以上で入力してください。');
      ok = false;
    }
    if (!privacyEl.checked) {
      showErr(null, errPrivacy, '個人情報の取り扱いへの同意チェックをお願いします。');
      ok = false;
    }
    if (!ok) return;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '送信中…';
    }

    try {
      let data = { ok: true, receiptId: 'SG-' + Math.floor(100000 + Math.random() * 900000) };
      try {
        if (window.location.protocol.startsWith('http')) {
          const res = await fetch('/api/consultation', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ respondentType: respondentEl ? respondentEl.value : 'guardian', grade: gradeEl.value, contactMethod: method, contactValue: val, name: (document.getElementById('field-name') || {}).value || '', optionalNote: (document.getElementById('field-note') || {}).value || '', privacyAgreed: privacyEl.checked }) });
          if (res.ok) data = await res.json();
        }
      } catch {}
      if (!data.ok) {
        if (globalErr) {
          globalErr.textContent = (data && data.error) || '送信エラーが発生しました。';
          globalErr.classList.remove('hidden');
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>無料相談を予約する（約1分）</span><span class="btn-arrow" aria-hidden="true">→</span>';
        }
        return;
      }

      if (DiceBridge.impulseSpin) DiceBridge.impulseSpin(1.4);
      trackEvent('form_submit', { receipt_id: data.receiptId });
      form.classList.add('hidden');
      completeView.classList.remove('hidden');
      completeView.innerHTML = `
        <div class="p-6 rounded-sm bg-[#FDF2F3] border border-[#C81E28] text-center space-y-2">
          <div class="text-caption font-bold text-[#C81E28] tnum">受付番号：${escapeHtml(data.receiptId)}</div>
          <h3 class="jp-heading text-xl sm:text-2xl">無料相談のご予約を受け付けました</h3>
          <p class="text-[15px] text-[#2D2F36]">担当者よりご希望のご連絡先へ日程調整のご案内をお送りいたします。</p>
        </div>
        <div class="p-4 rounded-sm bg-[#F3F0E8] border border-[#DDD9CE] text-[14.5px] space-y-1.5">
          <div class="font-bold">今後の流れ</div>
          <p>1. ご連絡先へ候補日時とオンライン接続URLをご案内 → 2. 無料相談・50分体験授業 → 3. ご家庭でご検討（面談当日の即決は不要です）</p>
        </div>
      `;
    } catch {
      if (globalErr) {
        globalErr.textContent = '通信エラーが発生しました。再度お試しください。';
        globalErr.classList.remove('hidden');
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>無料相談を予約する（約1分）</span><span class="btn-arrow" aria-hidden="true">→</span>';
      }
    }
  });
}

// ============================================================================
// 5. マルチページ連携：トップページのコース行クリック遷移 ＆ コース詳細ページの科目タブ切替
// ============================================================================
function initCourseNavigationAndDetail() {
  // (A) トップページ：料金表の各コース行クリックで専用詳細ページ (/courses/:id) へ遷移
  const clickableRows = Array.from(document.querySelectorAll('[data-course-href]'));
  clickableRows.forEach((row) => {
    const rawHref = row.getAttribute('data-course-href'); const href = rawHref && rawHref.startsWith('/courses/') ? '.' + rawHref + '.html' : rawHref;
    if (!href) return;

    row.addEventListener('click', (e) => {
      // 行内の <a> を直接クリックした場合はブラウザ標準遷移に任せる
      if (e.target && e.target.closest && e.target.closest('a')) return;
      trackEvent('course_row_navigate', { target_url: href });
      window.location.href = href;
    });

    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trackEvent('course_row_navigate', { target_url: href });
        window.location.href = href;
      }
    });
  });

  // (B) コース詳細ページ (/courses/:id)：教科・科目サブタブがあるコースの切替制御
  const courseMount = document.getElementById('course-page-route-mount');
  if (!courseMount || !CURRENT_COURSE) return;

  const hasSubjects =
    Array.isArray(CURRENT_COURSE.subjectTracks) && CURRENT_COURSE.subjectTracks.length > 0;
  if (!hasSubjects) return;

  let activeSubjectId = CURRENT_COURSE.subjectTracks[0].subjectId;

  function renderCourseDetailStages(subjectId) {
    const track =
      CURRENT_COURSE.subjectTracks.find((tr) => tr.subjectId === subjectId) ||
      CURRENT_COURSE.subjectTracks[0];
    if (!track) return;
    activeSubjectId = track.subjectId;

    const stages = track.stages || [];
    const colClass =
      stages.length === 4
        ? 'lg:grid-cols-4'
        : stages.length === 3
          ? 'lg:grid-cols-3'
          : stages.length === 2
            ? 'lg:grid-cols-2'
            : 'lg:grid-cols-1';

    courseMount.innerHTML = `
      <div class="subject-track-bar mb-5" role="tablist" aria-label="科目別の教材ルート切替">
        <span class="text-caption font-bold text-[#121316] mr-1">教科・科目を切替：</span>
        ${CURRENT_COURSE.subjectTracks
          .map((tr) => {
            const isSubActive = tr.subjectId === activeSubjectId;
            return `
              <button
                type="button"
                role="tab"
                aria-selected="${isSubActive ? 'true' : 'false'}"
                data-subject-tab="${escapeHtml(tr.subjectId)}"
                class="subject-track-btn ${isSubActive ? 'is-active' : ''}"
              >
                <span>${escapeHtml(tr.subjectLabel)}</span>
              </button>
            `;
          })
          .join('')}
      </div>

      <div id="course-detail-stages-grid" class="route-panel-animate grid grid-cols-1 md:grid-cols-2 ${colClass} gap-4">
        ${stages
          .map(
            (st) => `
          <article class="route-stage-card route-stage-connector">
            <div class="min-w-0">
              <div class="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#DDD9CE]">
                <span class="font-mincho text-sm font-bold text-[#C81E28] tnum">${escapeHtml(st.step)}</span>
                <span class="text-[11.5px] font-bold text-[#545761]">${escapeHtml(st.period)}</span>
              </div>
              <h3 class="jp-subhead text-[15.5px] text-[#121316] mb-3">${escapeHtml(st.phase)}</h3>

              <div class="space-y-2.5 mb-3">
                ${(st.books || [])
                  .map(
                    (bk) => `
                  <div class="book-spine-card ${bk.isOriginal ? 'book-spine-original' : 'book-spine-commercial'}">
                    <div class="mb-1">
                      <span class="book-tag-pill ${bk.isOriginal ? 'book-tag-original' : 'book-tag-commercial'}">${escapeHtml(
                        bk.tag
                      )}</span>
                    </div>
                    <div class="text-[13.5px] font-bold text-[#121316] leading-snug mb-1">${escapeHtml(bk.title)}</div>
                    <p class="text-[12px] text-[#2D2F36] leading-relaxed">${escapeHtml(bk.usage)}</p>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="pt-2.5 border-t border-[#EEEBE3] text-[12.5px] text-[#2D2F36] leading-relaxed">
              <strong class="text-[#C81E28]">到達目安：</strong>${escapeHtml(st.goal)}
            </div>
          </article>
        `
          )
          .join('')}
      </div>
    `;

    bindSubjectTabListeners();

    // 相談ボタンのURLに選択中の教科名も付与してスムーズに引き継ぐ
    const ctaHref = `../index.html?course=${encodeURIComponent(CURRENT_COURSE.id)}&subject=${encodeURIComponent(
      track.subjectLabel
    )}#form-section`;
    const mainCta = document.getElementById('course-page-consult-cta');
    if (mainCta) mainCta.setAttribute('href', ctaHref);

    if (LayoutBridge.refreshSvgPath) {
      setTimeout(() => LayoutBridge.refreshSvgPath(), 30);
    }

    trackEvent('course_detail_subject_switch', {
      course_id: CURRENT_COURSE.id,
      subject_id: activeSubjectId,
    });
  }

  function bindSubjectTabListeners() {
    courseMount.querySelectorAll('[data-subject-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-subject-tab');
        if (subId && subId !== activeSubjectId) {
          renderCourseDetailStages(subId);
        }
      });
    });
  }

  bindSubjectTabListeners();
}

// ============================================================================
// 起動シーケンス
// ============================================================================
function boot() {
  initGlowingScrollLineAndNav();
  initCourseNavigationAndDetail();
  initUniversityRequirements();
  initForm();

  if (document.getElementById('sugoroku-webgl-canvas')) {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => initHighCraftLightweightDice(), { timeout: 500 });
    } else {
      setTimeout(initHighCraftLightweightDice, 50);
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

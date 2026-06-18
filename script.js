/* =============================================
   THE PALATE RESTAURANT — JavaScript v3.0
   Premium Hardcopy Menu | Mobile-First | Secure
   ============================================= */

'use strict';

try {
  if (typeof gsap !== 'undefined') { gsap.registerPlugin(ScrollTrigger); }
} catch (e) { console.warn('GSAP not loaded:', e); }

// ==========================================
// SECURITY UTILITIES
// ==========================================
const Security = (function () {
  function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
  }
  function setText(el, text) {
    if (!el) return;
    el.textContent = typeof text === 'string' ? text : String(text);
  }
  function sanitizeInput(str, maxLen) {
    if (typeof str !== 'string') return '';
    const limit = typeof maxLen === 'number' ? maxLen : 1000;
    return str.trim().slice(0, limit).replace(/[<>]/g, '');
  }
  return { escapeHtml, setText, sanitizeInput };
})();

// ==========================================
// MENU DATA
// ==========================================
const MENU_DATA = {
  soups: [
    { name: 'Manchow Soup',        desc: 'Aromatic broth with crispy noodles and a bold spice kick — available in veg, chicken, and seafood.', price: '₹180', veg: true,  badge: 'Bestseller', tag: 'bestseller' },
    { name: 'Hot & Sour Soup',     desc: 'Classic Indo-Chinese broth with the perfect balance of heat, tartness, and depth.', price: '₹160', veg: true,  badge: null, tag: null },
    { name: 'Sweet Corn Soup',     desc: 'Silky, creamy corn broth gently seasoned — available in veg, chicken, or seafood.', price: '₹160', veg: true,  badge: null, tag: null },
    { name: 'Lemon Coriander Soup',desc: 'A light, zingy broth with fresh coriander and a bright citrus lift.', price: '₹160', veg: true,  badge: null, tag: null },
    { name: 'Tom Yum Soup',        desc: 'Thai-inspired lemongrass broth with galangal, kaffir lime, and mushrooms.', price: '₹200', veg: true,  badge: 'New', tag: 'new' },
    { name: 'Cream of Mushroom',   desc: 'Velvety mushroom bisque enriched with cream and finished with herb oil.', price: '₹180', veg: true,  badge: null, tag: null },
    { name: 'Tomato Soup',         desc: 'Slow-roasted tomato soup with a touch of cream and fresh basil garnish.', price: '₹150', veg: true,  badge: null, tag: null },
    { name: 'Murg Badam Shorba',   desc: 'Rich royal chicken broth with saffron, almond, and whole spices — a timeless Mughal classic.', price: '₹260', veg: false, badge: 'Signature', tag: 'bestseller' },
    { name: 'Crab Soup',           desc: 'Delicate crab broth with coastal spices and fresh herbs — a seafood lover\'s delight.', price: '₹320', veg: false, badge: 'Chef\'s Pick', tag: null },
  ],
  tveg: [
    { name: 'Paneer Tikka',        desc: 'Marinated cottage cheese cubes grilled in our clay tandoor — smoky, golden, and perfectly charred.', price: '₹380', veg: true, badge: 'Bestseller', tag: 'bestseller' },
    { name: 'Paneer Malai Tikka',  desc: 'Silky paneer soaked in cream and cashew paste, then tandoor-kissed to a delicate perfection.', price: '₹400', veg: true, badge: null, tag: null },
    { name: 'Paneer Tiranga Kabab',desc: 'Three-coloured cottage cheese skewers in vibrant tricolour marinades — a chef\'s tribute to India.', price: '₹420', veg: true, badge: 'Special', tag: 'special' },
    { name: 'Paneer Pudina Tikka', desc: 'Fresh mint-marinated paneer with a cool herbaceous depth and vibrant green glaze.', price: '₹390', veg: true, badge: null, tag: null },
    { name: 'Mushroom Tikka',      desc: 'Button mushrooms in tandoori spice, skewered and kissed in the clay oven till golden.', price: '₹320', veg: true, badge: null, tag: null },
    { name: 'Stuffed Mushroom',    desc: 'Large portobello mushrooms stuffed with spiced cheese and herbs, grilled to perfection.', price: '₹340', veg: true, badge: null, tag: null },
    { name: 'Veg Seekh Kabab',     desc: 'Smoky vegetable seekh with mixed greens and spice, grilled on skewers till perfectly charred.', price: '₹280', veg: true, badge: null, tag: null },
    { name: 'Veg Platter',         desc: 'A grand assortment of our tandoori vegetarian specialities — perfect for the whole table.', price: '₹650', veg: true, badge: 'Shared Feast', tag: 'bestseller' },
  ],
  tnonveg: [
    { name: 'Grand Tandoori Platter',desc:'Chicken tikka, seekh kabab, malai tikka, and lollipop — our finest tandoor-charred masterpieces on a sizzling platter.', price: '₹920', veg: false, badge: 'Bestseller', tag: 'bestseller' },
    { name: 'Chicken Tikka',       desc: 'Boneless chicken thighs in classic tikka marinade, tandoor-grilled for a juicy, smoky finish.', price: '₹420', veg: false, badge: null, tag: null },
    { name: 'Chicken Seekh Kabab', desc: 'Classic minced chicken seekh with green chilli, ginger, and a hint of garam masala.', price: '₹380', veg: false, badge: null, tag: null },
    { name: 'Chicken Reshmi Kabab',desc: 'Silky chicken mince enriched with cream and cheese, gently grilled on skewers.', price: '₹400', veg: false, badge: null, tag: null },
    { name: 'Mutton Seekh Kabab',  desc: 'Hand-minced mutton seekh with raw papaya tenderiser, fresh herbs, and whole spice.', price: '₹480', veg: false, badge: 'Chef\'s Pick', tag: null },
    { name: 'Chicken Tandoori',    desc: 'Whole marinated chicken in classic tandoori spice, slow-roasted in our clay oven. Half or full.', price: '₹480', veg: false, badge: null, tag: null },
    { name: 'Prawns Tikka',        desc: 'Jumbo prawns in coastal tikka marinade — grilled and finished with lime and curry leaf butter.', price: '₹560', veg: false, badge: null, tag: null },
    { name: 'Fish Tikka',          desc: 'Firm fish fillet in carom seed and mustard marinade, chargrilled to a smoky, golden perfection.', price: '₹480', veg: false, badge: null, tag: null },
    { name: 'Pomfret Tandoori',    desc: 'Whole silver pomfret fish marinated in robust tandoori masalas, roasted on charcoal.', price: '₹620', veg: false, badge: 'Signature', tag: null },
    { name: 'Crab Tandoori',       desc: 'Whole crab steeped in a fiery tandoori marinade, charred in the clay oven till deeply aromatic.', price: '₹780', veg: false, badge: 'House Special', tag: 'spicy' },
  ],
  mains: [
    { name: 'Royal Dum Biryani',   desc: 'Aged basmati layered with saffron, whole spice, and slow-cooked dum-sealed chicken or mutton.', price: '₹550', veg: false, badge: 'Bestseller', tag: 'bestseller' },
    { name: 'Veg Dum Biryani',     desc: 'Fragrant basmati rice cooked with fresh seasonal vegetables, mint, and saffron on slow dum.', price: '₹420', veg: true,  badge: null, tag: null },
    { name: 'Paneer Tikka Biryani',desc: 'Tandoori-charred paneer tikka cubes layered with spiced basmati rice and aromatic herbs.', price: '₹460', veg: true,  badge: 'Special', tag: 'special' },
    { name: 'Butter Chicken',      desc: 'Tender tandoori chicken cooked in a rich, velvety tomato and butter gravy, served with Butter Naan.', price: '₹490', veg: false, badge: 'Chef\'s Pick', tag: 'bestseller' },
    { name: 'Paneer Butter Masala',desc: 'Cottage cheese cubes cooked in a creamy, spiced tomato-onion butter gravy, served with Naan.', price: '₹440', veg: true,  badge: null, tag: null },
    { name: 'Dal Khichdi Tadka',   desc: 'Comforting yellow lentils and rice porridge tempered with ghee, garlic, and cumin seeds.', price: '₹320', veg: true,  badge: null, tag: null },
  ],
  chinese: [
    { name: 'Crackling Paneer',      desc: 'Crispy-fried paneer strips tossed in a sweet-spicy glaze with peppers and spring onion.', price: '₹360', veg: true, badge: 'Bestseller', tag: 'bestseller' },
    { name: 'Honey Chilli Potato',   desc: 'Crispy potato strips tossed in a honey-chilli glaze — the perfect sweet-heat combination.', price: '₹280', veg: true, badge: null, tag: null },
    { name: 'Paneer Chilli',         desc: 'Golden-fried paneer with capsicum, onion, and zesty Indo-Chinese spices.', price: '₹360', veg: true, badge: null, tag: null },
    { name: 'Mongolian Paneer',      desc: 'Paneer in a rich, dark Mongolian sauce with garlic, ginger, and spring onion.', price: '₹380', veg: true, badge: null, tag: null },
    { name: 'Kung Pao Potato',       desc: 'Crispy diced potato with peanuts, dried chilli, and Kung Pao sauce — a vibrant fusion.', price: '₹300', veg: true, badge: 'New', tag: 'new' },
    { name: 'Corn & Paneer',         desc: 'Baby corn and paneer cubes tossed in a rich, mild Cantonese-style garlic sauce.', price: '₹370', veg: true, badge: null, tag: null },
    { name: 'Veg Spring Roll',       desc: 'Crispy rolls stuffed with seasoned vegetables and glass noodles, served with sweet chilli dip.', price: '₹240', veg: true, badge: null, tag: null },
    { name: 'Palak Schezwan Finger', desc: 'Spinach-coated fritters in fiery Schezwan sauce — bold, green, and spectacular.', price: '₹300', veg: true, badge: null, tag: 'spicy' },
  ],
  fish: [
    { name: 'Coastal Tawa Pomfret', desc: 'Whole silver pomfret in aromatic coastal masala — tawa-seared to golden perfection with kokum, coconut, and curry leaf butter.', price: '₹680', veg: false, badge: 'Daily Fresh', tag: 'bestseller' },
    { name: 'Surmai (King Fish)',   desc: 'King fish steaks in Malvani masala with kokum and coconut notes — tawa or crispy fried.', price: '₹580', veg: false, badge: null, tag: null },
    { name: 'Prawns',               desc: 'Jumbo prawns tawa-fried with a fiery red chilli base, or crispy-fried in a light batter.', price: '₹580', veg: false, badge: null, tag: null },
    { name: 'Rawas (Indian Salmon)',desc: 'Rawas in a tangy green masala — tawa-grilled for a smoky, fresh coastal finish.', price: '₹540', veg: false, badge: null, tag: null },
    { name: 'Bombil (Bombay Duck)', desc: 'The iconic Mumbai classic — Bombil fried till gossamer-crisp, a nostalgic delight.', price: '₹380', veg: false, badge: 'Mumbai Classic', tag: null },
    { name: 'Baby Surmai',          desc: 'Tender baby king fish marinated in house spice, tawa-fried or crispy-fried to order.', price: '₹460', veg: false, badge: null, tag: null },
    { name: 'Pomfret Tandoori',     desc: 'Whole pomfret in tandoori masala, roasted in our clay oven — spectacular coastal flavour.', price: '₹720', veg: false, badge: 'Signature', tag: null },
    { name: 'Crab Tandoori',        desc: 'Whole crab in bold coastal spice, slow-roasted in the tandoor till deeply aromatic.', price: '₹840', veg: false, badge: 'Chef\'s Pick', tag: 'spicy' },
  ],
};

// ==========================================
// SCROLL PROGRESS
// ==========================================
(function () {
  const indicator = document.getElementById('scrollProgress');
  if (!indicator) return;
  window.addEventListener('scroll', () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    indicator.style.width = progress + '%';
  }, { passive: true });
})();

// ==========================================
// PRELOADER
// ==========================================
(function () {
  const preloader = document.getElementById('preloader');
  const bar   = document.getElementById('preloaderBar');
  const count = document.getElementById('preloaderCount');
  if (!preloader || !bar || !count) return;
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 12 + 5;
    if (progress >= 100) {
      progress = 100; clearInterval(interval);
      bar.style.width = '100%'; count.textContent = '100';
      setTimeout(() => {
        preloader.classList.add('hidden');
        startHeroAnimations();
        initPremiumMenu();
      }, 550);
    } else {
      bar.style.width = progress + '%';
      count.textContent = Math.floor(progress);
    }
  }, 75);
})();

// ==========================================
// CUSTOM CURSOR (desktop only)
// ==========================================
(function () {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;
  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px';
  }, { passive: true });
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px'; follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
  function bindHover(elements) {
    elements.forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('cursor--hover'); follower.classList.add('cursor-follower--hover'); });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('cursor--hover'); follower.classList.remove('cursor-follower--hover'); });
    });
  }
  bindHover(document.querySelectorAll('a, button, .sig-card, .ambience__card, input, select, textarea'));
  window.PalateCursor = { bindHover };
})();

// ==========================================
// HERO ANIMATIONS
// ==========================================
function startHeroAnimations() {
  const heroBg = document.getElementById('heroBg');
  if (heroBg) heroBg.classList.add('loaded');
  try {
    if (typeof gsap === 'undefined') throw new Error('GSAP missing');
    const isMobile = window.innerWidth < 640;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.hero__eyebrow',    { opacity: 1, y: 0, duration: isMobile ? 0.7 : 0.95, delay: 0.15 })
      .to('.hero__title-word', { opacity: 1, y: 0, duration: isMobile ? 0.7 : 0.95, stagger: isMobile ? 0.07 : 0.11 }, '-=0.4')
      .to('.hero__subtitle',   { opacity: 1, y: 0, duration: isMobile ? 0.7 : 0.95 }, '-=0.3')
      .to('.hero__cta',        { opacity: 1, y: 0, duration: isMobile ? 0.7 : 0.95 }, '-=0.4')
      .to('.hero__stats',      { opacity: 1, y: 0, duration: isMobile ? 0.7 : 0.95 }, '-=0.3');
  } catch (e) {
    document.querySelectorAll('.hero__eyebrow, .hero__title-word, .hero__subtitle, .hero__cta, .hero__stats').forEach(el => {
      el.style.opacity = '1'; el.style.transform = 'none';
    });
  }
}

// ==========================================
// NAVIGATION
// ==========================================
(function () {
  const navbar          = document.getElementById('navbar');
  const hamburger       = document.getElementById('hamburger');
  const mobileMenu      = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  if (!navbar || !hamburger) return;
  let menuOpen = false;
  window.addEventListener('scroll', () => { navbar.classList.toggle('scrolled', window.scrollY > 80); }, { passive: true });
  function openMenu() {
    menuOpen = true;
    mobileMenu.classList.add('open'); hamburger.classList.add('open');
    navbar.classList.add('menu-open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    hamburger.focus();
  }
  function closeMenu() {
    menuOpen = false;
    mobileMenu.classList.remove('open'); hamburger.classList.remove('open');
    navbar.classList.remove('menu-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }
  hamburger.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
  if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMenu);
  document.querySelectorAll('.mobile-menu__link, .mobile-menu__book').forEach(l => l.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) closeMenu(); });
  mobileMenu.addEventListener('click', (e) => { if (e.target === mobileMenu) closeMenu(); });
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href'); if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

// ==========================================
// SCROLL ANIMATIONS (GSAP)
// ==========================================
(function () {
  try {
    if (typeof gsap === 'undefined') throw new Error();
    gsap.from('.story__text-col > *', {
      scrollTrigger: { trigger: '.story', start: 'top 72%', toggleActions: 'play none none reverse' },
      opacity: 0, y: 48, stagger: 0.14, duration: 1, ease: 'power3.out',
    });
    gsap.from('.story__img-frame', {
      scrollTrigger: { trigger: '.story__visual-col', start: 'top 78%' },
      opacity: 0, x: 55, duration: 1.2, ease: 'power3.out',
    });
    const storyFrame = document.getElementById('storyFrame');
    if (storyFrame) {
      storyFrame.addEventListener('mousemove', (e) => {
        const rect = storyFrame.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(storyFrame, { rotationY: x * 12, rotationX: -y * 8, duration: 0.6, ease: 'power2.out', transformPerspective: 1000 });
      });
      storyFrame.addEventListener('mouseleave', () => {
        gsap.to(storyFrame, { rotationY: 0, rotationX: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
      });
    }
    gsap.from('.ambience__card', {
      scrollTrigger: { trigger: '.ambience__grid', start: 'top 78%' },
      opacity: 0, y: 40, stagger: 0.15, duration: 1, ease: 'power3.out',
    });
    gsap.from('.sig-card', {
      scrollTrigger: { trigger: '.menu__signatures', start: 'top 80%' },
      opacity: 0, y: 50, stagger: 0.12, duration: 0.9, ease: 'power3.out',
      clearProps: 'transform,opacity',
      onComplete: function() {
        this.targets().forEach(el => el.classList.add('gsap-done'));
      }
    });
    gsap.from('.book__text > *', {
      scrollTrigger: { trigger: '.book', start: 'top 72%' },
      opacity: 0, x: -38, stagger: 0.11, duration: 0.95, ease: 'power3.out',
    });
    gsap.from('.book__form-wrap', {
      scrollTrigger: { trigger: '.book__form-wrap', start: 'top 78%' },
      opacity: 0, x: 55, duration: 1.2, ease: 'power3.out',
    });
    ScrollTrigger.create({
      trigger: '.hero__stats', start: 'top 85%',
      onEnter: () => {
        document.querySelectorAll('.hero__stat-number').forEach(el => {
          const target = parseInt(el.dataset.target || el.textContent);
          let current = 0; const step = target / 50;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current);
          }, 28);
        });
      }
    });
    const parallaxBg = document.getElementById('parallaxBg');
    if (parallaxBg) {
      gsap.to(parallaxBg, {
        scrollTrigger: { trigger: '.parallax-divider', start: 'top bottom', end: 'bottom top', scrub: true },
        y: '-22%', ease: 'none',
      });
      gsap.from('.parallax-divider__content', {
        scrollTrigger: { trigger: '.parallax-divider', start: 'top 72%' },
        opacity: 0, y: 45, duration: 1.2, ease: 'power3.out',
      });
    }
  } catch (e) {
    document.querySelectorAll(
      '.story__text-col > *, .story__img-frame, .book__text > *, .book__form-wrap, .sig-card, .ambience__card'
    ).forEach(el => {
      el.style.opacity = '1'; el.style.transform = 'none';
      if (el.classList.contains('sig-card')) el.classList.add('gsap-done');
    });
  }
})();

// ==========================================
// PREMIUM MENU — CONTROLLER
// ==========================================
function initPremiumMenu() {
  const tabs   = document.querySelectorAll('.menu__tab[data-tab]');
  const panels = document.querySelectorAll('.menu__panel[id]');
  if (!tabs.length || !panels.length) return;

  const CATEGORY_LABELS = {
    soups:   'Soups',
    tveg:    'Tandoori — Vegetarian',
    tnonveg: 'Tandoori — Non Vegetarian',
    mains:   'Mains & Royal Biryani',
    chinese: 'Indo-Chinese — Vegetarian',
    fish:    'Fish & Coastal Seafood',
  };

  function renderPanel(category) {
    const panelEl = document.getElementById('tab-' + category);
    if (!panelEl || panelEl.dataset.rendered === '1') return;

    const items = MENU_DATA[category] || [];
    const inner = document.createElement('div');
    inner.className = 'pmenu__panel-inner';

    // Ornamental category header
    const header = document.createElement('div');
    header.className = 'pmenu__cat-header';
    const ruleL = document.createElement('div'); ruleL.className = 'pmenu__cat-rule';
    const orn   = document.createElement('span'); orn.className = 'pmenu__cat-ornament'; orn.textContent = '✦';
    const title = document.createElement('span'); title.className = 'pmenu__cat-title';
    Security.setText(title, CATEGORY_LABELS[category] || category);
    const ruleR = document.createElement('div'); ruleR.className = 'pmenu__cat-rule pmenu__cat-rule--rev';
    header.appendChild(ruleL); header.appendChild(orn); header.appendChild(title); header.appendChild(ruleR);
    inner.appendChild(header);

    const vegItems    = items.filter(d => d.veg);
    const nonvegItems = items.filter(d => !d.veg);
    const mixedCat    = vegItems.length > 0 && nonvegItems.length > 0;

    const BADGE_TYPES = [
      { key: 'bestseller', cls: 'pmenu__badge--bestseller', label: '★ Bestseller' },
      { key: 'new',        cls: 'pmenu__badge--new',        label: '✦ New'        },
      { key: 'spicy',      cls: 'pmenu__badge--spicy',      label: '🌶 Spicy'     },
      { key: 'special',    cls: 'pmenu__badge--special',    label: 'Special'       },
    ];

    function buildSubLabel(text) {
      const el = document.createElement('div');
      el.className = 'pmenu__subcat-label';
      Security.setText(el, text);
      return el;
    }

    function buildDivider() {
      const d = document.createElement('div'); d.className = 'pmenu__divider';
      const l = document.createElement('span'); l.className = 'pmenu__divider-line';
      const m = document.createElement('span'); m.className = 'pmenu__divider-mark'; m.textContent = '✦  ✦  ✦';
      const r = document.createElement('span'); r.className = 'pmenu__divider-line';
      d.appendChild(l); d.appendChild(m); d.appendChild(r);
      return d;
    }

    function buildItem(dish) {
      const item = document.createElement('div');
      item.className = 'pmenu__item';

      // Row: dot + name + leaders + price
      const row = document.createElement('div'); row.className = 'pmenu__item-row';
      const dot = document.createElement('span');
      dot.className = 'pmenu__dot ' + (dish.veg ? 'pmenu__dot--veg' : 'pmenu__dot--nonveg');
      dot.setAttribute('aria-label', dish.veg ? 'Vegetarian' : 'Non-Vegetarian');
      dot.setAttribute('title', dish.veg ? 'Vegetarian' : 'Non-Vegetarian');

      const name = document.createElement('span');
      name.className = 'pmenu__name';
      Security.setText(name, dish.name);

      const leaders = document.createElement('span');
      leaders.className = 'pmenu__leaders';
      leaders.setAttribute('aria-hidden', 'true');

      const price = document.createElement('span');
      price.className = 'pmenu__price';
      Security.setText(price, dish.price);

      row.appendChild(dot); row.appendChild(name); row.appendChild(leaders); row.appendChild(price);
      item.appendChild(row);

      // Description
      if (dish.desc) {
        const desc = document.createElement('p');
        desc.className = 'pmenu__desc';
        Security.setText(desc, dish.desc);
        item.appendChild(desc);
      }

      // Badges — Deduplicated (prioritising stylized tag over plain text badge if same concept)
      const badgesEl = document.createElement('div');
      badgesEl.className = 'pmenu__badges';
      let hasBadge = false;

      let badgeText = dish.badge;
      let tagMatched = null;

      if (dish.tag) {
        tagMatched = BADGE_TYPES.find(bt => bt.key === dish.tag);
      }

      // Check if both exist and represent the same concept
      if (badgeText && tagMatched) {
        const normBadge = badgeText.toLowerCase().replace(/[^a-z0-9]/g, '');
        const normTag = tagMatched.label.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (normBadge === normTag || normTag.includes(normBadge) || normBadge.includes(normTag)) {
          // Discard plain text badge since we have a matching stylized icon tag
          badgeText = null;
        }
      }

      if (badgeText) {
        const b = document.createElement('span');
        b.className = 'pmenu__badge pmenu__badge--bestseller';
        Security.setText(b, badgeText);
        badgesEl.appendChild(b);
        hasBadge = true;
      }

      if (tagMatched) {
        const b = document.createElement('span');
        b.className = 'pmenu__badge ' + tagMatched.cls;
        Security.setText(b, tagMatched.label);
        badgesEl.appendChild(b);
        hasBadge = true;
      }

      if (hasBadge) item.appendChild(badgesEl);
      return item;
    }

    if (mixedCat) {
      inner.appendChild(buildSubLabel('Vegetarian'));
      vegItems.forEach(d => inner.appendChild(buildItem(d)));
      inner.appendChild(buildDivider());
      inner.appendChild(buildSubLabel('Non Vegetarian'));
      nonvegItems.forEach(d => inner.appendChild(buildItem(d)));
    } else {
      items.forEach(d => inner.appendChild(buildItem(d)));
    }

    panelEl.appendChild(inner);
    panelEl.dataset.rendered = '1';
  }

  // Render first panel immediately
  renderPanel('soups');

  // Tab click handler
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-tab');
      if (!cat || !MENU_DATA[cat]) return;

      tabs.forEach(t => {
        const active = (t === tab);
        t.classList.toggle('menu__tab--active', active);
        t.setAttribute('aria-selected', String(active));
      });

      panels.forEach(p => {
        const match = (p.id === 'tab-' + cat);
        p.classList.toggle('menu__panel--active', match);
        if (match) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
      });

      renderPanel(cat); // lazy-render on first visit

      // Stagger animation
      try {
        if (typeof gsap !== 'undefined') {
          gsap.fromTo('#tab-' + cat + ' .pmenu__item',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, stagger: 0.028, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
      } catch (_) {}
    });

    // Keyboard navigation (arrow keys)
    tab.addEventListener('keydown', e => {
      const list = Array.from(tabs); const idx = list.indexOf(tab); let next = -1;
      if      (e.key === 'ArrowRight') next = (idx + 1) % list.length;
      else if (e.key === 'ArrowLeft')  next = (idx - 1 + list.length) % list.length;
      else if (e.key === 'Home')       next = 0;
      else if (e.key === 'End')        next = list.length - 1;
      if (next !== -1) { e.preventDefault(); list[next].focus(); list[next].click(); }
    });
  });

  // Chef's Pick Signature Redirection
  (function () {
    const sigCards = document.querySelectorAll('.sig-card');
    sigCards.forEach(card => {
      card.addEventListener('click', () => {
        const category = card.getAttribute('data-target-tab');
        const dishName = card.getAttribute('data-target-dish');
        if (!category || !dishName) return;

        const tabBtn = document.querySelector(`.menu__tab[data-tab="${category}"]`);
        if (tabBtn) {
          tabBtn.click();

          const menuSection = document.getElementById('menu');
          if (menuSection) {
            const yOffset = -80; // height of fixed navbar
            const y = menuSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }

          // Highlight the specific dish in the full list
          setTimeout(() => {
            const panel = document.getElementById('tab-' + category);
            if (panel) {
              const names = panel.querySelectorAll('.pmenu__name');
              let targetItem = null;
              names.forEach(nameEl => {
                if (nameEl.textContent.trim().toLowerCase() === dishName.toLowerCase()) {
                  targetItem = nameEl.closest('.pmenu__item');
                }
              });

              if (targetItem) {
                targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                targetItem.style.transition = 'background-color 0.3s ease, box-shadow 0.3s ease';
                targetItem.style.backgroundColor = 'rgba(201, 168, 76, 0.18)';
                targetItem.style.boxShadow = '0 0 15px rgba(201, 168, 76, 0.35)';
                
                setTimeout(() => {
                  targetItem.style.backgroundColor = '';
                  targetItem.style.boxShadow = '';
                }, 2000);
              }
            }
          }, 450);
        }
      });
    });
  })();
}

// ==========================================
// TESTIMONIALS CAROUSEL
// ==========================================
(function () {
  const testimonials  = document.querySelectorAll('.testimonial');
  const dotsContainer = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  if (!testimonials.length || !dotsContainer) return;
  let currentIndex = 0, autoTimer;

  testimonials.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.classList.add('testimonials__dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', 'Review ' + (i + 1));
    dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => showTestimonial(i));
    dotsContainer.appendChild(dot);
  });
  testimonials[0].classList.add('active');

  function showTestimonial(index) {
    testimonials.forEach(t => t.classList.remove('active'));
    dotsContainer.querySelectorAll('.testimonials__dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
      d.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    testimonials[index].classList.add('active');
    currentIndex = index; resetAutoPlay();
  }
  function resetAutoPlay() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => showTestimonial((currentIndex + 1) % testimonials.length), 6500);
  }
  if (prevBtn) prevBtn.addEventListener('click', () => showTestimonial((currentIndex - 1 + testimonials.length) % testimonials.length));
  if (nextBtn) nextBtn.addEventListener('click', () => showTestimonial((currentIndex + 1) % testimonials.length));

  // Touch swipe
  let startX = 0;
  const track = document.getElementById('testimonialsTrack');
  if (track) {
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        showTestimonial(diff > 0
          ? (currentIndex + 1) % testimonials.length
          : (currentIndex - 1 + testimonials.length) % testimonials.length
        );
      }
    }, { passive: true });
  }
  resetAutoPlay();
})();

// ==========================================
// BOOKING FORM — Secure Validation
// ==========================================
(function () {
  const form = document.getElementById('bookForm');
  const btn  = document.getElementById('submitBooking');
  if (!form || !btn) return;

  const today = new Date().toISOString().split('T')[0];
  const resDateInput = document.getElementById('resDate');
  if (resDateInput) resDateInput.setAttribute('min', today);

  function isValidEmail(email) {
    return /^[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{2,}$/.test(email);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl   = document.getElementById('guestName');
    const emailEl  = document.getElementById('email');
    const dateEl   = document.getElementById('resDate');
    const timeEl   = document.getElementById('resTime');
    const guestsEl = document.getElementById('guests');
    const occEl    = document.getElementById('occasion');
    const reqEl    = document.getElementById('requests');

    const name  = Security.sanitizeInput(nameEl?.value, 80);
    const email = Security.sanitizeInput(emailEl?.value, 100);
    const resDate = dateEl?.value || '';
    const resTime = timeEl?.value || '';

    if (!name || name.length < 2)          { alert('Please enter your full name.'); nameEl?.focus(); return; }
    if (!email || !isValidEmail(email))     { alert('Please enter a valid email address.'); emailEl?.focus(); return; }
    if (!resDate || resDate < today)        { alert('Please select a valid future date.'); dateEl?.focus(); return; }
    if (!resTime)                           { alert('Please select a reservation time.'); timeEl?.focus(); return; }

    const payload = {
      name, email, resDate, resTime,
      guests:   Security.sanitizeInput(guestsEl?.value, 10),
      occasion: Security.sanitizeInput(occEl?.value, 50),
      requests: Security.sanitizeInput(reqEl?.value, 1000),
    };

    const btnText  = btn.querySelector('.btn-text') || btn;
    const btnArrow = btn.querySelector('.btn-arrow');
    const orig     = btnText.textContent;
    Security.setText(btnText, 'Processing…'); btn.disabled = true;
    console.log('Reservation payload (sanitized):', payload);

    setTimeout(() => {
      Security.setText(btnText, '✓ Table Reserved!');
      if (btnArrow) btnArrow.style.display = 'none';
      btn.style.background = 'linear-gradient(135deg, #4a8c5c, #2d6640)';
      setTimeout(() => {
        Security.setText(btnText, orig);
        if (btnArrow) btnArrow.style.display = '';
        btn.style.background = ''; btn.disabled = false; form.reset();
        if (resDateInput) resDateInput.setAttribute('min', today);
      }, 3500);
    }, 1800);
  });
})();

// ==========================================
// IMAGE FADE-IN
// ==========================================
(function () {
  const images = document.querySelectorAll('img');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      if (img.complete && img.naturalWidth > 0) { img.style.opacity = '1'; }
      else {
        img.style.opacity = '0'; img.style.transition = 'opacity 0.8s ease';
        img.onload = () => { img.style.opacity = '1'; setTimeout(() => { img.style.removeProperty('opacity'); img.style.removeProperty('transition'); }, 850); };
      }
      observer.unobserve(img);
    });
  }, { threshold: 0.1 });
  images.forEach(img => observer.observe(img));
})();

// Console branding
console.log('%c✦ THE PALATE ✦', 'color: #C9A84C; font-family: serif; font-size: 28px; font-style: italic; font-weight: bold;');
console.log('%cThe Art of Dining — Est. 1998', 'color: #8A8490; font-size: 12px; letter-spacing: 0.22em;');
console.log('%cSecurity: textContent only. XSS mitigated. v3.0', 'color: #4CAF50; font-size: 10px;');

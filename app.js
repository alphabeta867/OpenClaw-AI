/* =============================================
   OpenClaw AI — Premium app.js (v2.0)
   Three.js + GSAP + Lenis + Lucide
   ============================================= */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const lenis = initLenis();
  initThreeBG();
  initGSAPAnimations();
  initCustomCursor();
  initNavbar(lenis);
  initAIIntelligence();
  initCustomModals();
  initPriceFeed();
  initPortfolioEngine();
  initContextualAI();
  initSentimentLayer();
  initXPsystem();
  initHeroShowcase();
});

/**
 * Sentiment Layer (Fear & Greed)
 */
function initSentimentLayer() {
  const tradeSection = document.getElementById('trade');
  if (tradeSection) {
    const container = tradeSection.querySelector('.bento-grid');
    const sentimentCard = document.createElement('div');
    sentimentCard.className = 'bento-item glass-card reveal';
    sentimentCard.innerHTML = `
      <div class="bento-content">
        <div class="bento-icon"><i data-lucide="gauge"></i></div>
        <h3>Fear & Greed</h3>
        <div class="sentiment-meter">
          <div style="display:flex; justify-content:space-between; font-size:0.8rem;">
            <span>Fear</span>
            <span id="sentiment-val">Extreme Greed</span>
            <span>Greed</span>
          </div>
          <div class="sentiment-bar">
            <div class="sentiment-fill" id="sentiment-fill" style="width: 78%"></div>
          </div>
          <p style="font-size:0.8rem; color:var(--clr-text-dim); margin-top:10px;">Market intensity is pulsing. Bullish momentum high.</p>
        </div>
      </div>
    `;
    container.appendChild(sentimentCard);
    if (window.lucide) window.lucide.createIcons();
  }
}

/**
 * XP & Gamification System
 */
let userXP = 0;
let userLevel = 1;
function initXPsystem() {
  const xpBadge = document.createElement('div');
  xpBadge.className = 'badge-premium';
  xpBadge.style.marginLeft = '20px';
  xpBadge.id = 'user-xp-badge';
  xpBadge.innerHTML = `<span class="dot"></span> Level ${userLevel} <span style="margin-left:10px; color:var(--clr-text-dim)">${userXP} XP</span>`;
  
  const navActions = document.querySelector('.nav-actions');
  if (navActions) navActions.insertBefore(xpBadge, navActions.firstChild);

  window.grantXP = (amount) => {
    userXP += amount;
    if (userXP >= userLevel * 200) {
      userLevel++;
      showModal("Level Up!", `Congratulations! You've reached Level ${userLevel}. Your AI Command Center is evolving.`);
    }
    document.getElementById('user-xp-badge').innerHTML = `<span class="dot"></span> Level ${userLevel} <span style="margin-left:10px; color:var(--clr-text-dim)">${userXP} XP</span>`;
  };

  // Grant XP for basic interactions
  document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => grantXP(10));
  });
}

/* ---------- CUSTOM MODALS (UI IMPROVEMENT) ---------- */
let modalResolve;
function initCustomModals() {
  const modal = document.getElementById('custom-modal');
  const closeBtn = document.getElementById('modal-close');
  const cancelBtn = document.getElementById('modal-cancel');
  const confirmBtn = document.getElementById('modal-confirm');

  const closeModal = (value = null) => {
    modal.classList.remove('active');
    if (modalResolve) modalResolve(value);
  };

  closeBtn.onclick = () => closeModal();
  cancelBtn.onclick = () => closeModal();
  confirmBtn.onclick = () => {
    const input = document.getElementById('modal-input');
    const value = input.style.display !== 'none' ? input.value : true;
    closeModal(value);
  };

  // Close on backdrop click
  modal.onclick = (e) => { if (e.target === modal) closeModal(); };
}

/**
 * Custom Promise-based Modal
 * @param {string} title 
 * @param {string} message 
 * @param {boolean} isPrompt 
 */
async function showModal(title, message, isPrompt = false) {
  const modal = document.getElementById('custom-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalMsg = document.getElementById('modal-message');
  const inputContainer = document.getElementById('modal-input-container');
  const input = document.getElementById('modal-input');

  modalTitle.innerText = title;
  modalMsg.innerText = message;
  input.value = '';
  inputContainer.style.display = isPrompt ? 'block' : 'none';
  
  modal.classList.add('active');

  return new Promise((resolve) => {
    modalResolve = resolve;
  });
}

/* ---------- SMOOTH SCROLL (LENIS) ---------- */
function initLenis() {
  const lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1.2,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
  
  // Link Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

/* ---------- 3D BACKGROUND (THREE.JS) ---------- */
function initThreeBG() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Particles
  const particlesCount = 2000;
  const positions = new Float32Array(particlesCount * 3);
  for (let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 15;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    size: 0.02,
    color: 0xffffff,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);
  camera.position.z = 5;

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
  });

  function animate() {
    requestAnimationFrame(animate);
    points.rotation.y += 0.001;
    points.rotation.x += 0.0005;
    camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 2 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
  animate();
}

/* ---------- GSAP REVEALS ---------- */
function initGSAPAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to('.hero-title', { duration: 1.5, opacity: 1, y: 0, ease: "expo.out", delay: 0.5 });

  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 50, scale: 0.95 }, {
      scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
      opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power4.out", stagger: 0.2
    });
  });

  const stats = document.querySelectorAll('.stat-num');
  stats.forEach(stat => {
    const target = parseInt(stat.dataset.target);
    gsap.fromTo(stat, { innerText: 0 }, {
      scrollTrigger: { trigger: stat, start: "top 90%" },
      innerText: target, duration: 2, snap: { innerText: 1 },
      onUpdate: function() { stat.innerHTML = Math.ceil(this.targets()[0].innerText).toLocaleString() + (target >= 1000 ? '+' : ''); }
    });
  });
}

/* ---------- CUSTOM CURSOR ---------- */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const glow = document.querySelector('.cursor-glow');
  window.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { duration: 0.1, x: e.clientX, y: e.clientY });
    gsap.to(glow, { duration: 0.3, x: e.clientX, y: e.clientY });
  });
  document.querySelectorAll('a, button, .glass-card, .bento-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(4)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
  });
}

/* ---------- NAVBAR & SMOOTH SCROLL ---------- */
function initNavbar(lenis) {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        lenis.scrollTo(targetEl, { offset: -80 });
      }
    });
  });

  const burger = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');
  if (burger) {
    burger.addEventListener('click', () => {
      links.classList.toggle('active');
      burger.classList.toggle('open');
    });
  }
}

/* ---------- AI INTELLIGENCE (CHAT) ---------- */
function initAIIntelligence() {
  const chatInput = document.getElementById('demo-input');
  const chatSend = document.getElementById('demo-send');
  const chatMessages = document.getElementById('demo-messages');
  const clearBtn = document.getElementById('clear-chat');

  if (!chatInput || !chatSend) return;

  const addMessage = (text, sender) => {
    const msgDiv = document.createElement('div');
    msgDiv.className = `neural-message ${sender}`;
    msgDiv.innerHTML = `
      <div class="avatar">${sender === 'ai' ? '⚡' : '👤'}</div>
      <div class="bubble">${text}</div>
    `;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    gsap.from(msgDiv, { opacity: 0, x: sender === 'ai' ? -20 : 20, duration: 0.5 });
  };

  const handleSend = () => {
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    chatInput.value = '';

    // Simulated AI response
    setTimeout(() => {
      const responses = [
        "Analyzing Binance market trends... I recommend checking the Simple Earn high-yield products for stable returns.",
        "You can find P2P trading under the 'Buy Crypto' menu. I suggest only trading with verified merchants.",
        "Binance Futures carries risk. Start with a small leverage (2x-5x) while you learn with my simulator.",
        "Staking rewards for BNB are currently optimized. Would you like a step-by-step guide?"
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addMessage(randomResponse, 'ai');
    }, 1500);
  };

  chatSend.addEventListener('click', handleSend);
  chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      chatMessages.innerHTML = `
        <div class="neural-message ai">
          <div class="avatar">⚡</div>
          <div class="bubble">History cleared. How can I help you now?</div>
        </div>
      `;
    });
  }
}

/* ---------- CREATIVE STUDIO (IMAGE GEN) ---------- */
function initCreativeStudio() {
  const imgenBtn = document.getElementById('imgen-generate');
  const preview = document.getElementById('imgen-preview');
  const promptInput = document.getElementById('imgen-prompt');

  if (!imgenBtn) return;

  imgenBtn.addEventListener('click', () => {
    const prompt = promptInput.value.trim() || "Abstract Neural Vision";
    const style = document.getElementById('imgen-style').value;
    
    preview.innerHTML = `<div class="loading-spinner"></div><p style="margin-top:15px; color:var(--clr-text-dim);">OpenClaw AI is visualizing...</p>`;
    
    setTimeout(() => {
      // Map styles to actual assets we generated
      let imgSrc = './assets/cinematic.png';
      if (style === 'Neon Cyberpunk') imgSrc = './assets/cyberpunk.png';
      if (style === '3D Content') imgSrc = './assets/3d.png';
      if (style === 'Pixel Art') imgSrc = './assets/pixel.png';

      preview.innerHTML = `
        <div class="result-img-container">
          <img src="${imgSrc}" alt="AI Generated Binace Art" class="result-img-main" />
          <div class="result-overlay glass-morphism">
            <div class="result-info">
              <strong style="color:var(--clr-primary)">${style} Render</strong>
              <p>"${prompt}"</p>
            </div>
            <div class="result-actions">
              <button class="btn btn-primary btn-sm"><i data-lucide="download"></i></button>
              <button class="btn btn-glass btn-sm"><i data-lucide="share-2"></i></button>
            </div>
          </div>
        </div>
      `;
      // Re-initialize lucide icons for new elements
      if (typeof lucide !== 'undefined') lucide.createIcons();
      
      // Animate in (ensure it starts from 0 since it doesn't have .reveal class now)
      gsap.fromTo('.result-img-container', 
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "expo.out" }
      );
    }, 2500);
  });
}

/* ---------- TOKEN FORGE (LAUNCHER) ---------- */
function initTokenForge() {
  const next1 = document.getElementById('launch-next-1');
  const next2 = document.getElementById('launch-next-2');
  const launchBtn = document.getElementById('form-launch-btn');
  const meterFill = document.getElementById('meter-fill');
  const viabilityVal = document.getElementById('viability-val');

  if (!next1) return;

  next1.addEventListener('click', () => {
    document.getElementById('l-step-1').style.display = 'none';
    document.getElementById('l-step-2').style.display = 'block';
    gsap.to(meterFill, { width: '85%', duration: 1 });
    viabilityVal.innerText = '85%';
  });

  next2.addEventListener('click', () => {
    document.getElementById('l-step-2').style.display = 'none';
    document.getElementById('l-step-3').style.display = 'block';
    gsap.to(meterFill, { width: '92%', duration: 1 });
    viabilityVal.innerText = '92%';
  });

  launchBtn.addEventListener('click', () => {
    const name = document.getElementById('coin-name').value || "MoonClaw";
    launchBtn.innerText = "Propagating Blocks...";
    launchBtn.disabled = true;

    setTimeout(() => {
      alert(`Simulation Complete! ${name} has been deployed to the BSC Testnet. 🚀`);
      launchBtn.innerText = "Simulate Launch";
      launchBtn.disabled = false;
      // Reset
      document.getElementById('l-step-3').style.display = 'none';
      document.getElementById('l-step-1').style.display = 'block';
      gsap.to(meterFill, { width: '75%', duration: 1 });
      viabilityVal.innerText = '75%';
    }, 2000);
  });
}

/* ---------- HERO CHAT SIMULATION ---------- */
function initHeroChat() {
  const heroChat = document.getElementById('hero-chat-body');
  const typing = document.getElementById('hero-typing');
  if (!heroChat || !typing) return;

  setTimeout(() => {
    typing.style.display = 'flex';
    setTimeout(() => {
      typing.style.display = 'none';
      const msg = document.createElement('div');
      msg.className = 'neural-message ai';
      msg.innerHTML = `
        <div class="avatar">⚡</div>
        <div class="bubble">Recommended action: Long position on BNB/USDT (15m timeframe).</div>
      `;
      heroChat.appendChild(msg);
      gsap.from(msg, { opacity: 0, y: 10, duration: 0.5 });
    }, 2000);
  }, 3000);
}

/* ---------- MARKET PULSE (TRADING & STRATEGY) ---------- */
function initMarketPulse() {
  const alertBtn = document.getElementById('add-alert');
  if (!alertBtn) return;

  alertBtn.addEventListener('click', async () => {
    const pair = await showModal("Smart Alert", "Enter Trading Pair (e.g. BTC/USDT):", true);
    if (pair) {
      await showModal("Monitor Active", `AI Monitor set for ${pair}. We'll notify you of significant volatility or trend shifts.`);
    }
  });

  // Simulated Live Data for "Neural Map"
  const neuralMap = document.querySelector('.bento-visual-horizontal');
  if (neuralMap) {
    setInterval(() => {
      const glow = document.createElement('div');
      glow.className = 'map-pulse';
      glow.style.left = Math.random() * 100 + '%';
      glow.style.top = Math.random() * 100 + '%';
      neuralMap.appendChild(glow);
      setTimeout(() => glow.remove(), 2000);
    }, 1000);
  }
}

/* ---------- SMART PORTFOLIO (ASSET MANAGEMENT) ---------- */
function initSmartPortfolio() {
  const dcaBtn = document.getElementById('simulate-dca');
  if (!dcaBtn) return;

  dcaBtn.addEventListener('click', async () => {
    const amount = document.getElementById('dca-amount').value || 100;
    const freq = document.getElementById('dca-frequency').value;
    
    await showModal("DCA Simulation", `Investing $${amount} ${freq} in BNB would have resulted in a +142% return over the last 12 months. (Simulated)`);
  });

  const rebalanceBtn = document.getElementById('rebalance-trigger');
  if (rebalanceBtn) {
    rebalanceBtn.addEventListener('click', () => {
      rebalanceBtn.innerText = "Analyzing Ratios...";
      setTimeout(async () => {
        await showModal("Rebalance Success", "Portfolio Balanced! Assets re-allocated for optimal risk-adjusted returns.");
        rebalanceBtn.innerText = "Rebalance Assets";
      }, 1500);
    });
  }
}

/* ---------- EFFICIENCY HUB (SMART OPS & MARKETING) ---------- */
function initEfficiencyHub() {
  const reviewBtn = document.getElementById('start-profile-review');
  const campaignBtn = document.getElementById('generate-campaign');
  
  if (reviewBtn) {
    reviewBtn.addEventListener('click', () => {
      reviewBtn.innerText = "Scanning Activity...";
      setTimeout(async () => {
        await showModal("Scan Result", "Profile Review Complete: No security risks found. You are eligible for the VIP trader tier!");
        reviewBtn.innerText = "Start Profile Review";
      }, 2000);
    });
  }

  if (campaignBtn) {
    campaignBtn.addEventListener('click', async () => {
      const niche = await showModal("Campaign Forge", "Enter Campaign Niche (e.g. NFT, Staking):", true);
      if (!niche) return;
      
      campaignBtn.innerText = "Generating Assets...";
      setTimeout(async () => {
        await showModal("Generation Complete", `Marketing Kit for '${niche}' generated! Check your downloads for banners and copy.`);
        campaignBtn.innerText = "Generate Campaign";
      }, 2000);
    });
  }
}

/**
 * Real-Time Binance Price Feed
 */
async function initPriceFeed() {
  const symbols = ['BNBUSDT', 'BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'XRPUSDT', 'ADAUSDT', 'DOGEUSDT', 'DOTUSDT', 'SHIBUSDT', 'AVAXUSDT'];
  const priceElements = {
    'BNBUSDT': document.getElementById('price-bnb'),
    'BTCUSDT': document.getElementById('price-btc'),
    'ETHUSDT': document.getElementById('price-eth'),
    'SOLUSDT': document.getElementById('price-sol'),
    'XRPUSDT': document.getElementById('price-xrp'),
    'ADAUSDT': document.getElementById('price-ada'),
    'DOGEUSDT': document.getElementById('price-doge'),
    'DOTUSDT': document.getElementById('price-dot'),
    'SHIBUSDT': document.getElementById('price-shib'),
    'AVAXUSDT': document.getElementById('price-avax')
  };

  async function updatePrices() {
    try {
      const response = await fetch('https://api.binance.com/api/v3/ticker/price');
      const data = await response.json();
      
      data.forEach(item => {
        if (symbols.includes(item.symbol) && priceElements[item.symbol]) {
          const price = parseFloat(item.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          priceElements[item.symbol].innerText = `$${price}`;
          priceElements[item.symbol].classList.add('price-update');
          setTimeout(() => priceElements[item.symbol].classList.remove('price-update'), 500);
        }
      });
    } catch (error) {
      console.error('Price feed error:', error);
    }
  }

  updatePrices();
  setInterval(updatePrices, 10000); 
}

/**
 * Portfolio Health Engine
 */
function initPortfolioEngine() {
  const healthBtn = document.getElementById('recheck-health');
  const scoreVal = document.getElementById('health-score-val');
  const healthDesc = document.getElementById('health-desc');
  const healthBadge = document.getElementById('p-health-badge');

  if (healthBtn) {
    healthBtn.addEventListener('click', async () => {
      healthBtn.disabled = true;
      healthBtn.innerText = 'Analyzing Layer 2 Patterns...';
      scoreVal.innerText = '--';
      healthDesc.innerText = 'Scanning diversification, volatility, and risk exposure...';

      await new Promise(r => setTimeout(r, 2000));

      const score = Math.floor(65 + Math.random() * 25);
      scoreVal.innerHTML = `<span>${score}</span>`;
      healthBtn.disabled = false;
      healthBtn.innerText = 'Scan Portfolio Health';

      if (score > 80) {
        healthBadge.innerText = 'Optimal';
        healthBadge.className = 'tag healthy';
        healthDesc.innerText = 'Strong diversification. Low exposure to high-volatility assets.';
      } else {
        healthBadge.innerText = 'At Risk';
        healthBadge.className = 'tag-red';
        healthDesc.innerText = 'High concentration in mid-cap tokens detected. Consider rebalancing.';
      }
    });
  }
}

/**
 * Contextual AI: "Explain This"
 */
function initContextualAI() {
  const priceGrid = document.getElementById('price-ticker-lite');
  if (priceGrid) {
    const explainBtn = document.createElement('button');
    explainBtn.className = 'btn btn-glass btn-xs';
    explainBtn.style.marginTop = '15px';
    explainBtn.innerHTML = '<i data-lucide="info" style="width:12px;height:12px;margin-right:5px;"></i> Explain This Movement';
    priceGrid.parentNode.appendChild(explainBtn);

    explainBtn.addEventListener('click', async () => {
      await showModal('Market Insight', 'BTC is currently showing a bullish divergence on the 4H timeframe. Liquidity is clustering around the $68k resistance zone. Expect high volatility during the upcoming NY session.', false);
    });
    
    if (window.lucide) window.lucide.createIcons();
  }
}

/**
 * Master Hero Showcase: 4-Phone Arc Engine
 */
function initHeroShowcase() {
  const container = document.querySelector('.phones-arc-container');
  const phones = document.querySelectorAll('.phone-wrapper');
  const panel = document.getElementById('hero-feature-panel');
  const nextBtn = document.getElementById('hero-next-feature');
  
  if (!container || !phones.length || !panel) return;

  let currentIndex = 0;
  const total = phones.length;
  
  const featureData = [
    {
      title: 'AI <span class="gradient-text">Copilot</span>',
      desc: 'Your personal Binance strategist. Real-time insights, automated risk management, and smart execution.'
    },
    {
      title: 'Market <span class="gradient-text">Pulse</span>',
      desc: 'Visualizing liquidity shifts and momentum across 1000+ pairs in high-fidelity.'
    },
    {
      title: 'Portfolio <span class="gradient-text">Coach</span>',
      desc: 'Deep analytics for your assets. Automated rebalancing and health monitoring.'
    },
    {
      title: 'Core <span class="gradient-text">Intelligence</span>',
      desc: 'Smart operations, security scans, and campaign auto-generation for growth.'
    }
  ];

  function updateActiveState(index) {
    phones.forEach((p, i) => {
      p.classList.toggle('active', i === index);
      
      const offset = i - index;
      let x = offset * 280; 
      let z = -Math.abs(offset) * 150;
      let rotY = offset * -15;
      let opacity = 1 - Math.abs(offset) * 0.4;

      gsap.to(p, {
        x: x,
        z: z,
        rotateY: rotY,
        opacity: opacity,
        scale: 1, // Ensure uniform size
        duration: 1.2,
        ease: "expo.out"
      });
    });

    // Update Side Panel
    const data = featureData[index];
    gsap.to(panel, {
      opacity: 0,
      x: -20,
      duration: 0.3,
      onComplete: () => {
        document.getElementById('hero-title').innerHTML = data.title;
        document.getElementById('hero-desc').innerText = data.desc;
        gsap.to(panel, { opacity: 1, x: 0, duration: 0.5 });
      }
    });
  }

  function next() {
    currentIndex = (currentIndex + 1) % total;
    updateActiveState(currentIndex);
  }

  // Interactions
  if (nextBtn) nextBtn.addEventListener('click', () => {
    next();
    resetCycle();
  });
  
  phones.forEach((phone, idx) => {
    phone.addEventListener('click', () => {
      currentIndex = idx;
      updateActiveState(currentIndex);
      resetCycle();
    });
  });

  // Auto-Cycle
  let cycleInterval = setInterval(next, 4000);
  
  function resetCycle() {
    clearInterval(cycleInterval);
    cycleInterval = setInterval(next, 4000);
  }

  // 3D Tilt Effect
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    gsap.to(container, {
      rotateY: x,
      rotateX: -y,
      duration: 2,
      ease: "power2.out"
    });
  });

  // Initial State
  updateActiveState(0);
}

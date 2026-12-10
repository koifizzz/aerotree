import React from 'react';

const WelcomePage = () => (
  <div className="antialiased selection:bg-emerald-200 selection:text-forest">
    {/* Site identity, section navigation, and the shortcut into the 3D explorer. */}
  <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-emerald-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-3">
        
        <a href="#top" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-11 h-12 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 120 140" className="w-full h-full drop-shadow-sm" aria-label="AERO-TREE Logo">
              <defs>
                <linearGradient id="silverFrame" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E2E8F0"/>
                  <stop offset="45%" stopColor="#CBD5E1"/>
                  <stop offset="75%" stopColor="#94A3B8"/>
                  <stop offset="100%" stopColor="#E2E8F0"/>
                </linearGradient>
                <linearGradient id="tealLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981"/>
                  <stop offset="100%" stopColor="#047857"/>
                </linearGradient>
                <linearGradient id="limeLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A3E635"/>
                  <stop offset="100%" stopColor="#4D7C0F"/>
                </linearGradient>
                <filter id="greenGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3.5" result="blur"/>
                  <feMerge>
                    <feMergeNode in="blur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <path d="M60 8 C96 34, 106 94, 60 132 C14 94, 24 34, 60 8 Z"
                    fill="none" stroke="url(#silverFrame)" strokeWidth="6.5" strokeLinejoin="round"/>
              <path d="M60 13 C92 37, 101 92, 60 127 C19 92, 28 37, 60 13 Z"
                    fill="none" stroke="#64748B" strokeWidth="1" opacity="0.45"/>
              <path d="M56 96 C32 90, 26 62, 34 42 C50 45, 57 62, 56 96 Z" fill="url(#tealLeaf)"/>
              <path d="M64 96 C90 88, 96 54, 86 33 C68 38, 62 58, 64 96 Z" fill="url(#limeLeaf)"/>
              <path d="M60 44 L60 112" stroke="#CBD5E1" strokeWidth="6.5" strokeLinecap="round"/>
              <path d="M60 72 L43 58" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round"/>
              <path d="M60 64 L79 49" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round"/>
              <path d="M60 88 L60 112" stroke="#22C55E" strokeWidth="4.5" strokeLinecap="round" filter="url(#greenGlow)" className="stem-glow"/>
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-forest">AERO-TREE</span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                Station #01 • Davao
              </span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-800/80 font-medium leading-tight">
              Cleaner Air. Healthier People. A Greener Davao.
            </p>
          </div>
        </a>
  
        
        <nav className="hidden md:flex items-center gap-1.5 bg-emerald-950/5 p-1 rounded-2xl">
          <a href="#explore-3d" className="px-3.5 py-2 rounded-xl text-sm font-semibold text-forest hover:bg-white transition">3D 360° Model</a>
          <a href="#how-it-works" className="px-3.5 py-2 rounded-xl text-sm font-semibold text-forest hover:bg-white transition">How It Cleans</a>
          <a href="#live-screen" className="px-3.5 py-2 rounded-xl text-sm font-semibold text-forest hover:bg-white transition">Live Display</a>
          <a href="#davao-vision" className="px-3.5 py-2 rounded-xl text-sm font-semibold text-forest hover:bg-white transition">Davao Impact</a>
        </nav>
  
        
        <button data-action="scroll-to-peek" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-semibold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition cursor-pointer">
          <span>Peek Inside</span>
        </button>
        <a href="/admin-login.html" className="inline-flex items-center px-3 py-2.5 rounded-2xl border border-emerald-700 text-emerald-800 hover:bg-emerald-50 font-semibold text-xs sm:text-sm transition whitespace-nowrap">
          Login
        </a>
      </div>
    </header>
  
    <main id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-12">
  
      {/* Introduces the station and summarizes its main components. */}
      <section className="eco-card rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-sky-400/15 rounded-full blur-3xl pointer-events-none"></div>
  
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs sm:text-sm font-semibold">
              <span>Welcome! Smart Urban Bio-Air Station</span>
            </div>
  
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[2.65rem] text-forest tracking-tight leading-[1.15]">
              Curious about this smart tree standing on your street?
            </h1>
  
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
              <strong className="text-forest font-semibold">AERO-TREE</strong> is a solar-assisted <strong className="text-emerald-700 font-semibold">Smart Bio Air Purification & Environmental Monitoring Station</strong>. It pulls polluted street smoke and CO₂ through its <strong className="text-amber-700 font-semibold">4 top canopy intake grills & duct fan</strong>, channels them directly into a living <strong className="text-emerald-700 font-semibold">Moss Bioreactor</strong> and HEPA/Carbon core, and releases <strong className="text-emerald-700 font-semibold">fresh, oxygen-rich air</strong> from its vented triangular base.
            </p>
  
            <div className="pt-2 flex flex-wrap gap-3">
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-emerald-950/10 shadow-sm">
                <div>
                  <div className="text-xs text-slate-500 font-medium">Top Intake</div>
                  <div className="text-sm font-bold text-amber-700">4 Canopy Grills & Duct Fan</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-emerald-950/10 shadow-sm">
                <div>
                  <div className="text-xs text-slate-500 font-medium">Bio-Core</div>
                  <div className="text-sm font-bold text-emerald-700">Visible Moss Chamber</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-emerald-950/10 shadow-sm">
                <div>
                  <div className="text-xs text-slate-500 font-medium">Bottom Outtake</div>
                  <div className="text-sm font-bold text-sky-700">3-Sided Vented Tri-Base</div>
                </div>
              </div>
            </div>
          </div>
  
          <div className="lg:col-span-4 bg-gradient-to-br from-emerald-900 to-forest text-white rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-300">At a Glance</span>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">Active 24/7</span>
            </div>
            <h2 className="font-display font-bold text-xl leading-snug">
              Top-to-Bottom Bio Air Scrubbing Architecture
            </h2>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Spin the 3D prototype below 360° to inspect the 4-sided canopy intake grills, upper duct fan feeding the moss chamber, digital LCD kiosk, rear lockable ESP32 & battery service door, and vented pyramid base!
            </p>
            <div className="pt-1 flex gap-2">
              <a href="#explore-3d" className="flex-1 text-center py-2.5 px-4 rounded-xl bg-lime-400 hover:bg-lime-300 text-forest font-bold text-sm transition">
                Rotate in 3D ↓
              </a>
              <a href="#how-it-works" className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition">
                4 Steps
              </a>
            </div>
          </div>
        </div>
      </section>
  
      {/* Three.js canvas, camera controls, and interactive component guide. */}
      <section id="explore-3d" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-2">
              Interactive 360° Prototype Explorer
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest">
              Walk Around & Look Inside AERO-TREE
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Drag or swipe to rotate 360°, pinch or scroll to zoom, and tap any numbered part below to inspect how it works.
            </p>
          </div>
  
          
          <div className="flex flex-wrap items-center gap-2.5">
            <button id="btn-xray" data-action="toggle-xray" className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition cursor-pointer">
              <span id="xray-label">Peek Inside (X-Ray)</span>
            </button>
  
            <button id="btn-particles" data-action="toggle-particles" className="inline-flex items-center gap-2 px-3.5 py-3 rounded-2xl bg-white hover:bg-emerald-50 text-forest border border-emerald-950/15 font-semibold text-sm shadow-sm transition cursor-pointer">
              <span id="particles-label">Airflow: ON</span>
            </button>
  
            <button id="btn-autorotate" data-action="toggle-auto-rotate" className="inline-flex items-center gap-2 px-3.5 py-3 rounded-2xl bg-white hover:bg-emerald-50 text-forest border border-emerald-950/15 font-semibold text-sm shadow-sm transition cursor-pointer">
              <span id="rotate-label">Auto-Spin: ON</span>
            </button>
  
            <button data-action="reset-camera" className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 border border-emerald-950/15 font-semibold text-sm shadow-sm transition cursor-pointer" title="Reset Camera">
              <span>↺</span>
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
  
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
  
          
          <div className="lg:col-span-8 eco-card rounded-3xl p-2 sm:p-3 flex flex-col">
            <div id="canvas-wrapper">
              <canvas id="aero-canvas"></canvas>
  
              
              <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-2 pointer-events-none">
                <div className="bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-emerald-950/10 shadow-sm text-xs font-semibold text-forest flex items-center gap-2">
                  <span>Drag / Swipe 360°</span>
                  <span className="text-slate-300">|</span>
                  <span>Pinch / Scroll Zoom</span>
                </div>
  
                
                <div id="airflow-legend" className="bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-emerald-950/10 shadow-sm text-xs space-y-1">
                  <div className="flex items-center gap-2 font-medium text-slate-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                    <span>4 Top Grills & Duct Fan → Moss Chamber</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium text-emerald-800">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                    <span>Bottom Outtake: Clean Air Out (O₂)</span>
                  </div>
                </div>
              </div>
  
              
              <div className="absolute top-3.5 right-3.5 z-10 pointer-events-none">
                <div id="view-badge" className="bg-forest/90 text-white backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold shadow">
                  Exterior Prototype View
                </div>
              </div>
  
              
              <div id="hotspot-pins-layer" className="absolute inset-0 pointer-events-none overflow-hidden"></div>
  
              
              <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2 pointer-events-none">
                <div className="pointer-events-auto inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-emerald-950/10 shadow-md overflow-x-auto no-scrollbar max-w-full">
                  <button data-action="camera-preset" data-value="canopy" className="px-3 py-1.5 rounded-xl text-xs font-bold text-forest hover:bg-emerald-100 transition whitespace-nowrap cursor-pointer">Top Grills & Duct Fan</button>
                  <button data-action="camera-preset" data-value="front" className="px-3 py-1.5 rounded-xl text-xs font-bold text-forest hover:bg-emerald-100 transition whitespace-nowrap cursor-pointer">Front LCD & Moss</button>
                  <button data-action="camera-preset" data-value="reardoor" className="px-3 py-1.5 rounded-xl text-xs font-bold text-forest hover:bg-emerald-100 transition whitespace-nowrap cursor-pointer">Rear ESP32 Door</button>
                  <button data-action="camera-preset" data-value="base" className="px-3 py-1.5 rounded-xl text-xs font-bold text-forest hover:bg-emerald-100 transition whitespace-nowrap cursor-pointer">Tri-Base Outtake</button>
                  <button data-action="camera-preset" data-value="inside" className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-100 text-emerald-900 hover:bg-emerald-200 transition whitespace-nowrap cursor-pointer">Base Filters</button>
                </div>
              </div>
            </div>
          </div>
  
          
          <div className="lg:col-span-4 eco-card rounded-3xl p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Tap a Part to Inspect</span>
                <span className="text-xs font-medium text-slate-500">6 Key Parts</span>
              </div>
  
              
              <div className="grid grid-cols-2 gap-2" id="hotspot-buttons">
                <button data-action="select-hotspot" data-value="0" id="hs-btn-0" className="hs-btn text-left p-3 rounded-2xl border border-emerald-600 bg-emerald-50/90 text-forest font-semibold text-xs sm:text-sm transition cursor-pointer">
                  <span className="inline-block w-5 h-5 rounded-full bg-emerald-600 text-white text-center text-xs leading-5 font-bold mr-1">1</span>
                  4-Grill Intake
                </button>
                <button data-action="select-hotspot" data-value="1" id="hs-btn-1" className="hs-btn text-left p-3 rounded-2xl border border-slate-200 bg-white hover:bg-emerald-50/50 text-forest font-semibold text-xs sm:text-sm transition cursor-pointer">
                  <span className="inline-block w-5 h-5 rounded-full bg-slate-200 text-forest text-center text-xs leading-5 font-bold mr-1">2</span>
                  LCD Display
                </button>
                <button data-action="select-hotspot" data-value="2" id="hs-btn-2" className="hs-btn text-left p-3 rounded-2xl border border-slate-200 bg-white hover:bg-emerald-50/50 text-forest font-semibold text-xs sm:text-sm transition cursor-pointer">
                  <span className="inline-block w-5 h-5 rounded-full bg-slate-200 text-forest text-center text-xs leading-5 font-bold mr-1">3</span>
                  Moss Chamber
                </button>
                <button data-action="select-hotspot" data-value="3" id="hs-btn-3" className="hs-btn text-left p-3 rounded-2xl border border-slate-200 bg-white hover:bg-emerald-50/50 text-forest font-semibold text-xs sm:text-sm transition cursor-pointer">
                  <span className="inline-block w-5 h-5 rounded-full bg-slate-200 text-forest text-center text-xs leading-5 font-bold mr-1">4</span>
                  HEPA & Carbon
                </button>
                <button data-action="select-hotspot" data-value="4" id="hs-btn-4" className="hs-btn text-left p-3 rounded-2xl border border-slate-200 bg-white hover:bg-emerald-50/50 text-forest font-semibold text-xs sm:text-sm transition cursor-pointer">
                  <span className="inline-block w-5 h-5 rounded-full bg-slate-200 text-forest text-center text-xs leading-5 font-bold mr-1">5</span>
                  Tri-Base Exhaust
                </button>
                <button data-action="select-hotspot" data-value="5" id="hs-btn-5" className="hs-btn text-left p-3 rounded-2xl border border-slate-200 bg-white hover:bg-emerald-50/50 text-forest font-semibold text-xs sm:text-sm transition cursor-pointer">
                  <span className="inline-block w-5 h-5 rounded-full bg-slate-200 text-forest text-center text-xs leading-5 font-bold mr-1">6</span>
                  ESP32 & Battery
                </button>
              </div>
  
              
              <div id="part-detail-card" className="rounded-2xl bg-gradient-to-b from-emerald-50/80 to-white border border-emerald-200/80 p-5 space-y-3 transition-all">
                <div>
                  <span id="part-tag" className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full">
                    4 Side Canopy Grills & Duct Fan
                  </span>
                  <h3 id="part-title" className="font-display font-bold text-lg text-forest mt-1.5">
                    1. 4-Grill Canopy Intake & Moss Duct Fan
                  </h3>
                </div>
  
                <p id="part-desc" className="text-sm text-slate-700 leading-relaxed">
                  Crowned with dual solar panels on top and four angled white louver grills around the sloped green canopy. Polluted street air is drawn directly into all 4 side grills, pulled through the upper duct fan, and channeled down into the Moss Bioreactor Chamber.
                </p>
  
                <div className="pt-2 border-t border-emerald-950/10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-800">Role:</span>
                  <span id="part-benefit" className="font-bold text-forest">Draws Air In Through All 4 Top Grills</span>
                </div>
              </div>
            </div>
  
            <div className="rounded-2xl bg-slate-900 text-white p-4 flex items-start gap-3">
              <p className="text-xs text-slate-200 leading-relaxed">
                <strong className="text-lime-400">Rear Service Door & X-Ray:</strong> Tap <strong>#6 ESP32 & Battery</strong> or <strong>Peek Inside (X-Ray)</strong> to swing open the rear lockable door and inspect the upper intake fan & duct feeding straight into the moss chamber!
              </p>
            </div>
          </div>
        </div>
      </section>
  
      {/* Explains the four stages of the station's air-cleaning process. */}
      <section id="how-it-works" className="eco-card rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-2">
            Step-by-Step Bio-Purification
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest">
            How AERO-TREE Turns Street Smoke into Fresh Air
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Tap any step below to trace how air enters through the 4 top canopy grills & duct fan, passes the moss bioreactor and base filters, and exits out the bottom vents.
          </p>
        </div>
  
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <button data-action="highlight-step" data-value="1" id="step-card-1" className="step-card text-left rounded-2xl p-5 bg-white border-2 border-amber-400 shadow-md transition cursor-pointer space-y-3">
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 font-display font-extrabold flex items-center justify-center">01</span>
            </div>
            <h3 className="font-display font-bold text-lg text-forest">4-Grill Top Intake</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The upper intake fan draws polluted roadside air, smoke, and CO₂ horizontally into all 4 white louvered canopy grills and down a sealed duct to the moss.
            </p>
            <div className="text-xs font-bold text-amber-700 pt-1">4 Side Grills: CO₂, Smoke, Dust</div>
          </button>
  
          
          <button data-action="highlight-step" data-value="2" id="step-card-2" className="step-card text-left rounded-2xl p-5 bg-white border border-slate-200 hover:border-emerald-500 transition cursor-pointer space-y-3">
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 font-display font-extrabold flex items-center justify-center">02</span>
            </div>
            <h3 className="font-display font-bold text-lg text-forest">Bio CO₂ Capture</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Channeled air enters the transparent front <strong>Moss Bioreactor Chamber</strong>, where living moss absorbs CO₂ and generates oxygen via photosynthesis.
            </p>
            <div className="text-xs font-bold text-emerald-700 pt-1">Nature's Core: Living Moss</div>
          </button>
  
          
          <button data-action="highlight-step" data-value="3" id="step-card-3" className="step-card text-left rounded-2xl p-5 bg-white border border-slate-200 hover:border-sky-400 transition cursor-pointer space-y-3">
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-xl bg-sky-100 text-sky-800 font-display font-extrabold flex items-center justify-center">03</span>
            </div>
            <h3 className="font-display font-bold text-lg text-forest">HEPA & Carbon Scrub</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Inside the base chamber, a <strong>HEPA Filter</strong> traps 99% of fine PM2.5 particles while <strong>Activated Carbon</strong> removes smoke gases and odors.
            </p>
            <div className="text-xs font-bold text-sky-700 pt-1">Removes: 99% PM2.5 & Odors</div>
          </button>
  
          
          <button data-action="highlight-step" data-value="4" id="step-card-4" className="step-card text-left rounded-2xl p-5 bg-white border border-slate-200 hover:border-lime-500 transition cursor-pointer space-y-3">
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-xl bg-lime-100 text-lime-800 font-display font-extrabold flex items-center justify-center">04</span>
            </div>
            <h3 className="font-display font-bold text-lg text-forest">Bottom Clean Air Out</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The lower exhaust fan gently pushes purified, oxygen-rich air outward through all three white slatted vents of the triangular base.
            </p>
            <div className="text-xs font-bold text-lime-700 pt-1">Bottom Outtake: Fresh O₂</div>
          </button>
        </div>
      </section>
  
      {/* Traffic-mode simulator and the station's public telemetry display. */}
      <section id="live-screen" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white rounded-3xl p-6 border border-emerald-950/10 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Interactive LCD Kiosk Mirror</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest mt-1">
              Live Air Quality & Smart Automation Simulator
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              This mirrors the digital display mounted on the front of the AERO-TREE prototype. Test how it responds to street traffic!
            </p>
          </div>
  
          
          <div className="bg-mist p-2 rounded-2xl border border-emerald-950/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <span className="text-xs font-bold text-slate-500 px-2">Test Street Condition:</span>
            <div className="flex gap-1.5">
              <button id="mode-calm" data-action="traffic-mode" data-value="calm" className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 text-white shadow transition cursor-pointer">
                 Calm Street
              </button>
              <button id="mode-rush" data-action="traffic-mode" data-value="rush" className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white text-forest hover:bg-amber-50 border border-slate-200 transition cursor-pointer">
                 Rush Hour Traffic
              </button>
            </div>
          </div>
        </div>
  
        
        <div id="automation-banner" className="rounded-2xl bg-emerald-900 text-white px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div>
              <div className="text-xs uppercase tracking-wider font-bold text-emerald-300">Smart Automation Active</div>
              <p id="auto-message" className="text-sm text-white/95">
                Air quality is <strong>GOOD</strong>. Fans are cruising at an energy-saving <strong>65% speed</strong> while moss steadily absorbs ambient CO₂.
              </p>
            </div>
          </div>
          <span id="auto-badge" className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 shrink-0">
            ECO CRUISE • 65% FAN
          </span>
        </div>
  
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
  
          
          <div className="rounded-3xl bg-[#0D211D] text-white p-6 shadow-xl border border-emerald-800/40 flex flex-col justify-between space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold tracking-widest uppercase text-emerald-300">Air Quality</span>
              <span className="text-xs font-mono text-slate-400">REAL-TIME</span>
            </div>
  
            <div className="space-y-3.5 font-mono">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-slate-300 font-sans">CO₂ Level</span>
                <span id="lcd-co2" className="text-2xl font-bold text-emerald-400">520 <span className="text-xs font-normal text-slate-400">ppm</span></span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-slate-300 font-sans">PM2.5 Dust</span>
                <span id="lcd-pm25" className="text-2xl font-bold text-emerald-400">12 <span className="text-xs font-normal text-slate-400">µg/m³</span></span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-slate-300 font-sans">Temperature</span>
                <span id="lcd-temp" className="text-xl font-bold text-white">29°C</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-slate-300 font-sans">Humidity</span>
                <span id="lcd-humidity" className="text-xl font-bold text-sky-300">74%</span>
              </div>
            </div>
  
            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-slate-400">Air Status</span>
              <span id="lcd-status-badge" className="px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wide bg-emerald-500 text-forest">
                GOOD
              </span>
            </div>
          </div>
  
          
          <div className="rounded-3xl bg-[#0D211D] text-white p-6 shadow-xl border border-emerald-800/40 flex flex-col justify-between space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold tracking-widest uppercase text-sky-300">Weather</span>
              <span className="text-xs font-semibold text-emerald-300">Davao City</span>
            </div>
  
            <div className="py-2">
              <div className="font-display font-extrabold text-4xl sm:text-5xl text-white">29°C</div>
              <div className="text-sm text-slate-300 mt-1">Partly Cloudy</div>
            </div>
  
            <div className="space-y-2.5 pt-3 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Humidity</span>
                <span className="font-mono font-bold text-white">74%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Rain Probability</span>
                <span className="font-mono font-bold text-sky-300">30%</span>
              </div>
            </div>
          </div>
  
          
          <div className="rounded-3xl bg-[#0D211D] text-white p-6 shadow-xl border border-emerald-800/40 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold tracking-widest uppercase text-amber-300">Forecast</span>
              <span className="text-xs font-mono text-slate-400">ONLINE API</span>
            </div>
  
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5">
                <span className="text-sm font-semibold">Today</span>
                <span className="font-mono font-bold text-sm text-amber-300">29–32°C</span>
              </div>
  
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5">
                <span className="text-sm font-semibold">Tomorrow</span>
                <span className="font-mono font-bold text-sm text-sky-200">28–31°C</span>
              </div>
  
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5">
                <span className="text-sm font-semibold">Friday</span>
                <span className="font-mono font-bold text-sm text-sky-200">29–32°C</span>
              </div>
            </div>
  
            <div className="text-xs text-slate-400 pt-1">
              Helps commuters plan their walk & commute.
            </div>
          </div>
  
          
          <div className="rounded-3xl bg-[#0D211D] text-white p-6 shadow-xl border border-emerald-800/40 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold tracking-widest uppercase text-lime-300">System Status</span>
              <span className="text-xs font-mono text-emerald-400">ESP32 IoT</span>
            </div>
  
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Fan Speed</span>
                <span id="lcd-fan" className="font-mono font-bold text-lime-300 text-base">65%</span>
              </div>
  
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div id="lcd-fan-bar" className="h-full bg-gradient-to-r from-emerald-400 to-lime-400 transition-all duration-500"></div>
              </div>
  
              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-300">HEPA Filter</span>
                <span className="font-mono font-bold text-emerald-400">NORMAL</span>
              </div>
  
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Bioreactor</span>
                <span className="font-mono font-bold text-emerald-400">ACTIVE</span>
              </div>
  
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Cloud Network</span>
                <span className="font-mono font-bold text-sky-300">ONLINE</span>
              </div>
            </div>
          </div>
  
        </div>
      </section>
  
      {/* Urban air-quality context, station capabilities, and Davao vision. */}
      <section id="davao-vision" className="space-y-8">
  
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="eco-card rounded-3xl p-6 sm:p-8 border-l-4 border-l-amber-500 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
               The Urban Challenge
            </div>
            <h3 className="font-display font-extrabold text-2xl text-forest">
              Why Our Streets Need Cleaner Air
            </h3>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</span>
                <span><strong>Vehicle Emissions & Dust:</strong> Busy roadsides expose commuters, students, and vendors to exhaust smoke and fine PM2.5 particles.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</span>
                <span><strong>Cigarette Smoke & Public Odors:</strong> Waiting areas and sidewalks often trap lingering smoke and unpleasant urban odors.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</span>
                <span><strong>Lack of Street-Level Air Data:</strong> Pedestrians rarely have real-time local air quality and weather updates right where they stand.</span>
              </li>
            </ul>
          </div>
  
          <div className="eco-card rounded-3xl p-6 sm:p-8 border-l-4 border-l-emerald-600 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
               The AERO-TREE Solution
            </div>
            <h3 className="font-display font-extrabold text-2xl text-forest">
              Compact Vertical Bio-Purification Tower
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Engineered with a compact triangular footprint and warm wood-slatted vertical column, <strong>AERO-TREE</strong> fits easily onto sidewalks, transport terminals, and school campuses where large trees cannot grow.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Its 4-sided canopy intake grills and upper duct fan capture rising exhaust plumes, route air straight into a visible living moss chamber and multi-stage filters, and disperse clean air through its multi-directional vented tri-base.
            </p>
          </div>
        </div>
  
        
        <div className="space-y-4">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              All-in-One Eco-Tech Station
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest mt-2">
              6 Smart Capabilities in Every Stand
            </h2>
          </div>
  
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="eco-card eco-card-hover rounded-2xl p-5">
              <h4 className="font-display font-bold text-base text-forest">Air Purification</h4>
              <p className="text-sm text-slate-600 mt-1">Removes harmful PM2.5 particles, cigarette smoke, odors, and traffic gases.</p>
            </div>
  
            <div className="eco-card eco-card-hover rounded-2xl p-5">
              <h4 className="font-display font-bold text-base text-forest">Biological CO₂ Capture</h4>
              <p className="text-sm text-slate-600 mt-1">Living moss bioreactor converts carbon dioxide into fresh oxygen.</p>
            </div>
  
            <div className="eco-card eco-card-hover rounded-2xl p-5">
              <h4 className="font-display font-bold text-base text-forest">Real-Time Air Monitoring</h4>
              <p className="text-sm text-slate-600 mt-1">Continuously tracks CO₂, PM2.5, ambient temperature, and humidity.</p>
            </div>
  
            <div className="eco-card eco-card-hover rounded-2xl p-5">
              <h4 className="font-display font-bold text-base text-forest">Weather & Forecast Display</h4>
              <p className="text-sm text-slate-600 mt-1">Shows live local weather and 3-day rain & temperature forecasts for passersby.</p>
            </div>
  
            <div className="eco-card eco-card-hover rounded-2xl p-5">
              <h4 className="font-display font-bold text-base text-forest">Smart Automation</h4>
              <p className="text-sm text-slate-600 mt-1">Automatically boosts fan speed when pollution spikes and saves power when air is clean.</p>
            </div>
  
            <div className="eco-card eco-card-hover rounded-2xl p-5">
              <h4 className="font-display font-bold text-base text-forest">IoT Cloud Connectivity</h4>
              <p className="text-sm text-slate-600 mt-1">Connects each street stand to a central city-wide environmental dashboard.</p>
            </div>
          </div>
        </div>
  
        
        <div className="rounded-3xl bg-gradient-to-r from-forest via-emerald-900 to-teal-900 text-white p-7 sm:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-15 pointer-events-none">
            <svg width="320" height="180" viewBox="0 0 320 180" fill="none">
              <path d="M0 180 L0 110 L40 110 L40 70 L85 70 L85 125 L120 125 L120 50 L175 50 L175 95 L220 95 L220 65 L270 65 L270 115 L320 115 L320 180 Z" fill="white"/>
            </svg>
          </div>
  
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-lime-400/20 border border-lime-300/30 text-lime-300 text-xs font-bold uppercase tracking-wider">
                Future Vision • Davao City
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl leading-tight">
                A Smart Tree Network for a Smarter, Cleaner Davao
              </h2>
              <p className="text-sm sm:text-base text-emerald-100 leading-relaxed max-w-2xl">
                Imagine a connected network of AERO-TREE stations deployed across high-traffic roadsides, jeepney & bus terminals, public parks, and school zones throughout Davao City—working together 24/7 to create healthier breathing zones and live environmental intelligence.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold">Busy Roadsides</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold">Transport Terminals</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold">School Zones</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold">Public Parks</span>
              </div>
            </div>
  
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-lime-300">Core Hardware Stack</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-black/20">ESP32 MCU</div>
                <div className="p-2.5 rounded-xl bg-black/20">CO₂ / PM2.5 Sensors</div>
                <div className="p-2.5 rounded-xl bg-black/20">Outdoor LCD Kiosk</div>
                <div className="p-2.5 rounded-xl bg-black/20">Solar + Battery</div>
                <div className="p-2.5 rounded-xl bg-black/20">Moss Bioreactor</div>
                <div className="p-2.5 rounded-xl bg-black/20">HEPA + Carbon</div>
              </div>
            </div>
          </div>
        </div>
      </section>
  
    </main>
  
    {/* Closing brand and project attribution. */}
    <footer className="border-t border-emerald-950/10 bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
        <div className="flex items-center gap-2.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
          <span className="font-display font-bold text-forest">AERO-TREE</span>
          <span>| Smart Bio Air Purification & Environmental Monitoring</span>
        </div>
        <div className="text-xs font-medium text-slate-500">
          BSCPE 3B • Davao City
        </div>
      </div>
    </footer>
  </div>
);

export default WelcomePage;

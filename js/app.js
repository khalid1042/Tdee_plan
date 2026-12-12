/**
 * Main Application Orchestrator, UI Event Listeners, State Management & SPA Router.
 */

/**
 * Privacy-safe analytics helper (Batch 2).
 * Wraps window.gtag so events are silently dropped when GA4 is not loaded.
 * ZERO PII policy: never pass age, weight, height, body-fat, or calorie values.
 */
function tdeeTrack(eventName, params) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params || {});
  }
}

document.addEventListener('DOMContentLoaded', function() {
  // Global State
  var state = {
    unit: 'metric', // 'metric' or 'imperial'
    gender: 'male',
    age: 28,
    heightCm: 175,
    weightKg: 75,
    bodyFat: '',
    activityKey: 'moderately_active',
    customMultiplier: null,
    trainingDays: 4,
    activeGoal: 'maintain',
    macroPreset: 'balanced',
    currentRoute: '/',
    calibrationEntries: []
  };

  // DOM Elements
  var unitBtnMetric = document.getElementById('unit-metric');
  var unitBtnImperial = document.getElementById('unit-imperial');
  var genderBtnMale = document.getElementById('gender-male');
  var genderBtnFemale = document.getElementById('gender-female');

  var inputAge = document.getElementById('input-age');
  var inputHeight = document.getElementById('input-height');
  var inputWeight = document.getElementById('input-weight');
  var inputBodyFat = document.getElementById('input-bodyfat');
  var selectActivity = document.getElementById('select-activity');

  var heightUnitLabel = document.getElementById('height-unit-label');
  var weightUnitLabel = document.getElementById('weight-unit-label');

  // Outputs
  var displayTdee = document.getElementById('display-tdee');
  var displayBmr = document.getElementById('display-bmr');
  var displayFormula = document.getElementById('display-formula');
  var displayMinRange = document.getElementById('display-min-range');
  var displayMaxRange = document.getElementById('display-max-range');

  var targetCalNum = document.getElementById('target-cal-num');
  var targetPaceText = document.getElementById('target-pace-text');

  var valTrainingCals = document.getElementById('val-training-cals');
  var valRestCals = document.getElementById('val-rest-cals');

  var gramProtein = document.getElementById('gram-protein');
  var gramCarbs = document.getElementById('gram-carbs');
  var gramFat = document.getElementById('gram-fat');

  var inputExtraSteps = document.getElementById('input-extra-steps');
  var displaySimExtraBurn = document.getElementById('display-sim-extra-burn');
  var displaySimNewTdee = document.getElementById('display-sim-new-tdee');

  // Router Elements
  var heroWorkspace = document.getElementById('hero-workspace');
  var siloContainer = document.getElementById('silo-container');
  var siloCategory = document.getElementById('silo-category');
  var siloTitle = document.getElementById('silo-title');
  var siloBody = document.getElementById('silo-body');

  function ensureSiloContainer() {
    siloContainer = document.getElementById('silo-container');
    if (!siloContainer) {
      siloContainer = document.createElement('div');
      siloContainer.id = 'silo-container';
      siloContainer.className = 'container content-section hidden';
      siloContainer.innerHTML = '<div class="article-body"><span id="silo-category" class="hero-badge">Calculator</span><h1 id="silo-title" style="margin: 1rem 0 0.5rem;">Calculator</h1><div id="silo-calculator-mount"></div><div id="silo-body"></div><div style="margin-top:3rem; padding-top:1.5rem; border-top:1px solid var(--border-color);"><a href="/" class="btn-secondary" data-link>← Back to Main TDEE Calculator</a></div></div>';
      heroWorkspace.parentNode.insertBefore(siloContainer, heroWorkspace);
    }
    siloCategory = document.getElementById('silo-category');
    siloTitle = document.getElementById('silo-title');
    siloBody = document.getElementById('silo-body');
  }

  /* ==========================================================================
     1. ROUTING & NAVIGATION SYSTEM
     ========================================================================== */
  function normalizeRoutePath(rawPath) {
    if (!rawPath) return '/';
    var p = rawPath.replace(/\?.*$/, '').replace(/#.*$/, '');
    p = p.toLowerCase();
    p = p.replace(/\/index\.html$/, '');
    p = p.replace(/^\/[^\/]+\.github\.io/i, '');
    if (p.startsWith('/tdee_plan')) {
      p = p.substring('/tdee_plan'.length);
    }
    if (p === '' || p === '/') return '/';
    if (!p.startsWith('/')) p = '/' + p;
    if (!p.endsWith('/')) p = p + '/';
    return p;
  }

  function navigateTo(path) {
    state.currentRoute = path;
    var base = '';
    var m = window.location.pathname.match(/^(\/tdee_plan)/i);
    if (m) base = m[1];
    var fullPath = base + (path === '/' ? '/' : path);
    try {
      window.history.pushState({}, '', fullPath);
    } catch (e) {}
    renderRoute(path);
  }

  function renderRoute(path) {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    var heroTitle = document.querySelector('.hero-title');
    var normPath = normalizeRoutePath(path);

    // Client-side 301 SPA redirects for consolidated/removed article routes
    var spaRedirects = {
      '/blog/tdee-for-weight-gain/': '/calorie-surplus-calculator/',
      '/tdee-for-weight-gain/': '/calorie-surplus-calculator/',
      '/weight-gain/': '/calorie-surplus-calculator/',
      '/tdee-calculator-for-women-to-gain-weight/': '/calorie-surplus-calculator/',
      '/blog/tdee-for-muscle-building/': '/calorie-surplus-calculator/',
      '/tdee-for-muscle-building/': '/calorie-surplus-calculator/',
      '/blog/tdee-for-weight-loss/': '/calorie-deficit-calculator/',
      '/blog/tdee-vs-bmr/': '/bmr-calculator/',
      '/blog/mifflin-st-jeor-equation/': '/bmr-calculator/',
      '/blog/healthy-food-and-healthy-life/': '/',
      '/healthy-food-and-healthy-life/': '/',
      '/healthy-food/': '/',
      '/healthy-life/': '/',
      '/healthy-food-healthy-life/': '/',
      '/what-is-tdee/': '/',
      '/blog/what-is-tdee/': '/',
      '/how-to-calculate-tdee/': '/',
      '/blog/how-to-calculate-tdee/': '/',
      '/blog/apple-watch-calories-vs-tdee/': '/calories-burned-calculator/',
      '/blog/calorie-deficit-by-body-fat/': '/calorie-deficit-calculator/',
      '/blog/neat-and-daily-steps/': '/accurate-activity-factor-questionnaire/',
      '/blog/protein-intake-fat-loss-vs-muscle-building/': '/macro-calculator/',
      '/blog/tdee-for-physical-jobs/': '/accurate-activity-factor-questionnaire/',
      '/blog/when-to-recalculate-tdee/': '/calibrate-tdee-weight-trends/',
      '/how-we-calculate/': '/disclaimer/',
      '/sources/': '/about/',
      '/editorial-policy/': '/about/'
    };
    if (spaRedirects[normPath]) {
      navigateTo(spaRedirects[normPath]);
      return;
    }

    if (normPath === '/') {
      // Show Homepage Calculator Workspace
      if (!heroWorkspace) {
        window.location.href = '/';
        return;
      }
      if (heroWorkspace) heroWorkspace.classList.remove('hidden');
      if (siloContainer) siloContainer.classList.add('hidden');
      document.title = 'TDEE Calculator: Estimate Your Daily Calorie Needs';
      
      // Ensure hero-title is an H1 on the homepage
      if (heroTitle && heroTitle.tagName.toLowerCase() !== 'h1') {
        var newH1 = document.createElement('h1');
        newH1.className = heroTitle.className;
        newH1.innerHTML = heroTitle.innerHTML;
        heroTitle.parentNode.replaceChild(newH1, heroTitle);
      }
      return;
    }

    var ROUTE_REDIRECTS = {
      '/how-to-calibrate-tdee-with-weight-trends/': '/calibrate-tdee-weight-trends/',
      '/how-to-calibrate-tdee-with-weight-trends': '/calibrate-tdee-weight-trends/',
      '/activity-factor-questionnaire-for-lifting/': '/accurate-activity-factor-questionnaire/',
      '/activity-factor-questionnaire-for-lifting': '/accurate-activity-factor-questionnaire/',
      '/tdee-calculator-with-rest-and-training-day-macros/': '/tdee-calculator-rest-training-day-macros/',
      '/tdee-calculator-with-rest-and-training-day-macros': '/tdee-calculator-rest-training-day-macros/'
    };
    if (ROUTE_REDIRECTS[path] || ROUTE_REDIRECTS[normPath]) {
      var target = ROUTE_REDIRECTS[path] || ROUTE_REDIRECTS[normPath];
      history.replaceState(null, '', target);
      path = target;
      normPath = target;
    }

    var routes = (window.TDEEContent && window.TDEEContent.routes) ? window.TDEEContent.routes : {};
    var routeData = routes[normPath] || routes[path];

    // Fallback: search for matching route key (case insensitive & flexible prefix/suffix)
    if (!routeData) {
      var cleanNorm = normPath.toLowerCase().replace(/^\/|\/$/g, '');
      for (var key in routes) {
        var cleanKey = key.toLowerCase().replace(/^\/|\/$/g, '');
        if (cleanNorm === cleanKey || cleanNorm.endsWith(cleanKey) || cleanKey.endsWith(cleanNorm)) {
          routeData = routes[key];
          break;
        }
      }
    }

    // Ensure hero-title is a DIV on subpages so we don't have multiple H1s
    if (heroTitle && heroTitle.tagName.toLowerCase() === 'h1') {
      var newDiv = document.createElement('div');
      newDiv.className = heroTitle.className;
      newDiv.innerHTML = heroTitle.innerHTML;
      heroTitle.parentNode.replaceChild(newDiv, heroTitle);
    }

    if (!routeData) {
      // Safety Check: If the DOM ALREADY contains static pre-rendered article content, DO NOT show 404!
      var existingSiloBody = document.getElementById('silo-body');
      var existingHeroWorkspace = document.getElementById('hero-workspace');
      if (existingSiloBody && existingSiloBody.innerHTML && existingSiloBody.innerHTML.trim().length > 100 && (!existingHeroWorkspace || existingHeroWorkspace.classList.contains('hidden'))) {
        console.log('Preserving static pre-rendered content for:', path);
        ensureSiloContainer();
        if (heroWorkspace) heroWorkspace.classList.add('hidden');
        if (siloContainer) siloContainer.classList.remove('hidden');
        var staticCalcMount = document.getElementById('silo-calculator-mount');
        if (staticCalcMount && window.TDEEExtras) {
          window.TDEEExtras.mount(path, staticCalcMount);
        }
        if (window.TDEEHealthyLife && window.TDEEHealthyLife.init) {
          setTimeout(function() { window.TDEEHealthyLife.init(); }, 20);
        }
        return;
      }

      // Show Custom 404 Error Page
      ensureSiloContainer();
      if (heroWorkspace) heroWorkspace.classList.add('hidden');
      if (siloContainer) siloContainer.classList.remove('hidden');

      if (siloCategory) siloCategory.textContent = '404 Error';
      if (siloTitle) siloTitle.textContent = '404 - Page Not Found';
      if (siloBody) {
        siloBody.innerHTML = `
          <div style="text-align: center; padding: 2.5rem 1rem;">
            <div style="font-size: 3.5rem; margin-bottom: 0.5rem;">🔎</div>
            <h3 style="margin-bottom: 0.75rem; color: var(--accent-rose);">Requested Page Not Found</h3>
            <p style="font-size: 1rem; color: var(--text-muted); max-width: 480px; margin: 0 auto 1.5rem;">
              The page you are trying to reach does not exist or may have moved.
            </p>
            <a href="/" class="btn-primary" style="display: inline-flex; width: auto; padding: 0.75rem 2rem;">
              ← Return to Main Calculator
            </a>
          </div>
        `;
      }
      document.title = '404 Page Not Found — TDEE Calculator';

      var calcMount = document.getElementById('silo-calculator-mount');
      if (calcMount) calcMount.innerHTML = '';
      return;
    }

    // Show Silo Content Article
    ensureSiloContainer();
    if (heroWorkspace) heroWorkspace.classList.add('hidden');
    if (siloContainer) siloContainer.classList.remove('hidden');

    if (siloCategory) siloCategory.textContent = routeData.category || 'Calculator';
    if (siloTitle) siloTitle.textContent = routeData.h1 || routeData.title;
    if (siloBody) siloBody.innerHTML = routeData.content || '';
    document.title = routeData.title;

    // Update meta description
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', routeData.metaDescription || '');

    // Update Open Graph and Twitter tags dynamically
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', routeData.title || '');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', routeData.metaDescription || '');
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', 'https://tdeecalculater.com' + (path === '/' ? '/' : path));

    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', routeData.title || '');
    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', routeData.metaDescription || '');

    // Update canonical link
    var canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', 'https://tdeecalculater.com' + (path === '/' ? '/' : path));
    }

    // Mount interactive calculator on silo pages that have one
    var calcMount = document.getElementById('silo-calculator-mount');
    if (calcMount) {
      calcMount.innerHTML = '';
      if (window.TDEEExtras) {
        window.TDEEExtras.mount(path, calcMount);
      }
    }

    // Initialize Healthy Life interactive modules if present
    if (window.TDEEHealthyLife && window.TDEEHealthyLife.init) {
      setTimeout(function() {
        window.TDEEHealthyLife.init();
      }, 20);
    }
  }

  // Intercept click on internal links for smooth SPA navigation and hash jumping
  document.addEventListener('click', function(e) {
    var target = e.target.closest('a');
    if (!target) return;
    var href = target.getAttribute('href');
    if (!href) return;

    // Do not intercept links with target="_blank" or static file extensions / image paths
    var isStaticAsset = href.startsWith('/images/') || href.startsWith('/css/') || href.startsWith('/js/') || href.match(/\.(png|jpg|jpeg|webp|gif|svg|xml|txt|pdf)$/i);
    var isBlankTarget = target.getAttribute('target') === '_blank';

    // Hub, guide and blog pages open as real pages (no SPA interception)
    if (href === '/calculators/' || href === '/how-to-use-tdee-calculator/' || href.indexOf('/blog/') === 0) return;

    // Hash links to homepage sections (e.g. /#calculators, /#how-to-use):
    // scroll to the section instead of treating them as SPA routes.
    var hashIndex = href.indexOf('#');
    if (hashIndex !== -1 && !isBlankTarget) {
      var linkPath = href.substring(0, hashIndex);
      var hashId = href.substring(hashIndex + 1);
      if (hashId && (linkPath === '' || linkPath === '/')) {
        var onHomepageDom = !!document.getElementById('hero-workspace');
        if (onHomepageDom) {
          e.preventDefault();
          // If an SPA subpage is showing, restore the homepage first
          if (state.currentRoute !== '/') {
            navigateTo('/');
          }
          var hashElem = document.getElementById(hashId);
          if (hashElem) {
            try { window.history.pushState({}, '', '/#' + hashId); } catch (err) {}
            setTimeout(function() {
              hashElem.scrollIntoView({ behavior: 'smooth' });
            }, 60);
          }
          return;
        }
        // On a static subpage without the homepage sections: let the
        // browser load /#section normally (scroll-margin handles offset).
        return;
      }
    }

    if (href.startsWith('/') && !isStaticAsset && !isBlankTarget) {
      e.preventDefault();
      navigateTo(href);
    } else if (href.startsWith('#')) {
      e.preventDefault();
      var targetId = href.substring(1);
      var elem = targetId ? document.getElementById(targetId) : null;
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      } else {
        if (state.currentRoute !== '/') {
          navigateTo('/');
          if (siloContainer) siloContainer.classList.add('hidden');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });

  window.addEventListener('popstate', function() {
    renderRoute(window.location.pathname);
  });

  // Exposed for deep-link rendering in environments where pushState is blocked (file://)
  window.TDEERenderRoute = renderRoute;

  /* ==========================================================================
     2. CORE RECALCULATION & UI UPDATE
     ========================================================================== */
  function updateCalculation() {
    if (!displayTdee || !inputAge || !inputHeight || !inputWeight || !selectActivity) return;

    // Friendly inline validation (no silent fallback to defaults)
    var ranges = state.unit === 'imperial'
      ? { age: [15, 90, 'Please enter an age between 15 and 90.'],
          height: [40, 100, 'Please enter your height in inches (for example 69).'],
          weight: [66, 660, 'Please enter your weight in pounds (for example 165).'] }
      : { age: [15, 90, 'Please enter an age between 15 and 90.'],
          height: [100, 250, 'Please enter your height in centimetres (for example 175).'],
          weight: [30, 300, 'Please enter your weight in kilograms (for example 75).'] };
    var valid = true;
    [[inputAge, ranges.age], [inputHeight, ranges.height], [inputWeight, ranges.weight]].forEach(function(pair) {
      var el = pair[0], r = pair[1], v = parseFloat(el.value);
      var bad = isNaN(v) || v < r[0] || v > r[1];
      var group = el.closest('.form-group');
      if (group) {
        group.classList.toggle('has-error', bad);
        var err = group.querySelector('.field-error');
        if (!err) {
          err = document.createElement('p');
          err.className = 'field-error';
          err.setAttribute('role', 'alert');
          group.appendChild(err);
        }
        err.textContent = bad ? r[2] : '';
      }
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) valid = false;
    });
    var mainCard = document.querySelector('.tdee-main-card');
    if (mainCard) mainCard.classList.toggle('result-stale', !valid);
    if (!valid) return; // keep last good result visible

    // Read Inputs
    state.age = parseFloat(inputAge.value);
    var heightVal = parseFloat(inputHeight.value);
    var weightVal = parseFloat(inputWeight.value);

    // Unit Conversion to metric internally
    if (state.unit === 'imperial') {
      state.heightCm = heightVal * 2.54;
      state.weightKg = weightVal * 0.453592;
    } else {
      state.heightCm = heightVal;
      state.weightKg = weightVal;
    }

    state.bodyFat = inputBodyFat ? inputBodyFat.value : '';
    state.activityKey = selectActivity.value;

    // Calculate TDEE
    var calcResult = window.TDEECalculator.calculateTDEE({
      age: state.age,
      gender: state.gender,
      heightCm: state.heightCm,
      weightKg: state.weightKg,
      bodyFat: state.bodyFat,
      activityKey: state.activityKey,
      customMultiplier: state.customMultiplier
    });

    // Update Main Hero Output
    if (displayTdee) {
      var newText = calcResult.tdee.toLocaleString();
      if (displayTdee.textContent !== newText) {
        displayTdee.textContent = newText;
        displayTdee.classList.remove('result-pulse');
        void displayTdee.offsetWidth;
        displayTdee.classList.add('result-pulse');
      }
    }
    var stickyTdee = document.getElementById('sticky-tdee');
    if (stickyTdee) stickyTdee.textContent = calcResult.tdee.toLocaleString();
    if (displayBmr) displayBmr.textContent = calcResult.bmr.toLocaleString();
    if (displayFormula) displayFormula.textContent = calcResult.formulaName;
    if (displayMinRange) displayMinRange.textContent = calcResult.minRange.toLocaleString() + ' kcal';
    if (displayMaxRange) displayMaxRange.textContent = calcResult.maxRange.toLocaleString() + ' kcal';

    try { localStorage.setItem('tdee_last_result', calcResult.tdee); } catch (e) {}

    // Update Goals & Targets
    var goals = window.TDEECalculator.calculateGoals(calcResult.tdee, state.weightKg);
    var activeGoalObj = goals[state.activeGoal] || goals.maintain;
    if (targetCalNum) targetCalNum.textContent = activeGoalObj.calories.toLocaleString() + ' kcal/day';
    if (targetPaceText) targetPaceText.textContent = activeGoalObj.paceText;

    // Update Rest vs Training Split
    var split = window.TDEECalculator.calculateRestTrainingSplit(activeGoalObj.calories, state.trainingDays);
    if (valTrainingCals) valTrainingCals.textContent = split.trainingDayCals.toLocaleString() + ' kcal';
    if (valRestCals) valRestCals.textContent = split.restDayCals.toLocaleString() + ' kcal';

    // Update Macros
    var macros = window.TDEECalculator.calculateMacros(activeGoalObj.calories, state.weightKg, state.macroPreset);
    if (gramProtein) gramProtein.textContent = macros.protein.grams + 'g (' + macros.protein.pct + '%)';
    if (gramCarbs) gramCarbs.textContent = macros.carbs.grams + 'g (' + macros.carbs.pct + '%)';
    if (gramFat) gramFat.textContent = macros.fat.grams + 'g (' + macros.fat.pct + '%)';

    // Update Activity Scenario Simulator
    if (inputExtraSteps && displaySimExtraBurn && displaySimNewTdee) {
      var extraSteps = parseInt(inputExtraSteps.value) || 3000;
      var sim = window.TDEECalculator.simulateStepIncrease(calcResult.tdee, extraSteps);
      displaySimExtraBurn.textContent = '+' + sim.extraBurn + ' kcal/day';
      displaySimNewTdee.textContent = sim.newTdee.toLocaleString() + ' kcal/day';
    }
    // Anonymous analytics — zero PII (no age/weight/height/calories)
    tdeeTrack('calculator_submit', {
      formula: calcResult.formulaName,
      unit_system: state.unit
    });
  }

  /* ==========================================================================
     3. FORM CONTROLS & EVENT LISTENERS
     ========================================================================== */
  // Theme Toggle (Light / Dark)
  var themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function() {
      var currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      var newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('tdee_theme', newTheme);
    });
  }

  // Unit Toggle
  if (unitBtnMetric) {
    unitBtnMetric.addEventListener('click', function() {
      if (state.unit === 'imperial') {
        state.unit = 'metric';
        try { localStorage.setItem('tdee_unit', 'metric'); } catch (e) {}
        unitBtnMetric.classList.add('active');
        unitBtnMetric.setAttribute('aria-pressed', 'true');
        if (unitBtnImperial) unitBtnImperial.setAttribute('aria-pressed', 'false');
        if (unitBtnImperial) unitBtnImperial.classList.remove('active');
        if (heightUnitLabel) heightUnitLabel.textContent = 'cm';
        if (weightUnitLabel) weightUnitLabel.textContent = 'kg';
        if (inputHeight) inputHeight.value = Math.round(parseFloat(inputHeight.value) * 2.54);
        if (inputWeight) inputWeight.value = Math.round(parseFloat(inputWeight.value) * 0.453592);
        tdeeTrack('unit_toggle', { unit_system: 'metric' });
        updateCalculation();
      }
    });
  }

  if (unitBtnImperial) {
    unitBtnImperial.addEventListener('click', function() {
      if (state.unit === 'metric') {
        state.unit = 'imperial';
        try { localStorage.setItem('tdee_unit', 'imperial'); } catch (e) {}
        unitBtnImperial.classList.add('active');
        unitBtnImperial.setAttribute('aria-pressed', 'true');
        if (unitBtnMetric) unitBtnMetric.setAttribute('aria-pressed', 'false');
        if (unitBtnMetric) unitBtnMetric.classList.remove('active');
        if (heightUnitLabel) heightUnitLabel.textContent = 'in';
        if (weightUnitLabel) weightUnitLabel.textContent = 'lbs';
        if (inputHeight) inputHeight.value = Math.round(parseFloat(inputHeight.value) / 2.54);
        if (inputWeight) inputWeight.value = Math.round(parseFloat(inputWeight.value) / 0.453592);
        tdeeTrack('unit_toggle', { unit_system: 'imperial' });
        updateCalculation();
      }
    });
  }

  // Gender Toggle
  if (genderBtnMale) {
    genderBtnMale.addEventListener('click', function() {
      state.gender = 'male';
      genderBtnMale.classList.add('active');
      genderBtnMale.setAttribute('aria-pressed', 'true');
      if (genderBtnFemale) genderBtnFemale.setAttribute('aria-pressed', 'false');
      if (genderBtnFemale) genderBtnFemale.classList.remove('active');
      updateCalculation();
    });
  }

  if (genderBtnFemale) {
    genderBtnFemale.addEventListener('click', function() {
      state.gender = 'female';
      genderBtnFemale.classList.add('active');
      genderBtnFemale.setAttribute('aria-pressed', 'true');
      if (genderBtnMale) genderBtnMale.setAttribute('aria-pressed', 'false');
      if (genderBtnMale) genderBtnMale.classList.remove('active');
      updateCalculation();
    });
  }

  // Live Input Observers
  [inputAge, inputHeight, inputWeight, inputBodyFat, selectActivity, inputExtraSteps].forEach(function(elem) {
    if (elem) {
      elem.addEventListener('input', updateCalculation);
      elem.addEventListener('change', updateCalculation);
    }
  });

  // Goal Tab Buttons
  var goalTabs = document.querySelectorAll('.goal-tab-btn');
  goalTabs.forEach(function(btn) {
    btn.addEventListener('click', function() {
      goalTabs.forEach(function(b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      state.activeGoal = btn.getAttribute('data-goal');
      tdeeTrack('goal_select', { goal: state.activeGoal });
      updateCalculation();
    });
  });

  // Macro Presets
  var macroSelect = document.getElementById('select-macro-preset');
  if (macroSelect) {
    macroSelect.addEventListener('change', function() {
      state.macroPreset = macroSelect.value;
      tdeeTrack('macro_view', { macro_preset: macroSelect.value });
      updateCalculation();
    });
  }

  /* ==========================================================================
     4. ACTIVITY LEVEL SMART WIZARD
     ========================================================================== */
  var btnStartWizard = document.getElementById('btn-start-wizard');
  var wizardStep1 = document.getElementById('wizard-step-1');
  var wizardStep2 = document.getElementById('wizard-step-2');
  var wizardResult = document.getElementById('wizard-result');
  var displayWizardMult = document.getElementById('display-wizard-mult');
  var btnApplyWizard = document.getElementById('btn-apply-wizard');

  var wizardAnswers = { steps: '5k_8k', workoutDays: 3, intensity: 'moderate' };

  if (btnStartWizard) {
    btnStartWizard.addEventListener('click', function() {
      wizardStep1.classList.add('active');
      btnStartWizard.classList.add('hidden');
    });
  }

  // Wizard Option Cards
  document.querySelectorAll('.wizard-option').forEach(function(card) {
    card.addEventListener('click', function() {
      var group = card.getAttribute('data-group');
      var val = card.getAttribute('data-val');

      // Unselect siblings
      card.parentElement.querySelectorAll('.wizard-option').forEach(function(c) {
        c.classList.remove('selected');
      });
      card.classList.add('selected');
      wizardAnswers[group] = val;

      // Auto advance or calculate
      var score = window.TDEECalculator.calculateWizardMultiplier(wizardAnswers);
      state.customMultiplier = score;
      displayWizardMult.textContent = score.toFixed(2);
      
      var summaryEl = document.getElementById('display-wizard-summary');
      if (summaryEl) {
        var categoryMatch = 'Sedentary';
        if (score >= 1.85) categoryMatch = 'Extra Active (Heavy physical work + training)';
        else if (score >= 1.68) categoryMatch = 'Very Active (High training volume or high daily movement)';
        else if (score >= 1.48) categoryMatch = 'Moderately Active (Moderate steps + consistent workouts)';
        else if (score >= 1.35) categoryMatch = 'Lightly Active (Light walking + occasional exercise)';
        summaryEl.textContent = 'Matches ' + categoryMatch + ' (combines job movement & workouts without double-counting)';
      }
      wizardResult.classList.remove('hidden');
    });
  });

  if (btnApplyWizard) {
    btnApplyWizard.addEventListener('click', function() {
      var palTier = 'Sedentary';
      if (state.customMultiplier >= 1.85) palTier = 'Extra Active';
      else if (state.customMultiplier >= 1.68) palTier = 'Very Active';
      else if (state.customMultiplier >= 1.48) palTier = 'Moderately Active';
      else if (state.customMultiplier >= 1.35) palTier = 'Lightly Active';
      tdeeTrack('activity_wizard_complete', { pal_tier: palTier });
      updateCalculation();
      var originalText = btnApplyWizard.textContent;
      btnApplyWizard.textContent = '✓ Applied (' + state.customMultiplier.toFixed(2) + '×)';
      btnApplyWizard.style.background = 'var(--accent-emerald)';
      setTimeout(function() {
        btnApplyWizard.textContent = originalText;
        btnApplyWizard.style.background = '';
      }, 2500);

      var calcCard = document.querySelector('.tdee-main-card');
      if (calcCard) calcCard.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     5. REAL-WORLD TDEE CALIBRATION LAB (Signature Differentiator)
     ========================================================================== */
  var btnLoadSampleData = document.getElementById('btn-load-sample-data');
  var btnRunCalibration = document.getElementById('btn-run-calibration');
  var btnAddDay = document.getElementById('btn-add-day');
  var btnClearTable = document.getElementById('btn-clear-table');
  var tableBody = document.getElementById('tracker-table-body');
  var calibrationOutput = document.getElementById('calibration-output');

  // Load saved local calibration logs if present
  try {
    var savedCalib = localStorage.getItem('tdee_calibration_entries');
    if (savedCalib) {
      state.calibrationEntries = JSON.parse(savedCalib);
    }
  } catch(e) {}

  function renderTrackerTable(entries) {
    if (!entries || entries.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:var(--text-dim); padding: 1.5rem;">Click "+ Add Day" or "Fill 14-Day Sample Data" to start logging!</td></tr>';
      return;
    }
    tableBody.innerHTML = '';
    entries.forEach(function(row, idx) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td>Day ' + row.day + '</td>' +
        '<td><input type="number" class="cal-input" data-idx="' + idx + '" value="' + row.cals + '"> kcal</td>' +
        '<td><input type="number" step="0.1" class="weight-input" data-idx="' + idx + '" value="' + row.weight + '"> kg</td>';
      tableBody.appendChild(tr);
    });

    // Save locally
    try {
      localStorage.setItem('tdee_calibration_entries', JSON.stringify(entries));
    } catch(e) {}

    // Wire input edits
    tableBody.querySelectorAll('.cal-input').forEach(function(inp) {
      inp.addEventListener('input', function() {
        var idx = parseInt(inp.getAttribute('data-idx'));
        if (state.calibrationEntries[idx]) {
          state.calibrationEntries[idx].cals = parseFloat(inp.value) || 0;
          try { localStorage.setItem('tdee_calibration_entries', JSON.stringify(state.calibrationEntries)); } catch(e) {}
        }
      });
    });
    tableBody.querySelectorAll('.weight-input').forEach(function(inp) {
      inp.addEventListener('input', function() {
        var idx = parseInt(inp.getAttribute('data-idx'));
        if (state.calibrationEntries[idx]) {
          state.calibrationEntries[idx].weight = parseFloat(inp.value) || 0;
          try { localStorage.setItem('tdee_calibration_entries', JSON.stringify(state.calibrationEntries)); } catch(e) {}
        }
      });
    });
  }

  // Initial render if saved data exists
  if (state.calibrationEntries && state.calibrationEntries.length > 0) {
    renderTrackerTable(state.calibrationEntries);
  }

  if (btnAddDay) {
    btnAddDay.addEventListener('click', function() {
      if (!state.calibrationEntries) state.calibrationEntries = [];
      var nextDay = state.calibrationEntries.length + 1;
      var lastWeight = state.calibrationEntries.length > 0 ? state.calibrationEntries[state.calibrationEntries.length - 1].weight : 75.0;
      var lastCals = state.calibrationEntries.length > 0 ? state.calibrationEntries[state.calibrationEntries.length - 1].cals : 2350;
      state.calibrationEntries.push({ day: nextDay, cals: lastCals, weight: lastWeight });
      renderTrackerTable(state.calibrationEntries);
    });
  }

  if (btnClearTable) {
    btnClearTable.addEventListener('click', function() {
      state.calibrationEntries = [];
      try { localStorage.removeItem('tdee_calibration_entries'); } catch(e) {}
      renderTrackerTable(state.calibrationEntries);
      if (calibrationOutput) calibrationOutput.classList.add('hidden');
    });
  }

  if (btnLoadSampleData) {
    btnLoadSampleData.addEventListener('click', function() {
      state.calibrationEntries = JSON.parse(JSON.stringify(window.TDEECalibration.SAMPLE_DATA));
      renderTrackerTable(state.calibrationEntries);
      btnRunCalibration.click();
    });
  }

  if (btnRunCalibration) {
    btnRunCalibration.addEventListener('click', function() {
      // Auto-load sample data if user hasn't entered any entries yet
      if (!state.calibrationEntries || state.calibrationEntries.length === 0) {
        state.calibrationEntries = JSON.parse(JSON.stringify(window.TDEECalibration.SAMPLE_DATA));
        renderTrackerTable(state.calibrationEntries);
      }

      var entryCount = state.calibrationEntries ? state.calibrationEntries.length : 0;
      tdeeTrack('calibration_run', {
        entry_count_bucket: entryCount >= 14 ? '14+' : '7-13'
      });
      var currentFormulaTdee = parseInt(displayTdee.textContent.replace(/,/g, '')) || 2450;
      var result = window.TDEECalibration.calibrateExpenditure(state.calibrationEntries, currentFormulaTdee);

      if (result.error) {
        // Show error inline instead of alert
        calibrationOutput.classList.remove('hidden');
        calibrationOutput.innerHTML = '<div style="text-align:center;padding:1.5rem;color:var(--accent-amber);">' +
          '<p style="font-size:1.1rem;font-weight:700;">⚠️ ' + result.error + '</p>' +
          '<p style="color:var(--text-muted);font-size:0.9rem;">Click "Fill 14-Day Sample Data" above to try a quick demo.</p></div>';
        return;
      }

      var diffSign = result.formulaDifference > 0 ? '+' : '';
      var diffText = result.formulaDifference !== 0 
        ? diffSign + result.formulaDifference + ' kcal vs Formula Baseline'
        : 'Exact match with formula estimate';

      // Restore the result card layout and populate
      calibrationOutput.innerHTML = '' +
        '<div>' +
          '<div style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted);">Observed Real-World TDEE</div>' +
          '<div id="calib-observed-tdee" style="font-size:2.2rem; font-weight:900; color:var(--accent-purple);"></div>' +
          '<div id="calib-formula-delta" style="font-size:0.85rem; font-weight:600; color:var(--accent-cyan); margin-top:0.25rem;"></div>' +
        '</div>' +
        '<div>' +
          '<div style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted);">Average Daily Intake</div>' +
          '<div id="calib-avg-cals" style="font-size:1.4rem; font-weight:700; color:#fff;"></div>' +
        '</div>' +
        '<div>' +
          '<div style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted);">Weight Change Rate</div>' +
          '<div id="calib-weight-delta" style="font-size:1.4rem; font-weight:700; color:var(--accent-emerald);"></div>' +
        '</div>' +
        '<div>' +
          '<div style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted);">Calibration Confidence</div>' +
          '<div id="calib-confidence" style="font-size:0.95rem; font-weight:600; color:var(--text-main);"></div>' +
        '</div>';

      calibrationOutput.classList.remove('hidden');
      document.getElementById('calib-observed-tdee').textContent = result.observedTdee.toLocaleString() + ' kcal/day';
      document.getElementById('calib-formula-delta').textContent = diffText;
      document.getElementById('calib-avg-cals').textContent = result.avgDailyCals.toLocaleString() + ' kcal';
      document.getElementById('calib-weight-delta').textContent = (result.weightChangePerWeekKg > 0 ? '+' : '') + result.weightChangePerWeekKg + ' kg/week';
      document.getElementById('calib-confidence').textContent = result.confidence + ' — ' + result.confidenceReason;
    });
  }

  /* ==========================================================================
     6. "WHY AM I NOT LOSING WEIGHT?" DIAGNOSTIC WIZARD
     ========================================================================== */
  var btnRunDiagnostic = document.getElementById('btn-run-diagnostic');
  var diagnosticResult = document.getElementById('diagnostic-result');

  function safeGetValue(id, fallback) {
    var el = document.getElementById(id);
    return el ? el.value : (fallback || '');
  }

  if (btnRunDiagnostic) {
    btnRunDiagnostic.addEventListener('click', function() {
      var diagAnswers = {
        duration: safeGetValue('diag-duration', '14_28'),
        weighing: safeGetValue('diag-weighing', 'scale'),
        hiddenCals: safeGetValue('diag-hiddencals', 'yes'),
        weekends: safeGetValue('diag-weekends', 'tracked'),
        neat: safeGetValue('diag-neat', 'same'),
        soreness: safeGetValue('diag-soreness', 'no'),
        stress: safeGetValue('diag-stress', 'low')
      };

      var report = window.TDEEDiagnostic.diagnosePlateau(diagAnswers);
      diagnosticResult.classList.remove('hidden');

      var html = '<h3 style="margin-bottom:1rem;">Diagnostic Analysis (' + report.totalIssues + ' Potential Drivers Identified)</h3>';

      report.issues.forEach(function(iss) {
        html += '<div style="background:var(--bg-tertiary); border-left:4px solid var(--accent-rose); padding:1rem; border-radius:8px; margin-bottom:1rem;">' +
          '<h4 style="color:var(--text-main);">' + iss.title + '</h4>' +
          '<p style="font-size:0.9rem; margin:0.4rem 0;">' + iss.explanation + '</p>' +
          '<p style="font-size:0.88rem; color:var(--accent-cyan); font-weight:600;">Fix: ' + iss.recommendation + '</p>' +
          '</div>';
      });

      if (report.keyTakeaways.length > 0) {
        html += '<p style="color:var(--accent-emerald); font-weight:600;">' + report.keyTakeaways[0] + '</p>';
      }

      diagnosticResult.innerHTML = html;
    });
  }

  // Accordions for FAQ
  document.querySelectorAll('.faq-question').forEach(function(q) {
    q.addEventListener('click', function() {
      var item = q.parentElement;
      item.classList.toggle('open');
    });
  });

  // Restore remembered unit choice
  try {
    if (localStorage.getItem('tdee_unit') === 'imperial' && unitBtnImperial) unitBtnImperial.click();
  } catch (e) {}

  // Copy result button
  var copyBtn = document.getElementById('btn-copy-result');
  if (copyBtn) {
    copyBtn.addEventListener('click', function() {
      var text = 'My TDEE is about ' + (displayTdee ? displayTdee.textContent : '') +
        ' calories per day (BMR ' + (displayBmr ? displayBmr.textContent : '') +
        ' kcal). Calculated free at tdeecalculater.com';
      function done() {
        copyBtn.textContent = 'Copied!';
        setTimeout(function() { copyBtn.textContent = 'Copy my result'; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function() {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
      tdeeTrack('copy_result', {});
    });
  }

  // Sticky mobile result bar -> scroll to full result
  var stickyBar = document.getElementById('sticky-result');
  if (stickyBar) {
    stickyBar.addEventListener('click', function() {
      var card = document.querySelector('.tdee-main-card');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // FAQ accordion enhancement (text stays in DOM for search/AI)
  document.querySelectorAll('#faq .article-body h3').forEach(function(h, i) {
    var answer = h.nextElementSibling;
    if (!answer || answer.tagName !== 'P') return;
    var item = document.createElement('div');
    item.className = 'faq-item' + (i === 0 ? ' open' : '');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'faq-q-btn';
    btn.setAttribute('aria-expanded', i === 0 ? 'true' : 'false');
    btn.innerHTML = '<span>' + h.textContent + '</span><span class="faq-chevron" aria-hidden="true">▾</span>';
    var region = document.createElement('div');
    region.className = 'faq-a';
    h.parentNode.insertBefore(item, h);
    item.appendChild(btn);
    region.appendChild(answer);
    item.appendChild(region);
    h.remove();
    btn.addEventListener('click', function() {
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  // Wizard option cards: keyboard accessible
  document.querySelectorAll('.wizard-option').forEach(function(card) {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-pressed', card.classList.contains('selected') ? 'true' : 'false');
    card.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
    card.addEventListener('click', function() {
      card.parentElement.querySelectorAll('.wizard-option').forEach(function(c) {
        c.setAttribute('aria-pressed', c === card ? 'true' : 'false');
      });
    });
  });

  // Initialize
  updateCalculation();
  renderRoute(window.location.pathname);

  // Arriving via a section link (e.g. /#calculators from a subpage):
  // renderRoute scrolls to top, so jump to the section afterwards.
  if (window.location.hash && window.location.hash.length > 1) {
    var initialHashElem = document.getElementById(window.location.hash.substring(1));
    if (initialHashElem) {
      setTimeout(function() {
        initialHashElem.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }
});

/* ==========================================================================
   Mobile Navigation: hamburger toggle + touch-friendly dropdowns
   ========================================================================== */
(function() {
  var toggle = document.getElementById('nav-toggle');
  var header = document.querySelector('.header');

  if (toggle && header) {
    toggle.addEventListener('click', function() {
      var open = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close the menu when a nav link is tapped
    header.querySelectorAll('.nav-link, .dropdown-item').forEach(function(link) {
      link.addEventListener('click', function() {
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Touch devices can't hover: first tap opens the dropdown, second tap follows
  var isTouch = window.matchMedia('(hover: none)').matches;
  if (isTouch) {
    document.querySelectorAll('.nav-dropdown > .nav-link').forEach(function(trigger) {
      trigger.addEventListener('click', function(e) {
        var dropdown = trigger.parentElement;
        if (!dropdown.classList.contains('touch-open')) {
          e.preventDefault();
          e.stopPropagation();
          // close others
          document.querySelectorAll('.nav-dropdown.touch-open').forEach(function(d) {
            if (d !== dropdown) d.classList.remove('touch-open');
          });
          dropdown.classList.add('touch-open');
        }
      });
    });
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.nav-dropdown')) {
        document.querySelectorAll('.nav-dropdown.touch-open').forEach(function(d) {
          d.classList.remove('touch-open');
        });
      }
    });
  }
})();


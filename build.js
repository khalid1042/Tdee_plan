const fs = require('fs');
const path = require('path');

console.log('Starting static pre-rendering...');

// 1. Read index.html template
const indexPath = path.join(__dirname, 'index.html');
let indexHtml = fs.readFileSync(indexPath, 'utf-8');

// 2. Read and parse content.js
const contentJsPath = path.join(__dirname, 'js', 'content.js');
const contentJs = fs.readFileSync(contentJsPath, 'utf-8');

// Mock window to execute calculator.js, extras.js, and content.js in node
const window = {};
eval(fs.readFileSync(path.join(__dirname, 'js', 'calculator.js'), 'utf-8'));
eval(fs.readFileSync(path.join(__dirname, 'js', 'extras.js'), 'utf-8'));
eval(contentJs);

if (!window.TDEEContent || !window.TDEEContent.routes) {
  console.error('Failed to parse TDEEContent from content.js');
  process.exit(1);
}

const routes = window.TDEEContent.routes;

// FAQ Extractor Helper
function extractFaqsFromContent(content) {
  const faqs = [];
  if (!content) return faqs;

  // Match only the h2 that specifically contains Frequently Asked Questions
  const faqHeaderMatch = content.match(/<h2[^>]*>[^<]*Frequently Asked Questions[^<]*<\/h2>/i);
  if (!faqHeaderMatch) return faqs;

  const startIdx = faqHeaderMatch.index + faqHeaderMatch[0].length;
  const nextH2 = content.substring(startIdx).search(/<h2[^>]*>/i);
  const searchSpace = nextH2 !== -1 ? content.substring(startIdx, startIdx + nextH2) : content.substring(startIdx);

  // Pattern 1: <details><summary>Q</summary>...<p>A</p>...</details>
  const detailsRegex = /<details[\s\S]*?<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi;
  let match;
  while ((match = detailsRegex.exec(searchSpace)) !== null) {
    const question = match[1].replace(/<[^>]+>/g, '').trim();
    const answer = match[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (question && answer) faqs.push({ question, answer });
  }
  if (faqs.length > 0) return faqs;

  // Pattern 2: faq-item or faq-container with h3 & p
  const h3pRegex = /<h3[^>]*>([\s\S]*?)<\/h3>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/gi;
  while ((match = h3pRegex.exec(searchSpace)) !== null) {
    const question = match[1].replace(/<[^>]+>/g, '').trim();
    const answer = match[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (question && answer && (question.includes('?') || question.length < 120)) {
      faqs.push({ question, answer });
    }
  }

  return faqs;
}

// 3. Helper to replace metadata in HTML string
function updateHtmlForRoute(html, route, routeData) {
  let updatedHtml = html;
  const slug = route.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  let ogImageFilename = slug ? `og-${slug}.png` : 'mobile-final.png';
  if (slug && !fs.existsSync(path.join(__dirname, 'images', ogImageFilename))) ogImageFilename = 'og-blog-what-is-tdee.png';
  const ogImageUrl = `https://tdeecalculater.com/images/${ogImageFilename}`;

  // Update Title
  updatedHtml = updatedHtml.replace(/<title>.*<\/title>/, `<title>${routeData.title}</title>`);
  
  // Update Meta Description
  updatedHtml = updatedHtml.replace(/<meta name="description"\s+content="[^"]*">/, `<meta name="description" content="${routeData.metaDescription}">`);
  
  // Update OG Title, Description, and Image
  updatedHtml = updatedHtml.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${routeData.title}">`);
  updatedHtml = updatedHtml.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${routeData.metaDescription}">`);
  updatedHtml = updatedHtml.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${ogImageUrl}">`);

  // Update Twitter Title, Description, and Image
  updatedHtml = updatedHtml.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${routeData.title}">`);
  updatedHtml = updatedHtml.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${routeData.metaDescription}">`);
  updatedHtml = updatedHtml.replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${ogImageUrl}">`);

  // Update Canonical URL and OG URL
  updatedHtml = updatedHtml.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="https://tdeecalculater.com${route}">`);
  updatedHtml = updatedHtml.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="https://tdeecalculater.com${route}">`);

  // Static HTML generators for pre-rendering functional tools
  function getCalibrationLabStaticHtml() {
    return `
      <div class="glass-card extras-calc" style="border-color: rgba(168, 85, 247, 0.35);">
        <div class="card-header" style="flex-wrap: wrap; gap: 0.75rem;">
          <div>
            <span class="hero-badge" style="background: rgba(168,85,247,0.15); color: var(--accent-purple); border-color: rgba(168,85,247,0.3);">🔬 Signature Differentiator</span>
            <h3 class="card-title" style="margin-top: 0.5rem;"><span class="card-title-icon">📊</span> Adaptive TDEE Calibration Lab</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); margin: 0.25rem 0 0;">
              Log daily calories and morning weight to calibrate your actual observed expenditure and eliminate hydration noise.
            </p>
          </div>
        </div>
        <div class="water-weight-explainer" style="margin: 1rem 0; padding: 0.85rem 1rem; background: var(--bg-tertiary); border-radius: 8px; border-left: 4px solid var(--accent-purple); font-size: 0.88rem; color: var(--text-muted); line-height: 1.5;">
          💡 <strong>Why 14–28 Day Rolling Averages Defeat Water Weight:</strong> Daily scale fluctuations of 1–4 lbs are driven by water binding to muscle glycogen (~3–4g water per gram of carb), sodium shifts, and intestinal food mass. Comparing the rolling average of your first 7 days against your concluding 7 days neutralizes high-frequency hydration swings.
        </div>
        <div style="display:flex; gap:0.75rem; margin-bottom:1rem; flex-wrap:wrap; align-items:center;">
          <button type="button" class="btn-primary cl-sample-btn" style="width:auto; padding: 0.55rem 1.25rem; font-size: 0.9rem; background: linear-gradient(135deg, var(--accent-purple), var(--accent-indigo)); border: none;">⚡ Fill 14-Day Sample Data (Instant Demo)</button>
          <button type="button" class="btn-secondary cl-run-btn" style="width:auto; padding: 0.55rem 1.25rem; font-size: 0.9rem; font-weight: 700;">Calculate Adaptive TDEE</button>
          <button type="button" class="btn-secondary cl-add-btn" style="width:auto; padding: 0.55rem 1rem; font-size: 0.9rem;">+ Add Day</button>
          <button type="button" class="btn-secondary cl-clear-btn" style="width:auto; padding: 0.55rem 1rem; font-size: 0.9rem; color: var(--accent-rose); border-color: rgba(244,63,94,0.3);">Clear Data</button>
        </div>
        <div style="font-size: 0.8rem; color: var(--text-dim); margin-bottom: 1rem;">
          🔒 <strong>Client-Side Local Privacy:</strong> All weight and calorie computations run locally in your browser. No personal health records are sent to any external server.
        </div>
        <div class="tracker-table-wrapper" style="max-height: 380px; overflow-y: auto;">
          <table class="tracker-table" style="width: 100%;">
            <thead>
              <tr>
                <th style="width: 20%;">Day</th>
                <th style="width: 45%;">Daily Calories Eaten (kcal)</th>
                <th style="width: 35%;">Morning Weight (kg)</th>
              </tr>
            </thead>
            <tbody class="cl-table-body">
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 1</td><td><input type="number" class="input-field cl-row-cals" value="2350" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.5" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 2</td><td><input type="number" class="input-field cl-row-cals" value="2400" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.6" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 3</td><td><input type="number" class="input-field cl-row-cals" value="2280" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.4" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 4</td><td><input type="number" class="input-field cl-row-cals" value="2310" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.3" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 5</td><td><input type="number" class="input-field cl-row-cals" value="2390" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.5" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 6</td><td><input type="number" class="input-field cl-row-cals" value="2450" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.2" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 7</td><td><input type="number" class="input-field cl-row-cals" value="2300" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.3" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 8</td><td><input type="number" class="input-field cl-row-cals" value="2340" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.2" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 9</td><td><input type="number" class="input-field cl-row-cals" value="2290" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.1" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 10</td><td><input type="number" class="input-field cl-row-cals" value="2360" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.2" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 11</td><td><input type="number" class="input-field cl-row-cals" value="2410" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.0" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 12</td><td><input type="number" class="input-field cl-row-cals" value="2320" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="77.9" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 13</td><td><input type="number" class="input-field cl-row-cals" value="2350" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="78.0" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
              <tr><td style="font-weight:700; color:var(--accent-purple);">Day 14</td><td><input type="number" class="input-field cl-row-cals" value="2300" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td><td><input type="number" step="0.1" class="input-field cl-row-weight" value="77.8" style="padding:0.4rem 0.6rem; font-size:0.9rem;"></td></tr>
            </tbody>
          </table>
        </div>
        <div class="cl-result-card calibration-result-card" style="margin-top: 1.25rem;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem;">
            <div>
              <div style="font-size:0.75rem; text-transform:uppercase; color:var(--text-muted);">Observed Real-World TDEE</div>
              <div class="cl-observed-tdee" style="font-size:2rem; font-weight:900; color:var(--accent-purple);">2,545 kcal/day</div>
              <div class="cl-formula-delta" style="font-size:0.85rem; font-weight:600; color:var(--accent-cyan); margin-top:0.25rem;">+95 kcal vs Formula Baseline</div>
            </div>
            <div>
              <div style="font-size:0.75rem; text-transform:uppercase; color:var(--text-muted);">Average Daily Intake</div>
              <div class="cl-avg-cals" style="font-size:1.35rem; font-weight:700; color:#fff;">2,350 kcal/day</div>
              <div style="font-size:0.8rem; color:var(--text-muted);">Logged across 14 days</div>
            </div>
            <div>
              <div style="font-size:0.75rem; text-transform:uppercase; color:var(--text-muted);">True Weight Trend Rate</div>
              <div class="cl-weight-delta" style="font-size:1.35rem; font-weight:700; color:var(--accent-emerald);">-0.22 kg/week</div>
              <div class="cl-confidence-badge" style="display:inline-block; margin-top:0.35rem; padding:0.2rem 0.5rem; background:rgba(16,185,129,0.15); color:var(--accent-emerald); border-radius:4px; font-size:0.75rem; font-weight:700;">High Confidence (14 Days)</div>
            </div>
          </div>
          <div class="cl-summary-text" style="margin-top: 1rem; padding-top: 0.85rem; border-top: 1px solid var(--border-color); font-size: 0.88rem; color: var(--text-muted); line-height: 1.5;">
            Analysis: Days 1–7 weight average was 78.46 kg; concluding average was 78.03 kg (-0.43 kg net delta). Energy imbalance: -242 kcal/day. Observed maintenance expenditure: <strong>2,545 kcal/day</strong>.
          </div>
        </div>
      </div>
    `;
  }

  function getQuestionnaireWizardStaticHtml() {
    return `
      <div class="glass-card extras-calc" style="border-color: rgba(6, 182, 212, 0.35);">
        <div class="card-header" style="flex-wrap: wrap; gap: 0.75rem;">
          <div>
            <span class="hero-badge" style="background: rgba(6,182,212,0.15); color: var(--accent-cyan); border-color: rgba(6,182,212,0.3);">⚡ Accurate Multiplier Finder</span>
            <h3 class="card-title" style="margin-top: 0.5rem;"><span class="card-title-icon">🧭</span> 60-Second Movement Questionnaire for Lifters</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); margin: 0.25rem 0 0;">
              Isolate your occupational NEAT steps from your gym workout frequency to calculate your true Physical Activity Level (PAL).
            </p>
          </div>
        </div>
        <div class="quiz-step" style="margin-top: 1.25rem;">
          <h4 style="font-size: 1.05rem; margin-bottom: 0.35rem; color: var(--accent-cyan);">Step 1: Daily Occupational Movement (NEAT Baseline)</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;">How many steps do you take during a typical workday outside of structured gym exercise?</p>
          <div class="options-grid" style="grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.75rem;">
            <div class="option-card wizard-option qw-opt" data-group="steps" data-val="under_5k">
              <div class="option-title">Under 5,000 steps</div>
              <div class="option-desc">Desk job, remote work, driving, mostly seated.</div>
            </div>
            <div class="option-card wizard-option qw-opt selected" data-group="steps" data-val="5k_8k">
              <div class="option-title">5,000 – 8,000 steps</div>
              <div class="option-desc">Office worker with daily errands, light commuting, or lunch walk.</div>
            </div>
            <div class="option-card wizard-option qw-opt" data-group="steps" data-val="8k_12k">
              <div class="option-title">8,000 – 12,000 steps</div>
              <div class="option-desc">Active job: retail, teacher, hospitality, sales floor.</div>
            </div>
            <div class="option-card wizard-option qw-opt" data-group="steps" data-val="over_12k">
              <div class="option-title">12,000+ steps</div>
              <div class="option-desc">Physically demanding: nurse, construction, warehouse, trades.</div>
            </div>
          </div>
        </div>
        <div class="quiz-step" style="margin-top: 1.5rem;">
          <h4 style="font-size: 1.05rem; margin-bottom: 0.35rem; color: var(--accent-cyan);">Step 2: Structured Workout &amp; Lifting Frequency</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;">How many days per week do you perform dedicated resistance or barbell training?</p>
          <div class="options-grid" style="grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.75rem;">
            <div class="option-card wizard-option qw-opt" data-group="workoutDays" data-val="0">
              <div class="option-title">0 – 1 days / week</div>
              <div class="option-desc">Little to no dedicated gym or strength sessions.</div>
            </div>
            <div class="option-card wizard-option qw-opt" data-group="workoutDays" data-val="2">
              <div class="option-title">2 – 3 days / week</div>
              <div class="option-desc">Consistent light-to-moderate training or full-body lifting.</div>
            </div>
            <div class="option-card wizard-option qw-opt selected" data-group="workoutDays" data-val="4">
              <div class="option-title">4 – 5 days / week</div>
              <div class="option-desc">Dedicated upper/lower split, PPL, or strength program.</div>
            </div>
            <div class="option-card wizard-option qw-opt" data-group="workoutDays" data-val="6">
              <div class="option-title">6 – 7 days / week</div>
              <div class="option-desc">High-frequency athletic training or two-a-days.</div>
            </div>
          </div>
        </div>
        <div class="quiz-step" style="margin-top: 1.5rem;">
          <h4 style="font-size: 1.05rem; margin-bottom: 0.35rem; color: var(--accent-cyan);">Step 3: Training Intensity &amp; Session Demands</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;">What is the typical intensity of your workout sessions?</p>
          <div class="options-grid" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.75rem;">
            <div class="option-card wizard-option qw-opt selected" data-group="intensity" data-val="moderate">
              <div class="option-title">Moderate Intensity</div>
              <div class="option-desc">Standard hypertrophy sets, 2–3 min rests, steady cardio.</div>
            </div>
            <div class="option-card wizard-option qw-opt" data-group="intensity" data-val="high">
              <div class="option-title">High / Vigorous Intensity</div>
              <div class="option-desc">Heavy compound powerlifting, CrossFit, sprints, HIIT circuits.</div>
            </div>
          </div>
        </div>
        <div class="qw-result-box" style="margin-top: 1.5rem; padding: 1.25rem; background: rgba(6, 182, 212, 0.08); border: 1px solid var(--accent-cyan); border-radius: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <div style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.05em;">Calculated Lifter Multiplier (PAL)</div>
              <div class="qw-display-mult" style="font-size: 2.2rem; font-weight: 900; color: var(--accent-cyan);">1.510</div>
              <div class="qw-display-summary" style="font-size: 0.9rem; color: var(--text-primary); font-weight: 600; margin-top: 0.25rem;">Moderately Active equivalent</div>
            </div>
            <div class="qw-shield-box" style="text-align: right; max-width: 320px;">
              <div style="font-size: 0.8rem; text-transform: uppercase; color: var(--accent-emerald); font-weight: 700;">🛡️ Overestimation Avoided</div>
              <div class="qw-shield-diff" style="font-size: 1.35rem; font-weight: 800; color: var(--accent-emerald);">385 kcal / day</div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">Saved vs picking "Very Active" (1.725) by mistake</div>
            </div>
          </div>
          <div class="qw-formula-breakdown" style="margin-top: 1rem; padding-top: 0.85rem; border-top: 1px solid rgba(6,182,212,0.25); font-size: 0.85rem; color: var(--text-muted);">
            Additive Model: Base (1.200) + Steps (+0.150) + Workouts (+0.160) + Intensity (+0.000) = <strong>1.510</strong>
          </div>
        </div>
      </div>
    `;
  }

  function getRestTrainingSplitStaticHtml() {
    return `
      <div class="glass-card extras-calc" style="border-color: rgba(16, 185, 129, 0.35);">
        <div class="card-header" style="flex-wrap: wrap; gap: 0.75rem;">
          <div>
            <span class="hero-badge" style="background: rgba(16,185,129,0.15); color: var(--accent-emerald); border-color: rgba(16,185,129,0.3);">⚡ Calorie &amp; Macro Cycling</span>
            <h3 class="card-title" style="margin-top: 0.5rem;"><span class="card-title-icon">⚖️</span> TDEE Calculator With Rest &amp; Training Day Macros</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); margin: 0.25rem 0 0;">
              Split your calories and carbs between workout days and rest days while matching your exact weekly calorie target.
            </p>
          </div>
        </div>
        <div class="rts-results" style="margin-top: 1rem;">
          <div style="padding: 1rem; background: var(--bg-tertiary); border-radius: 8px; border-left: 4px solid var(--accent-cyan); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted);">Average Daily Target</div>
              <div class="rts-avg-target" style="font-size: 1.6rem; font-weight: 900; color: #fff;">2,500 kcal/day</div>
            </div>
            <div>
              <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted);">Weekly Energy Budget (TDEE &times; 7)</div>
              <div class="rts-weekly-budget" style="font-size: 1.4rem; font-weight: 800; color: var(--accent-cyan);">17,500 kcal/week</div>
            </div>
          </div>
          <div class="split-card" style="margin-top: 1.25rem;">
            <div class="split-box training" style="border-left: 4px solid var(--accent-emerald);">
              <div class="split-title" style="color: var(--accent-emerald); font-weight: 700;">🏋️‍♂️ Training Days (<span class="rts-disp-tdays">4</span>x/week)</div>
              <div class="rts-train-cals split-val" style="color: var(--accent-emerald); font-size: 1.85rem; margin: 0.35rem 0;">2,720 kcal</div>
              <div style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 0.75rem;">+220 kcal workout fuel &amp; glycogen load</div>
              <div class="macro-grid" style="grid-template-columns: 1fr; gap: 0.5rem;">
                <div class="macro-card protein" style="padding: 0.6rem 0.75rem;">
                  <div class="rts-train-protein" style="font-size: 1.1rem; font-weight: 800;">176g</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Protein (2.2g/kg · 26%)</div>
                </div>
                <div class="macro-card carbs" style="padding: 0.6rem 0.75rem;">
                  <div class="rts-train-carbs" style="font-size: 1.1rem; font-weight: 800;">352g</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Carbohydrates (High Fuel · 52%)</div>
                </div>
                <div class="macro-card fat" style="padding: 0.6rem 0.75rem;">
                  <div class="rts-train-fat" style="font-size: 1.1rem; font-weight: 800;">68g</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Healthy Fats (Moderate · 22%)</div>
                </div>
              </div>
            </div>
            <div class="split-box rest" style="border-left: 4px solid var(--accent-amber);">
              <div class="split-title" style="color: var(--accent-amber); font-weight: 700;">🛋️ Rest Days (<span class="rts-disp-rdays">3</span>x/week)</div>
              <div class="rts-rest-cals split-val" style="color: var(--accent-amber); font-size: 1.85rem; margin: 0.35rem 0;">2,207 kcal</div>
              <div style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 0.75rem;">Balanced deficit for cellular repair &amp; fat burn</div>
              <div class="macro-grid" style="grid-template-columns: 1fr; gap: 0.5rem;">
                <div class="macro-card protein" style="padding: 0.6rem 0.75rem;">
                  <div class="rts-rest-protein" style="font-size: 1.1rem; font-weight: 800;">176g</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Protein (Identical 2.2g/kg · 32%)</div>
                </div>
                <div class="macro-card carbs" style="padding: 0.6rem 0.75rem;">
                  <div class="rts-rest-carbs" style="font-size: 1.1rem; font-weight: 800;">188g</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Carbohydrates (Lower Insulin · 34%)</div>
                </div>
                <div class="macro-card fat" style="padding: 0.6rem 0.75rem;">
                  <div class="rts-rest-fat" style="font-size: 1.1rem; font-weight: 800;">83g</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Healthy Fats (Elevated · 34%)</div>
                </div>
              </div>
            </div>
          </div>
          <div class="rts-budget-check" style="margin-top: 1.25rem; padding: 0.85rem 1rem; background: var(--bg-tertiary); border-radius: 8px; border-left: 4px solid var(--accent-emerald); font-size: 0.88rem; color: var(--text-muted); line-height: 1.5;">
            ✅ <strong>Weekly Conservation Check:</strong> (<span class="rts-check-tcount">4</span> &times; <span class="rts-check-tcals">2,720</span> kcal) + (<span class="rts-check-rcount">3</span> &times; <span class="rts-check-rcals">2,207</span> kcal) = <strong>17,501 kcal/week</strong>. Your weekly target is strictly maintained.
          </div>
        </div>
      </div>
    `;
  }

  function getExtrasCalcStaticHtml(calcKey) {
    function esc(s) {
      return String(s).replace(/[&<>"']/g, function(c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    const isBmr = calcKey === 'bmr';
    const isMacro = calcKey === 'macro';
    const isBurned = calcKey === 'burned';
    const isMuscle = calcKey === 'muscle';

    const defaultInputs = {
      gender: 'male',
      age: 28,
      height: 175,
      weight: 75,
      activity: 'moderately_active',
      bodyFat: '',
      goalPct: calcKey === 'surplus' ? '1.10' : (calcKey === 'deficit' ? '0.78' : '1'),
      macroPreset: 'balanced',
      steps: 8000,
      workoutMin: 45,
      experience: 'intermediate'
    };

    const result = window.TDEEExtras.engines[calcKey](defaultInputs, 'metric');
    const primaryDisplay = (typeof result.primary === 'number' ? result.primary.toLocaleString() : result.primary) +
      (result.unitLabel ? ' ' + result.unitLabel.split(' ')[0] : '');

    let breakdownHtml = '';
    if (result.macroCards) {
      breakdownHtml += '<div class="macro-grid extras-macro-grid" style="margin-bottom:1.5rem;">' + result.macroCards.map(function(mc) {
        return '<div class="macro-card ' + mc.cls + '">' +
          '<div class="macro-grams">' + mc.grams + 'g</div>' +
          '<div class="macro-cals">' + esc(mc.name) + ' · ' + mc.cals.toLocaleString() + ' kcal (' + mc.pct + '%)</div>' +
        '</div>';
      }).join('') + '</div>';
    }
    if (result.rows && result.rows.length > 0) {
      breakdownHtml += result.rows.filter(function(r) { return r.show && r.value !== null && r.value !== undefined; })
        .map(function(r) {
          return '<div class="ex-row"><span class="ex-row-label">' + esc(r.label) + '</span>' +
                 '<span class="ex-row-value">' + esc(r.value) + '</span></div>';
        }).join('');
    }

    const btnLabel = calcKey === 'surplus' ? 'Calculate My Weight Gain Calories' :
      calcKey === 'muscle' ? 'Calculate My Muscle Bulking Calories' :
      calcKey === 'deficit' ? 'Calculate My Calorie Deficit' :
      calcKey === 'bmr' ? 'Calculate My BMR' :
      calcKey === 'maintenance' ? 'Calculate My Maintenance Calories' :
      calcKey === 'macro' ? 'Calculate My Macros' :
      calcKey === 'burned' ? 'Calculate Calories Burned' : 'Calculate My Daily Calories';

    return `
      <div class="glass-card extras-calc">
        <div class="card-header">
          <h3 class="card-title"><span class="card-title-icon">🏋️‍♂️</span> ${calcKey === 'bmr' ? 'Your resting calories (BMR)' : calcKey === 'maintenance' ? 'Calories to stay the same weight' : calcKey === 'deficit' ? 'Calories for losing fat' : calcKey === 'surplus' ? 'Calories for gaining weight' : calcKey === 'macro' ? 'Your protein, carbs & fat' : calcKey === 'burned' ? 'Calories you burn each day' : 'Calculator'}</h3>
          <div class="segmented-control" style="min-width:178px;">
            <button type="button" class="segmented-btn active" data-unit="metric">Metric</button>
            <button type="button" class="segmented-btn" data-unit="imperial">Imperial</button>
          </div>
        </div>
        <div class="extras-form-grid">
          <div class="form-group">
            <label class="form-label" id="lbl-sex">Sex</label>
            <div class="segmented-control" role="group" aria-labelledby="lbl-sex">
              <button type="button" class="segmented-btn active" data-gender="male" aria-label="Male">Male</button>
              <button type="button" class="segmented-btn" data-gender="female" aria-label="Female">Female</button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="ex-input-age">Age <span class="label-hint">years</span></label>
            <input type="number" id="ex-input-age" class="input-field ex-age" value="28" min="15" max="90" inputmode="decimal" aria-label="Age in years">
          </div>
          <div class="form-group">
            <label class="form-label" for="ex-input-height">Height <span class="label-hint ex-hunit">cm</span></label>
            <input type="number" id="ex-input-height" class="input-field ex-height" value="175" min="50" max="260" inputmode="decimal" aria-label="Height">
          </div>
          <div class="form-group">
            <label class="form-label" for="ex-input-weight">Weight <span class="label-hint ex-wunit">kg</span></label>
            <input type="number" id="ex-input-weight" class="input-field ex-weight" value="75" min="30" max="300" inputmode="decimal" aria-label="Weight">
          </div>
          ${isMuscle ? `<div class="form-group">
            <label class="form-label" for="ex-select-experience">Lifting Experience</label>
            <select id="ex-select-experience" class="select-field ex-experience" aria-label="Lifting Experience Level">
              <option value="beginner">Beginner (1st Year Lifting)</option>
              <option value="intermediate" selected>Intermediate (2-3 Years Lifting)</option>
              <option value="advanced">Advanced (4+ Years Lifting)</option>
            </select>
          </div>` : ''}
          ${isBmr ? `<div class="form-group">
            <label class="form-label" for="ex-input-bodyfat">Body Fat % <span class="label-hint">(only if you know it)</span></label>
            <input type="number" id="ex-input-bodyfat" class="input-field ex-bodyfat" placeholder="e.g. 18" min="3" max="60" inputmode="decimal" aria-label="Body Fat Percentage">
          </div>` : ''}
          ${!isBmr ? `<div class="form-group">
            <label class="form-label" for="ex-select-activity">How active are you each day?</label>
            <select id="ex-select-activity" class="select-field ex-activity" aria-label="Activity Level">
              <option value="sedentary">Not very active — desk job, little walking</option>
              <option value="lightly_active">Lightly active — light exercise 1–3 days a week</option>
              <option value="moderately_active" selected>Moderately active — exercise 3–5 days a week</option>
              <option value="very_active">Very active — hard exercise 6–7 days a week</option>
              <option value="extra_active">Extra active — physical job + daily training</option>
            </select>
          </div>` : ''}
          ${(isMacro || calcKey === 'maintenance' || calcKey === 'deficit' || calcKey === 'surplus') ? `<div class="form-group">
            <label class="form-label" for="ex-select-goal">Your goal</label>
            <select id="ex-select-goal" class="select-field ex-goal" aria-label="Fitness Goal">
              ${calcKey === 'surplus'
                ? '<option value="1">Maintain weight</option><option value="1.10" selected>Lean Surplus (+10%)</option><option value="1.15">Moderate Surplus (+15%)</option><option value="1.20">Aggressive Surplus (+20%)</option>'
                : calcKey === 'deficit'
                ? '<option value="1">Maintain weight</option><option value="0.85">Slow fat loss (−15%)</option><option value="0.78" selected>Optimal fat loss (−22%)</option><option value="0.70">Aggressive fat loss (−30%)</option>'
                : '<option value="1" selected>Maintain weight</option><option value="0.85">Slow fat loss (−15%)</option><option value="0.78">Optimal fat loss (−22%)</option><option value="0.70">Aggressive fat loss (−30%)</option><option value="1.10">Lean bulk (+10%)</option>'}
            </select>
          </div>` : ''}
          ${isMacro ? `<div class="form-group">
            <label class="form-label" for="ex-select-preset">How do you like to eat?</label>
            <select id="ex-select-preset" class="select-field ex-preset" aria-label="Macronutrient Preset">
              <option value="balanced" selected>Balanced (30/40/30)</option>
              <option value="high_protein">High Protein (2.2 g/kg)</option>
              <option value="low_carb">Low Carb</option>
              <option value="keto">Keto</option>
            </select>
          </div>` : ''}
          ${isBurned ? `<div class="form-group">
            <label class="form-label" for="ex-input-steps">Steps you walk each day</label>
            <input type="number" id="ex-input-steps" class="input-field ex-steps" value="8000" step="500" min="0" inputmode="decimal" aria-label="Daily Steps">
          </div>
          <div class="form-group">
            <label class="form-label" for="ex-input-workout">Exercise time <span class="label-hint">minutes per day</span></label>
            <input type="number" id="ex-input-workout" class="input-field ex-workout" value="45" step="5" min="0" inputmode="decimal" aria-label="Workout Duration">
          </div>` : ''}
        </div>
        <div style="margin: 1.25rem 0 1rem;">
          <button type="button" class="btn-primary ex-calc-btn" style="width:100%; padding: 0.85rem 1.5rem; font-size: 1.05rem; font-weight: 700; border-radius: 8px; cursor: pointer; background: var(--accent-rose); color: #fff; border: none; transition: transform 0.15s ease, background 0.15s ease;">${btnLabel}</button>
        </div>
        <div class="extras-result">
          <div class="ex-result-label">${isMuscle ? 'Your Target Muscle Building Energy Intake' : 'Your Estimated Daily Calorie Needs'}</div>
          <div class="ex-result-value">${primaryDisplay}</div>
          <div class="ex-result-formula">${esc(result.formulaName || '')}</div>
        </div>
        <div class="extras-breakdown">${breakdownHtml}</div>
        <div class="calculator-disclaimer" style="margin-top: 1.5rem; padding: 1rem; background: var(--bg-tertiary); border-left: 4px solid var(--accent-cyan); border-radius: 8px; font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">
          <strong>Medical Disclaimer:</strong> This output is an estimate based on clinical energy expenditure formulas and does not constitute medical advice. Standard formulas cannot account for unique metabolic adaptation or non-exercise activity thermogenesis (NEAT) variations.
          <br><br>
          <a href="/disclaimer/" style="color: var(--accent-cyan); font-weight: 600; text-decoration: none;" data-link>Read full medical disclaimer &rarr;</a>
        </div>
      </div>
    `;
  }

  let preMountedCalcHTML = '';
  const EXTRAS_SSR_MAP = {
    '/bmr-calculator/': 'bmr',
    '/maintenance-calorie-calculator/': 'maintenance',
    '/calorie-deficit-calculator/': 'deficit',
    '/calorie-surplus-calculator/': 'surplus',
    '/macro-calculator/': 'macro',
    '/calories-burned-calculator/': 'burned'
  };

  if (route === '/calibrate-tdee-weight-trends/' || route === '/how-to-calibrate-tdee-with-weight-trends/') {
    preMountedCalcHTML = getCalibrationLabStaticHtml();
  } else if (route === '/accurate-activity-factor-questionnaire/' || route === '/activity-factor-questionnaire-for-lifting/') {
    preMountedCalcHTML = getQuestionnaireWizardStaticHtml();
  } else if (route === '/tdee-calculator-rest-training-day-macros/' || route === '/tdee-calculator-with-rest-and-training-day-macros/') {
    preMountedCalcHTML = getRestTrainingSplitStaticHtml();
  } else if (EXTRAS_SSR_MAP[route]) {
    preMountedCalcHTML = getExtrasCalcStaticHtml(EXTRAS_SSR_MAP[route]);
  }

  // Inject the Silo container HTML
  const siloContainerHTML = `
  <!-- Dynamic Container for SPA Silo Pages -->
  <div id="silo-container" class="container content-section">
    <div class="article-body">
      <span id="silo-category" class="hero-badge">${routeData.category || 'Calculator'}</span>
      <h1 id="silo-title" style="margin: 1rem 0 0.75rem;">${routeData.h1 || routeData.title}</h1>
      <div id="silo-calculator-mount">${preMountedCalcHTML}</div>
      <div id="silo-body" class="article-body">
${routeData.content || ''}
      </div>
      <div style="margin-top:3rem; padding-top:1.5rem; border-top:1px solid var(--border-color);">
        <a href="/" class="btn-secondary">← Back to Main TDEE Calculator</a>
      </div>
    </div>
  </div>
  `;

  // Remove #hero-workspace div for pre-rendered subpages
  const heroStartIndex = updatedHtml.indexOf('<div id="hero-workspace">');
  const footerStartIndex = updatedHtml.indexOf('<!-- Footer');
  const footerTagIndex = updatedHtml.indexOf('<footer');
  const targetFooterIndex = footerStartIndex !== -1 ? footerStartIndex : footerTagIndex;

  if (heroStartIndex !== -1 && targetFooterIndex !== -1) {
    updatedHtml = updatedHtml.substring(0, heroStartIndex) + siloContainerHTML + '\n' + updatedHtml.substring(targetFooterIndex);
  }

  // Inject Route-Specific Structured Data (JSON-LD)
  const isCalcPage = route !== '/calculators/' && route !== '/how-to-use-tdee-calculator/' && route.includes('calculator') || route.includes('questionnaire') || route.includes('calibrate') || route === '/calibrate-tdee-weight-trends/' || route === '/accurate-activity-factor-questionnaire/' || route === '/tdee-calculator-rest-training-day-macros/';
  const fullUrl = `https://tdeecalculater.com${route}`;
  const pageTitle = (routeData.h1 || routeData.title);
  const pageDesc = routeData.metaDescription || '';

  const graphNodes = [
    {
      "@type": "WebSite",
      "@id": "https://tdeecalculater.com/#website",
      "url": "https://tdeecalculater.com/",
      "name": "TDEE Calculator",
      "alternateName": "tdeecalculater.com",
      "inLanguage": "en-US"
    },
    {
      "@type": "Organization",
      "@id": "https://tdeecalculater.com/#organization",
      "name": "TDEE Calculator",
      "alternateName": "tdeecalculater.com",
      "url": "https://tdeecalculater.com/",
      "founder": { "@id": "https://tdeecalculater.com/#author" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      "itemListElement": route.startsWith('/blog/') && route !== '/blog/' ? [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tdeecalculater.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://tdeecalculater.com/blog/" },
        { "@type": "ListItem", "position": 3, "name": pageTitle, "item": fullUrl }
      ] : [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tdeecalculater.com/" },
        { "@type": "ListItem", "position": 2, "name": pageTitle, "item": fullUrl }
      ]
    }
  ];

  if (isCalcPage) {
    graphNodes.push({
      "@type": "WebApplication",
      "@id": `${fullUrl}#webapp`,
      "name": pageTitle,
      "url": fullUrl,
      "applicationCategory": "HealthApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
    });
  } else if (route === '/about/') {
    graphNodes.push({
      "@type": "AboutPage",
      "@id": `${fullUrl}#aboutpage`,
      "name": pageTitle,
      "url": fullUrl,
      "description": pageDesc
    });
  } else if (route === '/contact/') {
    graphNodes.push({
      "@type": "ContactPage",
      "@id": `${fullUrl}#contactpage`,
      "name": pageTitle,
      "url": fullUrl,
      "description": pageDesc
    });
  } else {
    graphNodes.push({
      "@type": "WebPage",
      "@id": `${fullUrl}#webpage`,
      "name": pageTitle,
      "url": fullUrl,
      "description": pageDesc
    });
  }

  // WebPage + author (genuine founder byline) on every route
  if (!graphNodes.some(n => n["@type"] === "WebPage")) graphNodes.push({
    "@type": "WebPage",
    "@id": `${fullUrl}#webpage`,
    "url": fullUrl,
    "name": pageTitle,
    "description": pageDesc,
    "isPartOf": { "@id": "https://tdeecalculater.com/#website" },
    "author": { "@id": "https://tdeecalculater.com/#author" },
    "dateModified": routeData.dateModified || "2026-12-12",
    "inLanguage": "en-US"
  });
  graphNodes.push({
    "@type": "Person",
    "@id": "https://tdeecalculater.com/#author",
    "name": "Khalid Rauf Khan",
    "jobTitle": "Founder",
    "worksFor": { "@id": "https://tdeecalculater.com/#organization" }
  });

  // Article schema for blog posts (visible byline + dates in content)
  if (route.startsWith('/blog/') && route !== '/blog/') {
    graphNodes.push({
      "@type": "Article",
      "@id": `${fullUrl}#article`,
      "headline": pageTitle,
      "description": pageDesc,
      "url": fullUrl,
      "mainEntityOfPage": { "@id": `${fullUrl}#webpage` },
      "author": { "@id": "https://tdeecalculater.com/#author" },
      "publisher": { "@id": "https://tdeecalculater.com/#organization" },
      "datePublished": routeData.datePublished || "2026-12-12",
      "dateModified": routeData.dateModified || routeData.datePublished || "2026-12-12",
      "inLanguage": "en-US"
    });
  }

  // FAQPage schema only where visible FAQs exist in the page content
  const faqs = extractFaqsFromContent(routeData.content || '');
  if (faqs.length > 0) {
    graphNodes.push({
      "@type": "FAQPage",
      "@id": `${fullUrl}#faq`,
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": { "@type": "Answer", "text": f.answer }
      }))
    });
  }

  const routeJsonLd = {
    "@context": "https://schema.org",
    "@graph": graphNodes
  };

  updatedHtml = updatedHtml.replace(/<!-- JSON-LD Structured Data Schema -->[\s\S]*?<\/script>/, `<!-- JSON-LD Structured Data Schema -->\n  <script type="application/ld+json">\n  ${JSON.stringify(routeJsonLd, null, 4)}\n  </script>`);

  return updatedHtml;
}

// 4. Generate static files for each canonical route
for (const [route, routeData] of Object.entries(routes)) {
  if (route === '/' || !routeData) continue; // Homepage is handled by main index.html

  const dirPath = path.join(__dirname, route);
  fs.mkdirSync(dirPath, { recursive: true });

  const routeHtml = updateHtmlForRoute(indexHtml, route, routeData);
  const filePath = path.join(dirPath, 'index.html');
  fs.writeFileSync(filePath, routeHtml, 'utf-8');
  
  console.log(`Generated static file for route: ${route}`);
}

// 5. Generate 301 static redirect files for legacy calculator URLs
const legacyRedirects = {
  '/how-to-calibrate-tdee-with-weight-trends/': '/calibrate-tdee-weight-trends/',
  '/activity-factor-questionnaire-for-lifting/': '/accurate-activity-factor-questionnaire/',
  '/tdee-calculator-with-rest-and-training-day-macros/': '/tdee-calculator-rest-training-day-macros/'
};

for (const [oldPath, newPath] of Object.entries(legacyRedirects)) {
  const dirPath = path.join(__dirname, oldPath);
  fs.mkdirSync(dirPath, { recursive: true });
  const redirectHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Redirecting...</title>
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="canonical" href="https://tdeecalculater.com${newPath}">
  <meta http-equiv="refresh" content="0; url=${newPath}">
  <script>window.location.replace('${newPath}');</script>
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2638057267027795" crossorigin="anonymous"></script>
</head>
<body>
  <p>Redirecting to <a href="${newPath}">${newPath}</a>...</p>
</body>
</html>`;
  fs.writeFileSync(path.join(dirPath, 'index.html'), redirectHtml, 'utf-8');
  console.log(`Generated redirect stub for legacy path: ${oldPath} -> ${newPath}`);
}


// Generate dynamic sitemap.xml synchronized with build
function generateSitemapXml() {
  const sitemapConfig = {
    '/': { priority: '1.0', changefreq: 'daily', lastmod: '2026-12-12' },
    '/bmr-calculator/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-30' },
    '/maintenance-calorie-calculator/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-30' },
    '/calorie-deficit-calculator/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-30' },
    '/calorie-surplus-calculator/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-12' },
    '/macro-calculator/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-30' },
    '/calories-burned-calculator/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-30' },
    '/calibrate-tdee-weight-trends/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-30' },
    '/accurate-activity-factor-questionnaire/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-12' },
    '/tdee-calculator-rest-training-day-macros/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-12' },
    '/about/': { priority: '0.5', changefreq: 'monthly', lastmod: '2026-12-12' },
    '/contact/': { priority: '0.5', changefreq: 'monthly', lastmod: '2026-12-12' },
    '/privacy-policy/': { priority: '0.3', changefreq: 'yearly', lastmod: '2026-12-12' },
    '/terms/': { priority: '0.3', changefreq: 'yearly', lastmod: '2026-12-12' },
    '/disclaimer/': { priority: '0.3', changefreq: 'yearly', lastmod: '2026-12-12' },
    '/cookie-policy/': { priority: '0.3', changefreq: 'yearly', lastmod: '2026-12-12' },
    '/calculators/': { priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-12' },
    '/how-to-use-tdee-calculator/': { priority: '0.7', changefreq: 'monthly', lastmod: '2026-12-30' },
    '/blog/': { priority: '0.7', changefreq: 'weekly', lastmod: '2026-12-12' },
    '/blog/what-is-tdee-and-how-it-works/': { priority: '0.7', changefreq: 'monthly', lastmod: '2026-12-12' },
    '/blog/mifflin-st-jeor-equation/': { priority: '0.7', changefreq: 'monthly', lastmod: '2026-12-30' }
  };
  // Auto-add any route missing from the config (future blog posts)
  for (const [route, routeData] of Object.entries(routes)) {
    if (route !== '/' && !sitemapConfig[route]) {
      sitemapConfig[route] = { priority: '0.7', changefreq: 'monthly', lastmod: (routeData && (routeData.dateModified || routeData.datePublished)) || '2026-12-12' };
    }
  }

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  for (const [route, conf] of Object.entries(sitemapConfig)) {
    xml += '  <url>\n';
    xml += `    <loc>https://tdeecalculater.com${route}</loc>\n`;
    xml += `    <lastmod>${conf.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${conf.changefreq}</changefreq>\n`;
    xml += `    <priority>${conf.priority}</priority>\n`;
    xml += '  </url>\n';
  }

  xml += '</urlset>\n';

  fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), xml, 'utf-8');
  console.log(`Generated dynamic sitemap.xml with ${Object.keys(sitemapConfig).length} canonical URLs (honest lastmod mapping)`);
}

// Generate a helpful 404 page (served via .htaccess ErrorDocument)
fs.writeFileSync(path.join(__dirname, '404.html'), `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Not Found | TDEE Calculator</title>
  <meta name="robots" content="noindex, follow">
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="stylesheet" href="/css/styles.css?v=20261212b">
</head>
<body>
  <main class="container" style="padding:4rem 1rem;text-align:center;">
    <h1>Page not found</h1>
    <p>That page does not exist or has moved. Try one of our free calculators instead:</p>
    <p>
      <a href="/">TDEE Calculator</a> &middot;
      <a href="/bmr-calculator/">BMR Calculator</a> &middot;
      <a href="/maintenance-calorie-calculator/">Maintenance Calories</a> &middot;
      <a href="/calorie-deficit-calculator/">Calorie Deficit</a> &middot;
      <a href="/macro-calculator/">Macro Calculator</a>
    </p>
  </main>
</body>
</html>`, 'utf-8');
console.log('Generated 404.html');

generateSitemapXml();

console.log('Static pre-rendering complete!');

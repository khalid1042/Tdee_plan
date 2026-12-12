/**
 * Minimal Calculator & Essential Route Definitions
 * Keeps interactive calculators and brief legal/info notices without blog articles or SEO essays.
 */

window.TDEEContent = {
  "author": "Khalid Rauf Khan",
  "lastUpdated": "December 12, 2026",
  "routes": {
    "/bmr-calculator/": {
      "title": "BMR Calculator: Calculate Basal Metabolic Rate Online",
      "metaDescription": "Free Basal Metabolic Rate (BMR) calculator using Mifflin-St Jeor and Katch-McArdle equations. Enter age, sex, height, and weight for instant daily resting calorie estimates.",
      "category": "Calculators",
      "h1": "BMR Calculator",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> shows the calories your body burns at complete rest, before any movement. <strong>What you need:</strong> age, height, and weight. Body fat % is optional &mdash; add it only if you know it. To include daily activity, use the <a href=\"/\" data-link>main TDEE calculator</a>.</p>"
    },
    "/maintenance-calorie-calculator/": {
      "title": "Maintenance Calorie Calculator: Find Daily Energy Needs",
      "metaDescription": "Calculate your daily maintenance calories using Mifflin-St Jeor and Physical Activity Level (PAL) multipliers, plus fat-loss deficit and lean-surplus targets.",
      "category": "Calculators",
      "h1": "Maintenance Calorie Calculator",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> shows how much to eat each day to stay the same weight. <strong>What you need:</strong> age, height, weight, and how active you are. Want to lose or gain instead? Try the <a href=\"/calorie-deficit-calculator/\" data-link>deficit</a> or <a href=\"/calorie-surplus-calculator/\" data-link>surplus</a> calculator.</p>"
    },
    "/calorie-deficit-calculator/": {
      "title": "Calorie Deficit Calculator: Safe Fat Loss Targets",
      "metaDescription": "Calculate your daily calorie deficit targets (-15%, -22%, -30%) based on your TDEE, body metrics, and activity level.",
      "category": "Calculators",
      "h1": "Calorie Deficit Calculator",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> gives you a safe daily calorie target for losing fat, at a slow, steady, or faster pace. <strong>What you need:</strong> age, height, weight, and activity. Then split your calories with the <a href=\"/macro-calculator/\" data-link>macro calculator</a>.</p>"
    },
    "/calorie-surplus-calculator/": {
      "title": "Calorie Surplus Calculator: Lean Bulking Targets",
      "metaDescription": "Calculate your daily calorie surplus (+10%, +15%, +20%) above maintenance TDEE for steady weight gain and lean muscle growth.",
      "category": "Calculators",
      "h1": "Calorie Surplus Calculator",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> gives you a daily calorie target for gaining weight and muscle steadily. <strong>What you need:</strong> age, height, weight, and activity. Training some days only? See <a href=\"/tdee-calculator-rest-training-day-macros/\" data-link>rest &amp; training day calories</a>.</p>"
    },
    "/macro-calculator/": {
      "title": "Macro Calculator: Protein, Carbs & Fat Targets Online",
      "metaDescription": "Calculate custom daily grams of protein, carbohydrates, and fats based on your TDEE, fitness goal, and preferred macro preset.",
      "category": "Calculators",
      "h1": "Macro Calculator",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> turns your daily calories into grams of protein, carbs, and fat. <strong>What you need:</strong> age, height, weight, activity, and your goal. Not sure of your calories? Start with the <a href=\"/\" data-link>main TDEE calculator</a>.</p>"
    },
    "/calories-burned-calculator/": {
      "title": "Calories Burned Calculator: Exercise & Workout Burn",
      "metaDescription": "Estimate daily calories burned from basal metabolism, daily steps, and structured workout minutes based on your body metrics.",
      "category": "Calculators",
      "h1": "Calories Burned Calculator",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> estimates everything you burn in a day &mdash; resting burn, daily steps, and exercise. <strong>What you need:</strong> age, height, weight, your usual steps, and exercise minutes.</p>"
    },
    "/calibrate-tdee-weight-trends/": {
      "title": "Adaptive TDEE Calculator: Calibrate With Weight Trends",
      "metaDescription": "Free adaptive TDEE calculator using daily calorie intake and morning body-weight logs to compute your observed expenditure.",
      "category": "Calculators",
      "h1": "Adaptive TDEE Calibration Lab",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> finds your real daily burn from your own food and weight logs &mdash; more personal than any formula. <strong>What you need:</strong> what you ate and your morning weight for about 14 days. Everything stays private in your browser.</p>"
    },
    "/accurate-activity-factor-questionnaire/": {
      "title": "TDEE Activity Level Calculator & Multiplier Quiz",
      "metaDescription": "Find your accurate TDEE Physical Activity Level (PAL) multiplier in 60 seconds by separating daily steps from gym workouts.",
      "category": "Calculators",
      "h1": "Activity Factor Questionnaire",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> works out how active you really are, in 3 simple questions about steps, workouts, and effort. <strong>What you need:</strong> just honest answers about a normal week. Use the result in the <a href=\"/\" data-link>main TDEE calculator</a>.</p>"
    },
    "/tdee-calculator-rest-training-day-macros/": {
      "title": "Calorie Cycling Calculator: Training & Rest Day Macros",
      "metaDescription": "Calculate higher training-day and lower rest-day calories and macros while maintaining your weekly TDEE calorie budget.",
      "category": "Calculators",
      "h1": "Rest & Training Day Macros Calculator",
      "content": "<p class=\"calc-intro\"><strong>What this does:</strong> gives you higher calories on training days and lower calories on rest days, while your weekly total stays on target. <strong>What you need:</strong> age, height, weight, activity, and how many days you train.</p>"
    },
    "/about/": {
      "title": "About TDEE Calculator (tdeecalculater.com)",
      "metaDescription": "About tdeecalculater.com, a free client-side calorie, BMR, macro, and adaptive TDEE calculator suite built by Khalid Rauf Khan.",
      "category": "Info",
      "h1": "About TDEE Calculator",
      "content": "<p><strong>tdeecalculater.com</strong> provides free, browser-based energy expenditure tools including TDEE, BMR, calorie deficit, calorie surplus, macro, and adaptive calibration calculators.</p><p>Created by Khalid Rauf Khan. All calculations run locally in your browser using Mifflin-St Jeor and Katch-McArdle equations for general informational estimates only.</p>"
    },
    "/contact/": {
      "title": "Contact TDEE Calculator: Support & Feedback",
      "metaDescription": "Contact the tdeecalculater.com team with calculator feedback, bug reports, or general inquiries.",
      "category": "Info",
      "h1": "Contact Us",
      "content": "<p>For calculator feedback, bug reports, or general inquiries regarding <strong>tdeecalculater.com</strong>, email us at <a href=\"mailto:support@tdeecalculater.com\">support@tdeecalculater.com</a>.</p>"
    },
    "/privacy-policy/": {
      "title": "Privacy Policy: Local Data & Cookie Disclosures",
      "metaDescription": "Privacy policy for tdeecalculater.com. Calculations run locally in your browser without storing personal health logs on external servers.",
      "category": "Legal",
      "h1": "Privacy Policy",
      "content": "<p>All calculator inputs and calibration entries on <strong>tdeecalculater.com</strong> are processed client-side in your browser. We do not collect or store your personal body metrics on external servers.</p><p>We use Google Analytics 4 (with IP anonymization enabled) and Google AdSense for basic site analytics and advertising. You can manage cookies through your browser settings. See our <a href=\"/cookie-policy/\" data-link>Cookie Policy</a> and <a href=\"/terms/\" data-link>Terms of Service</a>.</p>"
    },
    "/terms/": {
      "title": "Terms of Service: User Agreement & Health Terms",
      "metaDescription": "Terms of service governing the use of tdeecalculater.com calculators and tools.",
      "category": "Legal",
      "h1": "Terms of Service",
      "content": "<p>By using <strong>tdeecalculater.com</strong>, you agree that all calculators and numerical outputs are mathematical estimates provided strictly for general informational purposes and not medical advice.</p><p>Please review our <a href=\"/disclaimer/\" data-link>Medical Disclaimer</a> and <a href=\"/privacy-policy/\" data-link>Privacy Policy</a>.</p>"
    },
    "/disclaimer/": {
      "title": "Medical Disclaimer: Not Individual Medical Advice",
      "metaDescription": "Medical disclaimer for tdeecalculater.com calculators. Outputs are mathematical estimates and not a substitute for healthcare advice.",
      "category": "Legal",
      "h1": "Medical Disclaimer",
      "content": "<p>The calculations on <strong>tdeecalculater.com</strong> are baseline mathematical estimates using Mifflin-St Jeor and Katch-McArdle equations. They do not directly measure your metabolism and are not medical, nutritional, or healthcare advice.</p><p>If you are pregnant or breastfeeding, have a medical condition, have a history of an eating disorder, or take medication affecting weight or appetite, consult a qualified healthcare professional before changing your calorie intake.</p>"
    },
    "/cookie-policy/": {
      "title": "Cookie Policy: Local Storage & Tracking Notices",
      "metaDescription": "Learn how tdeecalculater.com uses local browser storage for unit and theme preferences.",
      "category": "Legal",
      "h1": "Cookie Policy",
      "content": "<p><strong>tdeecalculater.com</strong> uses browser local storage to remember theme preferences and optional calibration table entries locally on your device, alongside standard third-party cookies used by Google Analytics and Google AdSense.</p>"
    }
  }
};

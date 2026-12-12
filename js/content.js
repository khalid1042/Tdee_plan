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
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Calculate your resting baseline calories (BMR) using Mifflin-St Jeor, Revised Harris-Benedict, or Katch-McArdle (with optional body fat percentage). Use the <a href=\"/\" data-link>Main TDEE Calculator</a> to include your daily activity level.</p>"
    },
    "/maintenance-calorie-calculator/": {
      "title": "Maintenance Calorie Calculator: Find Daily Energy Needs",
      "metaDescription": "Calculate your daily maintenance calories using Mifflin-St Jeor and Physical Activity Level (PAL) multipliers, plus fat-loss deficit and lean-surplus targets.",
      "category": "Calculators",
      "h1": "Maintenance Calorie Calculator",
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Estimate the daily calories needed to maintain your current body weight. Compare options with the <a href=\"/calorie-deficit-calculator/\" data-link>Calorie Deficit Calculator</a> or <a href=\"/calorie-surplus-calculator/\" data-link>Calorie Surplus Calculator</a>.</p>"
    },
    "/calorie-deficit-calculator/": {
      "title": "Calorie Deficit Calculator: Safe Fat Loss Targets",
      "metaDescription": "Calculate your daily calorie deficit targets (-15%, -22%, -30%) based on your TDEE, body metrics, and activity level.",
      "category": "Calculators",
      "h1": "Calorie Deficit Calculator",
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Compute mild (-15%), moderate (-22%), and aggressive (-30%) calorie deficit targets from your estimated TDEE. Split your calories into protein, carbs, and fats with the <a href=\"/macro-calculator/\" data-link>Macro Calculator</a>.</p>"
    },
    "/calorie-surplus-calculator/": {
      "title": "Calorie Surplus Calculator: Lean Bulking Targets",
      "metaDescription": "Calculate your daily calorie surplus (+10%, +15%, +20%) above maintenance TDEE for steady weight gain and lean muscle growth.",
      "category": "Calculators",
      "h1": "Calorie Surplus Calculator",
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Determine controlled daily calorie surplus targets above maintenance TDEE. Plan workout and rest day fuel with the <a href=\"/tdee-calculator-rest-training-day-macros/\" data-link>Rest &amp; Training Day Macros Calculator</a>.</p>"
    },
    "/macro-calculator/": {
      "title": "Macro Calculator: Protein, Carbs & Fat Targets Online",
      "metaDescription": "Calculate custom daily grams of protein, carbohydrates, and fats based on your TDEE, fitness goal, and preferred macro preset.",
      "category": "Calculators",
      "h1": "Macro Calculator",
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Break your daily calorie target into protein, carbohydrate, and fat grams across Balanced, High-Protein, Low-Carb, and Keto presets.</p>"
    },
    "/calories-burned-calculator/": {
      "title": "Calories Burned Calculator: Exercise & Workout Burn",
      "metaDescription": "Estimate daily calories burned from basal metabolism, daily steps, and structured workout minutes based on your body metrics.",
      "category": "Calculators",
      "h1": "Calories Burned Calculator",
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Estimate your total daily burn by combining resting BMR, lifestyle activity, daily step count, and workout duration.</p>"
    },
    "/calibrate-tdee-weight-trends/": {
      "title": "Adaptive TDEE Calculator: Calibrate With Weight Trends",
      "metaDescription": "Free adaptive TDEE calculator using daily calorie intake and morning body-weight logs to compute your observed expenditure.",
      "category": "Calculators",
      "h1": "Adaptive TDEE Calibration Lab",
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Log daily calories eaten and morning weight over 14+ days to calculate your observed real-world TDEE entirely in your browser.</p>"
    },
    "/accurate-activity-factor-questionnaire/": {
      "title": "TDEE Activity Level Calculator & Multiplier Quiz",
      "metaDescription": "Find your accurate TDEE Physical Activity Level (PAL) multiplier in 60 seconds by separating daily steps from gym workouts.",
      "category": "Calculators",
      "h1": "Activity Factor Questionnaire",
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Select your daily step range, weekly workout frequency, and session intensity to compute a customized PAL multiplier.</p>"
    },
    "/tdee-calculator-rest-training-day-macros/": {
      "title": "Calorie Cycling Calculator: Training & Rest Day Macros",
      "metaDescription": "Calculate higher training-day and lower rest-day calories and macros while maintaining your weekly TDEE calorie budget.",
      "category": "Calculators",
      "h1": "Rest & Training Day Macros Calculator",
      "content": "<p style=\"color: var(--text-muted); margin-top: 1rem;\">Cycle carbohydrates and calories between training days and rest days while keeping total weekly calories aligned with your target.</p>"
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

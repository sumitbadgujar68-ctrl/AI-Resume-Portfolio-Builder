// ══════════════════════════════════════════════════════════
// AI Polish — Local Text Enhancement Engine
// Simulates AI-powered resume text optimization
// ══════════════════════════════════════════════════════════

const ACTION_VERBS = [
  'Spearheaded', 'Orchestrated', 'Engineered', 'Architected', 'Championed',
  'Pioneered', 'Streamlined', 'Accelerated', 'Transformed', 'Optimized',
  'Delivered', 'Implemented', 'Launched', 'Developed', 'Designed',
  'Led', 'Drove', 'Boosted', 'Reduced', 'Increased',
  'Established', 'Automated', 'Scaled', 'Revamped', 'Consolidated',
];

const WEAK_VERBS = [
  'helped', 'worked on', 'was responsible for', 'did', 'made',
  'handled', 'dealt with', 'assisted', 'participated in', 'was involved in',
  'managed', 'used', 'created', 'built', 'fixed',
];

const QUANTIFIERS = [
  'resulting in a 30% improvement',
  'across 5+ cross-functional teams',
  'impacting 10,000+ users',
  'reducing processing time by 40%',
  'increasing efficiency by 25%',
  'saving $50K+ annually',
  'within a 3-month timeline',
  'serving 1M+ daily active users',
];

const ATS_KEYWORDS = {
  technical: ['cross-functional', 'stakeholder', 'KPI', 'ROI', 'scalable', 'agile', 'CI/CD', 'data-driven'],
  leadership: ['mentored', 'coached', 'strategic', 'vision', 'roadmap', 'alignment'],
  results: ['revenue', 'growth', 'optimization', 'performance', 'efficiency', 'impact'],
};

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function replaceWeakVerbs(text) {
  let result = text;
  WEAK_VERBS.forEach((weak) => {
    const regex = new RegExp(`\\b${weak}\\b`, 'gi');
    if (regex.test(result)) {
      result = result.replace(regex, getRandomItem(ACTION_VERBS));
    }
  });
  return result;
}

function addQuantification(text) {
  if (/\d/.test(text)) return text;

  const hasMetric = /increase|decrease|improve|reduc|boost|sav|grow|cut/i.test(text);
  if (hasMetric && Math.random() > 0.3) {
    return text.replace(/\.?\s*$/, `, ${getRandomItem(QUANTIFIERS)}`);
  }
  return text;
}

function enhanceBulletPoint(bullet) {
  if (!bullet.trim()) return bullet;

  let enhanced = bullet.trim();

  // Replace weak verbs
  enhanced = replaceWeakVerbs(enhanced);

  // Ensure starts with action verb
  const firstWord = enhanced.split(' ')[0];
  const isActionVerb = ACTION_VERBS.some(
    (v) => v.toLowerCase() === firstWord.toLowerCase()
  );
  if (!isActionVerb && enhanced.length > 10) {
    enhanced = `${getRandomItem(ACTION_VERBS)} ${enhanced.charAt(0).toLowerCase()}${enhanced.slice(1)}`;
  }

  // Add quantification if missing
  enhanced = addQuantification(enhanced);

  // Ensure proper ending
  if (!/[.!]$/.test(enhanced)) {
    enhanced += '.';
  }

  return capitalizeFirst(enhanced);
}

export function polishSummary(summary) {
  if (!summary.trim()) return summary;

  let enhanced = summary.trim();

  // Replace weak language
  enhanced = replaceWeakVerbs(enhanced);

  // Add power words
  const powerPhrases = [
    'Results-driven',
    'Strategic',
    'Innovative',
    'High-impact',
    'Forward-thinking',
  ];

  const firstSentence = enhanced.split('.')[0];
  if (firstSentence.length < 50 && !powerPhrases.some((p) => enhanced.includes(p))) {
    enhanced = `${getRandomItem(powerPhrases)} ${enhanced.charAt(0).toLowerCase()}${enhanced.slice(1)}`;
  }

  return enhanced;
}

export function polishBullets(bullets) {
  if (!Array.isArray(bullets)) return [];
  return bullets.map((bullet) => enhanceBulletPoint(bullet));
}

export function polishProjectDescription(description) {
  if (!description.trim()) return description;

  let enhanced = description.trim();
  enhanced = replaceWeakVerbs(enhanced);

  return enhanced;
}

export async function simulateAIDelay(ms = 1500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function polishText(text, type = 'bullet') {
  await simulateAIDelay(800 + Math.random() * 1200);

  switch (type) {
    case 'summary':
      return polishSummary(text);
    case 'bullet':
      return enhanceBulletPoint(text);
    case 'bullets':
      return polishBullets(text);
    case 'project':
      return polishProjectDescription(text);
    default:
      return enhanceBulletPoint(text);
  }
}

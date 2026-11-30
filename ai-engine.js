/* ============================================================================
 * ASCA 2.0 - REAL AI COGNITIVE UNDERWRITING & QUANTITATIVE FORENSIC ENGINE
 * PT Asuransi Kredit Indonesia (Persero)
 * 100% Data-Driven | Live Google Gemini LLM | Altman Z'' | Beneish | DuPont | Actuarial EL
 * ============================================================================ */

const ASCA_AI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash',
  'gemini-flash-lite-latest'
];

const ASCA_AI_SCHEMA_VERSION = 3; // v3: Macro/External Context + Interim Turnaround + Commercial Realism + Conditional Coverage Guardrail
function isAIAnalysisFresh(cached, fp) {
  return !!(cached && cached.data && cached.fingerprint === fp && (cached.schemaVersion || 1) >= ASCA_AI_SCHEMA_VERSION);
}

let aiAnalysisInFlight = false;
let aiCopilotInFlight = false;
let aiCopilotOpen = false;
let aiCopilotHistories = {}; // keyed by proj.id
let aiDealSimState = {}; // keyed by proj.id: { covPct, ijpPct, collateralHaircut }
let currentHubFilter = 'ALL';

// ============================================================================
// 1. PURE ASCII INLINE SVG ICON HELPERS (ZERO MOJIBAKE GUARANTEE)
// ============================================================================
const AI_ICONS = {
  sparkle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/><path d="M19 3v4M21 5h-4M5 17v4M7 19H3"/></svg>',
  brain: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>',
  shield: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  alert: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  refresh: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
  chat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  send: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  copy: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  lock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  target: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  search: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  chart: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  sliders: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>'
};

function escapeHtmlSafe(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseNestedItalic(lineHtml) {
  if (!lineHtml || lineHtml.indexOf('*') === -1) return lineHtml;
  const tokens = lineHtml.split(/(<[^>]+>)/g);
  const chars = [];
  for (const tok of tokens) {
    if (!tok) continue;
    if (tok.startsWith('<') && tok.endsWith('>')) {
      chars.push({ type: 'tag', val: tok });
    } else {
      for (let i = 0; i < tok.length; i++) {
        chars.push({ type: 'ch', val: tok[i] });
      }
    }
  }

  const isBoundaryTag = (tagStr) => /^<\/?(?:div|span|p|li|br|hr)\b/i.test(tagStr);

  const getPrevChar = (idx) => {
    for (let i = idx - 1; i >= 0; i--) {
      if (chars[i].type === 'ch') return chars[i].val;
      if (isBoundaryTag(chars[i].val)) return ' ';
    }
    return '';
  };
  const getNextChar = (idx) => {
    for (let i = idx + 1; i < chars.length; i++) {
      if (chars[i].type === 'ch') return chars[i].val;
      if (isBoundaryTag(chars[i].val)) return ' ';
    }
    return '';
  };

  const isWs = (c) => !c || /\s/.test(c);
  const isWord = (c) => /[A-Za-z0-9_\u00C0-\u024F]/.test(c);
  const isOpenBoundary = (prev) => isWs(prev) || /[([{"';\u2018\u201C\u2014\-:/]/.test(prev);
  const isCloseBoundary = (next) => isWs(next) || /[.,;:!?)\]}"'\u2019\u201D\u2014\-:/]/.test(next);

  const openers = [];
  const pairs = [];

  for (let i = 0; i < chars.length; i++) {
    if (chars[i].type !== 'ch' || chars[i].val !== '*') continue;
    const prev = getPrevChar(i);
    const next = getNextChar(i);

    const canOpen = !isWs(next) && !isWord(prev) && isOpenBoundary(prev);
    const canClose = !isWs(prev) && !isWord(next) && isCloseBoundary(next);

    if (canClose && openers.length > 0) {
      const openIdx = openers.pop();
      pairs.push([openIdx, i]);
    } else if (canOpen) {
      openers.push(i);
    }
  }

  if (pairs.length === 0) return lineHtml;
  const openSet = new Set(pairs.map((p) => p[0]));
  const closeSet = new Set(pairs.map((p) => p[1]));
  let out = '';
  for (let i = 0; i < chars.length; i++) {
    if (openSet.has(i)) out += '<em>';
    else if (closeSet.has(i)) out += '</em>';
    else out += chars[i].val;
  }
  return out;
}

function renderSimpleMarkdown(md) {
  if (!md) return '';
  let s = escapeHtmlSafe(md).replace(/\r\n?/g, '\n');

  // Protect inline code spans from emphasis parsing
  const codeSpans = [];
  s = s.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = codeSpans.length;
    codeSpans.push(`<code style="background:#f1f5f9; padding:1px 4px; border-radius:3px; font-size:0.78em;">${code}</code>`);
    return `\u0000ASCACODE${idx}\u0000`;
  });

  // Horizontal rules (---, ***, ___) before bold/italic rules
  s = s.replace(/^\s*(?:---|\*\*\*|___)+\s*$/gm, '<hr style="border:none; border-top:1px solid #e2e8f0; margin:0.55rem 0;" />');

  // Headings #### / ### / ## / #
  s = s.replace(/^####\s+(.+)$/gm, '<div style="font-weight:700; color:#0a2540; margin:0.45rem 0 0.15rem; font-size:0.8rem;">$1</div>');
  s = s.replace(/^###\s+(.+)$/gm, '<div style="font-weight:800; color:#0a2540; margin:0.55rem 0 0.2rem; font-size:0.82rem;">$1</div>');
  s = s.replace(/^##\s+(.+)$/gm, '<div style="font-weight:800; color:#005691; margin:0.65rem 0 0.25rem; font-size:0.86rem; border-bottom:1px solid #e2e8f0; padding-bottom:2px;">$1</div>');
  s = s.replace(/^#\s+(.+)$/gm, '<div style="font-weight:800; color:#0a2540; margin:0.7rem 0 0.3rem; font-size:0.9rem;">$1</div>');

  // Bullet & numbered lists before inline *italic* so "* item" never pairs with inner "*"
  s = s.replace(/^\s*[-*•]\s+(.+)$/gm, '<div style="display:flex; gap:6px; margin:2px 0; padding-left:4px;"><span style="color:#0284c7; font-weight:800;">&bull;</span><span>$1</span></div>');
  s = s.replace(/^\s*(\d+)\.\s+(.+)$/gm, '<div style="display:flex; gap:6px; margin:2px 0; padding-left:4px;"><span style="color:#0a2540; font-weight:800; min-width:16px;">$1.</span><span>$2</span></div>');

  // Bold+Italic ***text*** and Bold **text** (supports nested *italic* inside **...**)
  s = s.replace(/\*\*\*((?:(?!\*\*|\n\s*(?:[-*•]|\d+\.|#|<div|<hr|\n))[\s\S])+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*((?:(?!\*\*|\n\s*(?:[-*•]|\d+\.|#|<div|<hr|\n))[\s\S])+?)\*\*/g, '<strong>$1</strong>');

  // Stack-based nested *italic* line-by-line (handles outer *paragraph *inner* text* without leaking "*")
  s = s.split('\n').map(parseNestedItalic).join('\n');

  // Paragraph / line breaks
  s = s.replace(/\n{2,}/g, '<div style="height:6px;"></div>');
  s = s.replace(/(<\/(?:div|hr)[^>]*>)\n/g, '$1');
  s = s.replace(/\n(<(?:div|hr)\b)/g, '$1');
  s = s.replace(/\n/g, '<br/>');

  // Restore inline code spans
  s = s.replace(/\u0000ASCACODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)] || '');
  return s;
}

// ============================================================================
// 2. DATA FINGERPRINT HASH (STRICT CHANGE DETECTION FOR CONSISTENT AI OUTPUT)
// ============================================================================
function normalizeFinForHash(finObj) {
  const out = {};
  if (!finObj || typeof finObj !== 'object') return out;
  Object.keys(finObj).sort().forEach((k) => {
    const v = Number(finObj[k]);
    if (!isNaN(v) && v !== 0) {
      out[k] = Math.round(v * 100) / 100;
    }
  });
  return out;
}

function normalizeMapForHash(mapObj) {
  const out = {};
  if (!mapObj || typeof mapObj !== 'object') return out;
  Object.keys(mapObj).sort().forEach((k) => {
    const v = mapObj[k];
    if (v !== undefined && v !== null && v !== '') {
      out[k] = String(v).trim();
    }
  });
  return out;
}

function computeProjectDataFingerprint(proj) {
  if (!proj) return '';
  const nStr = (v) => String(v == null ? '' : v).trim();
  const nNum = (v) => {
    const n = Number(v);
    return isNaN(n) ? 0 : Math.round(n * 1000) / 1000;
  };
  const negNewsTitles = Array.isArray(proj.googleNewsItems)
    ? proj.googleNewsItems.filter((it) => it && it.status === 'negative').map((it) => nStr(it.title)).sort()
    : [];

  const payload = JSON.stringify({
    c: nStr(proj.companyName),
    s: nStr(proj.sector),
    ct: nStr(proj.city),
    e: nNum(proj.estYear),
    y1: nNum(proj.year1 || 2022),
    y2: nNum(proj.year2 || 2023),
    b: nStr(proj.bankName),
    f: nStr(proj.facilityType),
    p: nNum(proj.requestedPlafond),
    u: nNum(proj.usdAmount),
    fx: nNum(proj.fxRate),
    pk: nNum(proj.pkMonths),
    st: nNum(proj.scfTenorDays),
    kt: nNum(proj.kmkTenorDays),
    ir: nNum(proj.interestRate),
    pm: nStr(proj.procurementMethod),
    bd: nStr(proj.businessDesc),
    cd: [nNum(proj.claimedDOR), nNum(proj.claimedDOI), nNum(proj.claimedDOP)],
    f22: normalizeFinForHash(proj.fin22),
    f23: normalizeFinForHash(proj.fin23),
    au: [nStr(proj.auditStatus), nStr(proj.auditorKapName), nStr(proj.auditorOpinion)],
    as: [nStr(proj.associationStatus), nStr(proj.associationName), nStr(proj.associationMemberNo), nStr(proj.associationNotes)],
    sp: nStr(proj.sippStatus),
    nn: nStr(proj.negativeNews),
    nnt: negNewsTitles,
    sl: nStr(proj.slikStatus),
    dh: nStr(proj.defaultHistory),
    ov: normalizeMapForHash(proj.fiveCOverrides),
    rov: normalizeMapForHash(proj.ratioOverrides),
    mg: [nStr(proj.manualGradeOverride || 'AUTO'), nStr(proj.overrideReason)],
    bs: [nNum(proj.burnStressOpexGrowth), !!proj.burnStressCollectionFreeze],
    cf: [nNum(proj.cfProjDOR), nNum(proj.cfProjGPM), nNum(proj.cfProjGrowth), nStr(proj.cfProjRepaymentType)],
    col: [
      nStr(proj.collateralPrimaryType), nNum(proj.collateralPrimaryVal), nStr(proj.collateralPrimaryBinding), nStr(proj.collateralPrimaryDesc),
      nStr(proj.collateralAdditionalType), nNum(proj.collateralAdditionalVal), nNum(proj.collateralAdditionalLiquidationVal),
      nStr(proj.collateralAdditionalBinding), nStr(proj.collateralAdditionalDesc),
      nStr(proj.collateralAppraisalStatus), nStr(proj.collateralOwnershipStatus)
    ],
    q5c: [
      !!proj.isTakeOverCredit, nNum(proj.sectorNpl), nStr(proj.reinsuranceSupport),
      nStr(proj.companyStatus), nStr(proj.groupCategory), nStr(proj.shareholderChange),
      nStr(proj.mgmtExperience), nStr(proj.mgmtCapability), nNum(proj.completedProjectsCount),
      nStr(proj.supplierSupport), nStr(proj.externalRatingAward), nStr(proj.otherBizExperience),
      nStr(proj.askrindoHistory), nNum(proj.askrindoCustYears), nStr(proj.askrindoClaimHistory), nStr(proj.askrindoPremiumHistory)
    ],
    ext: [
      Array.isArray(proj.externalFactors) ? [...proj.externalFactors].sort() : [],
      nStr(proj.externalFactorsNote)
    ],
    itr: [
      nStr(proj.interimPeriod),
      nStr(proj.interimStatus || 'none'),
      nNum(proj.interimRev),
      nNum(proj.interimEat),
      nStr(proj.interimNotes)
    ]
  });

  // Dual 32-bit FNV-1a + DJB2 hash for virtually zero collision risk
  let h1 = 5381;
  let h2 = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    const ch = payload.charCodeAt(i);
    h1 = ((h1 << 5) + h1) ^ ch;
    h2 ^= ch;
    h2 = Math.imul(h2, 16777619);
  }
  return 'fp2-' + (h1 >>> 0).toString(16) + '-' + (h2 >>> 0).toString(16);
}

// ============================================================================
// 3. QUANTITATIVE FORENSIC & ACTUARIAL SUITE (100% REAL MATH, ZERO HARDCODE)
// ============================================================================
function mapAltmanZToBondRating(z) {
  if (z >= 8.15) return 'AAA';
  if (z >= 7.60) return 'AA+';
  if (z >= 7.30) return 'AA';
  if (z >= 7.00) return 'AA-';
  if (z >= 6.85) return 'A+';
  if (z >= 6.65) return 'A';
  if (z >= 6.40) return 'A-';
  if (z >= 6.25) return 'BBB+';
  if (z >= 5.85) return 'BBB';
  if (z >= 5.65) return 'BBB-';
  if (z >= 5.25) return 'BB+';
  if (z >= 4.95) return 'BB';
  if (z >= 4.75) return 'BB-';
  if (z >= 4.50) return 'B+';
  if (z >= 4.15) return 'B';
  if (z >= 3.75) return 'B-';
  if (z >= 3.20) return 'CCC+';
  if (z >= 2.50) return 'CCC';
  if (z >= 1.75) return 'CCC-';
  return 'D';
}

function parseIjpMidpoint(ijpStr, score) {
  if (typeof ijpStr === 'string') {
    const matches = ijpStr.match(/(\d+[.,]?\d*)\s*%/g);
    if (matches && matches.length > 0) {
      const nums = matches.map(x => parseFloat(x.replace('%', '').replace(',', '.'))).filter(n => !isNaN(n));
      if (nums.length === 1) return nums[0];
      if (nums.length >= 2) return (nums[0] + nums[1]) / 2;
    }
  }
  if (score > 85) return 1.15;
  if (score > 75) return 1.50;
  if (score > 60) return 2.40;
  if (score > 45) return 3.85;
  return 4.75;
}

// ============================================================================
// SINGLE SOURCE OF TRUTH: AUTHORITATIVE COVERAGE & UNIFIED DECISION RESOLVER
// ============================================================================
function resolveAuthoritativeCoveragePct(proj, m) {
  const ai = (proj && proj.aiAnalysis && proj.aiAnalysis.data) ? proj.aiAnalysis.data : null;
  const sysCov = (m && typeof m.recCoveragePct === 'number' && m.recCoveragePct > 0)
    ? Math.round(m.recCoveragePct)
    : ((m && m.isLayak) ? 70 : ((m && m.isInitialReject) ? 55 : 60));

  if (!ai) {
    return sysCov;
  }

  const ds = ai.deal_structuring || {};
  const recCov = Number(ds.recommended_coverage_pct);
  const condCov = Number(ds.conditional_coverage_pct);
  const hasValidRec = !isNaN(recCov) && recCov >= 30 && recCov <= 85;
  const hasValidCond = !isNaN(condCov) && condCov >= 30 && condCov <= 85;

  const rawVerdict = String(ai.ai_verdict || '').toUpperCase();
  const isBlacklisted = !!(proj && proj.associationStatus === 'blacklisted');
  const isTolak = isBlacklisted || rawVerdict.includes('TOLAK') || rawVerdict.includes('REJECT');
  const isLayak = !isTolak && rawVerdict.includes('LAYAK') && !rawVerdict.includes('BERSYARAT');

  if (isLayak) {
    if (hasValidRec) return Math.round(recCov);
    if (hasValidCond) return Math.round(condCov);
    return Math.max(65, sysCov);
  }
  if (!isTolak) {
    // PERSETUJUAN BERSYARAT KETAT: utamakan conditional_coverage_pct sebagai 1 angka tunggal mengikat
    if (hasValidCond) return Math.round(condCov);
    if (hasValidRec) return Math.round(recCov);
    return sysCov;
  }
  // TOLAK / RESTRUKTURISASI TOTAL: keputusan pokok Tolak Awal, 1 angka seragam untuk Opsi Komite Bersyarat
  if (hasValidCond) return Math.round(condCov);
  if (hasValidRec) return Math.round(recCov);
  return Math.min(55, Math.max(35, sysCov));
}

function normalizeCoveragePhrasesInText(text, targetCovPct) {
  if (!text || typeof text !== 'string') return '';
  const bankShare = 100 - targetCovPct;
  return text
    .replace(/(Saran Coverage(?: AI)?|Opsi Coverage(?: Bersyarat)?|Rekomendasi Coverage(?: AI)?|Maksimal Coverage(?: Askrindo)?)\s*:\s*0\s*%/gi, `$1: ${targetCovPct}%`)
    .replace(/(Coverage(?: Askrindo)?\s+(?:sebesar|maksimal|maks)?\s*)0\s*%/gi, `$1${targetCovPct}%`)
    .replace(/Risk[- ]?Sharing\s+100\s*%/gi, `Risk-Sharing ${bankShare}%`);
}

function resolveUnifiedUnderwritingDecision(proj, m, qOpt) {
  const safeM = m || (proj && typeof computeDCCSWCM === 'function' ? computeDCCSWCM(proj) : null);
  const ai = (proj && proj.aiAnalysis && proj.aiAnalysis.data) ? proj.aiAnalysis.data : null;
  const fp = (proj && typeof computeProjectDataFingerprint === 'function') ? computeProjectDataFingerprint(proj) : '';
  const isFreshAI = !!(proj && proj.aiAnalysis && isAIAnalysisFresh(proj.aiAnalysis, fp));
  const coveragePct = resolveAuthoritativeCoveragePct(proj, safeM);
  const bankSharePct = Math.max(0, 100 - coveragePct);
  const plafond = (proj && Number(proj.requestedPlafond)) || 0;
  const guaranteedNominal = plafond * (coveragePct / 100);
  const bankShareNominal = plafond - guaranteedNominal;

  const isBlacklisted = !!(proj && proj.associationStatus === 'blacklisted');
  const rawVerdict = ai ? String(ai.ai_verdict || '').toUpperCase().trim() : '';

  let verdictClass = 'bersyarat';
  if (isBlacklisted) {
    verdictClass = 'tolak';
  } else if (ai) {
    if (rawVerdict.includes('TOLAK') || rawVerdict.includes('REJECT')) verdictClass = 'tolak';
    else if (rawVerdict.includes('LAYAK') && !rawVerdict.includes('BERSYARAT')) verdictClass = 'layak';
    else verdictClass = 'bersyarat';
  } else if (safeM) {
    if (safeM.isLayak) verdictClass = 'layak';
    else if (safeM.isInitialReject) verdictClass = 'tolak';
    else verdictClass = 'bersyarat';
  }

  const isLayak = verdictClass === 'layak';
  const isTolak = verdictClass === 'tolak';
  const isBersyarat = verdictClass === 'bersyarat';

  const verdictTitle = isBlacklisted
    ? 'TOLAK SKEMA PENGAJUAN AWAL (BLACKLIST ASOSIASI BISNIS)'
    : (ai
        ? (rawVerdict || (isLayak ? 'LAYAK DIJAMIN' : (isTolak ? 'TOLAK / RESTRUKTURISASI TOTAL' : 'PERSETUJUAN BERSYARAT KETAT')))
        : ((safeM && (safeM.stage1Decision || (safeM.gradeMeta && safeM.gradeMeta.decision))) || '-'));

  const shortStatusText = isLayak ? 'Layak Dijamin' : (isTolak ? 'Tidak Layak Awal' : 'Bersyarat Ketat');
  const bannerBadgeText = isLayak
    ? `Layak Dijamin (Coverage ${coveragePct}%)`
    : (isTolak ? `Tidak Layak Awal (Opsi Maks ${coveragePct}%)` : `Persetujuan Bersyarat (Coverage ${coveragePct}%)`);
  const bannerBadgeTitle = isLayak
    ? `Keputusan Underwriting: Layak Dijamin dengan porsi coverage Askrindo ${coveragePct}% (${fmtRp(guaranteedNominal, true)}).`
    : (isTolak
        ? `Keputusan Awal: Tolak pengajuan skema awal. Apabila disetujui komite secara bersyarat, porsi coverage maksimal konsisten ${coveragePct}% (${fmtRp(guaranteedNominal, true)}).`
        : `Keputusan Underwriting${ai ? ' Terpadu AI' : ''}: Persetujuan Bersyarat Ketat dengan coverage Askrindo ${coveragePct}% (${fmtRp(guaranteedNominal, true)}) & risk-sharing Bank Mitra ${bankSharePct}%.`);

  const decisionColor = isLayak ? '#166534' : (isTolak ? '#991b1b' : '#b45309');
  const decisionAccent = isLayak ? '#059669' : (isTolak ? '#dc2626' : '#d97706');
  const decisionBg = isLayak ? '#f0fdf4' : (isTolak ? '#fff5f5' : '#fffbeb');
  const decisionPillClass = isLayak ? 'case-decision-pill decision-approved' : (isTolak ? 'case-decision-pill decision-rejected' : 'case-decision-pill decision-conditional');
  const badgeCoverClass = isLayak ? 'cover-badge cover-approved' : (isTolak ? 'cover-badge cover-danger' : 'cover-badge cover-conditional');
  const rawIjp = (safeM && safeM.ijpRate) || '2,10% - 2,85% p.a.';
  const isUninsurableIjp = /tidak\s+ditawarkan|uninsurable/i.test(rawIjp);
  const ijpRate = (isUninsurableIjp && (!isTolak || coveragePct > 0))
    ? '3,75% - 4,50% p.a. (Bersyarat / High-Risk Loading)'
    : rawIjp;

  const q = qOpt || ((safeM && safeM.hasFinancials) ? computeForensicQuantSuite(proj, safeM) : null);
  const act = (q && typeof q.computeActuarial === 'function')
    ? q.computeActuarial(coveragePct, parseIjpMidpoint(ijpRate, safeM ? safeM.score : 50), 35)
    : (q ? q.actuarial : null);

  const pricingNote = act
    ? (act.isPricingAdequate
        ? `Memadai (BEP Aktuaria ${act.breakEvenIjpPct.toFixed(2)}% p.a.)`
        : `BEP Aktuaria ${act.breakEvenIjpPct.toFixed(2)}% p.a. (> tarif grade, diimbangi Risk-Sharing ${bankSharePct}% & Cash Collateral/Tranching)`)
    : 'Sesuai profil risiko siklus kas';

  const fiveC = safeM && safeM.fiveC ? safeM.fiveC : null;
  const sysCov = (safeM && safeM.recCoveragePct) || coveragePct;
  const extClass = ai && ai.external_context_assessment && ai.external_context_assessment.distress_classification
    ? ai.external_context_assessment.distress_classification
    : (proj && proj.interimStatus && proj.interimStatus !== 'none' ? `Pemulihan Interim (${proj.interimStatus})` : 'Standar Kuantitatif');

  const safeEsc = (typeof escapeHtmlSafe === 'function')
    ? escapeHtmlSafe
    : (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let convergenceBridgeHTML = '';
  if (safeM && safeM.hasFinancials) {
    const scorePart = `Basis Kuantitatif <strong>DCC-SWCM: Skor ${safeM.score}/100 (Rating ${safeM.shortGrade})</strong>, GPM ${fmtPct(safeM.gpm23, 2)}, Siklus Kas Gross ${fmtNum(safeM.grossCycle23, 1)} hr vs Tenor ${safeM.scfTenor} hr, serta NWC ${fmtRp(safeM.nwc23, true)}`;
    const fiveCPart = `<strong>Analisa 5C: Skor ${fiveC ? fiveC.totalScore : '-'}/100</strong> dengan jaminan aset tetap ${fiveC ? (fiveC.faRatio || 0).toFixed(0) : '0'}% plafond (${fmtRp(fiveC ? (fiveC.faVal || 0) : 0, true)})`;
    const quantPart = (q && act)
      ? `<strong>Forensik &amp; Aktuaria (@Coverage ${coveragePct}%):</strong> Altman Z'' ${q.altman.z23.toFixed(2)} (${q.altman.bondRatingEq}), Integritas Forensik ${q.forensic.integrityScore}/100, PD ${act.pdPct.toFixed(2)}%, Expected Loss ${fmtRp(act.elNominal, true)} vs Est. Premi IJP ${fmtRp(act.ijpRevenue, true)} (BEP IJP ${act.breakEvenIjpPct.toFixed(2)}%)`
      : '';
    const diffExplain = (ai && (coveragePct !== sysCov || verdictTitle !== (safeM.stage1Decision || '')))
      ? ` Setelah mengelaborasi seluruh indikator data di atas dengan faktor eksternal/siklus usaha (<em>${safeEsc(extClass)}</em>) serta mitigasi Live AI, kesimpulan awal rating kuantitatif (${safeEsc(safeM.shortGrade)}, indikasi awal ${sysCov}%) dikalibrasi menjadi keputusan terpadu yang mengikat:`
      : ` Seluruh pilar data kuantitatif${ai ? ', konteks eksternal/siklus usaha, dan sintesis Live AI' : ''} mengerucut konsisten pada keputusan terpadu:`;

    convergenceBridgeHTML = `
      <div style="font-size:0.71rem; line-height:1.48; color:#1e293b;">
        <strong>Konsolidasi Data &amp; Elaborasi Keputusan Terpadu:</strong>
        ${scorePart}; ${fiveCPart}${quantPart ? `; ${quantPart}` : ''}.${diffExplain}
        <strong style="color:${decisionColor};"> ${safeEsc(verdictTitle)}</strong> dengan porsi penjaminan tunggal &amp; konsisten sebesar
        <strong>Coverage Askrindo ${coveragePct}% (${fmtRp(guaranteedNominal, true)})</strong> dan <strong>Risk-Sharing ${safeEsc(proj.bankName || 'Bank Mitra')} ${bankSharePct}% (${fmtRp(bankShareNominal, true)})</strong>.
      </div>
    `;
  }

  return {
    isAISynthesized: !!ai,
    isFreshAI,
    coveragePct,
    bankSharePct,
    plafond,
    guaranteedNominal,
    bankShareNominal,
    verdictClass,
    isLayak,
    isBersyarat,
    isTolak,
    verdictTitle,
    shortStatusText,
    bannerBadgeText,
    bannerBadgeTitle,
    decisionColor,
    decisionAccent,
    decisionBg,
    decisionPillClass,
    badgeCoverClass,
    ijpRate,
    act,
    pricingNote,
    convergenceBridgeHTML
  };
}

function computeForensicQuantSuite(proj, m) {
  if (!proj || !m || !m.hasFinancials) return null;

  const f22 = proj.fin22 || {};
  const f23 = proj.fin23 || {};

  // --- A. ALTMAN Z''-SCORE (EMERGING MARKET CORPORATE MODEL) ---
  const calcZ = (ta, nwc, retTotal, ebit, eq, tl) => {
    if (!ta || ta <= 0) return { z: 0, x1: 0, x2: 0, x3: 0, x4: 0 };
    const x1 = nwc / ta;
    const x2 = retTotal / ta;
    const x3 = ebit / ta;
    const x4 = tl > 0 ? Math.min(8.0, Math.max(-5.0, eq / tl)) : 8.0;
    const z = 3.25 + (6.56 * x1) + (3.26 * x2) + (6.72 * x3) + (1.05 * x4);
    return { z, x1, x2, x3, x4 };
  };

  const ret22 = (f22.retEarn || 0) + (f22.re || 0);
  const ret23 = (f23.retEarn || 0) + (f23.re || 0);
  const zObj22 = calcZ(m.ta22, m.nwc22, ret22, m.ebit22, m.eq22, m.tl22);
  const zObj23 = calcZ(m.ta23, m.nwc23, ret23, m.ebit23, m.eq23, m.tl23);
  const zDelta = zObj23.z - zObj22.z;

  let zZone = 'DISTRESS';
  let zZoneLabel = 'Distress Zone (Risiko Kepailitan Tinggi)';
  let zColor = '#dc2626';
  let zBg = '#fef2f2';
  if (zObj23.z >= 5.85) {
    zZone = 'SAFE';
    zZoneLabel = 'Safe Zone (Sehat / Investment Grade)';
    zColor = '#15803d';
    zBg = '#f0fdf4';
  } else if (zObj23.z >= 4.15) {
    zZone = 'GREY';
    zZoneLabel = 'Grey Zone (Waspada / Moderat)';
    zColor = '#b45309';
    zBg = '#fffbeb';
  }
  const bondRatingEq = mapAltmanZToBondRating(zObj23.z);

  // --- B. DUPONT 3-FACTOR ROE DECOMPOSITION ---
  const at22 = m.ta22 > 0 ? (f22.rev || 0) / m.ta22 : 0;
  const at23 = m.ta23 > 0 ? (f23.rev || 0) / m.ta23 : 0;
  const em22 = m.eq22 > 0 ? m.ta22 / m.eq22 : 0;
  const em23 = m.eq23 > 0 ? m.ta23 / m.eq23 : 0;
  let dupontDriver = 'Seimbang antara Profitabilitas & Efisiensi Aset';
  if (m.npm23 < 0) {
    dupontDriver = 'Tergerus Kerugian Operasional (NPM Negatif)';
  } else if (em23 > 3.5 && m.npm23 < 5) {
    dupontDriver = 'Didominasi Leverage Utang Tinggi (Equity Multiplier > 3,5x)';
  } else if (at23 >= 1.2) {
    dupontDriver = 'Didorong Perputaran Aset Tinggi (Efficiency-Led)';
  } else if (m.npm23 >= 8) {
    dupontDriver = 'Didorong Marjin Laba Bersih Kuat (Margin-Led)';
  }

  // --- C. BENEISH-INSPIRED FORENSIC EARNINGS & WINDOW-DRESSING DETECTOR ---
  const dsri = (m.dor22_365 > 5 && m.dor23_365 > 0) ? (m.dor23_365 / m.dor22_365) : 1.0;
  const gmi = (m.gpm22 > 1 && m.gpm23 > 1) ? (m.gpm22 / m.gpm23) : (m.gpm23 < m.gpm22 ? 1.35 : 1.0);
  const lvgi = (m.dar22 > 5 && m.dar23 > 0) ? (m.dar23 / m.dar22) : 1.0;
  const invRev22 = (f22.rev || 0) > 0 ? (f22.inv || 0) / f22.rev : 0;
  const invRev23 = (f23.rev || 0) > 0 ? (f23.inv || 0) / f23.rev : 0;
  const isi = invRev22 > 0.01 ? invRev23 / invRev22 : 1.0;

  // Proxy Operating Cash Flow (EAT + Est Depr - Delta OWC)
  const deltaOwc = m.owc23 - m.owc22;
  const proxyOcf = m.eat23 + ((f23.fa || 0) * 0.05) - deltaOwc;
  const accrualRatio = m.ta23 > 0 ? ((m.eat23 - proxyOcf) / m.ta23) * 100 : 0;

  const forensicFlags = [];
  let integrityScore = 100;

  if (dsri > 1.25) {
    integrityScore -= 18;
    forensicFlags.push({
      code: 'DSRI',
      severity: 'HIGH',
      title: `Lonjakan Rasio Piutang vs Penjualan (DSRI ${dsri.toFixed(2)}x)`,
      detail: `DOR melonjak dari ${m.dor22_365.toFixed(1)} hr menjadi ${m.dor23_365.toFixed(1)} hr. Potensi pelonggaran kredit agresif, piutang macet tak disisihkan, atau pengakuan pendapatan terlalu dini.`
    });
  }
  if (gmi > 1.15 || m.gpm23 < 0) {
    integrityScore -= (m.gpm23 < 0 ? 28 : 14);
    forensicFlags.push({
      code: 'GMI',
      severity: m.gpm23 < 0 ? 'CRITICAL' : 'HIGH',
      title: m.gpm23 < 0
        ? `Anomali HPP Melampaui Penjualan (GPM ${m.gpm23.toFixed(2)}%)`
        : `Penurunan Marjin Kotor Signifikan (GMI ${gmi.toFixed(2)}x)`,
      detail: `Marjin kotor berubah dari ${m.gpm22.toFixed(2)}% (${m.yr1}) ke ${m.gpm23.toFixed(2)}% (${m.yr2}). Wajib audit komposisi HPP, transfer pricing, atau penurunan daya saing harga.`
    });
  }
  if (Math.abs(m.diffDOI) > 25 || Math.abs(m.diffCCC) > 30) {
    integrityScore -= 20;
    forensicFlags.push({
      code: 'DATA-GAP',
      severity: 'CRITICAL',
      title: `Inkonsistensi Material Data Bank vs Laporan Keuangan Audited`,
      detail: `Klaim Bank: DOI ${proj.claimedDOI} hr / CCC ${m.claimedCCC} hr vs Aktual Audited: DOI ${m.doi23_365.toFixed(1)} hr / CCC ${m.ccc23.toFixed(1)} hr (Selisih CCC ${m.diffCCC >= 0 ? '+' : ''}${m.diffCCC.toFixed(1)} hr).`
    });
  }
  if (isi > 1.25 && m.doi23_365 > 90) {
    integrityScore -= 14;
    forensicFlags.push({
      code: 'INV-BLOAT',
      severity: 'HIGH',
      title: `Penumpukan Persediaan Relatif Terhadap Penjualan (Indeks ${isi.toFixed(2)}x)`,
      detail: `Persediaan (${fmtRp(f23.inv || 0, true)}) menyerap ${m.invToCA23.toFixed(1)}% dari total Aset Lancar. Risiko stok slow-moving/usang atau valuasi stok berlebih.`
    });
  }
  if (lvgi > 1.15 || (m.stDebtGrowth > 40 && m.eat23 <= 0)) {
    integrityScore -= 16;
    forensicFlags.push({
      code: 'EVERGREEN',
      severity: m.stDebtGrowth > 80 ? 'CRITICAL' : 'HIGH',
      title: `Indikasi Pembiayaan Defisit via Utang Jangka Pendek (LVGI ${lvgi.toFixed(2)}x, Utang +${m.stDebtGrowth.toFixed(0)}%)`,
      detail: `Utang jangka pendek naik dari ${fmtRp(f22.stDebt || 0, true)} menjadi ${fmtRp(f23.stDebt || 0, true)} sementara profitabilitas tertekan. Risiko debt-rollover / evergreening.`
    });
  }
  if (accrualRatio > 10 && m.eat23 > 0) {
    integrityScore -= 12;
    forensicFlags.push({
      code: 'ACCRUAL',
      severity: 'MODERATE',
      title: `Kualitas Laba Akrual Rendah (Rasio Akrual +${accrualRatio.toFixed(1)}% Aset)`,
      detail: `Laba akuntansi (${fmtRp(m.eat23, true)}) jauh lebih tinggi daripada estimasi kas operasional riil (${fmtRp(proxyOcf, true)}) karena tersedot penambahan modal kerja.`
    });
  }
  if ((proj.auditStatus || '').toLowerCase() === 'unaudited' || (proj.auditStatus || '').toLowerCase() === 'inhouse') {
    integrityScore -= 10;
    forensicFlags.push({
      code: 'AUDIT',
      severity: 'MODERATE',
      title: 'Laporan Keuangan Belum Diaudit KAP Independen (In-House)',
      detail: 'Tingkat keandalan angka neraca dan laba rugi lebih rendah. Disarankan verifikasi silang terhadap mutasi rekening koran 6-12 bulan terakhir dan SPT Tahunan.'
    });
  }
  integrityScore = Math.max(5, Math.min(100, integrityScore));

  // --- D. BASEL CREDIT INSURANCE ACTUARIAL EXPECTED LOSS (PD, LGD, EAD, EL) ---
  // Calibrated PD from Composite Score & Altman Z''
  let basePdPct = 1.0;
  if (m.score >= 90) basePdPct = 0.35;
  else if (m.score >= 80) basePdPct = 0.85;
  else if (m.score >= 70) basePdPct = 1.90;
  else if (m.score >= 60) basePdPct = 3.80;
  else if (m.score >= 50) basePdPct = 7.20;
  else if (m.score >= 35) basePdPct = 14.50;
  else basePdPct = 26.00;

  if (zObj23.z < 2.5) basePdPct = Math.min(42, basePdPct * 1.35);
  else if (zObj23.z > 6.5) basePdPct = Math.max(0.25, basePdPct * 0.78);
  if (proj.associationStatus === 'blacklisted') basePdPct = 45.0;

  const plafond = proj.requestedPlafond || 0;
  const defaultCovPct = (typeof resolveAuthoritativeCoveragePct === 'function')
    ? resolveAuthoritativeCoveragePct(proj, m)
    : (m.recCoveragePct || (m.isLayak ? 70 : (m.isInitialReject ? 55 : 60)));
  const defaultIjpPct = parseIjpMidpoint(m.ijpRate, m.score);

  const sim = aiDealSimState[proj.id] || {
    covPct: defaultCovPct,
    ijpPct: defaultIjpPct,
    collateralHaircut: 35 // % liquidation haircut on Fixed Assets
  };

  const computeActuarial = (covPct, ijpPct, colHaircutPct) => {
    const ead = plafond * (covPct / 100);
    const faVal = (typeof proj.collateralAdditionalVal === 'number' && proj.collateralAdditionalVal > 0)
      ? proj.collateralAdditionalVal
      : (f23.fa || 0);
    const liqVal = (typeof proj.collateralAdditionalLiquidationVal === 'number' && proj.collateralAdditionalLiquidationVal > 0)
      ? proj.collateralAdditionalLiquidationVal
      : faVal * (1 - (colHaircutPct / 100));
    const invRec = (f23.inv || 0) * 0.25; // distressed inventory liquidation 25%
    // Proportional subrogation recovery attributable to Askrindo's exposure
    const totalDebtPool = Math.max(plafond, (f23.stDebt || 0) + plafond);
    const proRataRecovery = totalDebtPool > 0 ? ((liqVal + invRec) * (ead / totalDebtPool)) : 0;
    const recoveryRate = ead > 0 ? Math.min(0.75, Math.max(0.08, proRataRecovery / ead)) : 0.25;
    const lgdPct = (1 - recoveryRate) * 100;
    const elNominal = ead * (basePdPct / 100) * (lgdPct / 100);
    const ijpRevenue = ead * (ijpPct / 100);
    const technicalMargin = ijpRevenue - elNominal;
    const lossRatioPct = ijpRevenue > 0 ? (elNominal / ijpRevenue) * 100 : 999;
    const breakEvenIjpPct = (basePdPct / 100) * (lgdPct / 100) * 100 * 1.35; // 35% opex/capital loading
    return {
      covPct, ijpPct, colHaircutPct,
      pdPct: basePdPct,
      lgdPct,
      recoveryRatePct: recoveryRate * 100,
      ead,
      elNominal,
      ijpRevenue,
      technicalMargin,
      lossRatioPct,
      breakEvenIjpPct,
      isPricingAdequate: ijpPct >= breakEvenIjpPct
    };
  };

  const actuarial = computeActuarial(sim.covPct, sim.ijpPct, sim.collateralHaircut);

  return {
    altman: {
      z22: zObj22.z,
      z23: zObj23.z,
      delta: zDelta,
      x1: zObj23.x1, x2: zObj23.x2, x3: zObj23.x3, x4: zObj23.x4,
      zone: zZone,
      zoneLabel: zZoneLabel,
      color: zColor,
      bg: zBg,
      bondRatingEq
    },
    dupont: {
      npm22: m.npm22, npm23: m.npm23,
      at22, at23,
      em22, em23,
      roe22: m.roe22, roe23: m.roe23,
      driver: dupontDriver
    },
    forensic: {
      integrityScore,
      dsri, gmi, lvgi, isi,
      proxyOcf, accrualRatio,
      flags: forensicFlags
    },
    actuarial,
    computeActuarial
  };
}

// ============================================================================
// 4. COMPLETE REAL DEBTOR DOSSIER BUILDER FOR LIVE GEMINI LLM
// ============================================================================
function buildCompleteDebtorDossier(proj, m, q) {
  const f22 = proj.fin22 || {};
  const f23 = proj.fin23 || {};
  const fiveC = m.fiveC || {};
  const cf = m.cfProj || {};
  const negNews = (proj.googleNewsItems || []).filter(n => n.status === 'negative').map(n => n.title);

  return {
    profil_debitur: {
      nama: proj.companyName,
      domisili: proj.city,
      sektor_usaha: proj.sector,
      tahun_berdiri: proj.estYear,
      usia_usaha_tahun: fiveC.businessAge,
      deskripsi_bisnis: proj.businessDesc,
      metode_pengadaan: proj.procurementMethod,
      bank_mitra: proj.bankName,
      jenis_fasilitas: proj.facilityType,
      plafond_diajukan_rp: proj.requestedPlafond,
      eksposur_valas_usd: proj.usdAmount || 0,
      kurs_rp: proj.fxRate || 0,
      tenor_utama_hari: m.scfTenor,
      tenor_kmk_backup_hari: m.kmkTenor,
      jangka_waktu_pk_bulan: proj.pkMonths,
      suku_bunga_persen: proj.interestRate,
      status_audit_lapkeu: proj.auditStatus,
      kap_auditor: proj.auditorKapName || '-',
      opini_audit: proj.auditorOpinion || '-'
    },
    karakter_legal_screening: {
      slik_ojk: fiveC.slikStatus,
      asosiasi_usaha: `${fiveC.associationName || proj.associationName} (${fiveC.associationStatusText || proj.associationStatus})`,
      no_kta: proj.associationMemberNo || '-',
      sipp_pengadilan: fiveC.sippStatus,
      berita_negatif_media: proj.negativeNews,
      judul_berita_negatif: negNews.slice(0, 5)
    },
    laporan_keuangan_ringkas: {
      tahun_1: m.yr1,
      tahun_2: m.yr2,
      penjualan_y1_y2: [f22.rev || 0, f23.rev || 0],
      pertumbuhan_penjualan_persen: Number(m.revGrowth.toFixed(2)),
      hpp_cogs_y1_y2: [f22.cogs || 0, f23.cogs || 0],
      laba_kotor_y1_y2: [m.gp22, m.gp23],
      gpm_persen_y1_y2: [Number(m.gpm22.toFixed(2)), Number(m.gpm23.toFixed(2))],
      opex_y1_y2: [f22.opex || 0, f23.opex || 0],
      ebit_y1_y2: [m.ebit22, m.ebit23],
      laba_bersih_eat_y1_y2: [m.eat22, m.eat23],
      npm_persen_y1_y2: [Number(m.npm22.toFixed(2)), Number(m.npm23.toFixed(2))],
      kas_bank_y1_y2: [f22.cash || 0, f23.cash || 0],
      piutang_usaha_y1_y2: [f22.ar || 0, f23.ar || 0],
      persediaan_y1_y2: [f22.inv || 0, f23.inv || 0],
      aset_lancar_y1_y2: [m.ca22, m.ca23],
      aset_tetap_y1_y2: [f22.fa || 0, f23.fa || 0],
      total_aset_y1_y2: [m.ta22, m.ta23],
      utang_dagang_y1_y2: [f22.ap || 0, f23.ap || 0],
      utang_bank_pendek_y1_y2: [f22.stDebt || 0, f23.stDebt || 0],
      lonjakan_utang_pendek_persen: Number(m.stDebtGrowth.toFixed(2)),
      utang_panjang_y1_y2: [f22.ltDebt || 0, f23.ltDebt || 0],
      total_liabilitas_y1_y2: [m.tl22, m.tl23],
      modal_disetor_y2: f23.capital || 0,
      saldo_laba_akumulasi_y2: (f23.retEarn || 0) + (f23.re || 0),
      total_ekuitas_y1_y2: [m.eq22, m.eq23],
      erosi_ekuitas_persen: Number(m.reErosionPct23.toFixed(1))
    },
    siklus_kas_dan_likuiditas_dcc_cbrt: {
      klaim_bank_dor_doi_dop_ccc_hari: [proj.claimedDOR, proj.claimedDOI, proj.claimedDOP, m.claimedCCC],
      aktual_audited_dor_doi_dop_ccc_hari: [
        Number(m.dor23_365.toFixed(1)),
        Number(m.doi23_365.toFixed(1)),
        Number(m.dop23_365.toFixed(1)),
        Number(m.ccc23.toFixed(1))
      ],
      siklus_gross_aktual_hari: Number(m.grossCycle23.toFixed(1)),
      selisih_tenor_vs_siklus_hari: Number(m.cashGapAtSCFMaturity_Actual.toFixed(1)),
      kas_terkunci_di_kelebihan_doi_rp: Math.round(m.cashLockedInExcessDOI),
      target_doi_aman_hari: m.targetSafeDOI,
      potensi_kas_bebas_jika_doi_aman_rp: Math.round(m.cashReleasedAtSafeDOI),
      nwc_aktual_rp: m.nwc23,
      kebutuhan_wc_1_siklus_rp: Math.round(m.wcRequiredPerCycle),
      nwc_financing_gap_rp: Math.round(m.nwcFinancingGap),
      daily_gross_cash_burn_rp: Math.round(m.dailyGrossCashBurn),
      pure_cash_runway_hari: Number(m.pureCashRunwayDays.toFixed(1)),
      pure_cash_runway_bulan: Number(m.pureCashRunwayMonths.toFixed(2))
    },
    rasio_dan_proyeksi: {
      current_ratio_y2: m.currentRatio23 !== null ? Number(m.currentRatio23.toFixed(2)) : 'Bebas Utang',
      quick_ratio_y2: m.quickRatio23 !== null ? Number(m.quickRatio23.toFixed(2)) : 'Bebas Utang',
      der_y2: typeof m.der23 === 'number' ? Number(m.der23.toFixed(2)) : 0,
      dar_persen_y2: Number(m.dar23.toFixed(1)),
      roa_persen_y2: Number(m.roa23.toFixed(2)),
      roe_persen_y2: Number(m.roe23.toFixed(2)),
      icr_y2: Number((m.icr23 || 0).toFixed(2)),
      dscr_historis_y2: Number((m.dscr23 || 0).toFixed(2)),
      dscr_proyeksi_12_bulan: Number((cf.annualDSCR || 0).toFixed(2)),
      skor_kesehatan_rasio_rac: m.ratAnalysis ? `${m.ratAnalysis.totalScore}/100 (${m.ratAnalysis.passRacCount} Lulus, ${m.ratAnalysis.failRacCount} Deviasi)` : '-',
      saldo_kas_terendah_12_bulan_rp: Math.round(cf.lowestCash || 0),
      min_required_gpm_persen: Number(m.minRequiredGPM.toFixed(1)),
      plafond_sustainable_baseline_rp: Math.round(m.sustainableLimitBaseline),
      rekomendasi_tranche_rp: Math.round(m.recommendedTrancheSize)
    },
    agunan_dan_scoring_asca: {
      agunan_pokok: `${fiveC.primaryTypeLabel} (${fmtRp(fiveC.invVal || 0, true)}, ${(fiveC.invRatio || 0).toFixed(0)}% plafond, ${fiveC.primaryBinding})`,
      agunan_tambahan: `${fiveC.additionalTypeLabel} (${fmtRp(fiveC.faVal || 0, true)}, ${(fiveC.faRatio || 0).toFixed(0)}% plafond, ${fiveC.additionalBinding})`,
      skor_5c_terpadu: fiveC.totalScore,
      skor_komposit_dcc_swcm: m.score,
      rating_akseptasi: m.riskGrade,
      keputusan_sistem: m.stage1Decision,
      rekomendasi_coverage_persen: m.recCoveragePct,
      indikasi_tarif_ijp: m.ijpRate,
      pilar_terlemah: (m.scoreComponents || []).filter(c => c.lostPts >= c.maxPts * 0.4).map(c => `${c.code} ${c.name} (-${c.lostPts} pts: ${c.actualStr})`)
    },
    lab_forensik_dan_aktuaria: q ? {
      altman_z_score_y1_y2: [Number(q.altman.z22.toFixed(2)), Number(q.altman.z23.toFixed(2))],
      altman_zona: q.altman.zoneLabel,
      ekivalen_rating_obligasi: q.altman.bondRatingEq,
      dupont_driver: q.dupont.driver,
      forensic_integrity_score: q.forensic.integrityScore,
      indikator_forensik: { dsri: Number(q.forensic.dsri.toFixed(2)), gmi: Number(q.forensic.gmi.toFixed(2)), lvgi: Number(q.forensic.lvgi.toFixed(2)), isi: Number(q.forensic.isi.toFixed(2)), accrual_pct: Number(q.forensic.accrualRatio.toFixed(1)) },
      temuan_forensik_kuantitatif: q.forensic.flags.map(f => `[${f.severity}] ${f.title}`),
      aktuaria_pd_persen: Number(q.actuarial.pdPct.toFixed(2)),
      aktuaria_lgd_persen: Number(q.actuarial.lgdPct.toFixed(1)),
      aktuaria_ead_rp: Math.round(q.actuarial.ead),
      aktuaria_expected_loss_rp: Math.round(q.actuarial.elNominal),
      aktuaria_estimasi_ijp_rp: Math.round(q.actuarial.ijpRevenue),
      aktuaria_loss_ratio_persen: Number(q.actuarial.lossRatioPct.toFixed(1)),
      aktuaria_breakeven_ijp_persen: Number(q.actuarial.breakEvenIjpPct.toFixed(2))
    } : null,
    konteks_eksternal_dan_makroekonomi: (() => {
      const y1 = Number(m.yr1 || proj.year1 || 2022);
      const y2 = Number(m.yr2 || proj.year2 || 2023);
      const extLabelMap = {
        covid_lockdown: 'Pandemi COVID-19 / Kebijakan Lockdown & PPKM (pembatasan mobilitas, distribusi, dan operasi)',
        supply_chain: 'Gangguan Rantai Pasok & Logistik Global (keterlambatan kontainer/bahan baku)',
        fx_commodity: 'Fluktuasi Ekstrem Kurs USD/IDR & Lonjakan Harga Komoditas Global',
        capex_expansion: 'Investasi Capex / Ekspansi Awal Usaha (tekanan margin temporer)',
        regulation_policy: 'Perubahan Regulasi / Pembatasan Ekspor-Impor / Kebijakan Pemerintah',
        force_majeure: 'Force Majeure / Bencana Alam / Keterlambatan Pembayaran Proyek'
      };
      const userExtFactors = (Array.isArray(proj.externalFactors) ? proj.externalFactors : []).map(k => extLabelMap[k] || k);
      const autoMacroTimeline = (typeof getAutoMacroContextNotes === 'function') ? getAutoMacroContextNotes(proj) : [];
      const interimStatusMap = {
        none: 'Belum ada input data interim terbaru',
        turnaround_profit: 'PULIH & SUDAH MEMBUKUKAN LABA POSITIF (TURNAROUND TERKONFIRMASI)',
        improving_bep: 'MEMBAIK SIGNIFIKAN / MENDEKATI BREAKEVEN',
        stable_positive: 'STABIL POSITIF & BERTUMBUH',
        still_distressed: 'MASIH MERUGI / BELUM MENUNJUKKAN PEMULIHAN'
      };
      return {
        periode_lapkeu_historis: `${y1}-${y2}`,
        deteksi_makro_otomatis_indonesia: autoMacroTimeline,
        faktor_eksternal_terkonfirmasi_analis: userExtFactors,
        penjelasan_faktor_eksternal_manajemen: proj.externalFactorsNote || '',
        perkembangan_kinerja_interim_terbaru: {
          periode: proj.interimPeriod || '-',
          status_pemulihan: interimStatusMap[proj.interimStatus || 'none'] || interimStatusMap.none,
          omzet_interim_rp: typeof proj.interimRev === 'number' ? proj.interimRev : null,
          laba_bersih_interim_rp: typeof proj.interimEat === 'number' ? proj.interimEat : null,
          catatan_bukti_pemulihan: proj.interimNotes || ''
        }
      };
    })(),
    pedoman_realisme_komersial_underwriting: {
      plafond_diajukan_rp: proj.requestedPlafond || 0,
      batas_wajar_cash_collateral_atau_sinking_fund_rp: Math.round((proj.requestedPlafond || 0) * 0.20),
      rentang_coverage_opsi_persetujuan_bersyarat: '35% - 75% (DILARANG 0% pada Opsi Persetujuan Bersyarat)',
      larangan_syarat_tidak_realistis: 'DILARANG meminta setoran modal tunai (fresh cash equity injection) yang besar atau mendekati/melebihi plafond kredit yang sedang diajukan debitur.'
    },
    catatan_underwriter: proj.customNotes || ''
  };
}

// ============================================================================
// 5. LIVE GOOGLE GEMINI API CLIENT (MULTI-MODEL RESILIENT CASCADE)
// ============================================================================
async function callGeminiAI(contents, options = {}) {
  const apiKey = typeof getActiveGeminiApiKey === 'function' ? getActiveGeminiApiKey() : '';
  if (!apiKey) {
    throw new Error('Gemini API Key belum dikonfigurasi. Silakan masukkan API Key pada menu Pengaturan Akun.');
  }

  const expectJson = !!options.expectJson;
  const temperature = typeof options.temperature === 'number' ? options.temperature : (expectJson ? 0.25 : 0.45);
  const timeoutMs = options.timeoutMs || 28000;
  const systemInstruction = options.systemInstruction || null;

  let lastError = null;
  const tStartAll = performance.now();

  for (const modelName of ASCA_AI_MODELS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      if (typeof options.onModelAttempt === 'function') {
        options.onModelAttempt(modelName);
      }
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const bodyObj = {
        contents,
        generationConfig: {
          temperature,
          maxOutputTokens: options.maxOutputTokens || 4096
        }
      };
      if (expectJson) {
        bodyObj.generationConfig.response_mime_type = 'application/json';
      }
      if (systemInstruction) {
        bodyObj.systemInstruction = { parts: [{ text: systemInstruction }] };
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyObj),
        signal: controller.signal
      });
      clearTimeout(timer);

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`HTTP ${response.status} (${modelName}): ${errText.slice(0, 220)}`);
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
      if (!text.trim()) {
        throw new Error(`Respon kosong dari ${modelName}`);
      }

      const elapsedMs = Math.round(performance.now() - tStartAll);
      return { text, modelUsed: modelName, latencyMs: elapsedMs };
    } catch (err) {
      clearTimeout(timer);
      lastError = err;
      console.warn(`[ASCA AI] Model ${modelName} gagal, mencoba fallback...`, err.message || err);
    }
  }

  let msg = lastError?.message || 'Gagal terhubung ke layanan Google Gemini AI.';
  if (msg.includes('API_KEY_INVALID') || msg.includes('401') || msg.includes('403')) {
    msg = 'Gemini API Key tidak valid atau dibatasi. Silakan cek / masukkan Gemini API Key Anda di menu Pengaturan Akun.';
  } else if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    msg = 'Kuota permintaan Gemini API sedang penuh sementara. Tunggu beberapa detik atau gunakan API Key pribadi di Pengaturan Akun.';
  }
  throw new Error(msg);
}

// ============================================================================
// 6. REAL AI DEEP UNDERWRITING SYNTHESIS ENGINE
// ============================================================================
async function runRealAIUnderwritingAnalysis(forceRefresh = false) {
  const proj = getActiveProject();
  if (!proj) {
    showToast('Pilih atau buat proyek analisa terlebih dahulu.');
    return;
  }
  const m = computeDCCSWCM(proj);
  if (!m || !m.hasFinancials) {
    showToast('Lengkapi data Laporan Keuangan pada tab Input Data sebelum menjalankan Analisa AI.');
    switchTab('tab-input');
    return;
  }

  const fp = computeProjectDataFingerprint(proj);
  // STRICT CONSISTENCY LOCK: Jangan ubah hasil analisa AI apabila tidak ada penambahan/perubahan data input
  if (isAIAnalysisFresh(proj.aiAnalysis, fp)) {
    showToast('Tidak ada perubahan data input — Hasil Analisa AI tetap terkunci & konsisten.');
    renderBanner(proj, m);
    renderDashboardTab(proj, m);
    renderDashboardAIEnhancements(proj, m);
    renderGradeRiskTab(proj, m);
    renderAIIntelligenceTab(proj, m);
    renderCaseStudyQATab(proj, m);
    renderPrintableReport(proj, m);
    renderProjectList();
    return;
  }

  if (aiAnalysisInFlight) {
    showToast('Analisa AI sedang berjalan, mohon tunggu beberapa detik...');
    return;
  }

  aiAnalysisInFlight = true;
  const q = computeForensicQuantSuite(proj, m);
  renderAIIntelligenceTab(proj, m, { loading: true, step: 'Menyusun dossier keuangan, forensik Altman Z\'\', Beneish, & aktuaria...' });
  renderDashboardAIEnhancements(proj, m);

  try {
    const dossier = buildCompleteDebtorDossier(proj, m, q);
    const systemPrompt = `Anda adalah Chief Credit Officer & Senior Principal Underwriter Asuransi Kredit Komersial di PT Asuransi Kredit Indonesia (Persero) / PT Askrindo, dengan pengalaman 20+ tahun di pembiayaan korporasi Indonesia, analisis laporan keuangan forensik, siklus ekonomi makro (Through-the-Cycle Underwriting), trade financing (DCC-SWCM), dan aktuaria penjaminan kredit.

PRINSIP MUTLAK ANALISA (WAJIB DIPATUHI 100%):
1. 100% BERBASIS DATA INPUT RIIL dalam JSON dossier. DILARANG KERAS mengarang angka atau memakai contoh perusahaan/komoditas yang tidak ada di dossier.
2. WAJIB PAHAM KONTEKS EKSTERNAL, MAKROEKONOMI & THROUGH-THE-CYCLE:
   - Selalu perhatikan tahun laporan keuangan (${m.yr1}-${m.yr2}) serta data pada "konteks_eksternal_dan_makroekonomi".
   - Periode 2020-2022 di Indonesia terdampak Pandemi COVID-19 & kebijakan PSBB/PPKM (lockdown) yang membatasi operasional/distribusi; periode 2022-2023 terdampak efek ekor pasca-lockdown, gangguan rantai pasok global, kenaikan suku bunga, dan fluktuasi kurs/komoditas.
   - WAJIB bedakan antara KERUGIAN AKIBAT GANGGUAN EKSTERNAL TEMPORER (event-driven/cyclical shock seperti COVID-19/lockdown) vs KERUSAKAN STRUKTURAL KRONIS.
   - Jika dossier mencatat faktor eksternal (seperti COVID-19/Lockdown) DAN/ATAU perkembangan kinerja interim terbaru yang sudah pulih / membukukan laba positif (mis. FY 2024/YTD turnaround), JANGAN menghukum debitur seolah kerugian masa lockdown adalah kebangkrutan permanen! Evaluasi secara objektif potensi turnaround pasca-gangguan dan arahkan ke skema "PERSETUJUAN BERSYARAT KETAT" berbasis bukti kinerja terbaru (Lapkeu Interim/Audited terbaru, Rekening Koran 6 bulan, Faktur Pajak PPN) dan kontrol arus kas ketat.
   - Jika tahun laporan keuangan historis (<= 2023) minus dan belum ada data interim yang diinput analis, tetap wajib sebutkan faktor konteks makro/pasca-COVID periode tersebut dan tekankan bahwa validasi Lapkeu Interim terbaru (2024/YTD) sangat krusial sebelum mengambil keputusan final.
3. WAJIB REALISTIS SECARA KOMERSIAL (ANTI-SYARAT MUSTAHIL):
   - Debitur sedang mengajukan KREDIT sebesar ${fmtRp(proj.requestedPlafond, true)}. DILARANG KERAS menyuruh debitur menyetor tambahan modal tunai (fresh cash equity injection) yang besar atau tidak realistis (seperti meminta setor puluhan miliar tunai padahal debitur sedang mengajukan kredit kerja — bila memiliki kas sebesar itu debitur tidak memerlukan kredit!).
   - Gunakan instrumen mitigasi perbankan & asuransi kredit yang NYATA dan DAPAT DIEKSEKUSI: (a) Pencairan bertahap (Phased Tranching, mis. Tranche 1 sebesar 30%-40% berbasis PO/Invoice valid), (b) Self-liquidating Escrow Account / Standing Instruction arus bayar buyer, (c) Subordinasi utang pemegang saham eksisting (Shareholder Loan Subordination) & Dividend/Capex Lock (larangan tarik dana pemilik), (d) Optimalisasi pengikatan agunan eksisting (HT Peringkat I / Fidusia / Cessie Piutang), (e) Sinking Fund / Cash Collateral proporsional maksimal 10%-20% dari porsi penjaminan (dapat dibentuk bertahap dari termin penjualan), (f) Verifikasi kinerja interim terbaru & rekening koran 6 bulan terakhir, serta (g) PG/CG Notariil.
4. ATURAN MUTLAK OPSI PERSETUJUAN BERSYARAT & KONSISTENSI NUMERIK TUNGGAL (DILARANG COVERAGE 0% ATAU ANGKA BERBEDA!):
   - Bagian "conditional_coverage_pct" dan "conditional_approval_covenants" adalah SKEMA JIKA KOMITE PEMUTUS MEMUTUSKAN MENYETUJUI SECARA BERSYARAT.
   - Oleh karena itu, "conditional_coverage_pct" WAJIB bernilai antara 35 hingga 75 (DILARANG KERAS 0% — coverage 0% artinya sama saja menolak, bukan persetujuan bersyarat!). Contoh: 45%-55% untuk risiko tinggi/turnaround (sehingga Bank Mitra ikut menanggung 45%-55% risiko), 55%-65% untuk risiko menengah, 70%-75% untuk debitur layak.
   - KONSISTENSI NUMERIK TUNGGAL (CRITICAL): Apabila "ai_verdict" Anda adalah "LAYAK DIJAMIN" atau "PERSETUJUAN BERSYARAT KETAT", maka "recommended_coverage_pct" dan "conditional_coverage_pct" WAJIB SAMA PERSIS (misalnya keduanya 50, atau keduanya 65), dan seluruh bagian narasi ("executive_summary", "recommended_plafond_strategy", "conditional_approval_covenants", "memo_narrative_formal") HARUS menyambung logis dan menyebut angka coverage % YANG SAMA PERSIS dari atas hingga bawah agar tidak ada kontradiksi antar bagian laporan.
   - Di dalam "conditional_approval_covenants", DILARANG menulis "TOLAK PENGAJUAN AWAL" atau "Coverage 0%". Seluruh 5-7 item WAJIB berupa syarat komersial yang konkret, proporsional, dan bisa dieksekusi oleh Bank Mitra & Debitur.
5. ELABORASI LINTAS-PILAR TERPADU: Hubungkan secara eksplisit skor DCC-SWCM, Analisa 5C, Lab Forensik (Altman Z'' & Beneish/Integritas), Aktuaria Expected Loss vs IJP, dan Konteks Eksternal/Interim sehingga membentuk satu kesimpulan underwriting yang solid dan dapat dipertanggungjawabkan ke Direksi/Komite Kredit. Gunakan Bahasa Indonesia profesional perbankan & asuransi kredit korporasi.`;

    const userPrompt = `Lakukan Deep Cognitive Credit Underwriting Analysis terhadap data riil debitur berikut:

${JSON.stringify(dossier, null, 2)}

Kembalikan HANYA objek JSON valid (tanpa markdown codefence) dengan struktur PERSIS berikut:
{
  "executive_headline": "1 kalimat tajam dan memukau yang merangkum inti risiko/kelayakan debitur ini beserta 1-2 angka kunci",
  "executive_summary": "3-4 kalimat narasi eksekutif mendalam berbasis angka riil debitur, tren 2 tahun, ketahanan kas, dan implikasi penjaminan Askrindo",
  "ai_verdict": "LAYAK DIJAMIN" atau "PERSETUJUAN BERSYARAT KETAT" atau "TOLAK / RESTRUKTURISASI TOTAL",
  "ai_risk_posture": "LOW" atau "MODERATE" atau "ELEVATED" atau "CRITICAL",
  "ai_confidence_pct": angka 75-99,
  "key_thesis_bullets": [
    "Poin tesis 1 (wajib sebut angka riil)",
    "Poin tesis 2 (wajib sebut angka riil)",
    "Poin tesis 3 (wajib sebut angka riil)",
    "Poin tesis 4 (wajib sebut angka riil)"
  ],
  "forensic_findings": [
    {
      "severity": "CRITICAL" atau "HIGH" atau "MODERATE" atau "POSITIVE",
      "category": "Profitabilitas" atau "Likuiditas & Kas" atau "Siklus Modal Kerja" atau "Forensik Akuntansi" atau "Solvabilitas & Aktuaria" atau "Legal & Karakter",
      "title": "Judul temuan tajam spesifik kasus ini",
      "analysis": "Bedah analitis tajam mengutip angka riil dari dossier",
      "impact": "Dampak langsung terhadap risiko klaim PT Askrindo"
    }
  ],
  "sector_intelligence": {
    "sector_outlook": "Analisis dinamika sektor usaha aktual debitur di Indonesia dan kecocokannya dengan struktur margin/siklus debitur",
    "competitive_position": "Evaluasi daya saing & posisi tawar debitur terhadap supplier (DOP) dan buyer (DOR)",
    "macro_sensitivities": ["Sensitivitas 1 spesifik sektor", "Sensitivitas 2 spesifik sektor", "Sensitivitas 3 spesifik sektor"]
  },
  "swot": {
    "strengths": ["Kekuatan riil 1", "Kekuatan riil 2", "Kekuatan riil 3"],
    "weaknesses": ["Kelemahan riil 1", "Kelemahan riil 2", "Kelemahan riil 3"],
    "opportunities": ["Peluang riil 1", "Peluang riil 2"],
    "threats": ["Ancaman riil 1", "Ancaman riil 2", "Ancaman riil 3"]
  },
  "external_context_assessment": {
    "distress_classification": "GANGGUAN EKSTERNAL TEMPORER (EVENT-DRIVEN / CYCLICAL)" atau "KOMBINASI FAKTOR EKSTERNAL & STRUKTURAL" atau "RISIKO STRUKTURAL INTERNAL" atau "FUNDAMENTAL SEHAT / NORMAL",
    "macro_period_analysis": "Bedah konteks makroekonomi, pandemi COVID-19/PPKM, kurs/komoditas, atau dinamika kebijakan pada tahun laporan keuangan (${m.yr1}-${m.yr2}) serta dampaknya terhadap angka historis debitur",
    "post_audit_turnaround_view": "Evaluasi tajam atas data pemulihan/interim terbaru (mis. laba 2024 positif bila diinput analis, atau kebutuhan verifikasi Lapkeu Interim terbaru bila lapkeu masih tahun lama <= 2023)",
    "normalized_repayment_capacity": "Penilaian objektif kemampuan bayar debitur pada kondisi operasional normal pasca gangguan eksternal (Through-the-Cycle)"
  },
  "deal_structuring": {
    "recommended_coverage_pct": angka persen tunggal yang KONSISTEN (35-75; WAJIB SAMA dengan conditional_coverage_pct bila verdict LAYAK DIJAMIN atau PERSETUJUAN BERSYARAT KETAT),
    "conditional_coverage_pct": WAJIB angka bulat SAMA PERSIS antara 35 hingga 75 (DILARANG 0 dan DILARANG beda dengan recommended_coverage_pct bila disetujui bersyarat!),
    "recommended_plafond_strategy": "Strategi plafond realistis, pencairan bertahap (phased tranching), dan pembagian risiko (risk sharing) dengan bank mitra — DILARANG meminta setor modal tunai mustahil",
    "pricing_commentary": "Evaluasi kecukupan indikasi tarif IJP terhadap Expected Loss (EL) & saran skema pricing / sinking fund proporsional (maks 10%-20% porsi penjaminan)",
    "conditions_precedent": ["Syarat realistis pra-polis 1 (mis. verifikasi Lapkeu Interim/Rekening Koran 6 bln)", "Syarat realistis 2 (mis. pengikatan agunan HT/Fidusia)", "Syarat realistis 3 (mis. Escrow & Dividend Lock)", "Syarat realistis 4"],
    "conditional_approval_covenants": [
      {
        "title": "Porsi Risk-Sharing Coverage & Pencairan Bertahap (Tranching)",
        "badge": "Coverage 45%-60% | Tranching",
        "detail": "Penjelasan skema porsi coverage realistis (bukan 0%), risk-sharing Bank Mitra, dan tahapan drawdown berbasis PO/Invoice"
      },
      {
        "title": "Verifikasi Kinerja Interim & Pengendalian Arus Kas (Escrow)",
        "badge": "Escrow 100% | Rekening Koran",
        "detail": "Penjelasan bukti pemulihan/YTD, Standing Instruction escrow, dan mekanisme self-liquidating repayment"
      }
    ],
    "required_documents": [
      { "title": "Nama dokumen wajib diminta sebelum akseptasi (wajib mencakup Lapkeu Interim/Terbaru & Rekening Koran 6 bulan bila lapkeu historis lama/terdampak COVID)", "detail": "Alasan spesifik mengacu angka debitur" }
    ],
    "financial_covenants": [
      { "metric": "Nama Rasio/Metrik", "threshold": "Target numerik realistis", "rationale": "Alasan spesifik dari angka debitur" }
    ],
    "monitoring_protocol": ["Protokol monitoring 1", "Protokol monitoring 2", "Protokol monitoring 3"]
  },
  "committee_due_diligence_questions": [
    {
      "target": "Debitur" atau "Bank Mitra" atau "Site Visit OTS",
      "question": "Pertanyaan investigatif tajam yang merujuk langsung anomali angka debitur",
      "red_flag_if": "Indikator bahaya jika jawaban tidak kredibel"
    }
  ],
  "action_roadmap": [
    { "phase": "Hari 1-30 (Pra-Akseptasi)", "action": "Langkah konkret", "target_kpi": "Indikator terukur" },
    { "phase": "Hari 31-60 (Strukturisasi)", "action": "Langkah konkret", "target_kpi": "Indikator terukur" },
    { "phase": "Hari 61-90 (Monitoring)", "action": "Langkah konkret", "target_kpi": "Indikator terukur" }
  ],
  "memo_narrative_formal": "2 paragraf formal Bahasa Indonesia baku (dipisah baris baru) untuk dimasukkan langsung ke Nota Analisa Underwriting Komite PT Askrindo, merangkum kelayakan, temuan forensik kunci, kecukupan premi terhadap Expected Loss, dan rekomendasi struktur penjaminan."
}

Pastikan forensic_findings berisi 4-6 item, conditional_approval_covenants berisi 5-7 syarat persetujuan bersyarat yang 100% spesifik kasus ini (jangan mencantumkan Marine Cargo bila debitur bukan impor laut; jangan mencantumkan KMK Backup bila tenor KMK Backup = 0), required_documents berisi 4-5 item, financial_covenants berisi 4-5 item, dan committee_due_diligence_questions berisi 5 item yang sangat tajam dan 100% relevan dengan data debitur ini.`;

    const res = await callGeminiAI(
      [{ role: 'user', parts: [{ text: userPrompt }] }],
      {
        expectJson: true,
        temperature: 0.25,
        maxOutputTokens: 6144,
        systemInstruction: systemPrompt,
        onModelAttempt: () => {
          renderAIIntelligenceTab(proj, m, {
            loading: true,
            step: `Menghubungi ASCA Neural Credit Engine untuk membedah data ${proj.companyName}...`
          });
        }
      }
    );

    let parsed = null;
    try {
      parsed = JSON.parse(res.text);
    } catch (e1) {
      const cleaned = res.text.replace(/```json/gi, '').replace(/```/g, '').trim();
      const firstBrace = cleaned.indexOf('{');
      const lastBrace = cleaned.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
      } else {
        throw new Error('Format JSON respon AI tidak valid.');
      }
    }

    if (parsed && parsed.deal_structuring) {
      const ds = parsed.deal_structuring;
      const vUpper = String(parsed.ai_verdict || '').toUpperCase();
      const recN = Number(ds.recommended_coverage_pct);
      const condN = Number(ds.conditional_coverage_pct);
      const validCond = (!isNaN(condN) && condN >= 30 && condN <= 85) ? Math.round(condN) : ((!isNaN(recN) && recN >= 30 && recN <= 85) ? Math.round(recN) : (m.isLayak ? 70 : (m.isInitialReject ? 50 : 60)));
      ds.conditional_coverage_pct = validCond;
      if (!vUpper.includes('TOLAK') && !vUpper.includes('REJECT')) {
        ds.recommended_coverage_pct = validCond;
      } else if (isNaN(recN) || recN < 0) {
        ds.recommended_coverage_pct = 0;
      }
    }

    proj.aiAnalysis = {
      schemaVersion: ASCA_AI_SCHEMA_VERSION,
      fingerprint: fp,
      generatedAt: new Date().toISOString(),
      modelUsed: res.modelUsed,
      latencyMs: res.latencyMs,
      data: parsed
    };

    if (aiDealSimState[proj.id] && !aiDealSimState[proj.id].userModified) {
      delete aiDealSimState[proj.id];
    }

    saveProjectsToStorage(true);
    aiAnalysisInFlight = false;

    renderBanner(proj, m);
    renderDashboardTab(proj, m);
    renderDashboardAIEnhancements(proj, m);
    renderGradeRiskTab(proj, m);
    renderAIIntelligenceTab(proj, m);
    renderCaseStudyQATab(proj, m);
    renderPrintableReport(proj, m);
    renderProjectList();
    if (typeof renderWelcomeHub === 'function') renderWelcomeHub();
    if (typeof enhanceGlossaryTerms === 'function') setTimeout(enhanceGlossaryTerms, 80);
    showToast(`Analisa ASCA Cognitive AI selesai (${(res.latencyMs / 1000).toFixed(1)} dtk)!`);
  } catch (err) {
    console.error('[ASCA AI] Error:', err);
    aiAnalysisInFlight = false;
    renderAIIntelligenceTab(proj, m, { error: err.message || 'Gagal memproses analisa AI.' });
    renderDashboardAIEnhancements(proj, m);
    showToast('Gagal menjalankan Analisa AI: ' + (err.message || 'Koneksi terganggu'));
  }
}

// ============================================================================
// 7. SELF-CONTAINED SVG VISUALIZATION GENERATORS (ULTRA CRISP, ZERO CDN)
// ============================================================================
function buildPillarRadarSVG(m) {
  const pillars = m.scorePillars || [];
  if (pillars.length < 3) return '';
  const n = pillars.length;
  const cx = 175, cy = 128, maxR = 76;
  const shortLabels = ['Rasio Keu', '5C Qual', 'Dynamic CC', 'Stress SWCM', 'NWC & CBRT', 'Solvabilitas', 'Cash Flow'];

  const polar = (i, ratio) => {
    const angle = (Math.PI * 2 * i / n) - (Math.PI / 2);
    return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
  };

  let gridHtml = '';
  [0.25, 0.5, 0.75, 1.0].forEach((lvl) => {
    const pts = [];
    for (let i = 0; i < n; i++) pts.push(polar(i, lvl).map(v => v.toFixed(1)).join(','));
    gridHtml += `<polygon points="${pts.join(' ')}" fill="${lvl === 1 ? '#f8fafc' : 'none'}" stroke="#cbd5e1" stroke-width="${lvl === 1 ? '1.2' : '0.8'}" stroke-dasharray="${lvl === 1 ? '' : '2,2'}"/>`;
  });

  let axesHtml = '';
  let dataPts = [];
  let dotsHtml = '';
  let labelsHtml = '';

  pillars.forEach((p, i) => {
    const ratio = p.maxPts > 0 ? Math.max(0.06, Math.min(1, p.earnedPts / p.maxPts)) : 0.06;
    const pct = p.maxPts > 0 ? Math.round((p.earnedPts / p.maxPts) * 100) : 0;
    const [ax, ay] = polar(i, 1.0);
    axesHtml += `<line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    const [dx, dy] = polar(i, ratio);
    dataPts.push(`${dx.toFixed(1)},${dy.toFixed(1)}`);
    const dotColor = pct >= 70 ? '#10b981' : (pct >= 45 ? '#f59e0b' : '#ef4444');
    dotsHtml += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4" fill="${dotColor}" stroke="#ffffff" stroke-width="1.5"><title>${p.name}: ${fmtNum(p.earnedPts, 1)} / ${p.maxPts} (${pct}%)</title></circle>`;

    const [lx, ly] = polar(i, 1.24);
    const anchor = Math.abs(lx - cx) < 12 ? 'middle' : (lx > cx ? 'start' : 'end');
    const lbl = shortLabels[i] || `P${i + 1}`;
    labelsHtml += `<text x="${lx.toFixed(1)}" y="${(ly + 2).toFixed(1)}" text-anchor="${anchor}" font-size="9.5" font-weight="700" fill="#1e293b">${lbl}</text>`;
    labelsHtml += `<text x="${lx.toFixed(1)}" y="${(ly + 12.5).toFixed(1)}" text-anchor="${anchor}" font-size="8.5" font-weight="800" fill="${dotColor}">${pct}%</text>`;
  });

  return `
    <svg viewBox="0 0 350 254" style="width:100%; max-width:340px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Radar 7 Pilar DCC-SWCM">
      <defs>
        <linearGradient id="ascaRadarFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0284c7" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#6366f1" stop-opacity="0.22"/>
        </linearGradient>
      </defs>
      ${gridHtml}
      ${axesHtml}
      <polygon points="${dataPts.join(' ')}" fill="url(#ascaRadarFill)" stroke="#0284c7" stroke-width="2.2" stroke-linejoin="round"/>
      ${dotsHtml}
      ${labelsHtml}
    </svg>
  `;
}

function buildProfitWaterfallSVG(proj, m) {
  const f23 = proj.fin23 || {};
  const rev = f23.rev || 0;
  const cogs = f23.cogs || 0;
  const gp = m.gp23 || 0;
  const opex = f23.opex || 0;
  const eat = m.eat23 || 0;

  const items = [
    { label: 'Sales', val: rev, color: '#0284c7' },
    { label: 'HPP', val: -cogs, color: '#f97316' },
    { label: 'Laba Kotor', val: gp, color: gp >= 0 ? '#10b981' : '#dc2626' },
    { label: 'OPEX', val: -opex, color: '#f59e0b' },
    { label: 'Laba Bersih', val: eat, color: eat >= 0 ? '#059669' : '#b91c1c' }
  ];

  const maxAbs = Math.max(1, ...items.map(it => Math.abs(it.val)));
  const zeroY = 120;
  const maxBarH = 82;
  const barW = 44;
  const gap = 16;
  const startX = 16;

  const barsHtml = items.map((it, idx) => {
    const x = startX + idx * (barW + gap);
    const h = Math.max(5, (Math.abs(it.val) / maxAbs) * maxBarH);
    const y = it.val >= 0 ? zeroY - h : zeroY;
    const valY = it.val >= 0 ? y - 6 : y + h + 13;
    const compact = fmtRp(it.val, true).replace('Rp ', '');
    return `
      <rect x="${x}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="4" fill="${it.color}" opacity="0.92">
        <title>${it.label}: ${fmtRp(it.val)}</title>
      </rect>
      <text x="${x + barW / 2}" y="${valY.toFixed(1)}" text-anchor="middle" font-size="8.2" font-weight="800" fill="${it.color}">${compact}</text>
      <text x="${x + barW / 2}" y="244" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">${it.label}</text>
    `;
  }).join('');

  return `
    <svg viewBox="0 0 316 254" style="width:100%; max-width:330px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Profitability Bridge">
      <line x1="8" y1="${zeroY}" x2="308" y2="${zeroY}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
      ${barsHtml}
    </svg>
  `;
}

function buildRiskGaugeSVG(score, gradeMeta, zScore) {
  const s = Math.max(0, Math.min(100, score || 0));
  const cx = 110, cy = 100, r = 76;
  const arcLen = Math.PI * r; // semi-circle circumference
  const dashOffset = arcLen * (1 - s / 100);
  const color = gradeMeta?.color || '#0284c7';

  return `
    <svg viewBox="0 0 220 128" style="width:100%; max-width:220px; height:auto; display:block; margin:0 auto;">
      <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#e2e8f0" stroke-width="14" stroke-linecap="round"/>
      <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round"
            stroke-dasharray="${arcLen.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"/>
      <text x="${cx}" y="${cy - 18}" text-anchor="middle" font-size="26" font-weight="900" fill="${color}">${s}</text>
      <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">SKOR DCC-SWCM (${gradeMeta?.grade || '-'})</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="9" font-weight="700" fill="#64748b">Altman Z&apos;&apos;: ${typeof zScore === 'number' ? zScore.toFixed(2) : '-'}</text>
    </svg>
  `;
}

// ============================================================================
// 8. TAB BARU: AI INTELLIGENCE COMMAND CENTER (renderAIIntelligenceTab)
// ============================================================================
function updateAIDealSimulator(field, value) {
  const proj = getActiveProject();
  if (!proj) return;
  const m = computeDCCSWCM(proj);
  if (!m || !m.hasFinancials) return;
  const q = computeForensicQuantSuite(proj, m);
  const cur = aiDealSimState[proj.id] || {
    covPct: q.actuarial.covPct,
    ijpPct: q.actuarial.ijpPct,
    collateralHaircut: q.actuarial.colHaircutPct
  };
  cur[field] = parseFloat(value);
  cur.userModified = true;
  aiDealSimState[proj.id] = cur;
  renderAIIntelligenceTab(proj, m);
}

function renderAIIntelligenceTab(proj, m, uiState = {}) {
  const container = document.getElementById('aiIntelligenceMenuContainer');
  if (!container) return;

  if (!m || !m.hasFinancials) {
    container.innerHTML = getFinEmptyStateHTML(
      'AI Cognitive Underwriting Menunggu Data Keuangan',
      'Lengkapi Neraca & Laba Rugi pada tab Input Data (atau gunakan Ekstraksi AI OCR PDF/Foto) untuk mengaktifkan Lab Forensik Kuantitatif (Altman Z\'\', Beneish, DuPont, Aktuaria EL) serta Analisa AI Gemini Mendalam.'
    );
    return;
  }

  const q = computeForensicQuantSuite(proj, m);
  const fp = computeProjectDataFingerprint(proj);
  const cached = proj.aiAnalysis && proj.aiAnalysis.data ? proj.aiAnalysis : null;
  const isFresh = isAIAnalysisFresh(cached, fp);
  const ai = cached ? cached.data : null;

  const postureMap = {
    LOW: { bg: '#dcfce7', color: '#15803d', border: '#86efac', label: 'LOW RISK' },
    MODERATE: { bg: '#e0f2fe', color: '#0369a1', border: '#7dd3fc', label: 'MODERATE RISK' },
    ELEVATED: { bg: '#fef3c7', color: '#b45309', border: '#fcd34d', label: 'ELEVATED RISK' },
    CRITICAL: { bg: '#fee2e2', color: '#b91c1c', border: '#fca5a5', label: 'CRITICAL RISK' }
  };

  // --- SECTION A: QUANTITATIVE FORENSIC & ACTUARIAL LAB (INSTANT, 100% REAL DATA) ---
  const act = q.actuarial;
  const lrColor = act.lossRatioPct <= 55 ? '#15803d' : (act.lossRatioPct <= 85 ? '#d97706' : '#dc2626');
  const forensicColor = q.forensic.integrityScore >= 80 ? '#15803d' : (q.forensic.integrityScore >= 55 ? '#d97706' : '#dc2626');

  const quantLabHTML = `
    <div class="ai-quant-grid">
      <!-- 1. ALTMAN Z''-SCORE -->
      <div class="ai-metric-card" style="border-top:3.5px solid ${q.altman.color};">
        <div class="ai-metric-head">
          <span class="ai-metric-title">Altman Z&apos;&apos;-Score (Emerging Market)</span>
          <span class="ai-pill" style="background:${q.altman.bg}; color:${q.altman.color}; border-color:${q.altman.color}40;">Bond Eq: ${q.altman.bondRatingEq}</span>
        </div>
        <div style="display:flex; align-items:baseline; gap:8px; margin:4px 0;">
          <span style="font-size:1.65rem; font-weight:900; color:${q.altman.color}; letter-spacing:-0.5px;">${q.altman.z23.toFixed(2)}</span>
          <span style="font-size:0.7rem; font-weight:700; color:${q.altman.delta >= 0 ? '#16a34a' : '#dc2626'};">
            (${q.altman.delta >= 0 ? '+' : ''}${q.altman.delta.toFixed(2)} vs ${m.yr1}: ${q.altman.z22.toFixed(2)})
          </span>
        </div>
        <div style="font-size:0.7rem; font-weight:700; color:${q.altman.color}; margin-bottom:6px;">${q.altman.zoneLabel}</div>
        <div class="ai-mini-kv">
          <span>X1 (NWC/TA): <strong>${(q.altman.x1 * 100).toFixed(1)}%</strong></span>
          <span>X2 (RE/TA): <strong>${(q.altman.x2 * 100).toFixed(1)}%</strong></span>
          <span>X3 (EBIT/TA): <strong>${(q.altman.x3 * 100).toFixed(1)}%</strong></span>
          <span>X4 (Eq/TL): <strong>${q.altman.x4.toFixed(2)}x</strong></span>
        </div>
      </div>

      <!-- 2. BENEISH FORENSIC INTEGRITY -->
      <div class="ai-metric-card" style="border-top:3.5px solid ${forensicColor};">
        <div class="ai-metric-head">
          <span class="ai-metric-title">Forensic Accounting &amp; Window-Dressing</span>
          <span class="ai-pill" style="background:${forensicColor}15; color:${forensicColor}; border-color:${forensicColor}40;">${q.forensic.flags.length} Anomali</span>
        </div>
        <div style="display:flex; align-items:baseline; gap:8px; margin:4px 0;">
          <span style="font-size:1.65rem; font-weight:900; color:${forensicColor};">${q.forensic.integrityScore}<small style="font-size:0.75rem; font-weight:700;">/100</small></span>
          <span style="font-size:0.7rem; color:#64748b; font-weight:600;">Indeks Integritas Data</span>
        </div>
        <div class="ai-mini-kv" style="margin-bottom:6px;">
          <span>DSRI: <strong style="color:${q.forensic.dsri > 1.25 ? '#dc2626' : '#0f172a'};">${q.forensic.dsri.toFixed(2)}x</strong></span>
          <span>GMI: <strong style="color:${q.forensic.gmi > 1.15 ? '#dc2626' : '#0f172a'};">${q.forensic.gmi.toFixed(2)}x</strong></span>
          <span>LVGI: <strong style="color:${q.forensic.lvgi > 1.15 ? '#dc2626' : '#0f172a'};">${q.forensic.lvgi.toFixed(2)}x</strong></span>
          <span>Accrual: <strong>${q.forensic.accrualRatio.toFixed(1)}%</strong></span>
        </div>
        <div style="font-size:0.65rem; color:#475569; line-height:1.35;">
          ${q.forensic.flags.length === 0
            ? '<span style="color:#15803d; font-weight:700;">Tidak terdeteksi anomali forensik material pada laporan keuangan.</span>'
            : q.forensic.flags.slice(0, 2).map(fl => `<div>&bull; <strong style="color:${fl.severity === 'CRITICAL' ? '#dc2626' : '#b45309'};">[${fl.code}]</strong> ${fl.title}</div>`).join('')}
        </div>
      </div>

      <!-- 3. DUPONT 3-FACTOR ROE -->
      <div class="ai-metric-card" style="border-top:3.5px solid #6366f1;">
        <div class="ai-metric-head">
          <span class="ai-metric-title">Dekomposisi DuPont ROE (${m.yr2})</span>
          <span class="ai-pill" style="background:#eef2ff; color:#4338ca; border-color:#c7d2fe;">3-Factor</span>
        </div>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:4px; margin:8px 0; background:#f8fafc; padding:6px 8px; border-radius:6px; border:1px solid #e2e8f0; text-align:center;">
          <div>
            <div style="font-size:0.6rem; color:#64748b; font-weight:700;">NPM</div>
            <div style="font-size:0.86rem; font-weight:900; color:${q.dupont.npm23 >= 0 ? '#0f172a' : '#dc2626'};">${q.dupont.npm23.toFixed(1)}%</div>
          </div>
          <span style="color:#94a3b8; font-weight:800;">&times;</span>
          <div>
            <div style="font-size:0.6rem; color:#64748b; font-weight:700;">Asset Turn</div>
            <div style="font-size:0.86rem; font-weight:900; color:#0284c7;">${q.dupont.at23.toFixed(2)}x</div>
          </div>
          <span style="color:#94a3b8; font-weight:800;">&times;</span>
          <div>
            <div style="font-size:0.6rem; color:#64748b; font-weight:700;">Leverage</div>
            <div style="font-size:0.86rem; font-weight:900; color:${q.dupont.em23 > 3.5 ? '#dc2626' : '#4338ca'};">${q.dupont.em23.toFixed(2)}x</div>
          </div>
          <span style="color:#94a3b8; font-weight:800;">=</span>
          <div>
            <div style="font-size:0.6rem; color:#64748b; font-weight:700;">ROE</div>
            <div style="font-size:0.86rem; font-weight:900; color:${q.dupont.roe23 >= 5 ? '#15803d' : '#dc2626'};">${q.dupont.roe23.toFixed(1)}%</div>
          </div>
        </div>
        <div style="font-size:0.66rem; color:#334155; line-height:1.35;">
          <strong>Penggerak Utama:</strong> ${q.dupont.driver}.<br/>
          <span style="color:#64748b;">Perbandingan ${m.yr1}: NPM ${q.dupont.npm22.toFixed(1)}% &bull; AT ${q.dupont.at22.toFixed(2)}x &bull; Lev ${q.dupont.em22.toFixed(2)}x</span>
        </div>
      </div>

      <!-- 4. ACTUARIAL EXPECTED LOSS & PRICING (ASKRINDO) -->
      <div class="ai-metric-card" style="border-top:3.5px solid ${lrColor};">
        <div class="ai-metric-head">
          <span class="ai-metric-title">Aktuaria Expected Loss (EL) vs IJP</span>
          <span class="ai-pill" style="background:${lrColor}15; color:${lrColor}; border-color:${lrColor}40;">LR: ${act.lossRatioPct > 500 ? '>500' : act.lossRatioPct.toFixed(0)}%</span>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin:5px 0;">
          <div style="background:#fef2f2; padding:5px 7px; border-radius:6px; border:1px solid #fecaca;">
            <div style="font-size:0.59rem; color:#991b1b; font-weight:700;">Expected Loss (EL)</div>
            <div style="font-size:0.9rem; font-weight:900; color:#dc2626;">${fmtRp(act.elNominal, true)}</div>
          </div>
          <div style="background:#f0fdf4; padding:5px 7px; border-radius:6px; border:1px solid #bbf7d0;">
            <div style="font-size:0.59rem; color:#166534; font-weight:700;">Est. Premi IJP</div>
            <div style="font-size:0.9rem; font-weight:900; color:#15803d;">${fmtRp(act.ijpRevenue, true)}</div>
          </div>
        </div>
        <div class="ai-mini-kv">
          <span>PD 12M: <strong>${act.pdPct.toFixed(2)}%</strong></span>
          <span>LGD: <strong>${act.lgdPct.toFixed(1)}%</strong></span>
          <span>EAD: <strong>${fmtRp(act.ead, true)}</strong></span>
          <span>BEP IJP: <strong style="color:${act.isPricingAdequate ? '#15803d' : '#dc2626'};">${act.breakEvenIjpPct.toFixed(2)}%</strong></span>
        </div>
      </div>
    </div>

    <!-- INTERACTIVE ACTUARIAL DEAL SIMULATOR -->
    <div class="card" style="background:linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%); border:1px solid #bfdbfe; margin-bottom:0.85rem;">
      <div class="card-header" style="margin-bottom:0.55rem;">
        <div class="card-title" style="display:flex; align-items:center; gap:6px; color:#0a2540;">
          ${AI_ICONS.sliders}
          <span>Simulator Struktur Deal &amp; Pricing Aktuaria Askrindo (Real-Time)</span>
        </div>
        <span style="font-size:0.7rem; font-weight:800; padding:3px 10px; border-radius:99px; background:${act.technicalMargin >= 0 ? '#dcfce7' : '#fee2e2'}; color:${act.technicalMargin >= 0 ? '#15803d' : '#b91c1c'}; border:1px solid ${act.technicalMargin >= 0 ? '#86efac' : '#fca5a5'};">
          Technical Margin: ${act.technicalMargin >= 0 ? '+' : ''}${fmtRp(act.technicalMargin, true)} (${act.isPricingAdequate ? 'Pricing Memadai' : 'Underpriced vs Risiko!'})
        </span>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:0.85rem; align-items:center;">
        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.72rem; font-weight:700; color:#1e293b; margin-bottom:3px;">
            <span>Porsi Coverage Askrindo</span>
            <span style="color:#0284c7;">${act.covPct.toFixed(0)}% (${fmtRp(act.ead, true)})</span>
          </div>
          <input type="range" min="20" max="85" step="5" value="${act.covPct}" oninput="updateAIDealSimulator('covPct', this.value)" style="width:100%; accent-color:#0284c7;"/>
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.72rem; font-weight:700; color:#1e293b; margin-bottom:3px;">
            <span>Simulasi Tarif Premi IJP (% p.a.)</span>
            <span style="color:#059669;">${act.ijpPct.toFixed(2)}% (BEP: ${act.breakEvenIjpPct.toFixed(2)}%)</span>
          </div>
          <input type="range" min="0.5" max="8.0" step="0.15" value="${act.ijpPct.toFixed(2)}" oninput="updateAIDealSimulator('ijpPct', this.value)" style="width:100%; accent-color:#059669;"/>
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.72rem; font-weight:700; color:#1e293b; margin-bottom:3px;">
            <span>Haircut Likuidasi Agunan Tetap</span>
            <span style="color:#d97706;">${act.colHaircutPct.toFixed(0)}% (Rec: ${act.recoveryRatePct.toFixed(0)}%)</span>
          </div>
          <input type="range" min="10" max="70" step="5" value="${act.colHaircutPct}" oninput="updateAIDealSimulator('collateralHaircut', this.value)" style="width:100%; accent-color:#d97706;"/>
        </div>
      </div>
    </div>
  `;

  // --- SECTION B: LIVE GEMINI AI DEEP COGNITIVE REPORT ---
  let aiReportBody = '';

  if (uiState.loading) {
    aiReportBody = `
      <div class="ai-loading-stage">
        <div class="ai-pulse-orb"></div>
        <h3 style="color:#0a2540; font-size:1rem; font-weight:800; margin:0.75rem 0 0.25rem;">ASCA Neural Credit Engine Sedang Menganalisa...</h3>
        <p style="color:#475569; font-size:0.78rem; margin:0 0 0.9rem;">${escapeHtmlSafe(uiState.step || 'Membedah seluruh data keuangan, rasio, 5C, dan forensik debitur secara real-time.')}</p>
        <div class="ai-skeleton-grid">
          <div class="ai-skeleton-box"></div>
          <div class="ai-skeleton-box"></div>
          <div class="ai-skeleton-box"></div>
        </div>
      </div>
    `;
  } else if (uiState.error) {
    aiReportBody = `
      <div style="background:#fef2f2; border:1.5px solid #fca5a5; border-radius:10px; padding:1.25rem; text-align:center;">
        <div style="color:#b91c1c; font-weight:800; font-size:0.9rem; margin-bottom:0.35rem; display:inline-flex; align-items:center; gap:6px;">
          ${AI_ICONS.alert} <span>Koneksi ke Layanan AI Gemini Terkendala</span>
        </div>
        <p style="font-size:0.78rem; color:#7f1d1d; max-width:560px; margin:0 auto 0.85rem;">${escapeHtmlSafe(uiState.error)}</p>
        <div style="display:flex; justify-content:center; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="runRealAIUnderwritingAnalysis(true)">Coba Jalankan Ulang</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="openUserSettingsModal()">Atur Gemini API Key</button>
        </div>
      </div>
    `;
  } else if (!ai) {
    aiReportBody = `
      <div class="ai-empty-cta">
        <div class="ai-cta-icon">${AI_ICONS.brain}</div>
        <h3 style="font-size:1.05rem; font-weight:800; color:#0a2540; margin:0 0 0.35rem;">Siap Melakukan Deep Cognitive Credit Analysis Berbasis Live AI</h3>
        <p style="font-size:0.8rem; color:#475569; max-width:640px; margin:0 auto 1rem; line-height:1.5;">
          Engine <strong>Google Gemini Live AI</strong> akan membaca <strong>100% data input riil</strong> milik <strong>${escapeHtmlSafe(proj.companyName)}</strong> (28 pos Neraca &amp; Laba Rugi ${m.yr1}-${m.yr2}, DCC-SWCM, 5C, Altman Z&apos;&apos;-Score ${q.altman.z23.toFixed(2)}, Forensik Beneish, Aktuaria EL, dan profil sektor ${escapeHtmlSafe(proj.sector)}) untuk menyusun analisa underwriting setara Komite Kredit Korporasi — <strong>tanpa teks hardcode</strong>.
        </p>
        <div style="display:flex; justify-content:center; gap:0.65rem; flex-wrap:wrap;">
          <button type="button" class="btn-ai-glow" onclick="runRealAIUnderwritingAnalysis(true)">
            ${AI_ICONS.sparkle}
            <span>Jalankan Deep AI Credit Analysis Sekarang</span>
          </button>
          <button type="button" class="btn btn-outline" onclick="openAICopilot()" style="font-weight:700; padding:0.5rem 1rem;">
            ${AI_ICONS.chat}
            <span>Buka Chat AI Copilot</span>
          </button>
        </div>
      </div>
    `;
  } else {
    const pStyle = postureMap[ai.ai_risk_posture] || postureMap.MODERATE;
    const genDate = cached.generatedAt ? new Date(cached.generatedAt).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-';
    const u = resolveUnifiedUnderwritingDecision(proj, m, q);
    const sevColors = {
      CRITICAL: { bg: '#fef2f2', border: '#dc2626', text: '#991b1b', pill: '#fee2e2' },
      HIGH: { bg: '#fffbeb', border: '#d97706', text: '#92400e', pill: '#fef3c7' },
      MODERATE: { bg: '#f0f9ff', border: '#0284c7', text: '#075985', pill: '#e0f2fe' },
      POSITIVE: { bg: '#f0fdf4', border: '#16a34a', text: '#166534', pill: '#dcfce7' }
    };

    aiReportBody = `
      ${!isFresh ? `
        <div style="background:#fffbeb; border:1.5px solid #fbbf24; border-radius:8px; padding:0.6rem 0.9rem; margin-bottom:0.85rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div style="display:flex; align-items:center; gap:8px; font-size:0.76rem; color:#92400e; font-weight:700;">
            ${AI_ICONS.alert}
            <span>${(cached.schemaVersion || 1) < ASCA_AI_SCHEMA_VERSION ? 'Engine ASCA Cognitive AI telah diperbarui (Konteks Eksternal/Makro, Kinerja Interim & Realisme Komersial). Klik Perbarui 1x untuk menyegarkan analisa ini, lalu hasil akan terkunci otomatis.' : `Data input keuangan/debitur telah berubah sejak analisa AI terakhir (${genDate}). Segarkan analisa agar 100% sinkron dengan angka terbaru.`}</span>
          </div>
          <button type="button" class="btn btn-gold btn-sm" onclick="runRealAIUnderwritingAnalysis(true)" style="font-weight:800;">
            ${AI_ICONS.refresh} <span>Perbarui Analisa AI</span>
          </button>
        </div>
      ` : ''}

      <!-- AI EXECUTIVE THESIS CARD -->
      <div class="ai-thesis-banner">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.6rem;">
          <div style="flex:1; min-width:260px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
              <span style="display:inline-flex; align-items:center; gap:4px; background:rgba(56,189,248,0.18); color:#bae6fd; border:1px solid rgba(56,189,248,0.4); font-size:0.66rem; font-weight:800; padding:2px 9px; border-radius:99px;">
                ${AI_ICONS.sparkle} ASCA COGNITIVE AI &bull; LIVE SYNTHESIS (${((cached.latencyMs || 0) / 1000).toFixed(1)}s)
              </span>
              <span style="background:${pStyle.bg}; color:${pStyle.color}; border:1px solid ${pStyle.border}; font-size:0.66rem; font-weight:900; padding:2px 9px; border-radius:99px;">
                ${pStyle.label}
              </span>
              <span style="font-size:0.66rem; color:#94a3b8;">Dihasilkan: ${genDate}</span>
            </div>
            <h3 style="color:#ffffff; font-size:1.05rem; font-weight:800; line-height:1.35; margin:0 0 0.45rem;">
              ${escapeHtmlSafe(ai.executive_headline || '')}
            </h3>
            <p style="color:#e2e8f0; font-size:0.8rem; line-height:1.55; margin:0;">
              ${escapeHtmlSafe(ai.executive_summary || '')}
            </p>
          </div>
          <div style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.2); border-radius:10px; padding:0.75rem 1rem; min-width:225px; text-align:center;">
            <div style="font-size:0.64rem; text-transform:uppercase; color:#93c5fd; font-weight:700; letter-spacing:0.5px;">Keputusan Underwriting Terpadu</div>
            <div style="font-size:0.88rem; font-weight:900; color:#ffffff; margin:4px 0;">${escapeHtmlSafe(u.verdictTitle)}</div>
            <div style="font-size:0.68rem; color:#cbd5e1;">Keyakinan Model: <strong style="color:#38bdf8;">${ai.ai_confidence_pct || 90}%</strong></div>
            <div style="margin-top:6px; font-size:0.68rem; color:#cbd5e1;">
              ${u.isTolak
                ? `Keputusan Pokok: <strong style="color:#fca5a5;">Tolak Awal</strong> &nbsp;|&nbsp; Opsi Bersyarat: <strong style="color:#6ee7b7;">${u.coveragePct}%</strong>`
                : `Coverage Final: <strong style="color:#6ee7b7;">${u.coveragePct}%</strong> &nbsp;|&nbsp; Risk-Sharing Bank: <strong style="color:#fbbf24;">${u.bankSharePct}%</strong>`}
            </div>
            <div style="margin-top:3px; font-size:0.64rem; color:#94a3b8;">
              Plafond Dijamin: <strong style="color:#e2e8f0;">${fmtRp(u.guaranteedNominal, true)}</strong>
            </div>
          </div>
        </div>
        ${Array.isArray(ai.key_thesis_bullets) && ai.key_thesis_bullets.length > 0 ? `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:0.5rem; margin-top:0.65rem; padding-top:0.65rem; border-top:1px solid rgba(255,255,255,0.14);">
            ${ai.key_thesis_bullets.map((b, idx) => `
              <div style="background:rgba(255,255,255,0.07); border-radius:6px; padding:0.45rem 0.65rem; font-size:0.73rem; color:#f1f5f9; line-height:1.4;">
                <strong style="color:#38bdf8;">0${idx + 1}.</strong> ${escapeHtmlSafe(b)}
              </div>
            `).join('')}
          </div>
        ` : ''}
        ${u.convergenceBridgeHTML ? `
          <div style="margin-top:0.65rem; padding:0.55rem 0.75rem; background:rgba(255,255,255,0.93); border-radius:7px; border-left:4px solid ${u.decisionAccent};">
            ${u.convergenceBridgeHTML}
          </div>
        ` : ''}
      </div>

      <!-- EXTERNAL CONTEXT, MACRO & THROUGH-THE-CYCLE TURNAROUND CARD -->
      ${ai.external_context_assessment ? (() => {
        const ext = ai.external_context_assessment;
        const cls = String(ext.distress_classification || '').toUpperCase();
        const isTemp = cls.includes('EKSTERNAL') || cls.includes('CYCLICAL') || cls.includes('SEHAT');
        const clsBg = isTemp ? '#dcfce7' : (cls.includes('KOMBINASI') ? '#fef3c7' : '#fee2e2');
        const clsCol = isTemp ? '#166534' : (cls.includes('KOMBINASI') ? '#92400e' : '#991b1b');
        const clsBdr = isTemp ? '#86efac' : (cls.includes('KOMBINASI') ? '#fcd34d' : '#fca5a5');
        return `
          <div class="card" style="margin-bottom:0.85rem; border-left:4px solid #0284c7; background:linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%);">
            <div class="card-header" style="flex-wrap:wrap; gap:0.5rem;">
              <div class="card-title" style="display:flex; align-items:center; gap:6px; color:#0c4a6e;">
                ${AI_ICONS.target}
                <span>Analisa Konteks Eksternal, Makroekonomi &amp; Pemulihan Siklus (Through-the-Cycle)</span>
              </div>
              <span style="font-size:0.66rem; font-weight:900; padding:3px 10px; border-radius:99px; background:${clsBg}; color:${clsCol}; border:1px solid ${clsBdr};">
                ${escapeHtmlSafe(ext.distress_classification || 'THROUGH-THE-CYCLE')}
              </span>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:0.65rem; font-size:0.75rem; line-height:1.5;">
              <div style="background:#ffffff; border:1px solid #bae6fd; border-radius:7px; padding:0.6rem 0.8rem;">
                <div style="font-weight:800; color:#0369a1; font-size:0.72rem; margin-bottom:3px;">1. Konteks Makro &amp; Faktor Eksternal (${m.yr1}&ndash;${m.yr2})</div>
                <div style="color:#334155;">${escapeHtmlSafe(ext.macro_period_analysis || '-')}</div>
              </div>
              <div style="background:#ffffff; border:1px solid #bbf7d0; border-radius:7px; padding:0.6rem 0.8rem;">
                <div style="font-weight:800; color:#166534; font-size:0.72rem; margin-bottom:3px;">2. Evaluasi Pemulihan Interim / Post-Audit (Turnaround)</div>
                <div style="color:#334155;">${escapeHtmlSafe(ext.post_audit_turnaround_view || '-')}</div>
              </div>
              <div style="background:#ffffff; border:1px solid #c7d2fe; border-radius:7px; padding:0.6rem 0.8rem;">
                <div style="font-weight:800; color:#3730a3; font-size:0.72rem; margin-bottom:3px;">3. Kapasitas Bayar Normalisasi (Through-the-Cycle)</div>
                <div style="color:#334155;">${escapeHtmlSafe(ext.normalized_repayment_capacity || '-')}</div>
              </div>
            </div>
          </div>
        `;
      })() : ''}

      <!-- FORENSIC AI FINDINGS -->
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="card-header">
          <div class="card-title" style="display:flex; align-items:center; gap:6px;">
            ${AI_ICONS.search}
            <span>Temuan Forensik &amp; Anomali Mendalam (AI Auditor)</span>
          </div>
          <span class="badge-method" style="background:#eff6ff; color:#1d4ed8; border-color:#bfdbfe;">${(ai.forensic_findings || []).length} Temuan Kunci Berbasis Data</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:0.65rem;">
          ${(ai.forensic_findings || []).map((f) => {
            const sc = sevColors[f.severity] || sevColors.MODERATE;
            return `
              <div style="background:${sc.bg}; border:1px solid ${sc.border}40; border-left:4px solid ${sc.border}; border-radius:8px; padding:0.65rem 0.8rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
                  <span style="font-size:0.62rem; font-weight:800; text-transform:uppercase; color:${sc.text}; background:${sc.pill}; padding:1px 7px; border-radius:4px;">${escapeHtmlSafe(f.category || 'Analisa')}</span>
                  <span style="font-size:0.62rem; font-weight:900; color:${sc.border};">${escapeHtmlSafe(f.severity || 'MODERATE')}</span>
                </div>
                <div style="font-weight:800; font-size:0.8rem; color:#0f172a; margin-bottom:4px;">${escapeHtmlSafe(f.title || '')}</div>
                <div style="font-size:0.74rem; color:#334155; line-height:1.45; margin-bottom:5px;">${escapeHtmlSafe(f.analysis || '')}</div>
                <div style="font-size:0.7rem; color:${sc.text}; background:rgba(255,255,255,0.75); padding:4px 7px; border-radius:5px;">
                  <strong>Dampak Risiko Askrindo:</strong> ${escapeHtmlSafe(f.impact || '-')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- SECTOR INTELLIGENCE & SWOT MATRIX -->
      <div class="grid-2" style="margin-bottom:0.85rem;">
        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div class="card-title" style="display:flex; align-items:center; gap:6px;">
              ${AI_ICONS.chart}
              <span>Intelijen Sektor &amp; Posisi Pasar (${escapeHtmlSafe((proj.sector || '-').slice(0, 34))})</span>
            </div>
          </div>
          <div style="font-size:0.76rem; color:#334155; line-height:1.5; display:flex; flex-direction:column; gap:0.6rem;">
            <div style="background:#f8fafc; padding:0.6rem 0.75rem; border-radius:6px; border:1px solid #e2e8f0;">
              <div style="font-weight:800; color:#0a2540; font-size:0.74rem; margin-bottom:2px;">Prospek &amp; Dinamika Sektor</div>
              <div>${escapeHtmlSafe(ai.sector_intelligence?.sector_outlook || '-')}</div>
            </div>
            <div style="background:#f8fafc; padding:0.6rem 0.75rem; border-radius:6px; border:1px solid #e2e8f0;">
              <div style="font-weight:800; color:#0a2540; font-size:0.74rem; margin-bottom:2px;">Daya Saing &amp; Bargaining Power</div>
              <div>${escapeHtmlSafe(ai.sector_intelligence?.competitive_position || '-')}</div>
            </div>
            <div>
              <div style="font-weight:800; color:#0a2540; font-size:0.74rem; margin-bottom:4px;">Sensitivitas Makro &amp; Industri Utama:</div>
              <div style="display:flex; flex-direction:column; gap:4px;">
                ${(ai.sector_intelligence?.macro_sensitivities || []).map(ms => `
                  <div style="background:#fffbeb; border-left:3px solid #f59e0b; padding:4px 8px; border-radius:4px; font-size:0.72rem; color:#78350f;">${escapeHtmlSafe(ms)}</div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div class="card-title" style="display:flex; align-items:center; gap:6px;">
              ${AI_ICONS.target}
              <span>Matriks SWOT Berbasis Data Riil</span>
            </div>
          </div>
          <div class="ai-swot-grid">
            <div class="ai-swot-box swot-s">
              <div class="ai-swot-title">Strengths (Kekuatan)</div>
              <ul>${(ai.swot?.strengths || []).map(x => `<li>${escapeHtmlSafe(x)}</li>`).join('')}</ul>
            </div>
            <div class="ai-swot-box swot-w">
              <div class="ai-swot-title">Weaknesses (Kelemahan)</div>
              <ul>${(ai.swot?.weaknesses || []).map(x => `<li>${escapeHtmlSafe(x)}</li>`).join('')}</ul>
            </div>
            <div class="ai-swot-box swot-o">
              <div class="ai-swot-title">Opportunities (Peluang)</div>
              <ul>${(ai.swot?.opportunities || []).map(x => `<li>${escapeHtmlSafe(x)}</li>`).join('')}</ul>
            </div>
            <div class="ai-swot-box swot-t">
              <div class="ai-swot-title">Threats (Ancaman)</div>
              <ul>${(ai.swot?.threats || []).map(x => `<li>${escapeHtmlSafe(x)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </div>

      <!-- AI BESPOKE DEAL STRUCTURER & COVENANTS -->
      <div class="card" style="margin-bottom:0.85rem; border-left:4px solid #0f766e;">
        <div class="card-header">
          <div class="card-title" style="display:flex; align-items:center; gap:6px; color:#0f766e;">
            ${AI_ICONS.shield}
            <span>AI Deal Structurer: Struktur Penjaminan, Pricing &amp; Covenants Khusus</span>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="copyAINarrativeToNotes()" title="Salin narasi AI langsung ke Catatan Underwriter">
            ${AI_ICONS.copy} <span>Sisipkan ke Catatan Nota</span>
          </button>
        </div>
        <div class="grid-2" style="margin-bottom:0.7rem;">
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:7px; padding:0.65rem 0.8rem; font-size:0.75rem;">
            <div style="font-weight:800; color:#166534; margin-bottom:3px;">Strategi Plafond, Opsi Risk-Sharing Coverage (${resolveConditionalCoveragePct(proj, m, ai)}%) &amp; Tranching</div>
            <div style="color:#1e293b; line-height:1.45;">${escapeHtmlSafe(ai.deal_structuring?.recommended_plafond_strategy || '-')}</div>
          </div>
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:7px; padding:0.65rem 0.8rem; font-size:0.75rem;">
            <div style="font-weight:800; color:#1e40af; margin-bottom:3px;">Evaluasi Pricing IJP vs Expected Loss (Aktuaria)</div>
            <div style="color:#1e293b; line-height:1.45;">${escapeHtmlSafe(ai.deal_structuring?.pricing_commentary || '-')}</div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:0.7rem;">
          <div>
            <div style="font-weight:800; font-size:0.76rem; color:#0a2540; margin-bottom:4px;">Conditions Precedent (Syarat Wajib Pra-Polis):</div>
            <ol style="padding-left:1.15rem; font-size:0.74rem; color:#334155; display:flex; flex-direction:column; gap:4px;">
              ${(ai.deal_structuring?.conditions_precedent || []).map(cp => `<li>${escapeHtmlSafe(cp)}</li>`).join('')}
            </ol>
          </div>
          <div>
            <div style="font-weight:800; font-size:0.76rem; color:#0a2540; margin-bottom:4px;">Protokol Monitoring &amp; Early Warning:</div>
            <ul style="padding-left:1.15rem; font-size:0.74rem; color:#334155; display:flex; flex-direction:column; gap:4px;">
              ${(ai.deal_structuring?.monitoring_protocol || []).map(mp => `<li>${escapeHtmlSafe(mp)}</li>`).join('')}
            </ul>
          </div>
        </div>

        ${Array.isArray(ai.deal_structuring?.financial_covenants) && ai.deal_structuring.financial_covenants.length > 0 ? `
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Financial Covenant Khusus</th>
                  <th>Ambang Batas Target</th>
                  <th>Justifikasi Berbasis Data Debitur</th>
                </tr>
              </thead>
              <tbody>
                ${ai.deal_structuring.financial_covenants.map(fc => `
                  <tr>
                    <td><strong>${escapeHtmlSafe(fc.metric)}</strong></td>
                    <td><span style="background:#e0f2fe; color:#0369a1; font-weight:800; padding:2px 8px; border-radius:4px;">${escapeHtmlSafe(fc.threshold)}</span></td>
                    <td>${escapeHtmlSafe(fc.rationale)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
      </div>

      <!-- COMMITTEE DUE DILIGENCE QUESTIONS & 30/60/90 ROADMAP -->
      <div class="grid-2">
        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div class="card-title">Daftar Pertanyaan Investigatif OTS &amp; Komite Kredit</div>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.5rem;">
            ${(ai.committee_due_diligence_questions || []).map((qItem, idx) => `
              <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:7px; padding:0.55rem 0.7rem; font-size:0.73rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:3px;">
                  <strong style="color:#0a2540;">Pertanyaan #${idx + 1}</strong>
                  <span style="font-size:0.62rem; font-weight:800; background:#e0f2fe; color:#0369a1; padding:1px 7px; border-radius:99px;">Target: ${escapeHtmlSafe(qItem.target || 'Debitur')}</span>
                </div>
                <div style="color:#0f172a; font-weight:600; margin-bottom:3px;">&ldquo;${escapeHtmlSafe(qItem.question)}&rdquo;</div>
                <div style="font-size:0.68rem; color:#b91c1c;"><strong>Red Flag jika:</strong> ${escapeHtmlSafe(qItem.red_flag_if || '-')}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div class="card-title">Peta Jalan Aksi Mitigasi (30 / 60 / 90 Hari)</div>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.55rem;">
            ${(ai.action_roadmap || []).map((rm, idx) => `
              <div style="background:#ffffff; border:1px solid #cbd5e1; border-left:4px solid ${idx === 0 ? '#0284c7' : (idx === 1 ? '#6366f1' : '#10b981')}; border-radius:7px; padding:0.6rem 0.75rem; font-size:0.74rem;">
                <div style="font-weight:800; color:#0a2540; margin-bottom:2px;">${escapeHtmlSafe(rm.phase)}</div>
                <div style="color:#334155; line-height:1.45; margin-bottom:4px;">${escapeHtmlSafe(rm.action)}</div>
                <div style="font-size:0.68rem; color:#0f766e; font-weight:700;">Target KPI: ${escapeHtmlSafe(rm.target_kpi)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <!-- TOP AI INTELLIGENCE HEADER -->
    <div class="ai-command-header">
      <div>
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:3px;">
          <span class="ai-live-chip"><span class="ai-live-dot"></span> ASCA COGNITIVE AI ENGINE 2.0</span>
          <span style="font-size:0.68rem; color:#bae6fd; font-weight:600;">100% Data-Driven &bull; Live Google Gemini &bull; Quantitative Forensics</span>
        </div>
        <h2 style="font-size:1.12rem; font-weight:900; color:#ffffff; margin:0;">
          Pusat Intelijen Kredit AI &mdash; ${escapeHtmlSafe(proj.companyName)}
        </h2>
      </div>
      <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
        ${ai && isFresh ? `
          <button type="button" class="btn btn-light" onclick="runRealAIUnderwritingAnalysis(false)" title="Analisa AI terkunci agar tetap konsisten. Tombol pembaruan akan aktif otomatis bila ada perubahan atau penambahan data input." style="background:rgba(16,185,129,0.2); border:1px solid rgba(110,231,183,0.55); color:#d1fae5; font-weight:800; display:inline-flex; align-items:center; gap:6px; padding:0.45rem 0.9rem;">
            ${AI_ICONS.lock}
            <span>Analisa AI Terkunci (Data Sama)</span>
          </button>
        ` : `
          <button type="button" class="btn-ai-glow" onclick="runRealAIUnderwritingAnalysis(false)" ${uiState.loading ? 'disabled' : ''}>
            ${AI_ICONS.sparkle}
            <span>${ai ? ((cached.schemaVersion || 1) < ASCA_AI_SCHEMA_VERSION ? 'Upgrade Analisa AI' : 'Perbarui Analisa AI (Data Berubah)') : 'Jalankan Analisa AI'}</span>
          </button>
        `}
        <button type="button" class="btn btn-light" onclick="openAICopilot()" style="font-weight:700; display:inline-flex; align-items:center; gap:6px; padding:0.45rem 0.9rem;">
          ${AI_ICONS.chat}
          <span>Tanya AI Copilot</span>
        </button>
      </div>
    </div>

    ${quantLabHTML}
    ${aiReportBody}
  `;
}

function copyAINarrativeToNotes() {
  const proj = getActiveProject();
  if (!proj || !proj.aiAnalysis?.data) return;
  const ai = proj.aiAnalysis.data;
  const txt = `[Opini Sintesis ASCA Cognitive AI]\nVerdict: ${ai.ai_verdict} (${ai.ai_risk_posture})\n${ai.memo_narrative_formal || ai.executive_summary || ''}`;
  proj.customNotes = proj.customNotes ? (proj.customNotes + '\n\n' + txt) : txt;
  saveProjectsToStorage();
  const m = computeDCCSWCM(proj);
  renderCaseStudyQATab(proj, m);
  renderPrintableReport(proj, m);
  showToast('Narasi AI berhasil disisipkan ke Catatan Underwriter & Nota Analisa!');
}

// ============================================================================
// 9. DASHBOARD AI PULSE + INTERACTIVE VISUAL CHARTS ENHANCEMENT
// ============================================================================
function renderDashboardAIEnhancements(proj, m) {
  const pulseSlot = document.getElementById('dashboardAIPulseSlot');
  const chartsSlot = document.getElementById('dashboardVisualChartsSlot');
  if (!pulseSlot || !chartsSlot) return;

  if (!proj || !m || !m.hasFinancials) {
    pulseSlot.innerHTML = '';
    chartsSlot.innerHTML = '';
    return;
  }

  const q = computeForensicQuantSuite(proj, m);
  const u = resolveUnifiedUnderwritingDecision(proj, m, q);
  const actDisplay = u.act || q.actuarial;
  const fp = computeProjectDataFingerprint(proj);
  const cached = proj.aiAnalysis && proj.aiAnalysis.data ? proj.aiAnalysis : null;
  const isFresh = isAIAnalysisFresh(cached, fp);
  const ai = cached ? cached.data : null;

  pulseSlot.innerHTML = `
    <div class="ai-dash-pulse">
      <div style="display:flex; align-items:flex-start; gap:0.75rem; flex:1; min-width:260px;">
        <div class="ai-dash-icon">${AI_ICONS.brain}</div>
        <div style="flex:1; min-width:0;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:3px;">
            <span style="font-size:0.68rem; font-weight:900; color:#38bdf8; letter-spacing:0.4px; text-transform:uppercase;">ASCA AI Executive Pulse</span>
            ${ai ? `<span style="font-size:0.62rem; font-weight:800; padding:1px 7px; border-radius:99px; background:${isFresh ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.25)'}; color:${isFresh ? '#6ee7b7' : '#fde68a'}; border:1px solid ${isFresh ? '#10b98160' : '#f59e0b80'};">${isFresh ? 'Live AI Sinkron' : 'Data Berubah - Klik Refresh'}</span>` : '<span style="font-size:0.62rem; font-weight:700; padding:1px 7px; border-radius:99px; background:rgba(255,255,255,0.12); color:#cbd5e1;">Siap Analisa Live Gemini</span>'}
            <span style="font-size:0.62rem; font-weight:800; padding:1px 7px; border-radius:99px; background:rgba(56,189,248,0.2); color:#bae6fd; border:1px solid rgba(56,189,248,0.45);">Coverage ${u.coveragePct}% (${escapeHtmlSafe(u.shortStatusText)})</span>
            <span style="font-size:0.64rem; color:#cbd5e1;">Altman Z&apos;&apos;: <strong style="color:${q.altman.z23 >= 5.85 ? '#6ee7b7' : (q.altman.z23 >= 4.15 ? '#fde68a' : '#fca5a5')};">${q.altman.z23.toFixed(2)} (${q.altman.bondRatingEq})</strong></span>
            <span style="font-size:0.64rem; color:#cbd5e1;">Forensik: <strong style="color:#fff;">${q.forensic.integrityScore}/100</strong></span>
            <span style="font-size:0.64rem; color:#cbd5e1;">Expected Loss (@${u.coveragePct}%): <strong style="color:#fca5a5;">${fmtRp(actDisplay.elNominal, true)}</strong> vs IJP <strong style="color:#6ee7b7;">${fmtRp(actDisplay.ijpRevenue, true)}</strong></span>
          </div>
          <div style="font-size:0.8rem; color:#f8fafc; font-weight:600; line-height:1.4;">
            ${aiAnalysisInFlight
              ? 'Sedang membedah 28 pos keuangan, forensik, & profil risiko sektor secara live dengan Google Gemini AI...'
              : (ai ? escapeHtmlSafe(ai.executive_headline) : `Klik "Analisa AI Mendalam" agar Gemini AI membedah secara khusus laporan keuangan ${m.yr1}-${m.yr2}, forensik rasio, SWOT sektor ${escapeHtmlSafe((proj.sector || '').split('(')[0])}, dan struktur covenants terbaik untuk ${escapeHtmlSafe(proj.companyName)}.`)}
          </div>
        </div>
      </div>
      <div style="display:flex; gap:0.45rem; align-items:center; flex-shrink:0; flex-wrap:wrap;">
        ${ai && isFresh ? `
          <button type="button" class="btn btn-light btn-sm" onclick="switchTab('tab-ai-intel')" title="Hasil Analisa AI sudah konsisten dengan data input terkini. Tidak ada perubahan data." style="background:rgba(16,185,129,0.22); border:1px solid rgba(110,231,183,0.5); color:#d1fae5; font-weight:800; display:inline-flex; align-items:center; gap:5px;">
            ${AI_ICONS.lock}
            <span>AI Terkunci (Sinkron)</span>
          </button>
        ` : `
          <button type="button" class="btn-ai-glow btn-sm" onclick="runRealAIUnderwritingAnalysis(false)" ${aiAnalysisInFlight ? 'disabled' : ''}>
            ${AI_ICONS.sparkle}
            <span>${aiAnalysisInFlight ? 'Menganalisa...' : (ai ? ((cached.schemaVersion || 1) < ASCA_AI_SCHEMA_VERSION ? 'Upgrade Analisa AI' : 'Perbarui AI (Data Berubah)') : 'Analisa AI Mendalam')}</span>
          </button>
        `}
        <button type="button" class="btn btn-light btn-sm" onclick="switchTab('tab-ai-intel')" style="font-weight:700;">
          Buka AI Intelligence &raquo;
        </button>
        <button type="button" class="btn btn-light btn-sm" onclick="openAICopilot()" style="font-weight:700; display:inline-flex; align-items:center; gap:4px;">
          ${AI_ICONS.chat} <span>Copilot</span>
        </button>
      </div>
    </div>
  `;

  chartsSlot.innerHTML = `
    <div class="ai-charts-row">
      <div class="card" style="margin-bottom:0;">
        <div class="card-header" style="margin-bottom:0.25rem;">
          <div class="card-title">Radar Kesehatan 7 Pilar DCC-SWCM</div>
          <span style="font-size:0.66rem; color:#0284c7; font-weight:700;">Skor ${m.score}/100</span>
        </div>
        ${buildPillarRadarSVG(m)}
      </div>

      <div class="card" style="margin-bottom:0;">
        <div class="card-header" style="margin-bottom:0.25rem;">
          <div class="card-title">Jembatan Profitabilitas (${m.yr2})</div>
          <span style="font-size:0.66rem; color:${m.eat23 >= 0 ? '#15803d' : '#dc2626'}; font-weight:700;">NPM ${m.npm23.toFixed(1)}%</span>
        </div>
        ${buildProfitWaterfallSVG(proj, m)}
      </div>

      <div class="card" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:space-between;">
        <div class="card-header" style="margin-bottom:0.25rem;">
          <div class="card-title">Gauge Risiko &amp; Aktuaria EL</div>
          <span style="font-size:0.66rem; font-weight:800; color:${q.altman.color};">${q.altman.zone}</span>
        </div>
        ${buildRiskGaugeSVG(m.score, m.gradeMeta, q.altman.z23)}
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:6px; font-size:0.69rem;">
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:5px 8px;">
            <div style="color:#64748b; font-size:0.62rem;">PD 12M / LGD</div>
            <div style="font-weight:800; color:#0f172a;">${q.actuarial.pdPct.toFixed(2)}% / ${q.actuarial.lgdPct.toFixed(0)}%</div>
          </div>
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:5px 8px;">
            <div style="color:#64748b; font-size:0.62rem;">Loss Ratio Est.</div>
            <div style="font-weight:800; color:${q.actuarial.lossRatioPct <= 60 ? '#15803d' : '#dc2626'};">${q.actuarial.lossRatioPct > 500 ? '>500' : q.actuarial.lossRatioPct.toFixed(0)}%</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// 10. REKOMENDASI & PRINTABLE MEMO AI INTEGRATION HOOKS
// ============================================================================
function renderRekomendasiAIBoxHTML(proj, m) {
  const cached = proj.aiAnalysis && proj.aiAnalysis.data ? proj.aiAnalysis : null;
  const ai = cached ? cached.data : null;
  const fp = computeProjectDataFingerprint(proj);
  const isFresh = isAIAnalysisFresh(cached, fp);
  if (!ai) {
    return `
      <div style="background:linear-gradient(135deg, #0a2540 0%, #1e3a8a 100%); color:#fff; border-radius:8px; padding:0.75rem 1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
        <div>
          <div style="font-size:0.78rem; font-weight:800; display:flex; align-items:center; gap:6px;">
            ${AI_ICONS.sparkle} <span>Aktifkan Rekomendasi &amp; Covenants Berbasis ASCA Cognitive AI</span>
          </div>
          <div style="font-size:0.7rem; color:#bfdbfe; margin-top:2px;">
            Hasilkan rekomendasi covenants, strategi pricing IJP, dan pertanyaan komite yang 100% dirumuskan AI dari data riil ${escapeHtmlSafe(proj.companyName)}.
          </div>
        </div>
        <button type="button" class="btn-ai-glow btn-sm" onclick="runRealAIUnderwritingAnalysis(false)">
          ${AI_ICONS.sparkle} <span>Generate Analisa AI</span>
        </button>
      </div>
    `;
  }

  const u = resolveUnifiedUnderwritingDecision(proj, m);
  return `
    <div style="background:linear-gradient(135deg, #f0f9ff 0%, #eef2ff 100%); border:1.5px solid #93c5fd; border-left:4px solid #1d4ed8; border-radius:8px; padding:0.75rem 0.95rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.45rem;">
        <div style="display:flex; align-items:center; gap:6px; font-weight:800; font-size:0.82rem; color:#1e3a8a; flex-wrap:wrap;">
          ${AI_ICONS.sparkle}
          <span>Sintesis Analisa Terpadu (Data Kuantitatif + Live AI) &mdash; ${escapeHtmlSafe(u.verdictTitle)}</span>
          <span style="font-size:0.68rem; font-weight:800; padding:2px 8px; border-radius:99px; background:#dbeafe; color:#1e40af; border:1px solid #93c5fd;">
            Coverage ${u.coveragePct}% (${fmtRp(u.guaranteedNominal, true)}) | Bank ${u.bankSharePct}%
          </span>
        </div>
        <div style="display:flex; gap:0.35rem; align-items:center;">
          <button type="button" class="btn btn-outline btn-xs" onclick="switchTab('tab-ai-intel')">Lihat Full AI Report &raquo;</button>
          ${isFresh
            ? `<span style="display:inline-flex; align-items:center; gap:4px; font-size:0.66rem; font-weight:800; color:#15803d; background:#dcfce7; border:1px solid #86efac; padding:2px 8px; border-radius:4px;" title="Analisa AI terkunci konsisten dengan data input saat ini.">${AI_ICONS.lock} Terkunci (Data Sama)</span>`
            : `<button type="button" class="btn btn-primary btn-xs" onclick="runRealAIUnderwritingAnalysis(false)">Perbarui AI (Data Berubah)</button>`}
        </div>
      </div>
      <div style="font-size:0.76rem; color:#0f172a; font-weight:700; margin-bottom:4px;">${escapeHtmlSafe(ai.executive_headline)}</div>
      <div style="font-size:0.74rem; color:#334155; line-height:1.48; margin-bottom:6px;">${escapeHtmlSafe(ai.executive_summary)}</div>
      ${ai.external_context_assessment ? `
        <div style="font-size:0.72rem; color:#0c4a6e; background:#f0f9ff; border:1px solid #bae6fd; border-radius:6px; padding:0.45rem 0.65rem; margin-bottom:6px; line-height:1.45;">
          <strong>Konteks Eksternal &amp; Pemulihan (${escapeHtmlSafe(ai.external_context_assessment.distress_classification || 'Through-the-Cycle')}):</strong>
          ${escapeHtmlSafe(ai.external_context_assessment.macro_period_analysis || '')}
          ${ai.external_context_assessment.post_audit_turnaround_view ? ` <em>${escapeHtmlSafe(ai.external_context_assessment.post_audit_turnaround_view)}</em>` : ''}
        </div>
      ` : ''}
      <div style="font-size:0.72rem; color:#1e40af; background:#ffffff; border:1px solid #dbeafe; border-radius:6px; padding:0.45rem 0.65rem;">
        <strong>Strategi Deal Terpadu (Coverage Askrindo ${u.coveragePct}% | Risk-Sharing ${u.bankSharePct}%):</strong> ${escapeHtmlSafe(normalizeCoveragePhrasesInText(ai.deal_structuring?.recommended_plafond_strategy || '-', u.coveragePct))} &bull; <strong>Pricing Aktuaria:</strong> ${escapeHtmlSafe(ai.deal_structuring?.pricing_commentary || u.pricingNote)}
      </div>
    </div>
  `;
}

function renderPrintableAIOpinionHTML(proj, m) {
  const q = computeForensicQuantSuite(proj, m);
  const cached = proj.aiAnalysis && proj.aiAnalysis.data ? proj.aiAnalysis : null;
  const ai = cached ? cached.data : null;
  if (!q) return '';
  const u = resolveUnifiedUnderwritingDecision(proj, m, q);
  const actDisplay = u.act || q.actuarial;

  return `
    <h4 style="color:var(--askrindo-navy); margin:0.55rem 0 0.25rem; font-size:0.75rem; font-weight:800; border-bottom:1.5px solid #e2e8f0; padding-bottom:2px;">
      VII-B. Analisa Forensik Kuantitatif (Altman Z&apos;&apos;, DuPont, Aktuaria EL @ Coverage ${u.coveragePct}%) &amp; Opini Terpadu AI Underwriting
    </h4>
    <table class="data-table" style="margin-bottom:0.5rem; font-size:0.65rem;">
      <thead>
        <tr>
          <th>Altman Z&apos;&apos;-Score (${m.yr2})</th>
          <th>Integritas Forensik</th>
          <th>DuPont ROE Driver</th>
          <th>PD / LGD (Basel)</th>
          <th>Expected Loss vs Est. IJP (@ Cov ${u.coveragePct}%)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong style="color:${q.altman.color};">${q.altman.z23.toFixed(2)} (${q.altman.bondRatingEq})</strong><br/>${q.altman.zone}</td>
          <td><strong>${q.forensic.integrityScore} / 100</strong><br/>${q.forensic.flags.length} anomali terdeteksi</td>
          <td><strong>ROE ${q.dupont.roe23.toFixed(1)}%</strong><br/>${q.dupont.driver}</td>
          <td><strong>PD ${actDisplay.pdPct.toFixed(2)}%</strong><br/>LGD ${actDisplay.lgdPct.toFixed(1)}%</td>
          <td><strong style="color:#dc2626;">EL ${fmtRp(actDisplay.elNominal, true)}</strong><br/>IJP ${fmtRp(actDisplay.ijpRevenue, true)} (LR ${actDisplay.lossRatioPct > 500 ? '>500' : actDisplay.lossRatioPct.toFixed(0)}%)</td>
        </tr>
      </tbody>
    </table>
    ${ai ? `
      <div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:3.5px solid #1d4ed8; border-radius:6px; padding:0.5rem 0.7rem; margin-bottom:0.6rem; font-size:0.69rem; line-height:1.45; color:#1e293b;">
        <div style="font-weight:800; color:#1e3a8a; margin-bottom:3px;">
          Opini Sintesis Terpadu ASCA Cognitive AI &mdash; Keputusan: ${escapeHtmlSafe(u.verdictTitle)} (Coverage ${u.coveragePct}% | Risk-Sharing Bank ${u.bankSharePct}%):
        </div>
        ${u.convergenceBridgeHTML ? `<div style="margin-bottom:5px; padding:4px 6px; background:#ffffff; border:1px solid #e2e8f0; border-radius:4px;">${u.convergenceBridgeHTML}</div>` : ''}
        <div>${renderSimpleMarkdown(ai.memo_narrative_formal || ai.executive_summary)}</div>
        ${ai.external_context_assessment ? `
          <div style="margin-top:5px; padding-top:5px; border-top:1px dashed #cbd5e1; font-size:0.67rem; color:#0c4a6e;">
            <strong>Analisa Konteks Eksternal &amp; Pemulihan (${escapeHtmlSafe(ai.external_context_assessment.distress_classification || 'Through-the-Cycle')}):</strong>
            ${escapeHtmlSafe(ai.external_context_assessment.macro_period_analysis || '')}
            ${ai.external_context_assessment.post_audit_turnaround_view ? ` ${escapeHtmlSafe(ai.external_context_assessment.post_audit_turnaround_view)}` : ''}
          </div>
        ` : ''}
      </div>
    ` : ''}
  `;
}

// HARD GUARDRAIL: Opsi Persetujuan Bersyarat TIDAK PERNAH boleh memiliki coverage 0% (wajib risk-sharing realistis 35%-75%)
function resolveConditionalCoveragePct(proj, m, ai) {
  if (typeof resolveAuthoritativeCoveragePct === 'function') {
    return resolveAuthoritativeCoveragePct(proj, m);
  }
  const ds = (ai && ai.deal_structuring) ? ai.deal_structuring : {};
  const condCov = Number(ds.conditional_coverage_pct);
  if (!isNaN(condCov) && condCov >= 30 && condCov <= 85) return Math.round(condCov);
  const recCov = Number(ds.recommended_coverage_pct);
  if (!isNaN(recCov) && recCov >= 30 && recCov <= 85) return Math.round(recCov);
  const sysCov = Number(m && m.recCoveragePct);
  if (!isNaN(sysCov) && sysCov >= 35 && sysCov <= 75) return Math.round(sysCov);
  return (m && m.isLayak) ? 70 : ((m && m.isInitialReject) ? 55 : 60);
}

// Helper: Extract live AI conditional approval covenants (works for both new & cached AI JSON, never 0% coverage)
function extractAIConditionalCovenants(proj, m, ai) {
  if (!ai) return [];
  const ds = ai.deal_structuring || {};
  const safeCovPct = resolveConditionalCoveragePct(proj, m, ai);
  const items = [];
  if (Array.isArray(ds.conditional_approval_covenants) && ds.conditional_approval_covenants.length > 0) {
    ds.conditional_approval_covenants.forEach((c) => {
      let badge = normalizeCoveragePhrasesInText(String(c.badge || 'Covenant AI'), safeCovPct);
      badge = badge.replace(/\b0\s*%/g, `${safeCovPct}%`);
      const detail = normalizeCoveragePhrasesInText(String(c.detail || ''), safeCovPct)
        .replace(/TOLAK PENGAJUAN AWAL\.?\s*/gi, `Opsi Risk-Sharing Bersyarat (Coverage ${safeCovPct}%, Bank Mitra ${100 - safeCovPct}%): `);
      items.push({
        title: c.title || 'Ketentuan Persetujuan Bersyarat',
        badge,
        detail
      });
    });
    if (items.length >= 4) return items.slice(0, 7);
  }
  // Lengkapi dari field deal_structuring Live AI bila hasil < 4 kartu atau dari cache lama
  if (items.length === 0 && ds.recommended_plafond_strategy) {
    const cleanStrat = String(ds.recommended_plafond_strategy).replace(/TOLAK PENGAJUAN AWAL\.?\s*/gi, `Opsi Risk-Sharing Bersyarat (Coverage Maks ${safeCovPct}%, Bank Mitra ${100 - safeCovPct}%): `);
    items.push({
      title: 'Struktur Plafond, Porsi Risk-Sharing Coverage & Tranching',
      badge: `Opsi Coverage Bersyarat: ${safeCovPct}%`,
      detail: cleanStrat
    });
  }
  if (ds.pricing_commentary) {
    items.push({
      title: 'Penyesuaian Tarif IJP & Struktur Pricing Aktuaria',
      badge: 'Pricing & Cash Collateral',
      detail: ds.pricing_commentary
    });
  }
  (ds.conditions_precedent || []).forEach((cp, idx) => {
    items.push({
      title: `Condition Precedent #${idx + 1} (Wajib Pra-Polis)`,
      badge: 'Syarat Pra-Akseptasi',
      detail: cp
    });
  });
  (ds.financial_covenants || []).slice(0, 3).forEach((fc) => {
    items.push({
      title: `Financial Covenant: ${fc.metric || 'Rasio Kunci'}`,
      badge: fc.threshold || 'Target AI',
      detail: fc.rationale || `Target wajib dijaga pada ambang batas ${fc.threshold || '-'}.`
    });
  });
  if (Array.isArray(ds.monitoring_protocol) && ds.monitoring_protocol.length > 0) {
    items.push({
      title: 'Protokol Monitoring & Pengendalian Rekening',
      badge: 'Early Warning',
      detail: ds.monitoring_protocol.join(' • ')
    });
  }
  return items.slice(0, 8);
}

// LIVE AI Opsi Persetujuan Bersyarat / Ketentuan Penjaminan untuk Tab Rekomendasi
function renderAIConditionalApprovalBlockHTML(proj, m) {
  const ai = proj && proj.aiAnalysis && proj.aiAnalysis.data ? proj.aiAnalysis.data : null;
  if (!ai) return null;

  const covenants = extractAIConditionalCovenants(proj, m, ai);
  if (covenants.length === 0) return null;

  const u = resolveUnifiedUnderwritingDecision(proj, m);
  const isLayakStyle = u.isLayak;
  const headerColor = isLayakStyle ? '#166534' : '#0f766e';
  const borderTopColor = isLayakStyle ? '#86efac' : '#93c5fd';
  const condCovPct = u.coveragePct;
  const headerTitle = isLayakStyle
    ? `Ketentuan Persetujuan Penjaminan Kredit Askrindo &mdash; Coverage Final ${condCovPct}% (${covenants.length} Rekomendasi Live AI):`
    : (u.isTolak
        ? `Opsi Alternatif Persetujuan Bersyarat Jika Komite Menyetujui &mdash; Risk-Sharing Coverage ${condCovPct}% (${covenants.length} Covenants Live AI):`
        : `Struktur &amp; Syarat Persetujuan Bersyarat Ketat &mdash; Risk-Sharing Coverage ${condCovPct}% | Bank ${100 - condCovPct}% (${covenants.length} Covenants Live AI):`);
  const cardBg = isLayakStyle ? '#f0fdf4' : '#f8fafc';
  const cardBorder = isLayakStyle ? '#bbf7d0' : '#dbeafe';
  const badgeColor = isLayakStyle ? '#15803d' : '#0284c7';

  return `
    <div style="border-top:1px dashed ${borderTopColor}; padding-top:0.55rem;">
      <div style="font-size:0.74rem; font-weight:800; color:${headerColor}; margin-bottom:0.45rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
        <span style="display:inline-flex; align-items:center; gap:5px;">
          ${AI_ICONS.sparkle}
          <span>${headerTitle}</span>
        </span>
        <span style="font-size:0.66rem; background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; padding:2px 9px; border-radius:99px; font-weight:800;">
          100% Dirumuskan Live AI dari Data Debitur
        </span>
      </div>
      <div class="grid-2" style="gap:0.45rem;">
        ${covenants.map((cov, idx) => {
          const spanFull = (covenants.length % 2 === 1 && idx === covenants.length - 1) ? 'grid-column: 1 / -1;' : '';
          return `
            <div class="term-card" style="border-color:${cardBorder}; background:${cardBg}; ${spanFull}">
              <div class="term-title" style="gap:6px; flex-wrap:wrap;">
                <span style="color:${isLayakStyle ? '#166534' : '#0a2540'};">${idx + 1}. ${escapeHtmlSafe(cov.title)}</span>
                <span style="color:${badgeColor}; font-size:0.67rem; font-weight:800;">${escapeHtmlSafe(cov.badge)}</span>
              </div>
              <div class="term-desc">${escapeHtmlSafe(cov.detail)}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// LIVE AI Critical Points & Informasi Wajib / Mitigasi untuk Tab Rekomendasi
function renderAICriticalAndMitigationBlocksHTML(proj, m) {
  const ai = proj && proj.aiAnalysis && proj.aiAnalysis.data ? proj.aiAnalysis.data : null;
  if (!ai) return null;

  const findings = Array.isArray(ai.forensic_findings) ? ai.forensic_findings : [];
  if (findings.length === 0) return null;

  // Split findings into Financial/Liquidity vs Facility/Risk/Legal
  const finCategories = ['Profitabilitas', 'Likuiditas & Kas', 'Siklus Modal Kerja', 'Forensik Akuntansi'];
  let finFindings = findings.filter((f) => finCategories.some((c) => (f.category || '').toLowerCase().includes(c.toLowerCase().split(' ')[0])));
  let creditFindings = findings.filter((f) => !finFindings.includes(f));
  if (finFindings.length === 0) {
    const mid = Math.ceil(findings.length / 2);
    finFindings = findings.slice(0, mid);
    creditFindings = findings.slice(mid);
  } else if (creditFindings.length === 0 && finFindings.length > 1) {
    creditFindings = finFindings.splice(Math.ceil(finFindings.length / 2));
  }

  const ds = ai.deal_structuring || {};
  const reqDocs = (Array.isArray(ds.required_documents) && ds.required_documents.length > 0)
    ? ds.required_documents
    : (ai.committee_due_diligence_questions || []).map((q) => ({
        title: `Klarifikasi & Bukti (${q.target || 'Debitur'})`,
        detail: `${q.question}${q.red_flag_if ? ` — Red Flag: ${q.red_flag_if}` : ''}`
      }));

  const mitList = [];
  (ds.conditions_precedent || []).forEach((cp) => mitList.push({ title: 'Syarat Pra-Polis', detail: cp }));
  (ds.financial_covenants || []).forEach((fc) => mitList.push({ title: `Covenant ${fc.metric} (${fc.threshold})`, detail: fc.rationale }));
  (ds.monitoring_protocol || []).forEach((mp) => mitList.push({ title: 'Protokol Monitoring', detail: mp }));

  return `
    <div style="border:1px solid #cbd5e1; border-radius:7px; padding:0.65rem; background:#fff;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; border-bottom:2px solid var(--askrindo-blue); padding-bottom:0.25rem; margin-bottom:0.45rem;">
        <h3 style="color:var(--askrindo-navy); font-size:0.88rem; margin:0;">
          I. CRITICAL POINTS (Analisa Mendalam Live ASCA Cognitive AI)
        </h3>
        <span style="font-size:0.64rem; font-weight:800; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:1px 8px; border-radius:99px;">Live AI Forensik</span>
      </div>
      <div class="grid-2" style="gap:0.55rem;">
        <div style="background:#fef2f2; padding:0.55rem; border-radius:6px; border-left:3.5px solid #dc2626;">
          <h4 style="color:#991b1b; font-size:0.82rem; font-weight:800; margin-bottom:0.25rem;">A. Critical Points Keuangan, Likuiditas &amp; Forensik (${escapeHtmlSafe(proj.companyName)})</h4>
          <ol style="padding-left:1.1rem; display:flex; flex-direction:column; gap:0.35rem;">
            ${finFindings.map((item) => `<li><strong>[${escapeHtmlSafe(item.severity || 'HIGH')}] ${escapeHtmlSafe(item.title)}:</strong> ${escapeHtmlSafe(item.analysis)} <em>(Dampak: ${escapeHtmlSafe(item.impact || '-')})</em></li>`).join('')}
          </ol>
        </div>

        <div style="background:#fffbeb; padding:0.55rem; border-radius:6px; border-left:3.5px solid #f59e0b;">
          <h4 style="color:#92400e; font-size:0.82rem; font-weight:800; margin-bottom:0.25rem;">B. Critical Points Eksposur, Aktuaria &amp; Struktur Kredit (${escapeHtmlSafe(proj.bankName)})</h4>
          <ol style="padding-left:1.1rem; display:flex; flex-direction:column; gap:0.35rem;">
            ${creditFindings.map((item) => `<li><strong>[${escapeHtmlSafe(item.severity || 'HIGH')}] ${escapeHtmlSafe(item.title)}:</strong> ${escapeHtmlSafe(item.analysis)} <em>(Dampak: ${escapeHtmlSafe(item.impact || '-')})</em></li>`).join('')}
          </ol>
        </div>
      </div>
    </div>

    <div style="border:1px solid #cbd5e1; border-radius:7px; padding:0.65rem; background:#fff;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; border-bottom:2px solid var(--askrindo-green); padding-bottom:0.25rem; margin-bottom:0.45rem;">
        <h3 style="color:var(--askrindo-navy); font-size:0.88rem; margin:0;">
          II. INFORMASI WAJIB UNDERWRITER &amp; KETENTUAN MITIGASI RISIKO (LIVE AI COVENANTS)
        </h3>
        <span style="font-size:0.64rem; font-weight:800; background:#dcfce7; color:#15803d; border:1px solid #86efac; padding:1px 8px; border-radius:99px;">Spesifik Kasus Debitur</span>
      </div>
      <div class="grid-2" style="gap:0.55rem;">
        <div style="background:#f8fafc; padding:0.55rem; border-radius:6px; border:1px solid var(--border-color);">
          <h4 style="color:var(--askrindo-blue); font-size:0.82rem; font-weight:800; margin-bottom:0.25rem;">A. Informasi, Dokumen &amp; Klarifikasi Wajib Diminta</h4>
          <ol style="padding-left:1.1rem; display:flex; flex-direction:column; gap:0.32rem;">
            ${reqDocs.map((info) => `<li><strong>${escapeHtmlSafe(info.title)}:</strong> ${escapeHtmlSafe(info.detail)}</li>`).join('')}
          </ol>
        </div>

        <div style="background:#f0fdf4; padding:0.55rem; border-radius:6px; border:1px solid #bbf7d0;">
          <h4 style="color:#166534; font-size:0.82rem; font-weight:800; margin-bottom:0.25rem;">B. Syarat &amp; Mitigasi Asuransi Kredit Askrindo (Live AI)</h4>
          <ol style="padding-left:1.1rem; display:flex; flex-direction:column; gap:0.32rem;">
            ${mitList.map((mit) => `<li><strong>${escapeHtmlSafe(mit.title)}:</strong> ${escapeHtmlSafe(mit.detail)}</li>`).join('')}
          </ol>
        </div>
      </div>
    </div>
  `;
}

// LIVE AI Bagian VII (Critical Points & Mitigasi) untuk Cetakan PDF (Review Analisa)
function renderPrintableAICriticalMitigationHTML(proj, m) {
  const ai = proj && proj.aiAnalysis && proj.aiAnalysis.data ? proj.aiAnalysis.data : null;
  if (!ai || !Array.isArray(ai.forensic_findings) || ai.forensic_findings.length === 0) return null;
  const ds = ai.deal_structuring || {};
  const mitPoints = [
    ...(ds.conditions_precedent || []),
    ...(ds.financial_covenants || []).map((fc) => `${fc.metric}: ${fc.threshold} (${fc.rationale})`),
    ...(ds.monitoring_protocol || [])
  ];

  return `
    <div class="grid-2" style="margin-bottom:0.6rem; font-size:0.68rem;">
      <div style="border:1px solid var(--border-color); border-radius:6px; padding:0.45rem;">
        <div style="font-weight:700; color:#991b1b; margin-bottom:0.18rem;">VII. Ringkasan Critical Points (Temuan Forensik ASCA Cognitive AI):</div>
        <ul style="padding-left:1.1rem; margin:0;">
          ${ai.forensic_findings.map((f) => `<li><strong>[${escapeHtmlSafe(f.severity || 'HIGH')}] ${escapeHtmlSafe(f.title)}</strong> &mdash; ${escapeHtmlSafe(f.impact || f.analysis)}</li>`).join('')}
        </ul>
      </div>
      <div style="border:1px solid var(--border-color); border-radius:6px; padding:0.45rem;">
        <div style="font-weight:700; color:#166534; margin-bottom:0.18rem;">Syarat &amp; Mitigasi Asuransi Kredit (Covenants Khusus Live AI):</div>
        <ul style="padding-left:1.1rem; margin:0;">
          ${mitPoints.slice(0, 8).map((pt) => `<li>${escapeHtmlSafe(pt)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

// LIVE AI Bagian VIII Opsi Persetujuan Bersyarat untuk Cetakan PDF (Review Analisa)
function renderPrintableAIConditionalApprovalHTML(proj, m) {
  const ai = proj && proj.aiAnalysis && proj.aiAnalysis.data ? proj.aiAnalysis.data : null;
  if (!ai) return null;
  const covenants = extractAIConditionalCovenants(proj, m, ai);
  if (covenants.length === 0) return null;

  const u = resolveUnifiedUnderwritingDecision(proj, m);
  const covPct = u.coveragePct;
  const borderCol = u.isLayak ? '#86efac' : (u.isTolak ? '#fca5a5' : '#93c5fd');
  const titleCol = u.isLayak ? '#166534' : '#0f766e';
  const heading = u.isLayak
    ? `REKOMENDASI PERSETUJUAN PENJAMINAN KREDIT ASKRINDO &mdash; TERPADU AI (COVERAGE ${covPct}% | BANK ${100 - covPct}%):`
    : (u.isTolak
        ? `OPSI ALTERNATIF PERSETUJUAN BERSYARAT KOMITE ASKRINDO &mdash; TERPADU AI (MAKS COVERAGE ${covPct}% | BANK ${100 - covPct}%):`
        : `STRUKTUR &amp; COVENANTS PERSETUJUAN BERSYARAT KETAT ASKRINDO &mdash; TERPADU AI (COVERAGE ${covPct}% | BANK ${100 - covPct}%):`);

  return `
    <div style="border-top:1px dashed ${borderCol}; padding-top:0.35rem; margin-top:0.35rem;">
      <div style="font-weight:800; font-size:0.75rem; color:${titleCol}; margin-bottom:0.2rem;">
        ${heading}
      </div>
      <div style="font-size:0.7rem; color:#1e293b; line-height:1.38;">
        ${u.isLayak
          ? `Berdasarkan sintesis terpadu data kuantitatif &amp; ASCA Cognitive AI atas data riil <strong>${escapeHtmlSafe(proj.companyName)}</strong>, penjaminan direkomendasikan dengan ketentuan berikut:`
          : `Sesuai kesimpulan persetujuan bersyarat bersama <strong>${escapeHtmlSafe(proj.bankName)}</strong> (porsi penjaminan Askrindo <strong>${covPct}%</strong> / Risk-Sharing Bank <strong>${100 - covPct}%</strong>), transaksi <strong>WAJIB</strong> memenuhi <strong>${covenants.length} Syarat &amp; Covenants Khusus hasil rumusan Live AI</strong> berikut:`}
        <ol style="margin:0.22rem 0 0.3rem 1.15rem; padding:0;">
          ${covenants.map((c) => `<li><strong>${escapeHtmlSafe(c.title)} (${escapeHtmlSafe(c.badge)}):</strong> ${escapeHtmlSafe(c.detail)}</li>`).join('')}
        </ol>
      </div>
    </div>
  `;
}

// ============================================================================
// 11. WELCOME HUB PORTFOLIO RISK BAR & FILTER ENHANCEMENT
// ============================================================================
function renderHubPortfolioBarHTML(allProjects, stats) {
  const total = Math.max(1, allProjects.length);
  const pLayak = (stats.cntLayak / total) * 100;
  const pBersyarat = (stats.cntBersyarat / total) * 100;
  const pTolak = (stats.cntTolak / total) * 100;
  const pPending = (stats.cntPending / total) * 100;
  const aiCount = allProjects.filter(p => p.aiAnalysis && p.aiAnalysis.data).length;

  return `
    <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:0.85rem 1.1rem; margin-bottom:0.9rem; box-shadow:0 2px 6px rgba(15,23,42,0.04);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.5rem;">
        <div style="font-size:0.8rem; font-weight:800; color:#0a2540; display:flex; align-items:center; gap:6px;">
          ${AI_ICONS.chart}
          <span>Distribusi Kualitas Risiko Portofolio (${allProjects.length} Debitur &bull; ${aiCount} Teranalisa Live AI)</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
          ${[
            { k: 'ALL', l: `Semua (${allProjects.length})` },
            { k: 'layak', l: `Layak (${stats.cntLayak})` },
            { k: 'bersyarat', l: `Bersyarat (${stats.cntBersyarat})` },
            { k: 'tolak', l: `Tolak (${stats.cntTolak})` },
            { k: 'pending', l: `Pending (${stats.cntPending})` }
          ].map(f => `
            <button type="button" onclick="filterHubProjects('${f.k}')" class="glossary-filter-pill ${currentHubFilter === f.k ? 'active' : ''}" style="font-size:0.68rem; padding:2px 9px;">${f.l}</button>
          `).join('')}
        </div>
      </div>
      <div style="height:10px; border-radius:99px; overflow:hidden; display:flex; background:#f1f5f9;">
        ${pLayak > 0 ? `<div style="width:${pLayak.toFixed(1)}%; background:#16a34a;" title="Layak: ${stats.cntLayak}"></div>` : ''}
        ${pBersyarat > 0 ? `<div style="width:${pBersyarat.toFixed(1)}%; background:#f59e0b;" title="Bersyarat: ${stats.cntBersyarat}"></div>` : ''}
        ${pTolak > 0 ? `<div style="width:${pTolak.toFixed(1)}%; background:#dc2626;" title="Tolak: ${stats.cntTolak}"></div>` : ''}
        ${pPending > 0 ? `<div style="width:${pPending.toFixed(1)}%; background:#94a3b8;" title="Pending: ${stats.cntPending}"></div>` : ''}
      </div>
    </div>
  `;
}

function filterHubProjects(statusKey) {
  currentHubFilter = statusKey;
  document.querySelectorAll('.hub-project-card').forEach(card => {
    if (statusKey === 'ALL') {
      card.style.display = '';
    } else {
      card.style.display = card.classList.contains(statusKey) ? '' : 'none';
    }
  });
  // Update active pill styling
  document.querySelectorAll('#welcomeHubView .glossary-filter-pill').forEach(btn => {
    const oc = btn.getAttribute('onclick') || '';
    btn.classList.toggle('active', oc.includes(`'${statusKey}'`));
  });
}

// ============================================================================
// 12. INTERACTIVE LIVE AI UNDERWRITING COPILOT CHAT DRAWER
// ============================================================================
function openAICopilot() {
  const drawer = document.getElementById('aiCopilotDrawer');
  const backdrop = document.getElementById('aiCopilotBackdrop');
  if (!drawer) return;
  aiCopilotOpen = true;
  drawer.classList.add('open');
  if (backdrop) backdrop.classList.add('open');
  const proj = getActiveProject();
  const m = proj ? computeDCCSWCM(proj) : null;
  syncCopilotProjectContext(proj, m);
  setTimeout(() => {
    const inp = document.getElementById('aiCopilotInput');
    if (inp) inp.focus();
  }, 150);
}

function closeAICopilot() {
  const drawer = document.getElementById('aiCopilotDrawer');
  const backdrop = document.getElementById('aiCopilotBackdrop');
  aiCopilotOpen = false;
  if (drawer) drawer.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
}

function clearAICopilotHistory() {
  const proj = getActiveProject();
  if (!proj) return;
  aiCopilotHistories[proj.id] = [];
  syncCopilotProjectContext(proj, computeDCCSWCM(proj));
  showToast('Riwayat percakapan Copilot dibersihkan.');
}

function syncCopilotProjectContext(proj, m) {
  const titleEl = document.getElementById('aiCopilotContextBadge');
  const chipsEl = document.getElementById('aiCopilotQuickChips');
  const bodyEl = document.getElementById('aiCopilotMessages');
  if (!bodyEl) return;

  if (!proj) {
    if (titleEl) titleEl.textContent = 'Belum ada kasus aktif';
    if (chipsEl) chipsEl.innerHTML = '';
    bodyEl.innerHTML = '<div style="text-align:center; padding:2rem 1rem; color:#64748b; font-size:0.8rem;">Pilih atau buat proyek analisa terlebih dahulu untuk berdiskusi dengan ASCA AI Copilot.</div>';
    return;
  }

  if (titleEl) {
    titleEl.textContent = `${proj.companyName} (${m && m.hasFinancials ? `Rating ${m.shortGrade} • ${m.score}/100` : 'Belum Ada Lapkeu'})`;
  }

  if (chipsEl) {
    const prompts = [
      `Mengapa rating ${proj.companyName} adalah ${m?.shortGrade || '-'} dan 3 langkah tercepat menaikkan skornya?`,
      `Apakah tarif IJP ${m?.ijpRate || '-'} menutup Expected Loss (EL) untuk kasus ini?`,
      `Buatkan draft surat/email klarifikasi resmi ke ${proj.bankName || 'Bank Mitra'} terkait temuan kritis debitur ini.`,
      `Simulasikan dampak jika omzet turun 20% dan piutang (DOR) melambat +30 hari.`,
      `Susun 5 argumen kuat untuk paparan Komite Pemutus Asuransi Kredit.`
    ];
    chipsEl.innerHTML = prompts.map((p, idx) => `
      <button type="button" class="ai-chip-btn" onclick="sendAICopilotMessage(${JSON.stringify(p).replace(/"/g, '&quot;')})">${idx === 0 ? 'Bedah Rating' : (idx === 1 ? 'Cek Aktuaria EL vs IJP' : (idx === 2 ? 'Draft Email ke Bank' : (idx === 3 ? 'Simulasi Shock -20%' : 'Argumen Komite')))}</button>
    `).join('');
  }

  const history = aiCopilotHistories[proj.id] || [];
  if (history.length === 0) {
    bodyEl.innerHTML = `
      <div class="ai-msg ai-msg-assistant">
        <div class="ai-msg-meta">ASCA AI Credit Copilot</div>
        <div>Halo! Saya sudah membaca seluruh data riil <strong>${escapeHtmlSafe(proj.companyName)}</strong> (${escapeHtmlSafe(proj.sector || '-')}, Plafond ${fmtRp(proj.requestedPlafond, true)}, Bank ${escapeHtmlSafe(proj.bankName || '-')}). Silakan ajukan pertanyaan apapun — mulai dari bedah rasio forensik, simulasi <em>what-if</em>, negosiasi covenants, hingga penyusunan draft surat ke bank mitra.</div>
      </div>
    `;
  } else {
    bodyEl.innerHTML = history.map((msg, idx) => `
      <div class="ai-msg ${msg.role === 'user' ? 'ai-msg-user' : 'ai-msg-assistant'}">
        <div class="ai-msg-meta">
          <span>${msg.role === 'user' ? 'Anda (Underwriter)' : 'ASCA AI Copilot'}</span>
          ${msg.role === 'assistant' ? `<button type="button" onclick="appendCopilotReplyToNotes(${idx})" style="background:none; border:none; color:#0284c7; cursor:pointer; font-size:0.65rem; font-weight:700; text-decoration:underline;">+ Ke Catatan Nota</button>` : ''}
        </div>
        <div>${msg.role === 'user' ? escapeHtmlSafe(msg.text) : renderSimpleMarkdown(msg.text)}</div>
      </div>
    `).join('');
  }
  bodyEl.scrollTop = bodyEl.scrollHeight;
}

function appendCopilotReplyToNotes(msgIdx) {
  const proj = getActiveProject();
  if (!proj) return;
  const history = aiCopilotHistories[proj.id] || [];
  const msg = history[msgIdx];
  if (!msg) return;
  proj.customNotes = proj.customNotes ? (proj.customNotes + '\n\n[Copilot Insight]\n' + msg.text) : ('[Copilot Insight]\n' + msg.text);
  saveProjectsToStorage();
  const m = computeDCCSWCM(proj);
  renderCaseStudyQATab(proj, m);
  renderPrintableReport(proj, m);
  showToast('Jawaban AI Copilot ditambahkan ke Catatan Underwriter!');
}

async function sendAICopilotMessage(presetText = null) {
  const proj = getActiveProject();
  if (!proj) {
    showToast('Pilih proyek analisa terlebih dahulu.');
    return;
  }
  if (aiCopilotInFlight) return;

  const inp = document.getElementById('aiCopilotInput');
  const userMsg = (presetText !== null ? presetText : (inp?.value || '')).trim();
  if (!userMsg) return;
  if (inp && presetText === null) inp.value = '';

  if (!aiCopilotHistories[proj.id]) aiCopilotHistories[proj.id] = [];
  aiCopilotHistories[proj.id].push({ role: 'user', text: userMsg });

  const m = computeDCCSWCM(proj);
  const q = m && m.hasFinancials ? computeForensicQuantSuite(proj, m) : null;
  syncCopilotProjectContext(proj, m);

  const bodyEl = document.getElementById('aiCopilotMessages');
  if (bodyEl) {
    const typing = document.createElement('div');
    typing.id = 'aiCopilotTyping';
    typing.className = 'ai-msg ai-msg-assistant';
    typing.innerHTML = '<div class="ai-msg-meta">ASCA AI Copilot</div><div style="color:#64748b; font-style:italic;">Sedang menghitung &amp; merumuskan jawaban berbasis data riil...</div>';
    bodyEl.appendChild(typing);
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  aiCopilotInFlight = true;
  try {
    const dossier = m && m.hasFinancials ? buildCompleteDebtorDossier(proj, m, q) : { profil_debitur: proj };
    const sysInst = `Anda adalah ASCA AI Copilot, asisten senior underwriting asuransi kredit PT Askrindo (Persero).
Jawab pertanyaan underwriter dalam Bahasa Indonesia yang cerdas, tajam, ringkas namun substantif, dan 100% mengacu pada angka riil dari data debitur berikut:

${JSON.stringify(dossier)}

Aturan:
- Selalu sebutkan angka nyata (Rp, %, hari, rasio) dari data debitur saat berargumen.
- Perhatikan faktor eksternal & makroekonomi pada tahun laporan keuangan (termasuk dampak COVID-19/PPKM, kurs/komoditas, serta data pemulihan/laba interim terbaru bila tersedia) dan bedakan risiko temporer vs struktural.
- Jaga REALISME KOMERSIAL: jangan pernah menyarankan coverage 0% pada opsi persetujuan bersyarat (gunakan risk-sharing 35%-75%) dan jangan menyarankan syarat mustahil seperti meminta debitur menyetor modal tunai raksasa padahal debitur sedang mengajukan kredit.
- Jika diminta simulasi what-if, hitung angka proyeksinya secara matematis dan tampilkan perbandingan Sebelum vs Sesudah.
- Jika diminta draft surat/email/argumen komite, tulis dalam format korporat formal PT Askrindo yang siap pakai.
- Aturan format teks: gunakan **tebal** untuk penekanan poin penting, JANGAN membungkus seluruh paragraf dengan tanda bintang (*...*), dan JANGAN menyisipkan italic (*) di dalam teks tebal (**...**).`;

    const recentTurns = aiCopilotHistories[proj.id].slice(-8).map(turn => ({
      role: turn.role === 'user' ? 'user' : 'model',
      parts: [{ text: turn.text }]
    }));

    const res = await callGeminiAI(recentTurns, {
      expectJson: false,
      temperature: 0.4,
      maxOutputTokens: 2048,
      systemInstruction: sysInst
    });

    aiCopilotHistories[proj.id].push({ role: 'assistant', text: res.text, model: res.modelUsed });
  } catch (err) {
    aiCopilotHistories[proj.id].push({
      role: 'assistant',
      text: `Maaf, terjadi kendala koneksi AI: ${err.message || 'Unknown error'}. Silakan coba lagi atau periksa konfigurasi Gemini API Key di Pengaturan Akun.`
    });
  } finally {
    aiCopilotInFlight = false;
    syncCopilotProjectContext(proj, m);
  }
}

// ============================================================================
// 13. AI ENGINE SETTINGS (CUSTOM GEMINI API KEY & LIVE CONNECTION TEST)
// ============================================================================
function saveCustomGeminiApiKey() {
  const inp = document.getElementById('inp_customGeminiApiKey');
  const statusEl = document.getElementById('geminiKeyStatusMsg');
  if (!inp) return;
  const val = inp.value.trim();
  if (val) {
    localStorage.setItem('gemini_api_key', val);
    if (statusEl) statusEl.innerHTML = '<span style="color:#15803d; font-weight:700;">API Key pribadi tersimpan! Sistem akan memprioritaskan key Anda.</span>';
    showToast('Gemini API Key pribadi berhasil disimpan.');
  } else {
    localStorage.removeItem('gemini_api_key');
    if (statusEl) statusEl.innerHTML = '<span style="color:#0369a1; font-weight:700;">Kembali menggunakan Built-In Gemini API Key ASCA.</span>';
    showToast('Menggunakan Built-In Gemini API Key ASCA.');
  }
}

async function testGeminiAIConnection() {
  const statusEl = document.getElementById('geminiKeyStatusMsg');
  if (statusEl) statusEl.innerHTML = '<span style="color:#0284c7; font-weight:700;">Menguji koneksi live ke Google Gemini API...</span>';
  try {
    const res = await callGeminiAI(
      [{ role: 'user', parts: [{ text: 'Balas JSON saja: {"status":"OK"}' }] }],
      { expectJson: true, timeoutMs: 12000, maxOutputTokens: 64 }
    );
    if (statusEl) {
      statusEl.innerHTML = `<span style="color:#15803d; font-weight:800;">Terhubung Live! ASCA AI Engine Aktif (${res.latencyMs} ms)</span>`;
    }
    showToast(`Koneksi ASCA Live AI Engine OK (${res.latencyMs} ms)!`);
  } catch (err) {
    if (statusEl) {
      statusEl.innerHTML = `<span style="color:#dc2626; font-weight:700;">Gagal: ${escapeHtmlSafe(err.message)}</span>`;
    }
  }
}

// Pre-fill custom API key field whenever User Settings modal opens
document.addEventListener('click', (e) => {
  if (e.target && e.target.closest && e.target.closest('[onclick*="openUserSettingsModal"]')) {
    setTimeout(() => {
      const inp = document.getElementById('inp_customGeminiApiKey');
      if (inp) inp.value = localStorage.getItem('gemini_api_key') || '';
    }, 60);
  }
});

// Close Copilot on ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && aiCopilotOpen) {
    closeAICopilot();
  }
});

// Mock data for the Analyst Tracker demo

export const analysts = [
  {
    id: 'macro-mike',
    name: 'Macro Mike',
    email: 'newsletter@macromike.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
    bio: 'Former hedge fund PM. Macro & rates specialist.',
    totalCalls: 47,
    correctCalls: 34,
    accuracyPct: 72.3,
    hypotheticalPnl: 847.50,
    streak: 3, // current winning streak
    tags: ['macro', 'rates', 'fx'],
  },
  {
    id: 'crypto-kate',
    name: 'Crypto Kate',
    email: 'kate@cryptoinsights.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kate',
    bio: 'On-chain analyst. DeFi & L1 focus.',
    totalCalls: 63,
    correctCalls: 43,
    accuracyPct: 68.2,
    hypotheticalPnl: 612.30,
    streak: -2, // losing streak
    tags: ['crypto', 'defi', 'onchain'],
  },
  {
    id: 'chart-master',
    name: 'Chart Master',
    email: 'signals@chartmaster.net',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chart',
    bio: 'Pure technicals. 15 years of pattern trading.',
    totalCalls: 89,
    correctCalls: 54,
    accuracyPct: 60.7,
    hypotheticalPnl: 203.80,
    streak: 1,
    tags: ['technicals', 'patterns', 'stocks'],
  },
  {
    id: 'flow-trader',
    name: 'Flow Trader',
    email: 'flow@optionsflow.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=flow',
    bio: 'Options flow & unusual activity specialist.',
    totalCalls: 52,
    correctCalls: 29,
    accuracyPct: 55.8,
    hypotheticalPnl: -42.20,
    streak: -4,
    tags: ['options', 'flow', 'equities'],
  },
  {
    id: 'quant-queen',
    name: 'Quant Queen',
    email: 'signals@quantqueen.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=queen',
    bio: 'Algorithmic signals. Data-driven entries.',
    totalCalls: 31,
    correctCalls: 24,
    accuracyPct: 77.4,
    hypotheticalPnl: 1203.60,
    streak: 7,
    tags: ['quant', 'algo', 'systematic'],
  },
];

export const calls = [
  // Macro Mike's calls
  {
    id: 'call-001',
    analystId: 'macro-mike',
    asset: 'SPY',
    assetName: 'S&P 500 ETF',
    direction: 'BULL',
    entryPrice: 445.20,
    targetPrice: 465.00,
    stopLoss: 438.00,
    callDate: '2024-01-15T09:30:00Z',
    status: 'WON',
    outcomePrice: 467.50,
    outcomeDate: '2024-02-01T16:00:00Z',
    pnlPercent: 5.0,
    sourceSnippet: 'SPY looks ready to break out above the 445 resistance. Target 465 with stop at 438. Risk/reward is favorable here.',
  },
  {
    id: 'call-002',
    analystId: 'macro-mike',
    asset: 'TLT',
    assetName: '20+ Year Treasury ETF',
    direction: 'BULL',
    entryPrice: 92.50,
    targetPrice: 100.00,
    stopLoss: 89.00,
    callDate: '2024-01-20T10:00:00Z',
    status: 'LOST',
    outcomePrice: 88.20,
    outcomeDate: '2024-02-10T16:00:00Z',
    pnlPercent: -4.6,
    sourceSnippet: 'Bonds are oversold. TLT should bounce from here as rate cut expectations build.',
  },
  {
    id: 'call-003',
    analystId: 'macro-mike',
    asset: 'GLD',
    assetName: 'Gold ETF',
    direction: 'BULL',
    entryPrice: 185.00,
    targetPrice: 195.00,
    stopLoss: 180.00,
    callDate: '2024-02-01T11:00:00Z',
    status: 'WON',
    outcomePrice: 198.30,
    outcomeDate: '2024-03-01T16:00:00Z',
    pnlPercent: 7.2,
    sourceSnippet: 'Gold is my top conviction trade for Q1. Central bank buying + geopolitical risk = higher prices.',
  },
  {
    id: 'call-004',
    analystId: 'macro-mike',
    asset: 'DXY',
    assetName: 'US Dollar Index',
    direction: 'BEAR',
    entryPrice: 104.50,
    targetPrice: 101.00,
    stopLoss: 106.00,
    callDate: '2024-02-15T09:00:00Z',
    status: 'OPEN',
    outcomePrice: null,
    outcomeDate: null,
    pnlPercent: null,
    sourceSnippet: 'Dollar weakness ahead as Fed pivots. Short DXY with 101 target.',
  },

  // Crypto Kate's calls
  {
    id: 'call-005',
    analystId: 'crypto-kate',
    asset: 'BTC',
    assetName: 'Bitcoin',
    direction: 'BULL',
    entryPrice: 42000,
    targetPrice: 52000,
    stopLoss: 38000,
    callDate: '2024-01-10T08:00:00Z',
    status: 'WON',
    outcomePrice: 53200,
    outcomeDate: '2024-02-20T08:00:00Z',
    pnlPercent: 26.7,
    sourceSnippet: 'ETF approval is imminent. BTC will rip to 50k+ on the news. Accumulate here.',
  },
  {
    id: 'call-006',
    analystId: 'crypto-kate',
    asset: 'ETH',
    assetName: 'Ethereum',
    direction: 'BULL',
    entryPrice: 2250,
    targetPrice: 2800,
    stopLoss: 2000,
    callDate: '2024-01-12T10:00:00Z',
    status: 'WON',
    outcomePrice: 2950,
    outcomeDate: '2024-02-25T10:00:00Z',
    pnlPercent: 31.1,
    sourceSnippet: 'ETH/BTC ratio is bottoming. Dencun upgrade catalyst ahead. Long ETH.',
  },
  {
    id: 'call-007',
    analystId: 'crypto-kate',
    asset: 'SOL',
    assetName: 'Solana',
    direction: 'BULL',
    entryPrice: 95,
    targetPrice: 150,
    stopLoss: 75,
    callDate: '2024-01-25T12:00:00Z',
    status: 'WON',
    outcomePrice: 175,
    outcomeDate: '2024-03-10T12:00:00Z',
    pnlPercent: 84.2,
    sourceSnippet: 'SOL is the momentum play. Network activity exploding. Targeting 150.',
  },
  {
    id: 'call-008',
    analystId: 'crypto-kate',
    asset: 'AVAX',
    assetName: 'Avalanche',
    direction: 'BULL',
    entryPrice: 38,
    targetPrice: 55,
    stopLoss: 32,
    callDate: '2024-02-05T14:00:00Z',
    status: 'LOST',
    outcomePrice: 31,
    outcomeDate: '2024-02-20T14:00:00Z',
    pnlPercent: -18.4,
    sourceSnippet: 'AVAX undervalued relative to SOL. Gaming narrative picking up.',
  },
  {
    id: 'call-009',
    analystId: 'crypto-kate',
    asset: 'BTC',
    assetName: 'Bitcoin',
    direction: 'BEAR',
    entryPrice: 63000,
    targetPrice: 55000,
    stopLoss: 67000,
    callDate: '2024-03-15T08:00:00Z',
    status: 'OPEN',
    outcomePrice: null,
    outcomeDate: null,
    pnlPercent: null,
    sourceSnippet: 'Short-term bearish. Halving is priced in. Expecting a pullback to 55k.',
  },

  // Chart Master's calls
  {
    id: 'call-010',
    analystId: 'chart-master',
    asset: 'NVDA',
    assetName: 'NVIDIA',
    direction: 'BULL',
    entryPrice: 480,
    targetPrice: 600,
    stopLoss: 440,
    callDate: '2024-01-08T09:30:00Z',
    status: 'WON',
    outcomePrice: 680,
    outcomeDate: '2024-02-22T16:00:00Z',
    pnlPercent: 41.7,
    sourceSnippet: 'NVDA breaking out of bull flag. Classic continuation pattern. Target 600.',
  },
  {
    id: 'call-011',
    analystId: 'chart-master',
    asset: 'AAPL',
    assetName: 'Apple',
    direction: 'BEAR',
    entryPrice: 195,
    targetPrice: 175,
    stopLoss: 202,
    callDate: '2024-01-22T09:30:00Z',
    status: 'LOST',
    outcomePrice: 205,
    outcomeDate: '2024-02-15T16:00:00Z',
    pnlPercent: -5.1,
    sourceSnippet: 'AAPL head and shoulders forming. Short with 175 target.',
  },
  {
    id: 'call-012',
    analystId: 'chart-master',
    asset: 'TSLA',
    assetName: 'Tesla',
    direction: 'BULL',
    entryPrice: 185,
    targetPrice: 220,
    stopLoss: 170,
    callDate: '2024-02-01T09:30:00Z',
    status: 'LOST',
    outcomePrice: 165,
    outcomeDate: '2024-02-28T16:00:00Z',
    pnlPercent: -10.8,
    sourceSnippet: 'TSLA double bottom at 180. Reversal incoming.',
  },
  {
    id: 'call-013',
    analystId: 'chart-master',
    asset: 'META',
    assetName: 'Meta Platforms',
    direction: 'BULL',
    entryPrice: 395,
    targetPrice: 480,
    stopLoss: 365,
    callDate: '2024-02-10T09:30:00Z',
    status: 'WON',
    outcomePrice: 505,
    outcomeDate: '2024-03-05T16:00:00Z',
    pnlPercent: 27.8,
    sourceSnippet: 'META cup and handle breakout. Strong momentum. Target 480.',
  },

  // Flow Trader's calls
  {
    id: 'call-014',
    analystId: 'flow-trader',
    asset: 'AMD',
    assetName: 'AMD',
    direction: 'BULL',
    entryPrice: 145,
    targetPrice: 180,
    stopLoss: 130,
    callDate: '2024-01-18T10:00:00Z',
    status: 'LOST',
    outcomePrice: 125,
    outcomeDate: '2024-02-05T16:00:00Z',
    pnlPercent: -13.8,
    sourceSnippet: 'Massive call buying in AMD Feb 180s. Smart money loading.',
  },
  {
    id: 'call-015',
    analystId: 'flow-trader',
    asset: 'SPY',
    assetName: 'S&P 500 ETF',
    direction: 'BEAR',
    entryPrice: 475,
    targetPrice: 450,
    stopLoss: 485,
    callDate: '2024-02-20T11:00:00Z',
    status: 'LOST',
    outcomePrice: 490,
    outcomeDate: '2024-03-01T16:00:00Z',
    pnlPercent: -3.2,
    sourceSnippet: 'Huge put flow in SPY. Institutions hedging hard. Short.',
  },
  {
    id: 'call-016',
    analystId: 'flow-trader',
    asset: 'GOOGL',
    assetName: 'Alphabet',
    direction: 'BULL',
    entryPrice: 140,
    targetPrice: 160,
    stopLoss: 132,
    callDate: '2024-02-25T10:00:00Z',
    status: 'WON',
    outcomePrice: 165,
    outcomeDate: '2024-03-20T16:00:00Z',
    pnlPercent: 17.9,
    sourceSnippet: 'Unusual call activity in GOOGL. Following the flow.',
  },

  // Quant Queen's calls
  {
    id: 'call-017',
    analystId: 'quant-queen',
    asset: 'QQQ',
    assetName: 'Nasdaq 100 ETF',
    direction: 'BULL',
    entryPrice: 405,
    targetPrice: 440,
    stopLoss: 390,
    callDate: '2024-01-05T09:30:00Z',
    status: 'WON',
    outcomePrice: 448,
    outcomeDate: '2024-02-15T16:00:00Z',
    pnlPercent: 10.6,
    sourceSnippet: 'Momentum factor triggering long signal on QQQ. Algo entry.',
  },
  {
    id: 'call-018',
    analystId: 'quant-queen',
    asset: 'IWM',
    assetName: 'Russell 2000 ETF',
    direction: 'BULL',
    entryPrice: 195,
    targetPrice: 215,
    stopLoss: 185,
    callDate: '2024-01-28T09:30:00Z',
    status: 'WON',
    outcomePrice: 220,
    outcomeDate: '2024-03-10T16:00:00Z',
    pnlPercent: 12.8,
    sourceSnippet: 'Small caps mean reversion signal. IWM long.',
  },
  {
    id: 'call-019',
    analystId: 'quant-queen',
    asset: 'XLE',
    assetName: 'Energy Select ETF',
    direction: 'BULL',
    entryPrice: 82,
    targetPrice: 92,
    stopLoss: 77,
    callDate: '2024-02-08T09:30:00Z',
    status: 'WON',
    outcomePrice: 94,
    outcomeDate: '2024-03-15T16:00:00Z',
    pnlPercent: 14.6,
    sourceSnippet: 'Energy sector momentum score spiking. XLE long.',
  },
  {
    id: 'call-020',
    analystId: 'quant-queen',
    asset: 'BTC',
    assetName: 'Bitcoin',
    direction: 'BULL',
    entryPrice: 51000,
    targetPrice: 68000,
    stopLoss: 45000,
    callDate: '2024-02-28T08:00:00Z',
    status: 'OPEN',
    outcomePrice: null,
    outcomeDate: null,
    pnlPercent: null,
    sourceSnippet: 'BTC volatility compression signal. Breakout imminent. Long.',
  },
];

// Aggregate sentiment by asset
export function getAssetSentiment() {
  const sentimentMap = {};

  calls.forEach(call => {
    if (!sentimentMap[call.asset]) {
      sentimentMap[call.asset] = {
        asset: call.asset,
        assetName: call.assetName,
        bullCount: 0,
        bearCount: 0,
        analysts: [],
      };
    }

    if (call.direction === 'BULL') {
      sentimentMap[call.asset].bullCount++;
    } else {
      sentimentMap[call.asset].bearCount++;
    }

    const analyst = analysts.find(a => a.id === call.analystId);
    if (analyst && !sentimentMap[call.asset].analysts.includes(analyst.name)) {
      sentimentMap[call.asset].analysts.push(analyst.name);
    }
  });

  return Object.values(sentimentMap).map(s => ({
    ...s,
    overall: s.bullCount > s.bearCount ? 'BULLISH' : s.bullCount < s.bearCount ? 'BEARISH' : 'NEUTRAL',
    ratio: s.bullCount / (s.bullCount + s.bearCount),
  })).sort((a, b) => (b.bullCount + b.bearCount) - (a.bullCount + a.bearCount));
}

// Get recent calls (last 7 days simulated)
export function getRecentCalls() {
  return calls
    .filter(c => c.status === 'OPEN' || new Date(c.callDate) > new Date('2024-02-15'))
    .sort((a, b) => new Date(b.callDate) - new Date(a.callDate));
}

// Get analyst by ID
export function getAnalystById(id) {
  return analysts.find(a => a.id === id);
}

// Get calls by analyst
export function getCallsByAnalyst(analystId) {
  return calls
    .filter(c => c.analystId === analystId)
    .sort((a, b) => new Date(b.callDate) - new Date(a.callDate));
}

// Get calls by asset
export function getCallsByAsset(asset) {
  return calls
    .filter(c => c.asset === asset)
    .sort((a, b) => new Date(b.callDate) - new Date(a.callDate));
}

// Calculate hypothetical PnL timeline for an analyst
export function getAnalystPnlTimeline(analystId) {
  const analystCalls = getCallsByAnalyst(analystId)
    .filter(c => c.status !== 'OPEN')
    .sort((a, b) => new Date(a.callDate) - new Date(b.callDate));

  let balance = 100;
  const timeline = [{ date: analystCalls[0]?.callDate || new Date().toISOString(), balance: 100 }];

  analystCalls.forEach(call => {
    if (call.pnlPercent !== null) {
      balance = balance * (1 + call.pnlPercent / 100);
      timeline.push({
        date: call.outcomeDate,
        balance: Math.round(balance * 100) / 100,
        call: call,
      });
    }
  });

  return timeline;
}

// Email digest data (simulated)
export const emailDigest = {
  lastSent: '2024-03-18T08:00:00Z',
  nextScheduled: '2024-03-20T08:00:00Z',
  frequency: 'every_2_days',
  recipientEmail: 'user@example.com',
};

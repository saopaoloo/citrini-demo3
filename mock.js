export const creators = [
  { slug: 'adam-mancini', bio: 'Futures & levels. Macro momentum.', tags: ['futures','macro'] },
  { slug: 'capital-flows', bio: 'Options flows, vol, dealer positioning.', tags: ['options','flows'] },
  { slug: 'citrini', bio: 'Crypto, basis, perp funding, structure.', tags: ['crypto','arbitrage'] },
];

export const trades = {
  'adam-mancini': [
    { id:'t1', symbol:'CME:ES1!', side:'LONG', status:'OPEN', thesis:'Bounce off 20dma into 5500 zone.', tvUrl:'https://www.tradingview.com/chart/?symbol=CME%3AES1!' },
    { id:'t2', symbol:'CME:NQ1!', side:'SHORT', status:'TARGET_HIT', thesis:'Faded into supply.', tvUrl:'https://www.tradingview.com/chart/?symbol=CME%3ANQ1!' },
  ],
  'capital-flows': [
    { id:'t3', symbol:'SPY', side:'LONG', status:'CLOSED', thesis:'Call wall shift + charm.', tvUrl:'https://www.tradingview.com/chart/?symbol=AMEX%3ASPY' },
  ],
  'citrini': [
    { id:'t4', symbol:'BINANCE:BTCUSDT', side:'LONG', status:'OPEN', thesis:'Open interest reset; reclaim of range high.', tvUrl:'https://www.tradingview.com/chart/?symbol=BINANCE%3ABTCUSDT' },
  ]
};

export const posts = {
  'adam-mancini': [
    { id:'p1', title:'Game plan for ES', content:'Watching 5475 → 5520 range.', embeds:['https://www.youtube.com/watch?v=dQw4w9WgXcQ'] }
  ],
  'capital-flows': [
    { id:'p2', title:'Dealer gamma implications', content:'Gamma flip near 5000.', embeds:[] }
  ],
  'citrini': [
    { id:'p3', title:'Funding structure this week', content:'Binance > Bybit > HL.', embeds:['https://www.tradingview.com/chart/?symbol=BINANCE%3ABTCUSDT'] }
  ]
};

export const portfolios = {
  'adam-mancini': [ {symbol:'ES', pct:50}, {symbol:'NQ', pct:30}, {symbol:'CASH', pct:20} ],
  'capital-flows': [ {symbol:'SPY', pct:40}, {symbol:'QQQ', pct:40}, {symbol:'CASH', pct:20} ],
  'citrini': [ {symbol:'BTC', pct:40}, {symbol:'ETH', pct:30}, {symbol:'SOL', pct:20}, {symbol:'USDC', pct:10} ],
};

export const messages = {
  'adam-mancini': [
    {id:'m1', content:'Levels respected today.'},
    {id:'m2', content:'FOMC tomorrow, caution.'},
  ]
};

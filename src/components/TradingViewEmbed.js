'use client';
import { useEffect, useRef } from 'react';

function extract(url) {
  try {
    const u = new URL(url);
    const q = u.searchParams.get('symbol');
    return q || 'BINANCE:BTCUSDT';
  } catch { return 'BINANCE:BTCUSDT'; }
}

export default function TradingViewEmbed({ symbol, tvUrl, height=360 }) {
  const ref = useRef(null);
  useEffect(() => {
    const s = document.createElement('script');
    s.src = 'https://s3.tradingview.com/tv.js';
    s.async = true;
    s.onload = () => {
      const sym = symbol || extract(tvUrl || '');
      // @ts-ignore
      new TradingView.widget({
        autosize: true,
        symbol: sym,
        interval: '60',
        timezone: 'Etc/UTC',
        theme: 'dark',
        style: '1',
        locale: 'en',
        allow_symbol_change: true,
        container_id: 'tvc-'+sym.replace(/[:/]/g,'-')
      });
    };
    if (ref.current) ref.current.appendChild(s);
    return () => { s.remove(); };
  }, [symbol, tvUrl]);
  const id = 'tvc-'+(symbol || tvUrl || 'default').toString().replace(/[:/]/g,'-');
  return <div style={{height}}><div id={id} ref={ref} style={{width:'100%',height:'100%'}} /></div>;
}

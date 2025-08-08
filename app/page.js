export default function Home() {
  return (
    <div className="grid grid2">
      <section className="card">
        <h1 style={{fontSize:28, fontWeight:700, marginBottom:8}}>Substack for traders (demo)</h1>
        <p className="small" style={{marginBottom:12}}>
          Click around a live-feeling prototype: trades with TradingView, portfolio pie, posts with embeds, and chat (mocked).
        </p>
        <div className="row">
          <a href="/discover" className="btn">Discover creators</a>
          <a href="/creator/adam-mancini" className="btn secondary">Open a creator</a>
        </div>
      </section>
      <section className="card">
        <h2 style={{fontSize:18, fontWeight:600, marginBottom:8}}>What’s inside</h2>
        <ul className="small" style={{lineHeight:1.6}}>
          <li>Trades with live TradingView charts</li>
          <li>Portfolio CSV editor (demo) → Pie chart</li>
          <li>Posts with YouTube/Vimeo/TV/image embeds</li>
          <li>Chat list (mocked messages)</li>
        </ul>
      </section>
    </div>
  );
}

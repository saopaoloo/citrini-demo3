'use client';
import { creators, trades, posts, portfolios, messages } from "../../../data/mock";
import TradingViewEmbed from "../../../components/TradingViewEmbed";
import UrlEmbed from "../../../components/UrlEmbed";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#5ac8fa","#8b5cf6","#22d3ee","#f472b6","#f59e0b","#34d399","#e879f9","#60a5fa"];

export default function Creator({ params, searchParams }) {
  const { slug } = params;
  const tab = searchParams?.tab ?? "trades";
  const cp = creators.find(c => c.slug === slug);
  if (!cp) return <div className="card">Creator not found.</div>;

  return (
    <div className="grid" style={{gap:16}}>
      <div className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <div style={{fontSize:22, fontWeight:700}}>@{cp.slug}</div>
          <div className="small">{cp.bio}</div>
        </div>
        <div className="row">
          <a href={`?tab=trades`} className={"pilltab "+(tab==='trades'?'active':'')}>Trades</a>
          <a href={`?tab=portfolio`} className={"pilltab "+(tab==='portfolio'?'active':'')}>Portfolio</a>
          <a href={`?tab=posts`} className={"pilltab "+(tab==='posts'?'active':'')}>Posts</a>
          <a href={`?tab=chat`} className={"pilltab "+(tab==='chat'?'active':'')}>Chat</a>
        </div>
      </div>

      {tab === 'trades' && <Trades slug={slug} />}
      {tab === 'portfolio' && <Portfolio slug={slug} />}
      {tab === 'posts' && <Posts slug={slug} />}
      {tab === 'chat' && <Chat slug={slug} />}
    </div>
  );
}

function Trades({ slug }) {
  const list = trades[slug] ?? [];
  return (
    <div className="grid grid2">
      {list.map(t => (
        <div key={t.id} className="card">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div style={{fontWeight:600}}>{t.symbol} · {t.side}</div>
            <div className="badge">{t.status}</div>
          </div>
          <div style={{marginTop:8}}>
            <TradingViewEmbed symbol={t.symbol} tvUrl={t.tvUrl} height={320} />
          </div>
          <div className="small" style={{marginTop:8}}>{t.thesis}</div>
        </div>
      ))}
    </div>
  );
}

function Posts({ slug }) {
  const list = posts[slug] ?? [];
  return (
    <div className="grid">
      {list.map(p => (
        <article key={p.id} className="card">
          <h3 style={{fontSize:18, fontWeight:600}}>{p.title}</h3>
          <div className="small" style={{whiteSpace:'pre-wrap', margin:'8px 0'}}>{p.content}</div>
          <div className="grid">
            {p.embeds.map((u, i) => <UrlEmbed key={i} url={u} />)}
          </div>
        </article>
      ))}
    </div>
  );
}

function Portfolio({ slug }) {
  const data = portfolios[slug] ?? [];
  return (
    <div className="grid grid2">
      <div className="card">
        <h3 style={{fontSize:16, fontWeight:600, marginBottom:8}}>Composition</h3>
        <div style={{height:320}}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie dataKey="pct" data={data} outerRadius={110} label>
                {data.map((e,i) => <Cell key={i} fill={COLORS[i%COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <table className="table small">
          <tbody>
            {data.map(d => <tr key={d.symbol}><td>{d.symbol}</td><td style={{textAlign:'right'}}>{d.pct}%</td></tr>)}
          </tbody>
        </table>
      </div>
      <div className="card">
        <h3 style={{fontSize:16, fontWeight:600, marginBottom:8}}>Edit (demo)</h3>
        <div className="small">Editing is disabled in demo mode. In the full app this is a CSV textarea that updates the chart.</div>
      </div>
    </div>
  );
}

function Chat({ slug }) {
  const list = messages[slug] ?? [];
  return (
    <div className="card">
      <h3 style={{fontSize:16, fontWeight:600, marginBottom:8}}>Chat (demo)</h3>
      <div style={{display:'flex', flexDirection:'column', gap:8, maxHeight:320, overflow:'auto'}}>
        {list.map(m => <div key={m.id} className="small">{m.content}</div>)}
      </div>
      <div className="row" style={{marginTop:8}}>
        <input className="input" placeholder="Type a message (disabled in demo)" disabled />
        <button className="btn" disabled>Send</button>
      </div>
    </div>
  );
}

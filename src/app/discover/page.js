import { creators } from "../../data/mock";

export default function Discover() {
  return (
    <div className="grid grid2">
      {creators.map(c => (
        <a key={c.slug} href={`/creator/${c.slug}`} className="card" style={{display:'block'}}>
          <div style={{display:'flex', gap:12, alignItems:'center'}}>
            <div style={{width:40, height:40, borderRadius:20, background:'#0e1520'}} />
            <div>
              <div style={{fontWeight:600}}>@{c.slug}</div>
              <div className="small">{c.bio}</div>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}

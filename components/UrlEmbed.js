export default function UrlEmbed({ url }) {
  try {
    const u = new URL(url);
    const host = u.hostname.toLowerCase();
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      const id = u.searchParams.get('v') || u.pathname.split('/').pop();
      return <iframe className="card" style={{width:'100%', aspectRatio:'16/9'}} src={`https://www.youtube.com/embed/${id}`} allowFullScreen />;
    }
    if (host.includes('vimeo.com')) {
      const id = u.pathname.split('/').pop();
      return <iframe className="card" style={{width:'100%', aspectRatio:'16/9'}} src={`https://player.vimeo.com/video/${id}`} allowFullScreen />;
    }
    if (host.includes('tradingview.com')) {
      return <iframe className="card" style={{width:'100%', aspectRatio:'16/9'}} src={url} />;
    }
    if (/\.(png|jpg|jpeg|gif|webp)$/i.test(u.pathname)) {
      return <img src={url} className="card" style={{width:'100%'}} alt="embed" />;
    }
    return <a href={url} target="_blank" rel="noreferrer">{url}</a>;
  } catch {
    return <a href={url} target="_blank" rel="noreferrer">{url}</a>;
  }
}

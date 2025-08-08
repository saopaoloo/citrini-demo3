import './globals.css';

export const metadata = { title: 'citrini (demo)', description: 'Substack for traders — zero-config demo' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="header">
          <div className="container" style={{display:'flex',alignItems:'center',gap:16,padding:'12px 16px'}}>
            <a href="/" style={{fontWeight:700, fontSize:18, color:'#e6edf3'}}>citrini</a>
            <div className="nav" style={{marginLeft:'auto'}}>
              <a href="/discover">Discover</a>
              <a href="/feed">Feed</a>
              <a href="/notifications">Notifications</a>
              <a href="/settings">Settings</a>
            </div>
          </div>
        </div>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}

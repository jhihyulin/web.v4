import { FaEnvelope, FaGithub, FaTelegram } from "react-icons/fa6";

const links = [
  { label: "GitHub", handle: "@jhihyulin", href: "https://github.com/jhihyulin", icon: FaGithub },
  { label: "Telegram", handle: "@jhihyulin", href: "https://t.me/jhihyulin", icon: FaTelegram },
  { label: "Email", handle: "jy@saget.me", href: "mailto:jy@saget.me", icon: FaEnvelope },
] as const;

function App() {
  return (
    <main className="nfc-page">
      <article className="nfc-card" aria-label="Digital name card">
        <div className="card-orbit" aria-hidden="true" />

        <header className="identity">
          <div className="portrait-shell">
            <img src="/avatar.jpg" alt="Thomas Lin" className="portrait" />
          </div>
          <div className="name-stack">
            <h1>Thomas</h1>
          </div>
        </header>

        <nav className="contact-grid" aria-label="Social links">
          {links.map(({ label, handle, href, icon: Icon }, index) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="contact-link"
              style={{ "--index": index } as React.CSSProperties}
              aria-label={`${label}: ${handle}`}
            >
              <span className="contact-icon"><Icon aria-hidden="true" /></span>
              <span className="contact-copy">
                <span className="contact-label">{label}</span>
                <span className="contact-handle">{handle}</span>
              </span>
            </a>
          ))}
        </nav>
      </article>
    </main>
  );
}

export default App;

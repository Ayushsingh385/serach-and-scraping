export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          🔍 <span className="gradient-text">JobAgent AI</span>
        </div>
        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </div>
      <div className="footer-copy">
        © {new Date().getFullYear()} JobAgent AI. Built with intelligence. Powered by passion.
      </div>
    </footer>
  )
}

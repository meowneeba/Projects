import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-left">
          <div className="footer-logo">3D Decor Studio</div>
          <p className="footer-desc">Design your dream space in minutes with our AI-powered 3D visualization tool</p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h3>Features</h3>
            <Link to="/templates">Templates</Link>
            <Link to="/plans">Buy Subscription</Link>
            <Link to="/category">Start Designing</Link>
          </div>
          <div className="footer-column">
            <h3>Resources</h3>
            <Link to="/howitworks">How it Works</Link>
            <Link to="/contactus">Contact Us</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 DecorStudio. All rights reserved.</p>
        <div className="legal-links">
          <Link to="/terms">Terms of Use</Link>
          <span>&nbsp;•&nbsp;</span>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  )
}


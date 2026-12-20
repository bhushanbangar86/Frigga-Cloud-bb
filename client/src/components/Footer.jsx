import { MessageSquareText } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="public-footer">
      <div>
        <Link className="brand" to="/"><span className="brand-mark"><MessageSquareText size={20} /></span><span>quickfix</span></Link>
        <p>Listen carefully. Resolve confidently.</p>
      </div>
      <div className="footer-links">
        <span>Product</span><a href="#features">Features</a><a href="#how-it-works">How it works</a>
      </div>
      <div className="footer-links">
        <span>Explore</span><Link to="/dashboard">Customer</Link><Link to="/admin/dashboard">Admin</Link><Link to="/agent/dashboard">Agent</Link>
      </div>
      <p className="copyright">© 2026 QuickFix</p>
    </footer>
  );
}

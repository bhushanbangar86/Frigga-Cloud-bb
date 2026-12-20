import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="not-found">
      <span>404</span><h1>Page not found</h1><p>The page you requested does not exist in this workspace.</p>
      <Link className="button button-primary" to="/"><ArrowLeft size={16} /> Return home</Link>
    </main>
  );
}

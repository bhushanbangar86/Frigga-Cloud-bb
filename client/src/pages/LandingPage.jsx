import { ArrowRight, BadgeCheck, Clock3, MessagesSquare, ShieldCheck, SlidersHorizontal, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="landing-page">
      <Navbar />
      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <span className="eyebrow"><span /> CUSTOMER SUPPORT, SIMPLIFIED</span>
            <h1>Turn every complaint into a <span>better experience.</span></h1>
            <p>QuickFix gives customers, agents, and administrators one clear place to report, track, and resolve issues with confidence.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/dashboard">Get Started <ArrowRight size={17} /></Link>
              <a className="button button-secondary" href="#how-it-works">See how it works</a>
            </div>
            <div className="hero-proof"><span className="proof-avatars">PS</span><span className="proof-avatars">AK</span><span className="proof-avatars">ZM</span><p><strong>Trusted workflow</strong><small>Clear from report to resolution</small></p></div>
          </div>
          <div className="landing-visual">
            <div className="visual-grid" />
            <div className="visual-card main-visual-card">
              <div className="visual-card-header"><span>Complaint overview</span><span className="live-pill">Live</span></div>
              <div className="visual-chart">
                {[58, 76, 48, 88, 64, 92, 82].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
              </div>
            </div>
            <div className="visual-card floating-visual-card">
              <span className="floating-check"><BadgeCheck size={20} /></span>
              <div><small>Resolution rate</small><strong>94.8%</strong></div>
            </div>
          </div>
        </section>

        <section className="logo-strip" aria-label="Product qualities">
          <span><ShieldCheck size={17} /> Secure</span><span><Zap size={17} /> Fast</span><span><Clock3 size={17} /> Real-time</span><span><MessagesSquare size={17} /> Collaborative</span>
        </section>

        <section className="landing-section" id="features">
          <div className="section-heading"><span>FEATURES</span><h2>One place for every customer concern</h2><p>Simple tools that keep work organized and customers informed.</p></div>
          <div className="feature-grid">
            {[
              [MessagesSquare, "Structured reporting", "Capture the right context with clear categories and priority levels."],
              [SlidersHorizontal, "Smart assignment", "Route requests to the right support agent without extra handoffs."],
              [Clock3, "Real-time progress", "Track status changes and keep every conversation in one timeline."],
            ].map(([Icon, title, text]) => (
              <article className="feature-card" key={title}><span><Icon size={21} /></span><h3>{title}</h3><p>{text}</p><Link to="/dashboard">Explore <ArrowRight size={15} /></Link></article>
            ))}
          </div>
        </section>

        <section className="landing-section how-section" id="how-it-works">
          <div className="section-heading"><span>HOW IT WORKS</span><h2>From concern to resolution</h2></div>
          <div className="steps-grid">
            {[["01", "Report", "Describe the issue and choose a category."], ["02", "Track", "Monitor progress and every status update."], ["03", "Resolve", "Communicate with support until it is fixed."]].map(([number, title, text]) => (
              <article key={number}><strong>{number}</strong><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section className="landing-section benefit-section" id="benefits">
          <div className="benefit-copy"><span>WHY QUICKFIX</span><h2>Better feedback. Faster decisions.</h2><p>Replace scattered emails and manual follow-ups with a consistent, measurable support process.</p></div>
          <div className="benefit-list">
            <div><ShieldCheck /><p><strong>Built for accountability</strong><span>Every update is visible and every owner is clear.</span></p></div>
            <div><Clock3 /><p><strong>Designed for speed</strong><span>Priority signals help urgent issues reach the right person.</span></p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div><span>READY WHEN YOU ARE</span><h2>Make support feel effortless.</h2></div>
          <Link className="button button-white" to="/dashboard">Open QuickFix <ArrowRight size={17} /></Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}

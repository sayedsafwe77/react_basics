import '../assets/css/hero.css';
function Hero(){
    return (
        <>
            <section id="home" className="hero section">
                <div className="container hero-layout">
                <div className="hero-content">
                    <span className="badge">Digital Product Agency</span>
                    <h1>We design and launch products people love to use.</h1>
                    <p>
                    From UX strategy to polished interfaces and scalable development,
                    we partner with ambitious teams to build digital experiences with
                    measurable impact.
                    </p>
                    <div className="hero-actions">
                    <a className="btn btn-primary" href="#portfolio">See Our Work</a>
                    <a className="btn btn-ghost" href="#services">Explore Services</a>
                    </div>
                    <ul className="stats-grid" aria-label="Agency highlights">
                    <li className="card stat-card">
                        <strong>65+</strong>
                        <span>Products Shipped</span>
                    </li>
                    <li className="card stat-card">
                        <strong>98%</strong>
                        <span>Client Retention</span>
                    </li>
                    <li className="card stat-card">
                        <strong>12</strong>
                        <span>Industry Awards</span>
                    </li>
                    </ul>
                </div>
                <aside className="hero-panel card" aria-label="Featured launch">
                    <p className="panel-label">Featured Launch</p>
                    <h2>PulseBoard Analytics</h2>
                    <p>
                    A SaaS dashboard redesign that improved user onboarding by 39% in
                    the first month after release.
                    </p>
                    <ul className="check-list">
                    <li>Research-driven UX flow</li>
                    <li>Reusable design system</li>
                    <li>Performance-focused frontend</li>
                    </ul>
                </aside>
                </div>
            </section>
        </>
    )
}
export default Hero;
import '../assets/css/portfolio.css'
function Portfolio(){
    return (
        <>
            <section id="portfolio" className="portfolio section">
                <div className="container">
                <div className="section-header">
                    <span className="badge">Selected Work</span>
                    <h2>Projects that combine beauty and business impact</h2>
                    <p>
                    A snapshot of product launches where we helped teams move from
                    idea to market-ready outcomes.
                    </p>
                </div>
                <div className="portfolio-grid">
                    <article className="card project-card">
                    <div className="project-meta">
                        <span className="badge badge-soft">Fintech</span>
                        <h3>FluxPay Mobile Banking</h3>
                    </div>
                    <p>
                        End-to-end redesign of payments and transfers for a regional
                        banking app serving 300k+ users.
                    </p>
                    <a className="text-link" href="#contact">View case study</a>
                    </article>
                    <article className="card project-card">
                    <div className="project-meta">
                        <span className="badge badge-soft">HealthTech</span>
                        <h3>Clarity Care Dashboard</h3>
                    </div>
                    <p>
                        Simplified clinician workflows and reporting experiences,
                        reducing task completion time by 27%.
                    </p>
                    <a className="text-link" href="#contact">View case study</a>
                    </article>
                    <article className="card project-card">
                    <div className="project-meta">
                        <span className="badge badge-soft">EdTech</span>
                        <h3>LearnLoop Course Hub</h3>
                    </div>
                    <p>
                        Launched a modular learning platform with scalable content
                        architecture and personalized dashboards.
                    </p>
                    <a className="text-link" href="#contact">View case study</a>
                    </article>
                </div>
                </div>
            </section>
        </>
    )
}
export default Portfolio;
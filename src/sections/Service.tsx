import '../assets/css/services.css';
function Service(){
    return (
        <>
            <section id="services" className="services section section-muted">
                <div className="container">
                <div className="section-header">
                    <span className="badge">Our Expertise</span>
                    <h2>Services built for fast-growing teams</h2>
                    <p>
                    End-to-end support across product strategy, design, and
                    development with teams that move quickly.
                    </p>
                </div>
                <div className="service-grid">
                    <article className="card service-card">
                    <h3>Product Strategy</h3>
                    <p>
                        Validate opportunities, define positioning, and align roadmap
                        priorities with business goals.
                    </p>
                    <ul>
                        <li>Discovery workshops</li>
                        <li>Persona and journey mapping</li>
                        <li>Feature prioritization</li>
                    </ul>
                    </article>
                    <article className="card service-card">
                    <h3>UI/UX Design</h3>
                    <p>
                        Craft intuitive user flows and visual systems that scale across
                        multiple products.
                    </p>
                    <ul>
                        <li>Wireframes and prototyping</li>
                        <li>Design systems and libraries</li>
                        <li>Accessibility reviews</li>
                    </ul>
                    </article>
                    <article className="card service-card">
                    <h3>Frontend Development</h3>
                    <p>
                        Build responsive and maintainable interfaces with modern tooling
                        and best engineering practices.
                    </p>
                    <ul>
                        <li>Component architecture</li>
                        <li>Performance optimization</li>
                        <li>Deployment support</li>
                    </ul>
                    </article>
                </div>
                </div>
            </section>
        </>
    )
}
export default Service;
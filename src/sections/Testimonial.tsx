import '../assets/css/testimonials.css'
function Testimonial(){
    return (
        <>
            <section id="testimonials" className="testimonials section section-muted">
                <div className="container">
                <div className="section-header">
                    <span className="badge">Client Voices</span>
                    <h2>Trusted by teams building meaningful products</h2>
                    <p>
                    Collaboration, speed, and quality are the three things clients
                    mention most about working with NovaForge.
                    </p>
                </div>
                <div className="testimonial-grid">
                    <article className="card testimonial-card">
                    <p>
                        “NovaForge became an extension of our team. The launch quality
                        and speed exceeded what we thought was possible.”
                    </p>
                    <div className="testimonial-author">
                        <strong>Lina Abdelrahman</strong>
                        <span>Head of Product, BrightPath</span>
                    </div>
                    </article>
                    <article className="card testimonial-card">
                    <p>
                        “They brought structure to our ideas and translated them into a
                        design system the entire company now relies on.”
                    </p>
                    <div className="testimonial-author">
                        <strong>Omar Khaled</strong>
                        <span>CTO, PulseBoard</span>
                    </div>
                    </article>
                    <article className="card testimonial-card">
                    <p>
                        “Excellent communication, strong product instincts, and very
                        reliable execution from kickoff to release.”
                    </p>
                    <div className="testimonial-author">
                        <strong>Sara Mostafa</strong>
                        <span>Founder, LearnLoop</span>
                    </div>
                    </article>
                </div>
                </div>
            </section>
        </>
    )
}
export default Testimonial;
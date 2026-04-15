
import '../assets/css/contact.css';
function Contact(){
    return (
        <>
            <section id="contact" className="contact section">
                <div className="container contact-layout">
                <div className="contact-copy">
                    <span className="badge">Let’s Build Together</span>
                    <h2>Ready to launch your next digital product?</h2>
                    <p>
                    Tell us about your challenge and timeline. We will share a clear
                    proposal and practical next steps.
                    </p>
                    <a className="btn btn-primary" href="mailto:hello@novaforge.dev"
                    >hello@novaforge.dev</a>
                </div>
                <form className="card contact-form" aria-label="Contact form">
                    <div className="form-row">
                    <label htmlFor="name">Your name</label>
                    <input id="name" type="text" name="name" placeholder="John Doe" />
                    </div>
                    <div className="form-row">
                    <label htmlFor="email">Work email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="john@company.com"
                    />
                    </div>
                    <div className="form-row">
                    <label htmlFor="message">Project brief</label>
                    <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Share your project goals..."
                    ></textarea>
                    </div>
                    <button className="btn btn-primary" type="button">Send Inquiry</button>
                </form>
                </div>
            </section>
        </>
    )
}
export default Contact;
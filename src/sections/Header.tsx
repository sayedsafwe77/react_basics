function Header(){
    return (
        <>
            <header className="site-header">
                <div className="container nav-row">
                    <a className="brand" href="#home">NovaForge</a>
                    <nav aria-label="Primary navigation">
                    <ul className="nav-list">
                        <li><a href="#services">Services</a></li>
                        <li><a href="#portfolio">Projects</a></li>
                        <li><a href="#testimonials">Testimonials</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                    </nav>
                    <a className="btn btn-sm btn-outline" href="#contact">Book a Call</a>
                </div>
            </header>
        </>
    )
}
export default Header;
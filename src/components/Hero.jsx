function Hero() {
    return (
        <section id="home" className="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title">Hello, I'm <span className="highlight">Sudhi Sankar K.T</span></h1>
                        <p className="hero-subtitle">ML & Front-End Developer</p>
                        <div className="social-links">
                            <a href="https://www.linkedin.com/in/sudhi-sankar-kt-910892309/" target="_blank" rel="noopener noreferrer"
                                className="social-icon" aria-label="LinkedIn">
                                <i className="fab fa-linkedin"></i>
                            </a>
                            <a href="https://github.com/sudhisankar" target="_blank" rel="noopener noreferrer" className="social-icon"
                                aria-label="GitHub">
                                <i className="fab fa-github"></i>
                            </a>
                            <a href="https://www.instagram.com/sudhi_sankar_k.t/" target="_blank" rel="noopener noreferrer" className="social-icon"
                                aria-label="Instagram">
                                <i className="fab fa-instagram"></i>
                            </a>
                        </div>
                        <a href="/resume.pdf" download
                            className="btn btn-primary download-cv">
                            <i className="fas fa-download"></i> Download CV
                        </a>
                    </div>
                    <div className="hero-image">
                        <img src="/profile.jpg" alt="Sudhi Sankar K.T"
                            className="profile-img" />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;

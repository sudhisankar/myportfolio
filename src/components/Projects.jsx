function Projects() {
    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                    <article className="project-card">
                        <div className="project-info">
                            <h3>The ABC EXPLORER – Inclusive Alphabet Learning Tool</h3>
                            <p>Built an accessible educational web app using React and generative AI for students with
                                disabilities. Created multisensory learning content with visuals, animations, and speech
                                output. Added features like voice commands and screen-reader support to ensure an
                                inclusive, WCAG-friendly experience.</p>
                            <a href="https://github.com/sudhisankar/ABC-EXPLORER" target="_blank" rel="noopener noreferrer"
                                className="btn btn-small">View Project</a>
                        </div>
                    </article>
                    <article className="project-card">
                        <div className="project-info">
                            <h3>Restaurant Rating Prediction – Machine Learning Based Analysis Tool</h3>
                            <p>Built a restaurant rating prediction system using Linear Regression, Decision Tree, and
                                Random Forest models. Cleaned and preprocessed real-world data to improve accuracy,
                                achieving strong results with Random Forest. Used Python and Scikit-learn with
                                visualizations to highlight key features and model insights.</p>
                            <a href="https://github.com/sudhisankar/ResturantRating" target="_blank" rel="noopener noreferrer"
                                className="btn btn-small">View Project</a>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default Projects;

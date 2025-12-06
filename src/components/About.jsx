function About() {
    return (
        <section id="about" className="section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <h3 className="subsection-title">About</h3>
                        <p>Aspiring Software Engineer with a strong foundation in computer science, skilled in
                            front-end
                            development (JavaScript, React) and experienced in building machine learning projects.
                            Certified in Data Science and Machine Learning from ACMGREDE and Cognifyz Technologies,
                            with
                            practical exposure to developing real-world solutions.

                            A certified NCC leader known for strong teamwork, leadership, problem-solving, and
                            communication skills. Driven by curiosity and a commitment to innovation, focused on
                            creating impactful and scalable solutions in the software industry.</p>
                    </div>

                    {/* Education Section */}
                    <div className="education-section">
                        <h3 className="subsection-title">Education</h3>
                        <div className="education-grid">
                            <div className="education-card">
                                <h4>Master of Computer Applications (MCA)</h4>
                                <p className="institution">Lead College of Management, Palakkad</p>
                                <p className="duration">Present</p>
                                <p className="subjects"><strong>Core Subjects:</strong> Python, React, MySQL, Java, NLP,
                                    Machine Learning, Flutter, Prompt Engineering</p>
                            </div>
                            <div className="education-card">
                                <h4>Bachelor of Computer Science (BSC CS)</h4>
                                <p className="institution">Govt Victoria College, Palakkad</p>
                                <p className="institution">University of Calicut</p>
                                <p className="duration">2021 – 2024</p>
                            </div>
                        </div>
                    </div>

                    {/* Certifications Section */}
                    <div className="certifications-section">
                        <h3 className="subsection-title">Certifications</h3>
                        <div className="certifications-grid">
                            <div className="certification-card">
                                <div className="cert-icon">
                                    <i className="fas fa-certificate"></i>
                                </div>
                                <h4>Data Science Course Certification</h4>
                                <p className="cert-issuer">ACMGREDE</p>
                            </div>
                            <div className="certification-card">
                                <div className="cert-icon">
                                    <i className="fas fa-certificate"></i>
                                </div>
                                <h4>Android Using Flutter Certification</h4>
                                <p className="cert-issuer">Srishti Innovative Trivandrum</p>
                            </div>
                            <div className="certification-card">
                                <div className="cert-icon">
                                    <i className="fas fa-certificate"></i>
                                </div>
                                <h4>NCC 'C' Certificate </h4>
                                <p className="cert-issuer">Senior Division, National Cadet Corps</p>
                            </div>
                        </div>

                        {/* Skills Section */}
                        <div className="skills-section">
                            <h3 className="subsection-title">Skills</h3>
                            <div className="skills-container">
                                <div className="skill-category">
                                    <h4 className="skill-category-title">
                                        <i className="fas fa-code"></i> Programming Languages
                                    </h4>
                                    <div className="skills-list">
                                        <span className="skill-tag">HTML,</span>
                                        <span className="skill-tag">CSS,</span>
                                        <span className="skill-tag">JavaScript,</span>
                                        <span className="skill-tag">Python,</span>
                                    </div>
                                </div>
                                <div className="skill-category">
                                    <h4 className="skill-category-title">
                                        <i className="fas fa-laptop-code"></i> Web Development
                                    </h4>
                                    <div className="skills-list">
                                        <span className="skill-tag">React,</span>
                                        <span className="skill-tag">HTML/CSS,</span>
                                        <span className="skill-tag">JavaScript,</span>
                                        <span className="skill-tag">Responsive Design</span>
                                    </div>
                                </div>
                                <div className="skill-category">
                                    <h4 className="skill-category-title">
                                        <i className="fas fa-brain"></i> Machine Learning
                                    </h4>
                                    <div className="skills-list">
                                        <span className="skill-tag">Scikit-learn,</span>
                                        <span className="skill-tag">NLP,</span>
                                        <span className="skill-tag">Data Analysis,</span>
                                        <span className="skill-tag">Model Training</span>
                                    </div>
                                </div>
                                <div className="skill-category">
                                    <h4 className="skill-category-title">
                                        <i className="fas fa-tools"></i> Tools & Libraries
                                    </h4>
                                    <div className="skills-list">
                                        <span className="skill-tag">GitHub,</span>
                                        <span className="skill-tag"> NumPy,</span>
                                        <span className="skill-tag">Pandas,</span>
                                        <span className="skill-tag">Matplotlib</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;

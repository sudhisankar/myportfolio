import { useState } from 'react';
import emailjs from '@emailjs/browser';

function Contact() {
    const [formMessage, setFormMessage] = useState({ text: '', color: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        setIsSubmitting(true);
        setFormMessage({ text: '', color: '' });

        // Initialize EmailJS
        emailjs.init("SIzz2CiO_SKCL0ePv");

        // Send email using EmailJS
        emailjs.sendForm('service_3m5i2s6', 'template_6mrrd9e', e.target)
            .then(() => {
                setFormMessage({
                    text: 'Message sent successfully! I will get back to you soon.',
                    color: '#64ffda'
                });
                e.target.reset();
                setIsSubmitting(false);
            })
            .catch((error) => {
                setFormMessage({
                    text: 'Failed to send message. Please try again or email me directly.',
                    color: '#ff6b6b'
                });
                setIsSubmitting(false);
                console.error('EmailJS Error:', error);
            });
    };

    return (
        <section id="contact" className="section bg-alt">
            <div className="container">
                <h2 className="section-title">Let's Work Together</h2>
                <p className="contact-intro">"I'm dedicated to building powerful web and ML solutions. If you're looking for
                    creative development support or want to collaborate on impactful projects, I'd love to work with
                    you. Let's build something exceptional together!"</p>

                <div className="contact-wrapper">
                    <div className="contact-form-container">
                        <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <input type="text" name="from_name" id="from_name" placeholder="Your name" required />
                                <input type="email" name="from_email" id="from_email" placeholder="Email address" required />
                            </div>
                            <div className="form-row">
                                <input type="tel" name="phone" id="phone" placeholder="Phone number" />
                                <input type="text" name="address" id="address" placeholder="Address" />
                            </div>
                            <textarea name="message" id="message" placeholder="Text here" rows="5" required></textarea>
                            <select name="service" id="service" required>
                                <option value="">Select a service</option>
                                <option value="Web Development">Web Development</option>
                                <option value="Machine Learning Project">Machine Learning Project</option>
                                <option value="Consultation">Consultation</option>
                                <option value="Other">Other</option>
                            </select>
                            <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                            {formMessage.text && (
                                <p className="form-message" style={{ marginTop: '15px', color: formMessage.color }}>
                                    {formMessage.text}
                                </p>
                            )}
                        </form>
                    </div>

                    <div className="contact-info-container">
                        <div className="contact-info-item">
                            <div className="contact-icon">
                                <i className="fas fa-envelope"></i>
                            </div>
                            <div className="contact-details">
                                <h4>Email</h4>
                                <p>sudhisankarkt@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-info-item">
                            <div className="contact-icon">
                                <i className="fas fa-phone"></i>
                            </div>
                            <div className="contact-details">
                                <h4>Phone</h4>
                                <p>+91 9072730432</p>
                            </div>
                        </div>
                        <div className="contact-info-item">
                            <div className="contact-icon">
                                <i className="fas fa-map-marker-alt"></i>
                            </div>
                            <div className="contact-details">
                                <h4>Address</h4>
                                <p>Palakkad, Kerala, India</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;

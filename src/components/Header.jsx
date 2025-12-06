import { useState } from 'react';

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <div className="container">
                <a href="#" className="logo">Sudhi Sankar</a>
                <nav className="nav">
                    <ul className={`nav-list ${isMenuOpen ? 'active' : ''}`}>
                        <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
                        <li><a href="#about" className="nav-link" onClick={closeMenu}>About</a></li>
                        <li><a href="#internships" className="nav-link" onClick={closeMenu}>Internships</a></li>
                        <li><a href="#projects" className="nav-link" onClick={closeMenu}>Projects</a></li>
                        <li><a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a></li>
                    </ul>
                    <button
                        className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
                        aria-label="Toggle navigation"
                        onClick={toggleMenu}
                    >
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </button>
                </nav>
            </div>
        </header>
    );
}

export default Header;

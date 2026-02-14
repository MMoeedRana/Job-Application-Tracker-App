import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBriefcase, FaPlus, FaChartBar, FaSearch, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const location = useLocation();

    // Screen size detect karne ke liye
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
            if (window.innerWidth > 768) setIsOpen(false);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const isActive = (path) => location.pathname === path;
    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinkStyle = (path) => ({
        textDecoration: 'none',
        color: isActive(path) ? '#667eea' : '#64748b',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 15px',
        borderRadius: '10px',
        background: isActive(path) ? '#f0f4ff' : 'transparent',
        transition: 'all 0.3s ease',
        fontSize: isMobile ? '1.1rem' : '100%'
    });

    return (
        <nav style={styles.navbar}>
            <div style={styles.container}>
                {/* Logo Section */}
                <Link to="/" style={styles.brand} onClick={() => setIsOpen(false)}>
                    <div style={styles.logoCircle}>
                        <FaBriefcase size={18} color="white" />
                    </div>
                    <span style={styles.brandText}>JobTracker</span>
                </Link>

                {/* Desktop Menu (Sirf Desktop par dikhega) */}
                {!isMobile && (
                    <div style={styles.desktopMenu}>
                        <Link to="/" style={navLinkStyle('/')}><FaChartBar /> Dashboard</Link>
                        <Link to="/applications" style={navLinkStyle('/applications')}><FaSearch /> Applications</Link>
                        <Link to="/add" style={navLinkStyle('/add')}><FaPlus /> Add New</Link>
                    </div>
                )}

                {/* Mobile Toggle Button (Sirf Mobile par dikhega) */}
                {isMobile && (
                    <div style={styles.mobileToggle} onClick={toggleMenu}>
                        {isOpen ? <FaTimes size={26} color="#667eea" /> : <FaBars size={26} color="#667eea" />}
                    </div>
                )}
            </div>

            {/* Mobile Menu Dropdown (Slide Down Animation feel) */}
            {isMobile && isOpen && (
                <div style={styles.mobileMenu}>
                    <Link to="/" style={navLinkStyle('/')} onClick={toggleMenu}>
                        <FaChartBar /> Dashboard
                    </Link>
                    <Link to="/applications" style={navLinkStyle('/applications')} onClick={toggleMenu}>
                        <FaSearch /> Applications
                    </Link>
                    <Link to="/add" style={navLinkStyle('/add')} onClick={toggleMenu}>
                        <FaPlus /> Add New
                    </Link>
                </div>
            )}
        </nav>
    );
};

const styles = {
    navbar: {
        background: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(10px)',
        padding: '0.8rem 1.5rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    brand: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        textDecoration: 'none',
    },
    logoCircle: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '10px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    brandText: {
        fontSize: '1.4rem',
        fontWeight: '800',
        color: '#1e293b',
    },
    desktopMenu: {
        display: 'flex',
        gap: '15px',
    },
    mobileToggle: {
        display: 'flex', // Ab ye mobile view mein show hoga
        cursor: 'pointer',
        padding: '5px',
    },
    mobileMenu: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        padding: '1.5rem 0',
        borderTop: '1px solid #f1f5f9',
        marginTop: '10px',
        animation: 'fadeIn 0.3s ease-in-out',
    }
};

export default Navbar;

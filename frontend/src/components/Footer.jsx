import React from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinkStyle = {
        textDecoration: 'none',
        color: '#64748b',
        fontSize: '0.9rem',
        transition: 'color 0.3s ease',
        display: 'block',
        marginBottom: '10px'
    };

    const iconStyle = {
        color: '#667eea',
        fontSize: '1.2rem',
        marginRight: '15px',
        transition: 'transform 0.3s ease',
        cursor: 'pointer'
    };

    return (
        <footer style={styles.footer}>
            <div style={styles.container}>
                {/* Brand & Mission */}
                <div style={styles.section}>
                    <div style={styles.brand}>
                        <div style={styles.logoCircle}>
                            <FaBriefcase size={16} color="white" />
                        </div>
                        <span style={styles.brandText}>JobTracker</span>
                    </div>
                    <p style={styles.description}>
                        Empowering your career journey by keeping your job hunt organized and efficient.
                    </p>
                    <div style={{ display: 'flex', marginTop: '15px' }}>
                        <FaGithub style={iconStyle} />
                        <FaLinkedin style={iconStyle} />
                        <FaTwitter style={iconStyle} />
                        <FaEnvelope style={iconStyle} />
                    </div>
                </div>

                {/* Quick Links */}
                <div style={styles.section}>
                    <h4 style={styles.heading}>Quick Links</h4>
                    <Link to="/" style={footerLinkStyle} onMouseOver={(e) => e.target.style.color = '#667eea'} onMouseOut={(e) => e.target.style.color = '#64748b'}>Dashboard</Link>
                    <Link to="/applications" style={footerLinkStyle} onMouseOver={(e) => e.target.style.color = '#667eea'} onMouseOut={(e) => e.target.style.color = '#64748b'}>My Applications</Link>
                    <Link to="/add" style={footerLinkStyle} onMouseOver={(e) => e.target.style.color = '#667eea'} onMouseOut={(e) => e.target.style.color = '#64748b'}>Add New Job</Link>
                </div>

                {/* Contact Info */}
                <div style={styles.section}>
                    <h4 style={styles.heading}>Support</h4>
                    <p style={styles.footerText}>Help Center</p>
                    <p style={styles.footerText}>Privacy Policy</p>
                    <p style={styles.footerText}>Terms of Service</p>
                </div>
            </div>

            {/* Bottom Bar */}
            <div style={styles.bottomBar}>
                <p style={{ margin: 0 }}>
                    © {currentYear} <strong>JobTracker</strong>. Built with ❤️ for Job Seekers.
                </p>
            </div>
        </footer>
    );
};

const styles = {
    footer: {
        background: '#ffffff',
        borderTop: '1px solid #f1f5f9',
        padding: '4rem 1.5rem 1rem',
        marginTop: '5rem',
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '40px',
        paddingBottom: '3rem',
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
    },
    brand: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '1.2rem',
    },
    logoCircle: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '8px',
        borderRadius: '10px',
        display: 'flex',
    },
    brandText: {
        fontSize: '1.2rem',
        fontWeight: '800',
        color: '#1e293b',
    },
    description: {
        color: '#64748b',
        lineHeight: '1.6',
        fontSize: '0.95rem',
        margin: 0,
        maxWidth: '300px'
    },
    heading: {
        fontSize: '1.1rem',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '1.5rem',
    },
    footerText: {
        color: '#64748b',
        fontSize: '0.9rem',
        marginBottom: '10px',
        cursor: 'pointer'
    },
    bottomBar: {
        borderTop: '1px solid #f1f5f9',
        paddingTop: '1.5rem',
        textAlign: 'center',
        color: '#94a3b8',
        fontSize: '0.85rem',
    }
};

export default Footer;

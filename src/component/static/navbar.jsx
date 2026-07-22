// Navbar.jsx
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [currentTime, setCurrentTime] = useState("");
    const [greeting, setGreeting] = useState("Good Evening");

    // Update time and greeting based on system time
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = now.getHours();
            const minutes = now.getMinutes();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            const hour12 = hours % 12 || 12;
            const timeStr = `${hour12}:${String(minutes).padStart(2, '0')} ${ampm}`;
            setCurrentTime(timeStr);

            // Set greeting
            if (hours < 12) setGreeting("Good Morning 🌅");
            else if (hours < 17) setGreeting("Good Afternoon ☀️");
            else if (hours < 21) setGreeting("Good Evening 🌅");
            else setGreeting("Good Night 🌙");
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleLogout = (e) => {
        e.preventDefault();
        const confirm = window.confirm("Are you sure you want to Log Out?");
        if (confirm) {
            navigate("/login");
        }
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const isActive = (path) => location.pathname === path;

    // Glass morphism style for navbar
    const navbarStyle = {
        background: 'rgba(10, 16, 28, 0.65)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
        padding: '0.75rem 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
    };

    const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%',
        flexWrap: 'wrap',
    };

    const brandStyle = {
        fontSize: '1.4rem',
        fontWeight: 700,
        color: '#fff',
        letterSpacing: '0.5px',
        flexShrink: 0,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        textShadow: '0 2px 20px rgba(0, 0, 0, 0.3)',
    };

    const menuStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '32px',
        flexGrow: 1,
        justifyContent: 'flex-end',
    };

    const navLinkStyle = (active) => ({
        color: active ? '#fff' : 'rgba(255,255,255,0.7)',
        fontWeight: 600,
        fontSize: '0.95rem',
        padding: '8px 16px',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        background: active ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
        borderBottom: active ? '2px solid #fff' : '2px solid transparent',
        backdropFilter: active ? 'blur(10px)' : 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    });

    const logoutButtonStyle = {
        background: 'rgba(255, 107, 107, 0.15)',
        border: '1px solid rgba(255, 107, 107, 0.3)',
        borderRadius: '20px',
        fontWeight: 'bold',
        padding: '8px 24px',
        whiteSpace: 'nowrap',
        color: '#ff6b6b',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        backdropFilter: 'blur(10px)',
    };

    const timeDisplayStyle = {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: '0.8rem',
        fontWeight: 400,
        letterSpacing: '0.5px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '4px 12px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.06)',
    };

    const menuButtonStyle = {
        border: 'none',
        background: 'rgba(255, 255, 255, 0.1)',
        padding: '8px 12px',
        borderRadius: '8px',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        cursor: 'pointer',
        fontSize: '1.2rem',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
    };

    return (
        <nav style={navbarStyle}>
            <div style={containerStyle}>
                {/* Brand Logo with Wave Emoji */}
                <span
                    onClick={() => navigate("/dashboard")}
                    style={brandStyle}
                >
                    <span style={{ fontSize: '1.8rem' }}>🌊</span>
                    CMS UI
                </span>

                {/* Time Display - Desktop */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    flex: 1,
                    justifyContent: 'center',
                }}>
                    <div style={timeDisplayStyle}>
                        <span>🕐</span>
                        <span>{currentTime}</span>
                    </div>
                    <div style={{
                        ...timeDisplayStyle,
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontWeight: 500,
                    }}>
                        <span>{greeting}</span>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="navbar-toggler d-lg-none"
                    type="button"
                    onClick={toggleMenu}
                    aria-expanded={isMenuOpen}
                    aria-label="Toggle navigation"
                    style={menuButtonStyle}
                >
                    <span className="navbar-toggler-icon"></span>
                    <span>{isMenuOpen ? '✕' : '☰'}</span>
                </button>

                {/* Navigation Links */}
                <div
                    className={`d-lg-flex ${isMenuOpen ? 'd-flex' : 'd-none'}`}
                    style={{
                        ...menuStyle,
                        flexDirection: window.innerWidth < 992 ? 'column' : 'row',
                        width: window.innerWidth < 992 ? '100%' : 'auto',
                        padding: window.innerWidth < 992 ? '16px 0' : '0',
                        background: window.innerWidth < 992 ? 'rgba(0,0,0,0.2)' : 'transparent',
                        borderRadius: '12px',
                        marginTop: window.innerWidth < 992 ? '12px' : '0',
                    }}
                >
                    <ul
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            listStyle: 'none',
                            margin: 0,
                            padding: 0,
                            flexWrap: 'wrap',
                            width: window.innerWidth < 992 ? '100%' : 'auto',
                            justifyContent: window.innerWidth < 992 ? 'flex-start' : 'center',
                        }}
                    >
                        <li>
                            <span
                                onClick={() => {
                                    navigate("/dashboard");
                                    setIsMenuOpen(false);
                                }}
                                style={navLinkStyle(isActive("/dashboard"))}
                            >
                                <i className="fas fa-tachometer-alt"></i>
                                Dashboard
                            </span>
                        </li>

                        <li>
                            <span
                                onClick={() => {
                                    navigate("/contract");
                                    setIsMenuOpen(false);
                                }}
                                style={navLinkStyle(isActive("/contract"))}
                            >
                                <i className="fas fa-file-contract"></i>
                                Contracts
                            </span>
                        </li>

                        {/* New Menu Items */}
                        <li>
                            <span
                                onClick={() => {
                                    navigate("/employees");
                                    setIsMenuOpen(false);
                                }}
                                style={navLinkStyle(isActive("/employees"))}
                            >
                                <i className="fas fa-users"></i>
                                Employees
                            </span>
                        </li>

                        <li>
                            <span
                                onClick={() => {
                                    navigate("/reports");
                                    setIsMenuOpen(false);
                                }}
                                style={navLinkStyle(isActive("/reports"))}
                            >
                                <i className="fas fa-chart-bar"></i>
                                Reports
                            </span>
                        </li>
                    </ul>

                    {/* Logout Button */}
                    <button
                        className="btn"
                        type="button"
                        onClick={handleLogout}
                        style={logoutButtonStyle}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255, 107, 107, 0.25)';
                            e.target.style.borderColor = 'rgba(255, 107, 107, 0.5)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(255, 107, 107, 0.15)';
                            e.target.style.borderColor = 'rgba(255, 107, 107, 0.3)';
                        }}
                    >
                        <i className="fas fa-sign-out-alt"></i>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
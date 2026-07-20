import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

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

    return (
        <nav
            style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                padding: '0.75rem 2rem',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    maxWidth: '1400px',
                    margin: '0 auto',
                    width: '100%',
                }}
            >
                <span
                    onClick={(e) => e.preventDefault()}
                    style={{
                        fontSize: '1.4rem',
                        fontWeight: 700,
                        color: '#fff',
                        letterSpacing: '0.5px',
                        flexShrink: 0,
                        cursor: 'pointer',
                    }}
                >
                    CMS UI
                </span>

                <button
                    className="navbar-toggler d-lg-none"
                    type="button"
                    onClick={toggleMenu}
                    aria-expanded={isMenuOpen}
                    aria-label="Toggle navigation"
                    style={{ border: 'none', background: 'transparent' }}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className={`d-lg-flex ${isMenuOpen ? 'd-flex' : 'd-none'}`}
                    style={{
                        alignItems: 'center',
                        gap: '32px',
                        flexGrow: 1,
                        justifyContent: 'flex-end',
                    }}
                >
                    <ul
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '28px',
                            listStyle: 'none',
                            margin: 0,
                            padding: 0,
                        }}
                    >
                        <li>
                            <span
                                onClick={() => navigate("/dashboard")}
                                style={{
                                    color: isActive("/dashboard") ? '#fff' : 'rgba(255,255,255,0.75)',
                                    fontWeight: 600,
                                    fontSize: '0.95rem',
                                    paddingBottom: '4px',
                                    borderBottom: isActive("/dashboard") ? '2px solid #fff' : '2px solid transparent',
                                    cursor: 'pointer',
                                }}
                            >
                                <i className="fas fa-tachometer-alt me-1"></i>
                                Dashboard
                            </span>
                        </li>

                        <li>
                            <span
                                onClick={() => navigate("/contract")}
                                style={{
                                    color: isActive("/contract") ? '#fff' : 'rgba(255,255,255,0.75)',
                                    fontWeight: 600,
                                    fontSize: '0.95rem',
                                    paddingBottom: '4px',
                                    borderBottom: isActive("/contract") ? '2px solid #fff' : '2px solid transparent',
                                    cursor: 'pointer',
                                }}
                            >
                                <i className="fas fa-file-contract me-1"></i>
                                Contracts
                            </span>
                        </li>
                    </ul>

                    <button
                        className="btn btn-outline-light"
                        type="button"
                        onClick={handleLogout}
                        style={{
                            borderRadius: '20px',
                            fontWeight: 'bold',
                            padding: '6px 20px',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        <i className="fas fa-sign-out-alt me-1"></i>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
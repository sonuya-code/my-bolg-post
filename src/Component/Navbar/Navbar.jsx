import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({user, onSignOut}) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const toggleMobileMenu = () =>{
        setIsMobileMenuOpen(!isMobileMenuOpen);
    }
    return(
        <nav className='navbar'>
            < div className='navbar-container'>
             <div className="navbar-logo">
                <div className='logo-icon'>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 12H15" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 16H15" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 9C9.55228 9 10 8.55228 10 8C10 7.44772 9.55228 7 9 7C8.44772 7 8 7.44772 8 8C8 8.55228 8.44772 9 9 9Z" fill="#4F46E5"/>
              <path d="M9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12C8 12.5523 8.44772 13 9 13Z" fill="#4F46E5"/>
              <path d="M9 17C9.55228 17 10 16.5523 10 16C10 15.4477 9.55228 15 9 15C8.44772 15 8 15.4477 8 16C8 16.5523 8.44772 17 9 17Z" fill="#4F46E5"/>
              <path d="M14 5C14 3.89543 13.1046 3 12 3C10.8954 3 10 3.89543 10 5H14Z" fill="#4F46E5"/>
            </svg>
                </div>
                <div className='logo-text'>
                    <span className='logo-primary'> Task </span>
                    <span className='logo-secondary'> Flow </span>
                </div>
              </div>  

              {/* desktop navigation */}
              <div className={`navbar-menu ${isMobileMenuOpen ? 'active' : '' }`}> 
                <ul className='nav-links'>
                    <li className='nav-item'>
                        <Link to = '/' className='nav-link'>
                         <span className="nav-icon">🏠</span>
                
                          <span>Home</span>
                        </Link>
                    </li>
                    <li className='nav-item'>
                        <Link to = '/about' className='nav-link'>   
                            <span className="nav-icon">ℹ️</span>
                            <span>About</span>
                        </Link>
                    </li>
                    <li className='nav-item'>
                        <Link to = '/todo' className='nav-link'>
                            <span className="nav-icon">📝</span>
                            <span>Todo</span>
                        </Link>
                    </li>
                    <li className='nav-item'>
                        <Link to = '/contact' className='nav-link'>
                            <span className="nav-icon">📞</span>
                            <span>Contact</span>
                        </Link>
                    </li>   
                    
                </ul>

                 {/* User/Auth Section */}
          <div className="navbar-auth">
            {user ? (
              (() => {
                const displayName = user?.user_metadata?.name || user?.email || '';
                return (
                  <div className="user-section">
                    <div className="user-avatar">{displayName ? displayName.charAt(0).toUpperCase() : '?'}</div>
                    <span className="user-email">{displayName}</span>
                    <button onClick={onSignOut} className="signout-btn">Sign Out</button>
                  </div>
                );
              })()
            ) : (
              <div className="auth-buttons">
                <Link to="/signin" className="btn signin-btn">Sign In</Link>
                <Link to="/signup" className="btn signup-btn">Sign Up</Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
            
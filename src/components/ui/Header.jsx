import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { path: '/homepage', label: 'Home', icon: 'Home' },
    { path: '/portfolio', label: 'Portfolio', icon: 'Briefcase' },
    { path: '/about', label: 'About', icon: 'User' },
    { path: '/services', label: 'Services', icon: 'Settings' },
    { path: '/contact', label: 'Contact', icon: 'Mail' }
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-card shadow-md">
        <div className="flex items-center justify-between h-16 px-4 lg:px-8">
          <Link 
            to="/homepage" 
            className="flex items-center gap-3 transition-transform duration-300 hover:scale-105"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
              <Icon name="Code2" size={24} color="var(--color-primary)" />
            </div>
            <span className="text-xl font-bold font-heading text-foreground">
              MikeDev Pro
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300
                  ${isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/technical-blog"
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
            >
              <Icon name="BookOpen" size={18} />
              <span>Blog</span>
            </Link>
            <Link
              to="/contact"
              className="px-6 py-2 rounded-lg font-cta font-bold bg-primary text-primary-foreground hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Start Project
            </Link>
          </div>

          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors duration-300"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="absolute inset-0 bg-background"
            onClick={toggleMobileMenu}
          />
          <div className="absolute top-0 right-0 w-full max-w-sm h-full bg-card shadow-lg animate-slide-in-right">
            <div className="flex items-center justify-between h-16 px-4 border-b border-border">
              <span className="text-lg font-bold font-heading text-foreground">
                Menu
              </span>
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg text-foreground hover:bg-muted transition-colors duration-300"
                aria-label="Close mobile menu"
              >
                <Icon name="X" size={24} />
              </button>
            </div>
            <nav className="flex flex-col p-4 gap-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={toggleMobileMenu}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-300
                    ${isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={item?.icon} size={20} />
                  <span>{item?.label}</span>
                </Link>
              ))}
              <Link
                to="/technical-blog"
                onClick={toggleMobileMenu}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-300
                  ${isActivePath('/technical-blog')
                    ? 'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon name="BookOpen" size={20} />
                <span>Blog</span>
              </Link>
              <div className="mt-4 pt-4 border-t border-border">
                <Link
                  to="/contact"
                  onClick={toggleMobileMenu}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-lg font-cta font-bold bg-primary text-primary-foreground hover:shadow-lg transition-all duration-300"
                >
                  <Icon name="Rocket" size={20} />
                  <span>Start Project</span>
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
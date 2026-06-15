import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Car, Menu, X } from 'lucide-react';
import StoreSelector from './StoreSelector';

const navItems = [
  { label: '首页', path: '/' },
  { label: '车型中心', path: '/models' },
  { label: '试驾预约', path: '/test-drive' },
  { label: '金融方案', path: '/finance' },
  { label: '售后服务', path: '/service' },
  { label: '我的预约', path: '/bookings' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-brand-black/95 backdrop-blur-sm border-b border-brand-lightgray">
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-sm bg-gradient-to-br from-brand-gold to-brand-gold/60 flex items-center justify-center">
              <Car className="w-5 h-5 text-brand-black" />
            </div>
            <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-brand-text to-brand-gold bg-clip-text text-transparent group-hover:from-brand-gold group-hover:to-brand-text transition-all duration-500">
              星辰汽车
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative text-sm font-medium transition-colors duration-200 pb-1 ${
                    isActive
                      ? 'text-brand-gold'
                      : 'text-brand-text hover:text-brand-gold'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <StoreSelector />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-brand-text hover:text-brand-gold transition-colors"
              aria-label="菜单"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-brand-lightgray animate-fade-in">
            <div className="flex flex-col gap-1">
              {navItems.map(item => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-sm transition-colors ${
                      isActive
                        ? 'bg-brand-gold/10 text-brand-gold'
                        : 'text-brand-text hover:bg-brand-lightgray'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { UtensilsCrossed, LayoutDashboard, BookOpen, ChefHat, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/menu', label: 'Menu', icon: BookOpen },
  { to: '/manage', label: 'Manage Items', icon: ChefHat },
];

export const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-saffron-500 flex items-center justify-center shadow-sm group-hover:bg-saffron-600 transition-colors">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-charcoal-900">
              Feast<span className="text-saffron-500">Flow</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${pathname === to
                    ? 'bg-saffron-500 text-white shadow-sm'
                    : 'text-charcoal-700 hover:bg-cream-200 hover:text-charcoal-900'
                  }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2 rounded-lg text-charcoal-700 hover:bg-cream-200" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-3 border-t border-cream-200 pt-3 flex flex-col gap-1 animate-fade-in">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                  ${pathname === to ? 'bg-saffron-500 text-white' : 'text-charcoal-700 hover:bg-cream-200'}`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

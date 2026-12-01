import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  IdCard,
  LayoutDashboard,
  ShieldCheck,
  QrCode,
  Sparkles,
  LogIn,
  LogOut,
  Menu,
  X,
  UserCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? 'bg-blue-50 text-[#0F2557] font-semibold'
        : 'text-slate-600 hover:text-[#0F2557] hover:bg-slate-100/80'
    }`;

  return (
    <header className="no-print sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F2557] to-[#2563EB] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <IdCard className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display font-extrabold text-[#0F2557] text-base tracking-tight block">
              Campus ID Maker
            </span>
            <span className="text-[11px] text-blue-600 font-medium hidden sm:block">
              Smart College ID Generator
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/generator" className={navLinkClass}>
            <Sparkles className="w-4 h-4 text-blue-600" />
            ID Generator
          </NavLink>
          <NavLink to="/verify" className={navLinkClass}>
            <QrCode className="w-4 h-4 text-blue-600" />
            Verify ID
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={navLinkClass}>
              <LayoutDashboard className="w-4 h-4 text-blue-600" />
              Student Dashboard
            </NavLink>
          )}
          <NavLink to="/admin" className={navLinkClass}>
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            Admin Panel
          </NavLink>
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200/80">
                <UserCircle2 className="w-4 h-4 text-[#0F2557]" />
                <div className="text-left leading-tight">
                  <div className="text-xs font-semibold text-slate-800 max-w-[130px] truncate">
                    {user.name}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-blue-600">
                    {user.role}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-[#0F2557] hover:bg-blue-50 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </Link>
              <Link
                to="/generator"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#0F2557] text-white hover:bg-[#1E3A8A] shadow-sm transition-all"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/generator" onClick={() => setMobileOpen(false)} className={navLinkClass}>
            <Sparkles className="w-4 h-4 text-blue-600" />
            ID Generator
          </NavLink>
          <NavLink to="/verify" onClick={() => setMobileOpen(false)} className={navLinkClass}>
            <QrCode className="w-4 h-4 text-blue-600" />
            Verify ID
          </NavLink>
          {user && (
            <NavLink to="/dashboard" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              <LayoutDashboard className="w-4 h-4 text-blue-600" />
              Student Dashboard
            </NavLink>
          )}
          <NavLink to="/admin" onClick={() => setMobileOpen(false)} className={navLinkClass}>
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            Admin Panel
          </NavLink>

          <div className="pt-3 mt-2 border-t border-slate-200 flex items-center justify-between">
            {user ? (
              <>
                <div className="text-xs">
                  <div className="font-semibold text-slate-900">{user.name}</div>
                  <div className="text-blue-600 uppercase font-bold">{user.role}</div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex w-full gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-[#0F2557]"
                >
                  Sign In
                </Link>
                <Link
                  to="/generator"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-xl text-sm font-semibold bg-[#0F2557] text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

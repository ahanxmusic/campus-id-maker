import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogIn,
  UserPlus,
  ShieldCheck,
  GraduationCap,
  AlertCircle,
  Loader2,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('student-login'); // 'student-login' | 'student-register' | 'admin-login'
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    enrollmentNumber: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setError('');
  };

  const fillDemoCredentials = (role) => {
    setError('');
    if (role === 'admin') {
      setMode('admin-login');
      setForm((prev) => ({
        ...prev,
        email: 'admin@campusid.edu',
        password: 'Admin@123',
      }));
    } else {
      setMode('student-login');
      setForm((prev) => ({
        ...prev,
        email: 'aarav.sharma@student.edu',
        password: 'Student@123',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.');
      return;
    }

    if (mode === 'student-register' && !form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    try {
      setSubmitting(true);
      if (mode === 'student-register') {
        await register({
          name: form.name,
          email: form.email,
          password: form.password,
          department: form.department,
          enrollmentNumber: form.enrollmentNumber,
        });
        navigate('/dashboard');
      } else if (mode === 'admin-login') {
        await login({
          email: form.email,
          password: form.password,
          expectedRole: 'admin',
        });
        navigate('/admin');
      } else {
        const loggedUser = await login({
          email: form.email,
          password: form.password,
        });
        navigate(loggedUser.role === 'admin' ? '/admin' : '/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12 bg-gradient-to-b from-blue-50/50 to-slate-50">
      <div className="w-full max-w-md space-y-5">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 overflow-hidden">
          {/* Header */}
          <div className="bg-[#0F2557] px-6 py-6 text-white">
            <div className="flex items-center gap-2.5">
              {mode === 'admin-login' ? (
                <ShieldCheck className="w-6 h-6 text-sky-300" />
              ) : (
                <GraduationCap className="w-6 h-6 text-sky-300" />
              )}
              <h1 className="font-display text-xl font-extrabold">
                {mode === 'admin-login'
                  ? 'Administrator Portal'
                  : mode === 'student-register'
                  ? 'Create Student Account'
                  : 'Student Sign In'}
              </h1>
            </div>
            <p className="text-xs text-blue-200 mt-1.5">
              {mode === 'admin-login'
                ? 'Manage students, logos, templates, and QR verification statuses.'
                : 'Save your college ID cards, edit details, and export anytime.'}
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-3 bg-slate-100 p-1.5 gap-1 border-b border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMode('student-login');
                setError('');
              }}
              className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                mode === 'student-login'
                  ? 'bg-white text-[#0F2557] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Student Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('student-register');
                setError('');
              }}
              className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                mode === 'student-register'
                  ? 'bg-white text-[#0F2557] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('admin-login');
                setError('');
              }}
              className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                mode === 'admin-login'
                  ? 'bg-white text-[#0F2557] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Admin Login
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="flex items-start gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {mode === 'student-register' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="e.g., Rohan Verma"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      value={form.department}
                      onChange={(e) => handleChange('department', e.target.value)}
                      placeholder="e.g., CSE"
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Enrollment No.
                    </label>
                    <input
                      type="text"
                      value={form.enrollmentNumber}
                      onChange={(e) => handleChange('enrollmentNumber', e.target.value)}
                      placeholder="e.g., NMU2024..."
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="you@campus.edu"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-[#0F2557] text-white hover:bg-[#1E3A8A] shadow-sm transition-all cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : mode === 'student-register' ? (
                <UserPlus className="w-4 h-4" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              {mode === 'student-register'
                ? 'Create Student Account'
                : mode === 'admin-login'
                ? 'Sign In as Admin'
                : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>

        {/* Demo Quick-Fill Helper Box */}
        <div className="bg-white rounded-2xl border border-blue-200/80 p-4 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0F2557] mb-2">
            <KeyRound className="w-4 h-4 text-blue-600" />
            Quick Demo Accounts (Seeded in MongoDB)
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => fillDemoCredentials('student')}
              className="text-left p-2.5 rounded-xl bg-blue-50/70 hover:bg-blue-100/70 border border-blue-200 transition-colors cursor-pointer"
            >
              <div className="text-[11px] font-bold text-[#0F2557]">Demo Student</div>
              <div className="text-[10px] text-slate-600 truncate">aarav.sharma@student.edu</div>
              <div className="text-[10px] font-mono-id text-blue-700">Student@123</div>
            </button>

            <button
              type="button"
              onClick={() => fillDemoCredentials('admin')}
              className="text-left p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
            >
              <div className="text-[11px] font-bold text-[#0F2557]">Demo Admin</div>
              <div className="text-[10px] text-slate-600 truncate">admin@campusid.edu</div>
              <div className="text-[10px] font-mono-id text-blue-700">Admin@123</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

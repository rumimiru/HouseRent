import axios from 'axios';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';
import { toast } from 'sonner';

export function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        'http://localhost:5000/api/auth/login',
        {
          email: formData.email,
          password: formData.password,
        }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success(`Welcome back, ${res.data.user.name}!`);
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">
            <LogIn size={24} color="var(--primary-foreground)" />
          </div>

          <h2>Welcome Back</h2>
          <p className="text-muted">Sign in to continue</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label>Email</label>
            <div className="auth-input">
              <Mail size={16} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="auth-field">
            <label>Password</label>
            <div className="auth-input">
              <Lock size={16} />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                placeholder="Enter password"
              />
            </div>
          </div>

          <div className="auth-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a>Forgot password?</a>
          </div>

          <button type="submit" className="btn btn-primary">
            Sign In
          </button>
        </form>

        <div className="auth-switch">
          <p className="text-muted">
            Don't have an account?{' '}
            <Link to="/register">Sign up</Link>
          </p>
        </div>
      </div>

      <AuthStyles />
    </div>
  );
}

function AuthStyles() {
  return (
    <style>{`
      .auth-page {
        min-height: 100vh;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 48px 20px;
        background:
          linear-gradient(rgba(255, 255, 255, 0.36), rgba(255, 255, 255, 0.36)),
          linear-gradient(rgba(74, 15, 20, 0.24), rgba(74, 15, 20, 0.24)),
          url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&auto=format&fit=crop&q=80');
        background-size: cover;
        background-position: center;
      }

      .auth-card {
        width: min(420px, 100%);
        padding: 28px;
        border: 1px solid rgba(231, 201, 204, 0.86);
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.93);
        box-shadow: 0 24px 60px rgba(42, 17, 20, 0.18);
        backdrop-filter: blur(8px);
      }

      .auth-header {
        margin-bottom: 22px;
      }

      .auth-icon {
        width: 54px;
        height: 54px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 12px;
        border-radius: 50%;
        background: var(--primary);
      }

      .auth-header h2 {
        font-size: 18px;
        font-weight: 900;
      }

      .auth-header p,
      .auth-switch p {
        font-size: 13px;
      }

      .auth-form {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .auth-field {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }

      .auth-field label {
        color: var(--text-muted);
        font-size: 13px;
        font-weight: 700;
      }

      .auth-input {
        display: flex;
        align-items: center;
        gap: 10px;
        color: var(--text-muted);
      }

      .auth-input input {
        flex: 1;
        min-width: 0;
        border-radius: 8px;
        background: #ffffff;
      }

      .auth-options {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        color: var(--text-muted);
        font-size: 13px;
      }

      .auth-options label {
        display: flex;
        align-items: center;
        gap: 7px;
      }

      .auth-options a,
      .auth-switch a {
        color: var(--primary);
        font-weight: 800;
      }

      .auth-switch {
        display: flex;
        justify-content: center;
        margin-top: 16px;
      }

      @media (max-width: 520px) {
        .auth-page {
          padding: 28px 14px;
        }

        .auth-card {
          padding: 22px;
        }
      }
    `}</style>
  );
}

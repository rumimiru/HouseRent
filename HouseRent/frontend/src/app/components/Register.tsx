import axios from 'axios';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Phone } from 'lucide-react';
import { toast } from 'sonner';

export function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'tenant' as 'owner' | 'tenant'
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
      const res = await axios.post(
        'http://localhost:5000/api/auth/register',
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          role: formData.role,
        }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card register-card">
        <div className="auth-header">
          <div className="auth-icon">
            <UserPlus size={24} color="var(--primary-foreground)" />
          </div>

          <h2>Create Account</h2>
          <p className="text-muted">Join HouseLooker and start your journey</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <AuthInput
            icon={<User size={16} />}
            label="Full Name"
            value={formData.name}
            placeholder="John Doe"
            onChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
          />

          <AuthInput
            icon={<Mail size={16} />}
            label="Email"
            type="email"
            value={formData.email}
            placeholder="you@example.com"
            onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
          />

          <AuthInput
            icon={<Phone size={16} />}
            label="Phone"
            value={formData.phone}
            placeholder="+63 9XX XXX XXXX"
            onChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
          />

          <AuthInput
            icon={<Lock size={16} />}
            label="Password"
            type="password"
            value={formData.password}
            placeholder="At least 6 characters"
            onChange={(value) => setFormData(prev => ({ ...prev, password: value }))}
          />

          <AuthInput
            icon={<Lock size={16} />}
            label="Confirm Password"
            type="password"
            value={formData.confirmPassword}
            placeholder="Re-enter password"
            onChange={(value) => setFormData(prev => ({ ...prev, confirmPassword: value }))}
          />

          <div className="auth-field">
            <label>Account Type</label>
            <div className="role-grid">
              <button
                type="button"
                className={formData.role === 'tenant' ? 'role-card active' : 'role-card'}
                onClick={() => setFormData(prev => ({ ...prev, role: 'tenant' }))}
              >
                <strong>Tenant</strong>
                <span>Rent a home</span>
              </button>

              <button
                type="button"
                className={formData.role === 'owner' ? 'role-card active' : 'role-card'}
                onClick={() => setFormData(prev => ({ ...prev, role: 'owner' }))}
              >
                <strong>Owner</strong>
                <span>List property</span>
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            Create Account
          </button>
        </form>

        <div className="auth-switch">
          <p className="text-muted">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>

      <AuthStyles />
    </div>
  );
}

function AuthInput({
  icon,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  icon: ReactNode;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="auth-field">
      <label>{label}</label>
      <div className="auth-input">
        {icon}
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      </div>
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

      .register-card {
        width: min(430px, 100%);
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
        gap: 15px;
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

      .role-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .role-card {
        min-height: 76px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
        border: 1px solid var(--border);
        border-radius: 10px;
        background: #ffffff;
        color: var(--text-main);
        box-shadow: 0 8px 18px rgba(74, 15, 20, 0.05);
      }

      .role-card.active {
        border: 2px solid var(--primary);
        box-shadow: 0 10px 22px rgba(127, 29, 29, 0.12);
      }

      .role-card span {
        color: var(--text-muted);
        font-size: 12px;
      }

      .auth-switch {
        display: flex;
        justify-content: center;
        margin-top: 16px;
      }

      .auth-switch a {
        color: var(--primary);
        font-weight: 800;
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

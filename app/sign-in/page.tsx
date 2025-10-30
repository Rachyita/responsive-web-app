"use client";
import React, { useState } from 'react';
import styles from './style.module.css';

type FormState = {
  email: string;
  password: string;
};
type ErrorState = {
  email?: string;
  password?: string;
};

const initialState: FormState = { email: '', password: '' };

export default function LoginPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<ErrorState>({});
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});

  function validate(f: FormState): ErrorState {
    const errors: ErrorState = {};
    if (!f.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
      errors.email = 'Invalid email address';
    }
    if (!f.password.trim()) {
      errors.password = 'Password is required';
    } else if (f.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    }
    return errors;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    setTouched(t => ({ ...t, [e.target.name]: true }));
    setErrors(validate(form));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length === 0) {
      console.log('Email:', form.email, 'Password:', form.password);
    }
  }

  return (
    <div className={styles.bg}>
      <div className={styles.loginCard}>
        <div className={styles.left}>
          <img src="/logo.svg" className={styles.logo} alt="Zyvo" />
          <img src="/others/loginImg.svg" className={styles.illus} alt="Login Illustration" />
        </div>
        <div className={styles.right}>
          <form onSubmit={handleSubmit} className={styles.form} autoComplete="off">
            <h2 className={styles.heading}>
              <span className={styles.loginTxt}>Login</span> to account
            </h2>
            <div className={styles.desc}>
              Access your tasks, notes, and projects anytime, anywhere - and keep everything flowing in one place.
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="email">Email Id</label>
              <div className={styles.inputIconWrap}>
                <span className={styles.icon}>
                  {/* Envelope SVG */}
                  <svg width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="13" height="10" rx="2" />
                    <path d="M3 5l6.5 5 6.5-5" />
                  </svg>
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={styles.input}
                  placeholder="codebest456@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>
              {errors.email && touched.email && <div className={styles.error}>{errors.email}</div>}
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="password">Password</label>
              <div className={styles.inputIconWrap}>
                <span className={styles.icon}>
                  {/* Lock SVG */}
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="8" width="8" height="6" rx="2" />
                    <path d="M9 5v3" />
                    <path d="M7 8V5a2 2 0 1 1 4 0v3" />
                  </svg>
                </span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className={styles.input}
                  placeholder="**********"
                  value={form.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>
              {errors.password && touched.password && <div className={styles.error}>{errors.password}</div>}
            </div>
            <div className={styles.forgot}>
              <span>Forgot your password?</span>
            </div>
            <button className={styles.submitBtn} type="submit">
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
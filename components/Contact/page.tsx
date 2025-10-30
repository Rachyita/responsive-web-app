"use client";
import React, { useState } from 'react';
import styles from './style.module.css';

type FormState = {
  name: string;
  email: string;
  phone: string;
  applying: string;
  accepted: boolean;
};

type Errors = {
  name?: string;
  email?: string;
  phone?: string;
  applying?: string;
  accepted?: string;
};

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  applying: '',
  accepted: false,
};

export default function CallFormSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): Errors {
    const errors: Errors = {};
    if (!form.name.trim()) errors.name = 'Full Name is required';
    if (!form.email.trim()) errors.email = 'Email Address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Please enter a valid email address';
    if (!form.phone.trim()) errors.phone = 'Phone Number is required';
    else if (!/^[+\d\s()-]{7,20}$/.test(form.phone)) errors.phone = 'Please enter a valid phone number';
    if (!form.applying.trim()) errors.applying = 'Applying for is required';
    if (!form.accepted) errors.accepted = 'You must accept the Privacy policy';
    return errors;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, type, checked, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    setSubmitted(Object.keys(v).length === 0);
  }

  return (
    <section className={styles.section}>
      <div className={styles.box}>
        <form className={styles.left} onSubmit={handleSubmit} noValidate>
          <h2 className={styles.heading}>Want to get a <br /> call from us?</h2>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              name="name"
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              autoComplete="off"
            />
            {errors.name && <div className={styles.error}>{errors.name}</div>}
          </div>
          <div className={styles.row}>
            <div className={styles.inputWrap}>
              <input
                className={styles.input}
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                autoComplete="off"
              />
              {errors.email && <div className={styles.error}>{errors.email}</div>}
            </div>
            <div className={styles.inputWrap}>
              <input
                className={styles.input}
                name="phone"
                type="text"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                autoComplete="off"
              />
              {errors.phone && <div className={styles.error}>{errors.phone}</div>}
            </div>
          </div>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              name="applying"
              type="text"
              placeholder="Applying for"
              value={form.applying}
              onChange={handleChange}
              autoComplete="off"
            />
            {errors.applying && <div className={styles.error}>{errors.applying}</div>}
          </div>
          <div className={styles.checkboxWrap}>
            <input
              type="checkbox"
              name="accepted"
              id="policy"
              checked={form.accepted}
              onChange={handleChange}
            />
            <label htmlFor="policy">
              I have read and accept the Privacy policy
            </label>
            {errors.accepted && <div className={styles.error}>{errors.accepted}</div>}
          </div>
          <button className={styles.submitBtn} type="submit">
            Submit
          </button>
          {submitted && <div className={styles.success}>Form submitted!</div>}
        </form>
        <div className={styles.right}>
          <div className={styles.blueCard}>
            <div className={styles.blueTitle}>
              Designed<br />for Modern<br />Businesses
            </div>
            <div className={styles.blueDesc}>
              Whether you’re a growing startup or a scaling enterprise, our all-in-one platform adapts to your unique needs. It centralizes client success and team operations—streamlining communication, automating workflows, and boosting productivity. Designed for flexibility and built for growth, it’s the smart foundation for your next stage of success—all in one place.<br /><br /><br /><br />
              <div className={styles.author}>Your Name<br />CO-Founder</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
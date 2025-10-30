"use client";
import { useState } from "react";
import styles from "./style.module.css";

const testimonials = [
  {
    avatar: "/users/rishabh.svg",
    name: "Rishabh",
    role: "Project Manager",
    stars: "/icons/star.svg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua quis nostrud exercitation ullamco ipsum dolor sit",
  },
  {
    avatar: "/users/harry.svg",
    name: "Harry",
    role: "Retail Manager",
    stars: "/icons/star.svg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua quis nostrud exercitation ullamco ipsum dolor sit",
  },
  {
    avatar: "/users/parth.svg",
    name: "Parth",
    role: "Event Manager",
    stars: "/icons/star.svg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua quis nostrud exercitation ullamco ipsum dolor sit a",
  },
  {
    avatar: "/avatar4.jpg",
    name: "Sheetal",
    role: "Team Lead",
    stars: "/icons/star.svg",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  },
  {
    avatar: "/avatar5.jpg",
    name: "Varun",
    role: "Developer",
    stars: "/icons/emptyStar.svg",
    text: "Sunt in culpa qui officia deserunt mollit anim id est laborum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor.",
  },
];

const slidePerView = 3;

export default function TestimonialsSlider() {
  const [slide, setSlide] = useState(0);
  const numDots = Math.ceil(testimonials.length / slidePerView);

  // Slice out the right testimonials for current slide
  const slides = [];
  for (let i = 0; i < numDots; i++) {
    slides.push(
      testimonials.slice(i * slidePerView, i * slidePerView + slidePerView)
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.label}>TESTIMONIAL</div>
      <h2 className={styles.heading}>Client Success Stories</h2>
      <div className={styles.slider}>
        {slides[slide].map((t, idx) => (
          <div className={styles.card} key={idx}>
            <div className={styles.avatarWrap}>
              <img src={t.avatar} alt={t.name} />
            </div>
            <div className={styles.name}>{t.name}</div>
            <div className={styles.role}>{t.role}</div>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <span key={i}>
                  <img className={styles.star} src={t.stars} alt={t.name} />
                </span>
              ))}
            </div>
            <div className={styles.text}>{t.text}</div>
          </div>
        ))}
      </div>
      <div className={styles.dots}>
        {Array(numDots)
          .fill(0)
          .map((_, i) => (
            <span
              key={i}
              className={slide === i ? styles.dotActive : styles.dot}
              onClick={() => setSlide(i)}
            />
          ))}
      </div>
    </section>
  );
}

"use client";
import { useState } from 'react';
import styles from './style.module.css';

const images = [
  '/others/sliderImage1.svg', 
  '/others/sliderImage2.svg',
  '/others/sliderImage3.svg',
  '/others/sliderImage4.svg',
  '/others/sliderImage5.svg'
];

export default function ImageSlider() {
  const [active, setActive] = useState(2); 

  const handleDotClick = (idx: number) => setActive(idx);

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.slider}>
        {images.map((img, idx) => {
          let className = styles.slide;
          if (idx === active) className += ` ${styles.active}`;
          else if (Math.abs(idx - active) === 1) className += ` ${styles.side}`;
          else className += ` ${styles.hidden}`;
          return (
            <img 
              key={img}
              src={img}
              className={className}
              alt={`Slide ${idx+1}`}
            />
          );
        })}
      </div>
      <div className={styles.dots}>
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`${styles.dot} ${idx === active ? styles.dotActive : ''}`}
            onClick={() => handleDotClick(idx)}
          />
        ))}
      </div>
    </div>
  );
}

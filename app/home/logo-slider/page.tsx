import styles from './style.module.css';

const logos = [
  '/icons/company-logo.svg',
  '/icons/company-logo.svg',
  '/icons/company-logo.svg',
  '/icons/company-logo.svg',
  '/icons/company-logo.svg'
];

export default function LogoSlider() {
  const logoList = [...logos, ...logos];
  return (
    <div className={styles.sliderBg}>
      <div className={styles.sliderWrap}>
        <div className={styles.slideTrack}>
          {logoList.map((src, idx) => (
            <div className={styles.slide} key={idx}>
              <img src={src} alt="Company Logo" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

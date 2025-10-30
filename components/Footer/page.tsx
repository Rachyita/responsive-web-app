import styles from './style.module.css';

export default function Footer() {
  return (
    <footer className={styles.footerBg}>
      <div className={styles.topArea}>
        <div className={styles.left}>
          <img
            src="/logo.svg"
            alt="Zyvo Logo"
            className={styles.logo}
          />
          <div className={styles.tagline}>
            Experience the smarter way to grow.<br />
            Start your journey today — because<br />
            your clients and your teams deserve a<br />
            solution that works together.
          </div>
        </div>
        <div className={styles.center}>
          <ul>
            <li>Back to Top</li>
            <li>Video Testimonials</li>
            <li>Our Accomplishments</li>
            <li>A Glimpse on Us</li>
            <li>Trainee Achievements</li>
          </ul>
        </div>
        <div className={styles.right}>
          <ul>
            <li>Location</li>
            <li>Why Choose Us</li>
            <li>Trainee's Voice</li>
            <li>Our Services</li>
            <li>FAQs</li>
          </ul>
          
        </div>
        <div className={styles.social}>
            <div className={styles.socialLabel}>Follow us on</div>
            <div className={styles.icons}>
              {/* Use placeholder SVGs or pngs */}
              <img src="/icons/twitter.svg" alt="X" />
              <img src="/icons/facebook.svg" alt="Facebook" />
              <img src="/icons/insta.svg" alt="Instagram" />
            </div>
          </div>
      </div>
      <div className={styles.bottomBar}>
        <div className={styles.bottomDeco}></div>
        <div className={styles.copyright}>
          © 2025, Zyvo Pvt. Ltd. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
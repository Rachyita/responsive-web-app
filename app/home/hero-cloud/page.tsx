import styles from './style.module.css';

export default function HeroCloudHR() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <h1 className={styles.heading}>
          Revolutionize Your HR<br />
          Management With<br />
          <span className={styles.bold}>Cloud-Based Solutions</span>
        </h1>
        <p className={styles.desc}>
          The best HR software for SMB companies and startup to manage employee, payroll assistance, time off, attendance tracking with single software
        </p>
        <button className={styles.btn}>Read More</button>
      </div>
      <div className={styles.right}>
        {/* Illustration image */}
        <img
          src="/others/hr.svg"
          alt="HR Management"
          className={styles.ladyImg}
        />
        {/* Badge top left */}
        <div className={styles.badgeTop}>
          <div className={styles.labelMain}>+ 200</div>
          <span className={styles.labelSub}>Company Trusted</span>
        </div>
        {/* Badge bottom right */}
        <div className={styles.badgeBottom}>
          <div className={styles.labelMain}>+ 300</div>
          <span className={styles.labelSub}>People have managing organize</span>
        </div>
        {/* Decorative boxes */}
        <div className={styles.square1}></div>
        <div className={styles.iconBox1}></div>
        <div className={styles.dots}></div>
        <div className={styles.dots2}></div>
      </div>
    </section>
  );
}

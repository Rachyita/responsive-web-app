
import styles from './style.module.css';

export default function DataPowerSection() {

  return (
    <section className={styles.container}>
      <div className={styles.left}>
        <h2 className={styles.title}>
          <span className={styles.orange}>Unleash</span> the Power of Data
        </h2>
        <p className={styles.text}>
          Most platforms focus only on customers or employees—but we bring both worlds together.<br />
          Our solution is designed for growing businesses that want seamless client management to nurture leads, track interactions, and close deals faster; smarter team management to onboard talent, monitor performance, and keep employees engaged; and one unified system that eliminates the need to juggle multiple tools or deal with hidden add-ons.
        </p>
        <button className={styles.cta}>Start Your Free Trial</button>
      </div>
      <div className={styles.right}>
      <img  src="/others/dataPower.svg" alt="data-power" />
      </div>
    </section>
  );
}

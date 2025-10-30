import styles from './style.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.heading}>
        Your All-in-One{" "}
        <span className={styles.orange}>Client Success Hub</span>
        <br />
        and <span className={styles.bold}>Team Growth Platform Solution</span>
      </h1>
      <p className={styles.subtext}>
        Simplify your operations, build stronger connections, and empower your teams — all from one smart platform.
      </p>
      <button className={styles.cta}>Get Start For Free</button>
      <div className={styles.trusted}>
        <div className={styles.avatars}>
          <img src="/users/user1.svg" alt="User 1" />
          <img src="/users/user2.svg" alt="User 2" />
          <img src="/users/user3.svg" alt="User 3" />
          <img src="/users/user4.svg" alt="User 4" />
        </div>
        <div className={styles.trustText}>
          Trusted by users <br />
        
           <img className={styles.stars} src="/icons/star.svg" alt="star" />
           <img className={styles.stars} src="/icons/star.svg" alt="star" />
           <img className={styles.stars} src="/icons/star.svg" alt="star" />
           <img className={styles.stars} src="/icons/star.svg" alt="star" />
           <img className={styles.stars} src="/icons/star.svg" alt="star" />
         
           <span className={styles.rating}>4.5/5 (25k reviews)</span>
        </div>
      </div>
    </section>
  );
}

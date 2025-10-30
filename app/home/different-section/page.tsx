import styles from './style.module.css';

const cardData = [
  {
    icon: '/icons/simplicity.svg',
    title: 'Simplicity at its core',
    desc: (
      <>
        Designed for anyone to use,
        no technical training needed.
      </>
    )
  },
  {
    icon: '/icons/pricing.svg',
    title: 'Transparent Pricing',
    desc: (
      <>
        one platform, one cost. No surprises.
      </>
    )
  },
  {
    icon: '/icons/growth-ready.svg',
    title: 'Growth - ready',
    desc: (
      <>
        Scalable features that evolve with your business
      </>
    )
  },
  {
    icon: '/icons/engagement.svg',
    title: 'Engagement Tools',
    desc: (
      <>
        Celebrate wins, gather feedback and boost motivation.
      </>
    )
  }
];

export default function DifferentSection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>
        What Makes Us <span className={styles.bold}>Different</span>
      </h2>
      <div className={styles.subhead}>
        Unlike traditional enterprise systems that are complex and costly, or modular apps that feel disconnected, we provide:
      </div>
      <div className={styles.cards}>
        {cardData.map(({ icon, title, desc }, idx) => (
          <div className={styles.card} key={idx}>
            <div className={styles.iconWrap}>
              <img src={icon} alt={title} />
            </div>
            <div className={styles.cardTitle}>{title}</div>
            <div className={styles.cardDesc}>{desc}</div>
          </div>
        ))}
      </div>
      <div className={styles.actions}>
        <button className={styles.cta}>Start Your Free Trial</button>
        <div className={styles.note}>No credit card required. Cancel anytime.</div>
      </div>
    </section>
  );
}

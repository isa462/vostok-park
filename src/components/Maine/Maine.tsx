import React from 'react'
import styles from './main.module.scss'
function Maine() {
  return (
    <section className={styles.sectionOpport}>
  <div className={styles.oppo1}></div> {/* размытая фотка */}
  
  <video
    className={styles.videoBg}
    src="/videos/conference.mp4"
    autoPlay
    loop
    muted
  />

  <div className={styles.Opport}>
    <h2>
      <span className={styles.pink}>ВОЗМОЖНОСТИ</span>{' '}
      <span className={styles.span1}>КОНФЕРЕНЦИИ</span>
    </h2>
    <div className={styles.composition11}>
      Соберутся ведущие медицинские специалисты из таких областей, как:
    </div>
  </div>
</section>

  )
}

export default Maine

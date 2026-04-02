import styles from "./OurStoryPage.module.css";

import aboutSushi from "../assets/images/about-sushi.jpeg"

export default function OurStoryPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.heroJp}>物語</p>

        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Our Story</p>
          <h1 className={styles.heading}>
            A family tradition
            <br />
            rooted in <em>craftsmanship</em>
          </h1>
          <p className={styles.subheading}>
            Since 2007, Tomo Japanese Cuisine has served the Goodyear community
            with authentic flavors, warm hospitality, and a love for the craft.
          </p>
        </div>
      </section>

      <section className={styles.intro}>
        <div className={styles.introVisual}>
          <img
            src= {aboutSushi}
            alt="Jackpot Roll at Tomo Japanese Cuisine"
            className={styles.introImg}
          />
          <div className={styles.introAccent} />
        </div>

        <div className={styles.introText}>
          <p className={styles.sectionLabel}>Since 2007</p>
          <h2 className={styles.sectionHeading}>
            Built on quality,
            <br />
            consistency, and care
          </h2>

          <p className={styles.body}>
            Tomo Japanese Cuisine began with a simple vision: to create a place
            where guests in Goodyear could enjoy authentic Japanese food in a
            setting that felt both welcoming and memorable.
          </p>

          <p className={styles.body}>
            As a family-owned restaurant, Tomo has always believed that dining
            is about more than just food. It is about the feeling of being cared
            for, the comfort of familiar favorites, and the excitement of
            discovering something new on the menu.
          </p>

          <p className={styles.body}>
            Over the years, that commitment has shaped every part of the
            experience — from hand-rolled sushi and carefully prepared entrees
            to the warm hospitality guests feel when they walk through the door.
          </p>
        </div>
      </section>

      <section className={styles.values}>
        <div className={styles.valuesHeader}>
          <p className={styles.sectionLabel}>What Defines Tomo</p>
          <h2 className={styles.sectionHeading}>
            The principles behind
            <br />
            every dish we serve
          </h2>
        </div>

        <div className={styles.valuesGrid}>
          <article className={styles.valueCard}>
            <p className={styles.valueNum}>01</p>
            <h3 className={styles.valueTitle}>Freshness First</h3>
            <p className={styles.valueText}>
              Every plate begins with ingredients chosen for quality, balance,
              and flavor. Freshness is at the heart of every roll, bowl, and
              entrée.
            </p>
          </article>

          <article className={styles.valueCard}>
            <p className={styles.valueNum}>02</p>
            <h3 className={styles.valueTitle}>Japanese Tradition</h3>
            <p className={styles.valueText}>
              From sushi and sashimi to ramen, hibachi, and teriyaki, Tomo
              honors the fundamentals of Japanese cuisine while serving the
              tastes guests know and love.
            </p>
          </article>

          <article className={styles.valueCard}>
            <p className={styles.valueNum}>03</p>
            <h3 className={styles.valueTitle}>Warm Hospitality</h3>
            <p className={styles.valueText}>
              A meal should feel welcoming from beginning to end. That sense of
              hospitality is what turns first-time visitors into regulars.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.quoteSection}>
        <div className={styles.quoteInner}>
          <p className={styles.quoteJp}>友</p>
          <blockquote className={styles.quote}>
            “For us, great food is about more than taste — it is about creating
            a place where people can gather, relax, and return to again and
            again.”
          </blockquote>
        </div>
      </section>

      <section className={styles.community}>
        <div className={styles.communityText}>
          <p className={styles.sectionLabel}>Our Community</p>
          <h2 className={styles.sectionHeading}>
            Proud to serve
            <br />
            Goodyear, Arizona
          </h2>

          <p className={styles.body}>
            For more than 18 years, Tomo has been part of birthdays, lunches,
            family dinners, date nights, and everyday cravings across the
            Goodyear community.
          </p>

          <p className={styles.body}>
            That loyalty means everything to us. We are grateful for every guest
            who has supported a local family-owned restaurant and helped make
            Tomo part of their story, too.
          </p>
        </div>

        <div className={styles.communityStats}>
          <div className={styles.statCard}>
            <p className={styles.statNum}>18+</p>
            <p className={styles.statLabel}>Years Serving Goodyear</p>
          </div>

          <div className={styles.statCard}>
            <p className={styles.statNum}>100+</p>
            <p className={styles.statLabel}>Menu Items</p>
          </div>

          <div className={styles.statCard}>
            <p className={styles.statNum}>Daily</p>
            <p className={styles.statLabel}>Lunch, Dinner & Drinks</p>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <p className={styles.sectionLabel}>Experience Tomo</p>
        <h2 className={styles.ctaHeading}>
          Join us for your next meal
        </h2>

        <div className={styles.ctaActions}>
          <a href="/menu" className={styles.primaryBtn}>
            View Menu
          </a>
          <a href="/visit" className={styles.secondaryBtn}>
            Visit Us
          </a>
          <a
            href="https://tomojapanesecuisine.menu11.com/goodyear/order"
            target="_blank"
            rel="noreferrer"
            className={styles.secondaryBtn}
          >
            Order Online
          </a>
        </div>
      </section>
    </main>
  );
}
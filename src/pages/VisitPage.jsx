import styles from "./VisitPage.module.css";

const HOURS = [
  { day: "Monday – Thursday", time: "11:00 am – 10:00 pm" },
  { day: "Friday", time: "11:00 am – 10:30 pm" },
  { day: "Saturday", time: "11:00 am – 10:00 pm" },
  { day: "Sunday", time: "11:00 am – 9:00 pm" },
];

export default function VisitPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.heroJp}>訪問</p>

        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Visit Tomo</p>
          <h1 className={styles.heading}>Hours, Location & Contact</h1>
          <p className={styles.subheading}>
            Join us in Goodyear for sushi, hibachi, noodles, drinks, and
            family-friendly dining.
          </p>

          <div className={styles.heroActions}>
            <a href="tel:6239352031" className={styles.primaryBtn}>
              Call Restaurant
            </a>
            <a
              href="https://maps.google.com/?q=1550+N+Dysart+Rd+Suite+A7-9+Goodyear+AZ+85395"
              target="_blank"
              rel="noreferrer"
              className={styles.secondaryBtn}
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      <section className={styles.infoSection}>
        <div className={styles.hoursCard}>
          <p className={styles.sectionLabel}>Hours</p>
          <h2 className={styles.sectionTitle}>Opening Hours</h2>

          <div className={styles.hoursList}>
            {HOURS.map(({ day, time }) => (
              <div key={day} className={styles.hoursRow}>
                <span>{day}</span>
                <span className={styles.hoursTime}>{time}</span>
              </div>
            ))}
          </div>

          <p className={styles.note}>
            Holiday hours may vary. Calling ahead is always recommended.
          </p>
        </div>

        <div className={styles.detailsCard}>
          <p className={styles.sectionLabel}>Location</p>
          <h2 className={styles.sectionTitle}>Find Us in Goodyear</h2>

          <div className={styles.detailBlock}>
            <p className={styles.detailHeading}>Address</p>
            <p className={styles.detailText}>
              1550 N Dysart Rd, Suite A7-9
              <br />
              Goodyear, AZ 85395
            </p>
          </div>

          <div className={styles.detailBlock}>
            <p className={styles.detailHeading}>Phone</p>
            <a href="tel:6239352031" className={styles.phoneLink}>
              (623) 935-2031
            </a>
          </div>

          <div className={styles.detailBlock}>
            <p className={styles.detailHeading}>Dining & Ordering</p>
            <p className={styles.detailText}>
              Dine-in, takeout, pickup, and delivery available.
            </p>
          </div>

          <div className={styles.detailBlock}>
            <p className={styles.detailHeading}>Parking</p>
            <p className={styles.detailText}>
              Convenient plaza parking available near the restaurant.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className={styles.mapFrame}>
          <iframe
            title="Tomo Japanese Cuisine map"
            src="https://www.google.com/maps?q=1550+N+Dysart+Rd+Suite+A7-9+Goodyear+AZ+85395&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className={styles.iframe}
          />
        </div>

        <div className={styles.mapSidebar}>
          <p className={styles.sectionLabel}>Plan Your Visit</p>
          <h2 className={styles.sectionTitle}>Everything You Need Before You Go</h2>

          <div className={styles.quickList}>
            <div className={styles.quickItem}>
              <span className={styles.quickNumber}>01</span>
              <div>
                <p className={styles.quickTitle}>Lunch, Dinner & Drinks</p>
                <p className={styles.quickText}>
                  Explore Tomo’s full menu with lunch specials, dinner favorites,
                  happy hour, sake, cocktails, and more.
                </p>
              </div>
            </div>

            <div className={styles.quickItem}>
              <span className={styles.quickNumber}>02</span>
              <div>
                <p className={styles.quickTitle}>Order Ahead</p>
                <p className={styles.quickText}>
                  Prefer pickup or delivery? Order online before you arrive.
                </p>
              </div>
            </div>

            <div className={styles.quickItem}>
              <span className={styles.quickNumber}>03</span>
              <div>
                <p className={styles.quickTitle}>Call for Questions</p>
                <p className={styles.quickText}>
                  For large parties, timing questions, or special requests, give
                  us a call directly.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.sidebarActions}>
            <a href="/menu" className={styles.primaryBtn}>
              View Menu
            </a>
            <a
              href="https://tomojapanesecuisine.menu11.com/goodyear/order"
              target="_blank"
              rel="noreferrer"
              className={styles.secondaryBtn}
            >
              Order Pickup
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
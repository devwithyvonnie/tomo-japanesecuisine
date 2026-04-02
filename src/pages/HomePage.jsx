import { useEffect, useRef, forwardRef } from 'react'
import styles from './HomePage.module.css'

import homeHero from "../assets/images/home-hero.jpeg";
import homeAbout from "../assets/images/home-about.jpeg";
import galleryRamen from "../assets/images/gallery-ramen.jpeg";
import gallerySashimi from "../assets/images/gallery-sashimi.jpeg";
import galleryYakisoba from "../assets/images/gallery-yakisoba.jpeg";
import gallerySushi from "../assets/images/gallery-sushi.jpeg";

// ─── Reusable hook: adds 'visible' class when element enters the viewport ───
function useFadeUp(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
}

export default function HomePage() {
  const aboutRef  = useRef(null)
  const menuRef   = useRef(null)
  const visitRef  = useRef(null)

  useFadeUp(aboutRef)
  useFadeUp(menuRef)
  useFadeUp(visitRef)

  return (
    <main>
  <Hero />
  <OrderBanner />
  <About ref={aboutRef} />
  <MenuPreview ref={menuRef} />
  <GalleryStrip />
  <Visit ref={visitRef} />
</main>
  )
}

// ─────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────
function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroVisual}>
        <img src={homeHero} alt="Signature sushi platter at Tomo Japanese Cuisine" />
        <div className={styles.heroOverlay} />
        <div className={styles.heroStripe} />
      </div>

      <div className={styles.heroContent}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span className={styles.eyebrowText}>Family-Owned · Since 2007</span>
        </div>

        <p className={styles.heroJp}>友</p>

        <h1 className={styles.heroH1}>
          Where every roll<br />
          tells a <em>story</em>
        </h1>

        <p className={styles.heroSub}>
          Authentic Japanese cuisine crafted with heart in Goodyear, Arizona.
          Sushi &amp; traditional dishes made fresh, every day.
        </p>

        <div className={styles.heroCta}>
  <a href="/menu" className="btn-primary">View Menu</a>

  <a
    href="https://tomojapanesecuisine.menu11.com/goodyear/order"
    target="_blank"
    rel="noreferrer"
    className={styles.heroOrderBtn}
  >
    Order Online
  </a>

  <a href="/visit" className={styles.btnSecondary}>
    Find Us
    <span className={styles.btnArrow} />
  </a>
</div>

        <div className={styles.heroSince}>
          <span>2007</span>
          <small>Est. in Arizona</small>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// ORDER BANNER
// ─────────────────────────────────────────────
function OrderBanner() {
  return (
    <section className={styles.orderStrip}>
      <div className={styles.orderStripText}>
        <p className={styles.orderStripEyebrow}>Order Tomo Your Way</p>
        <h2 className={styles.orderStripHeading}>
          Pickup, delivery, or call ahead for your favorites
        </h2>
      </div>

      <div className={styles.orderStripActions}>
        <a
          href="https://tomojapanesecuisine.menu11.com/goodyear/order"
          target="_blank"
          rel="noreferrer"
          className={styles.orderStripPrimary}
        >
          Order Pickup
        </a>

        <a
          href="https://order.online/store/-137201/?delivery=true&hideModal=true&utm_source=gfo&rwg_token=AFd1xnHwPMG19t5NTLPLe3wzw_K9cNjBwQHXghuq-z8yVwrp52Rct8UKSATf4fWNwPwendgvBbhy7Sh-JmgHP6xhkquEC-8IAA%3D%3D"
          target="_blank"
          rel="noreferrer"
          className={styles.orderStripSecondary}
        >
          DoorDash
        </a>

        <a
          href="https://www.ubereats.com/store/tomo-japanese-cuisine-goodyear/0lqDKuYFU_2IEAF6kuXZJQ?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas"
          target="_blank"
          rel="noreferrer"
          className={styles.orderStripSecondary}
        >
          Uber Eats
        </a>

        <a
          href="https://www.grubhub.com/restaurant/tomo-japanese-cuisine-1550-n-dysart-rd-ste-a7-9-goodyear/7125640?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&delivery=true&rwg_token=AFd1xnE08EyVgp5Kfvv2if8dFuaELjtZxXtSozQ9OmdgVIGMIb94E6mqEodZ3IoP0ivwzJ95lRa65noZsTRhoc6-9bOQL7Wfkg%3D%3D"
          target="_blank"
          rel="noreferrer"
          className={styles.orderStripSecondary}
        >
          Grubhub
        </a>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// ABOUT  (uses forwardRef so HomePage can observe it)
// ─────────────────────────────────────────────

const About = forwardRef(function About(_, ref) {
  return (
    <section className={styles.about} id="about">
      <div className={`${styles.aboutText} fade-up`} ref={ref}>
        <span className="section-label">Our Story</span>
        <h2 className="section-heading">
          A family tradition<br />rooted in <em>craftsmanship</em>
        </h2>
        <p className={styles.body}>
          Since 2007, Tomo Japanese Cuisine has been a beloved cornerstone of the
          Goodyear community. As a proudly family-owned establishment, we bring warmth,
          care, and culinary excellence to every dish we serve.
        </p>
        <p className={styles.body}>
          From hand-rolled sushi to sizzling  , every ingredient is selected for
          its freshness, and every technique is refined through years of passion for
          authentic Japanese cuisine.
        </p>
        <div className={styles.stats}>
          <Stat num="18+" label="Years serving" />
          <Stat num="100+" label="Menu items" />
          <Stat num="Lunch–Late" label="Open daily" />
        </div>
      </div>

      <div className={styles.aboutVisual}>
        <img
          src={homeAbout}
          alt="Bento Box at Tomo Japanese Cuisine"
          className={styles.aboutImg}
        />
        <div className={styles.aboutAccent} />
      </div>
    </section>
  )
})

function Stat({ num, label }) {
  return (
    <div>
      <p className={styles.statNum}>{num}</p>
      <p className={styles.statLabel}>{label}</p>
    </div>
  )
}


// ─────────────────────────────────────────────
// MENU PREVIEW
// ─────────────────────────────────────────────
const MENU_CATS = [
  {
    num: '01',
    jp: '昼食',
    name: 'Lunch',
    desc: 'Bento boxes, teriyaki bowls, udon combos and lunch favorites served daily until 3pm.',
  },
  {
    num: '02',
    jp: '夕食',
    name: 'Dinner',
    desc: 'A full menu of sushi, sashimi, specialty rolls, noodles, entrées and desserts.',
  },
  {
    num: '03',
    jp: '割引時間',
    name: 'Happy Hour',
    desc: 'Discounted rolls, appetizers, drinks and Japanese beer during happy hour.',
  },
  {
    num: '04',
    jp: '飲み物',
    name: 'Drinks',
    desc: 'Beer, sake, cocktails, martinis, wine and soft drinks curated to pair with your meal.',
  },
  {
    num: '05',
    jp: '前菜',
    name: 'House Favorites',
    desc: 'From spicy garlic edamame to specialty rolls, explore the dishes guests come back for.',
  },
  {
    num: '06',
    jp: '注文',
    name: 'Order Online',
    desc: 'Skip the wait and order ahead for pickup or delivery directly from your preferred platform.',
  },
]

const MenuPreview = forwardRef(function MenuPreview(_, ref) {
  return (
    <section className={styles.menu} id="menu">
      <p className={styles.menuBgJp}>料理</p>

      <div className={`${styles.menuHeader} fade-up`} ref={ref}>
        <div>
          <span className={styles.menuLabel}>The Menu</span>
          <h2 className={styles.menuHeading}>
            Crafted with<br /><em>precision &amp; love</em>
          </h2>
        </div>
        <a href="/menu" className={styles.menuLink}>
  View Full Menu
  <span className={styles.menuLinkLine} />
</a>
      </div>

      <div className={styles.menuGrid}>
        {MENU_CATS.map((cat) => (
          <MenuCard key={cat.num} {...cat} />
        ))}
      </div>
    </section>
  )
})

function MenuCard({ num, jp, name, desc }) {
  return (
    <div className={styles.menuCard}>
      <p className={styles.menuCardNum}>{num}</p>
      <p className={styles.menuCardJp}>{jp}</p>
      <p className={styles.menuCardName}>{name}</p>
      <p className={styles.menuCardDesc}>{desc}</p>
      <span className={styles.menuCardAccent} />
    </div>
  )
}

// ─────────────────────────────────────────────
// GALLERY STRIP
// ─────────────────────────────────────────────
const GALLERY = [
  { src: galleryRamen,  label: 'Ramen' },
  { src: gallerySashimi, label: 'Sashimi' },
  { src: gallerySushi, label: 'Sushi' },
  { src: galleryYakisoba,  label: 'Yakisoba' },
]

function GalleryStrip() {
  return (
    <div className={styles.gallery} id="gallery">
      {GALLERY.map(({ src, label }) => (
        <div key={label} className={styles.galleryItem}>
          <img src={src} alt={label} className={styles.galleryImg} />
          <div className={styles.galleryOverlay}>
            <span className={styles.galleryLabel}>{label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────
// VISIT / HOURS
// ─────────────────────────────────────────────
const HOURS = [
  { day: 'Monday – Thursday', time: '11:00 am – 10:00 pm' },
  { day: 'Friday',            time: '11:00 am – 10:30 pm' },
  { day: 'Saturday',          time: '11:00 am – 10:00 pm' },
  { day: 'Sunday',            time: '11:00 am – 9:00 pm' },
]

const Visit = forwardRef(function Visit(_, ref) {
  return (
    <section className={styles.visit} id="visit">
      <div className={styles.visitMap}>
        <svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.mapSvg}>
          <rect width="280" height="220" fill="#d4cfc5"/>
          <rect x="0" y="95" width="280" height="18" fill="#c2bbb0"/>
          <rect x="0" y="145" width="280" height="8" fill="#cac3b8"/>
          <rect x="120" y="0" width="18" height="220" fill="#c2bbb0"/>
          <rect x="180" y="0" width="8" height="220" fill="#cac3b8"/>
          <rect x="60" y="0" width="8" height="220" fill="#cac3b8"/>
          <circle cx="129" cy="100" r="14" fill="#c0392b" opacity="0.9"/>
          <circle cx="129" cy="100" r="6" fill="white"/>
          <line x1="129" y1="114" x2="129" y2="135" stroke="#c0392b" strokeWidth="2.5" opacity="0.7"/>
          <rect x="65" y="128" width="128" height="26" rx="3" fill="white" opacity="0.85"/>
          <text x="129" y="146" textAnchor="middle" fontFamily="serif" fontSize="11" fill="#1a1208" opacity="0.8">
            1550 N Dysart Rd, Goodyear
          </text>
        </svg>
        <a
          href="https://www.google.com/maps?q=1550+N+Dysart+Rd+Suite+A7-9+Goodyear+AZ+85395&output=embed"
          target="_blank"
          rel="noreferrer"
          className={styles.mapsLink}
        >
          Open in Maps
        </a>
      </div>

      <div className={`${styles.visitInfo} fade-up`} ref={ref}>
        <span className="section-label">Visit Us</span>
        <h2 className="section-heading">
          Hours &amp;<br /><em>Location</em>
        </h2>

        <div className={styles.hoursGrid}>
          {HOURS.map(({ day, time }) => (
            <div key={day} className={styles.hoursRow}>
              <span>{day}</span>
              <span className={styles.hoursTime}>{time}</span>
            </div>
          ))}
        </div>

        <div className={styles.addressBlock}>
          <p className={styles.addressLine}>
            1550 N Dysart Rd, Suite A7-9<br />Goodyear, AZ 85395
          </p>
          <a href="tel:6239352031" className={styles.phone}>(623) 935-2031</a>
        </div>
      </div>
    </section>
  )
})

import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* ── LEFT ── */}
        <div className={styles.col}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoMain}>Tomo</span>
            <span className={styles.logoSub}>
              トモ日本料理 ・ Goodyear, Arizona
            </span>
          </Link>

          <p className={styles.desc}>
            A family-owned Japanese restaurant serving the Goodyear community
            with authentic cuisine, warm hospitality, and a love for the craft
            since 2007.
          </p>
        </div>

        {/* ── NAVIGATION ── */}
        <div className={styles.col}>
          <p className={styles.heading}>Navigate</p>

          <nav className={styles.links}>
            <Link to="/our-story">Our Story</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/visit">Visit & Hours</Link>
          </nav>
        </div>

        {/* ── ORDER (NEW) ── */}
        <div className={styles.col}>
          <p className={styles.heading}>Order</p>

          <div className={styles.links}>
            <a href="tel:6239352031">Call to Order</a>

            <a
              href="https://tomojapanesecuisine.menu11.com/goodyear/order"
              target="_blank"
              rel="noreferrer">
              Pickup Ordering
            </a>

            <a
              href="https://order.online/store/-137201/?delivery=true&hideModal=true&utm_source=gfo&rwg_token=AFd1xnHwPMG19t5NTLPLe3wzw_K9cNjBwQHXghuq-z8yVwrp52Rct8UKSATf4fWNwPwendgvBbhy7Sh-JmgHP6xhkquEC-8IAA%3D%3D"
              target="_blank"
              rel="noreferrer">
              DoorDash
            </a>

            <a
              href="https://www.ubereats.com/store/tomo-japanese-cuisine-goodyear/0lqDKuYFU_2IEAF6kuXZJQ?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas"
              target="_blank"
              rel="noreferrer">
              Uber Eats
            </a>

            <a
              href="https://www.grubhub.com/restaurant/tomo-japanese-cuisine-1550-n-dysart-rd-ste-a7-9-goodyear/7125640?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&delivery=true&rwg_token=AFd1xnE08EyVgp5Kfvv2if8dFuaELjtZxXtSozQ9OmdgVIGMIb94E6mqEodZ3IoP0ivwzJ95lRa65noZsTRhoc6-9bOQL7Wfkg%3D%3D"
              target="_blank"
              rel="noreferrer">
              Grubhub
            </a>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Tomo Japanese Cuisine · Created by Yvonne Tran</p>
        <a href="tel:6239352031">(623) 935-2031</a>
      </div>
    </footer>
  );
}

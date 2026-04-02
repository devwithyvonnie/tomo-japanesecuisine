import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileOrderOpen, setMobileOrderOpen] = useState(false);

  function closeMenus() {
    setMobileOpen(false);
    setMobileOrderOpen(false);
  }

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo} onClick={closeMenus}>
        <span className={styles.logoMain}>Tomo</span>
        <span className={styles.logoSub}>トモ日本料理</span>
      </Link>

      <div className={styles.navCenter}>
        <Link to="/our-story">Our Story</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/visit">Visit</Link>
      </div>

      <div className={styles.navRight}>
        <a
          href="tel:16239352031"
          className={`${styles.ctaBtn} ${styles.reserveBtn}`}
        >
          Reserve: (623) 935-2031
        </a>

        <div className={styles.orderDropdown}>
          <button type="button" className={`${styles.ctaBtn} ${styles.orderBtn}`}>
            Order Online
          </button>

          <div className={styles.orderMenu}>
            <a
              href="https://tomojapanesecuisine.menu11.com/goodyear/order"
              target="_blank"
              rel="noreferrer"
              className={styles.orderMenuItem}
            >
              Pickup
            </a>
            <a
              href="https://order.online/store/-137201/?delivery=true&hideModal=true&utm_source=gfo&rwg_token=AFd1xnHwPMG19t5NTLPLe3wzw_K9cNjBwQHXghuq-z8yVwrp52Rct8UKSATf4fWNwPwendgvBbhy7Sh-JmgHP6xhkquEC-8IAA%3D%3D"
              target="_blank"
              rel="noreferrer"
              className={styles.orderMenuItem}
            >
              DoorDash
            </a>

            <a
            href="https://www.ubereats.com/store/tomo-japanese-cuisine-goodyear/0lqDKuYFU_2IEAF6kuXZJQ?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas"
            target="_blank"
            rel="noreferrer"
            className={styles.orderMenuItem}
            onClick={closeMenus}
          >
            Uber Eats
          </a>

            <a
              href="https://www.grubhub.com/restaurant/tomo-japanese-cuisine-1550-n-dysart-rd-ste-a7-9-goodyear/7125640?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&delivery=true&rwg_token=AFd1xnE08EyVgp5Kfvv2if8dFuaELjtZxXtSozQ9OmdgVIGMIb94E6mqEodZ3IoP0ivwzJ95lRa65noZsTRhoc6-9bOQL7Wfkg%3D%3D"
              target="_blank"
              rel="noreferrer"
              className={styles.orderMenuItem}
            >
              Grubhub
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={styles.mobileToggle}
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((prev) => !prev)}
      >
        <span className={`${styles.bar} ${mobileOpen ? styles.barTopOpen : ""}`} />
        <span className={`${styles.bar} ${mobileOpen ? styles.barMiddleOpen : ""}`} />
        <span className={`${styles.bar} ${mobileOpen ? styles.barBottomOpen : ""}`} />
      </button>

      <div
        className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ""}`}
      >
        <Link to="/our-story" className={styles.mobileLink} onClick={closeMenus}>
          Our Story
        </Link>
        <Link to="/menu" className={styles.mobileLink} onClick={closeMenus}>
          Menu
        </Link>
        <Link to="/visit" className={styles.mobileLink} onClick={closeMenus}>
          Visit
        </Link>

        <a
          href="tel:16239352031"
          className={`${styles.mobileLink} ${styles.mobileReserve}`}
          onClick={closeMenus}
        >
          Reserve: (623) 935-2031
        </a>

        <button
          type="button"
          className={styles.mobileOrderToggle}
          onClick={() => setMobileOrderOpen((prev) => !prev)}
        >
          Order Online
          <span className={`${styles.chevron} ${mobileOrderOpen ? styles.chevronOpen : ""}`}>
            ▾
          </span>
        </button>

        <div
          className={`${styles.mobileOrderMenu} ${
            mobileOrderOpen ? styles.mobileOrderMenuOpen : ""
          }`}
        >
          <a
            href="https://tomojapanesecuisine.menu11.com/goodyear/order"
            target="_blank"
            rel="noreferrer"
            className={styles.mobileSubLink}
            onClick={closeMenus}
          >
            Pickup
          </a>
          <a
            href="https://order.online/store/-137201/?delivery=true&hideModal=true&utm_source=gfo&rwg_token=AFd1xnHwPMG19t5NTLPLe3wzw_K9cNjBwQHXghuq-z8yVwrp52Rct8UKSATf4fWNwPwendgvBbhy7Sh-JmgHP6xhkquEC-8IAA%3D%3D"
            target="_blank"
            rel="noreferrer"
            className={styles.mobileSubLink}
            onClick={closeMenus}
          >
            DoorDash
          </a>
          <a
            href="https://www.ubereats.com/store/tomo-japanese-cuisine-goodyear/0lqDKuYFU_2IEAF6kuXZJQ?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas"
            target="_blank"
            rel="noreferrer"
            className={styles.mobileSubLink}
            onClick={closeMenus}
          >
            Uber Eats
          </a>
          <a
            href="https://www.grubhub.com/restaurant/tomo-japanese-cuisine-1550-n-dysart-rd-ste-a7-9-goodyear/7125640?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&delivery=true&rwg_token=AFd1xnE08EyVgp5Kfvv2if8dFuaELjtZxXtSozQ9OmdgVIGMIb94E6mqEodZ3IoP0ivwzJ95lRa65noZsTRhoc6-9bOQL7Wfkg%3D%3D"
            target="_blank"
            rel="noreferrer"
            className={styles.mobileSubLink}
            onClick={closeMenus}
          >
            Grubhub
          </a>


        </div>
      </div>
    </nav>
  );
}
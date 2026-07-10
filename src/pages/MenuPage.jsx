import { useRef, useState } from "react";
import { MEALS, CATEGORIES, MENU_ITEMS, TAGS } from "../data/menuData";
import styles from "./MenuPage.module.css";

function getDefaultMeal() {
  const now = new Date();
  const hour = now.getHours();

  if (hour >= 11 && hour < 15) return "lunch";
  if (hour >= 15 && hour < 19) return "happy-hour";
  return "dinner";
}

const MENU_LEGEND = ["spicy", "raw", "fried", "new", "bestseller"];

export default function MenuPage() {
  const contentRef = useRef(null);

  const [meal, setMeal] = useState(getDefaultMeal);
  const [lightboxItem, setLightboxItem] = useState(null);

  const getFirstCat = (mealId) =>
    CATEGORIES.find((cat) => cat.meal === mealId)?.id ?? "";

  const [section, setSection] = useState(() => getFirstCat(getDefaultMeal()));

  function scrollToContent() {
    if (!contentRef.current) return;
  
    const isMobile = window.innerWidth <= 640;
    const offset = isMobile ? 150 : 110;
  
    const top =
      contentRef.current.getBoundingClientRect().top + window.pageYOffset - offset;
  
    window.scrollTo({
      top,
      behavior: "smooth",
    });
  }

  function handleMealChange(newMeal) {
    setMeal(newMeal);
    setSection(getFirstCat(newMeal));
  
    requestAnimationFrame(() => {
      setTimeout(() => {
        scrollToContent();
      }, 50);
    });
  }
  
  function handleSectionChange(newSection) {
    setSection(newSection);
  
    requestAnimationFrame(() => {
      setTimeout(() => {
        scrollToContent();
      }, 50);
    });
  }

  const activeCats = CATEGORIES.filter((cat) => cat.meal === meal);
  const mealItems = MENU_ITEMS.filter((item) => item.meal === meal);
  const activeMeal = MEALS.find((m) => m.id === meal);
  const activeSection = activeCats.find((cat) => cat.id === section);
  const visibleItems = mealItems.filter((item) => item.categoryId === section);

  const sectionGroups = {
    noodles: [
      { key: "ramen-noodles", title: "Noodles & Ramen" },
      { key: "add-ons", title: "Add-Ons" },
    ],
    specialty: [
      { key: "tempura-rolls", title: "Tempura Rolls" },
      { key: "baked-rolls", title: "Baked Rolls" },
      { key: "rolls", title: "Specialty Rolls" },
      { key: "add-ons", title: "Add-Ons" },
    ],
    "basic-rolls": [
      { key: "rolls", title: "Basic Rolls" },
      { key: "hand-rolls", title: "Hand Rolls" },
      { key: "add-ons", title: "Add-Ons" },
    ],
    "sushi-combos": [
      { key: "sushi-sashimi", title: "Sushi & Sashimi Combination" },
      { key: "assorted", title: "Assorted Sushi Plate" },
      { key: "boat", title: "Sushi Boats" },
    ],
  };

  const groupedItems = sectionGroups[section]
    ? sectionGroups[section].map((group) => ({
        ...group,
        items: visibleItems.filter((item) => item.subcategory === group.key),
      }))
    : null;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.headerJp}>献立</p>
        <p className="section-label" style={{ justifyContent: "center" }}>
          Tomo Japanese Cuisine
        </p>
        <h1 className={styles.heading}>Our Menu</h1>
        <p className={styles.subheading}>
          Crafted fresh daily in Goodyear, Arizona
        </p>
      </header>

      <div className={styles.mealTabsWrap}>
  <div className={styles.mealTabs}>
    {MEALS.map(({ id, label, jp, note }) => (
      <button
        key={id}
        type="button"
        onClick={() => handleMealChange(id)}
        className={`${styles.mealTab} ${
          meal === id ? styles.mealTabActive : ""
        }`}
      >
        <span className={styles.mealTabJp}>{jp}</span>
        <span className={styles.mealTabLabel}>{label}</span>
        <span className={styles.mealTabNote}>{note}</span>
      </button>
    ))}
  </div>

  <div className={styles.mobileMealSelectWrap}>
    <label htmlFor="meal-select" className={styles.mobileSelectLabel}>
      Select Menu
    </label>
    <select
      id="meal-select"
      className={styles.mobileSelect}
      value={meal}
      onChange={(e) => handleMealChange(e.target.value)}
    >
      {MEALS.map(({ id, label, jp }) => (
        <option key={id} value={id}>
          {label} {jp ? `• ${jp}` : ""}
        </option>
      ))}
    </select>
  </div>
</div>

<nav className={styles.sectionTabs}>
  <div className={styles.sectionTabsInner}>
    {activeCats.map(({ id, label, jp }) => (
      <button
        key={id}
        type="button"
        onClick={() => handleSectionChange(id)}
        className={`${styles.sectionTab} ${
          section === id ? styles.sectionTabActive : ""
        }`}
      >
        <span className={styles.sectionTabJp}>{jp}</span>
        <span className={styles.sectionTabLabel}>{label}</span>
      </button>
    ))}
  </div>

  <div className={styles.mobileSectionSelectWrap}>
    <label htmlFor="section-select" className={styles.mobileSelectLabel}>
      Browse Section
    </label>
    <select
      id="section-select"
      className={styles.mobileSelect}
      value={section}
      onChange={(e) => handleSectionChange(e.target.value)}
    >
      {activeCats.map(({ id, label, jp }) => (
        <option key={id} value={id}>
          {label} {jp ? `• ${jp}` : ""}
        </option>
      ))}
    </select>
  </div>
</nav>

      <div className={styles.content} ref={contentRef}>
        {groupedItems ? (
          <>
            {groupedItems.map((group) =>
              group.items.length > 0 ? (
                <div key={group.key} className={styles.sectionGroup}>
                  <h2 className={styles.sectionGroupTitle}>{group.title}</h2>
                  <div className={styles.list}>
                    {group.items.map((item) => (
                      <MenuItem
                        key={item.id}
                        {...item}
                        onImageClick={() => setLightboxItem(item)}
                      />
                    ))}
                  </div>
                </div>
              ) : null
            )}
          </>
        ) : (
          <div className={styles.list}>
            {visibleItems.map((item) => (
              <MenuItem
                key={item.id}
                {...item}
                onImageClick={() => setLightboxItem(item)}
              />
            ))}
          </div>
        )}

        <div className={styles.disclaimerBlock}>
          <p className={styles.disclaimer}>
            Consuming raw or undercooked seafood, shellfish, or eggs may increase
            the risk of foodborne illness.
          </p>
          <p className={styles.disclaimer}>
            Menu items and prices may change without notice. Ask your server
            about availability and daily specials.
          </p>
        </div>
      </div>

      {lightboxItem && (
        <div
          className={styles.lightboxOverlay}
          role="button"
          tabIndex={0}
          onClick={() => setLightboxItem(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape" || e.key === "Enter") setLightboxItem(null);
          }}
        >
          <div className={styles.lightboxCard}>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.name}
              className={styles.lightboxImg}
            />
            <div className={styles.lightboxCaption}>
              <span className={styles.lightboxName}>{lightboxItem.name}</span>
              <span className={styles.lightboxPrice}>
                {lightboxItem.price
                  ? `$${lightboxItem.price.toFixed(2)}`
                  : ""}
              </span>
            </div>
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setLightboxItem(null)}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuItem({
  name,
  description,
  price,
  sizes = [],
  options = [],
  tags = [],
  featured = false,
  image,
  onImageClick,
}) {
  return (
    <div className={styles.item}>
      <div className={styles.itemRow}>
        {image && (
          <button
            type="button"
            className={styles.itemThumbBtn}
            onClick={onImageClick}
            aria-label={`View photo of ${name}`}
          >
            <img
              src={image}
              alt={name}
              className={styles.itemThumb}
              loading="lazy"
            />
          </button>
        )}

        <span className={styles.itemName}>
          {name}
          {featured && (
            <span className={styles.featuredMark}> ★ Tomo Top 10</span>
          )}
        </span>

        <span className={styles.itemDots} />

        <div className={styles.itemPriceWrap}>
          {sizes?.length > 0 ? (
            <div className={styles.sizePrices}>
              {sizes.map((size) => (
                <span key={size.label} className={styles.sizePrice}>
                  {size.label} ${size.price.toFixed(2)}
                </span>
              ))}
            </div>
          ) : options?.length > 0 ? (
            <div className={styles.sizePrices}>
              {options.map((option) => (
                <span key={option.label} className={styles.sizePrice}>
                  {option.label} ${option.price.toFixed(2)}
                </span>
              ))}
            </div>
          ) : (
            <span className={styles.itemPrice}>${price.toFixed(2)}</span>
          )}
        </div>
      </div>

      {description && <p className={styles.itemDesc}>{description}</p>}

      {tags.length > 0 && (
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span
              key={tag}
              className={styles.tag}
              style={{ "--tag-color": TAGS[tag]?.color }}
            >
              {TAGS[tag]?.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
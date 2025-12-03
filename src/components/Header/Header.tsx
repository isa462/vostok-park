import styles from './Header.module.scss'
import logo1 from '../../assets/images/logo1.svg'
import logo2 from '../../assets/images/Логотип Яндекс.svg'
import telImg from '../../assets/images/Phone call.svg'
import { useState, useRef, useEffect } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const [lang, setLang] = useState<"RU" | "KG">("RU");
  const [underlinePos, setUnderlinePos] = useState(0);
  const ruRef = useRef<HTMLButtonElement>(null);
  const kgRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ref = lang === "RU" ? ruRef.current : kgRef.current;
    if (ref) setUnderlinePos(ref.offsetLeft);
  }, [lang]);

  return (
  <header className={styles.header}>
  <div className={styles.container}>
    {/* Логотип */}
    <div className={styles.logo}>
      <img className={styles.logo1} src={logo1} alt="Логотип1" />
      <img className={styles.logo2} src={logo2} alt="Логотип2" />
    </div>


    {/* Навигация */}
    <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
      <button className={styles.closeBtn} onClick={toggleMenu}>
        &times;
      </button>
      <a href="#">Преимущества</a>
      <a href="#">Тарифы</a>
      <a href="#">Способы пополнения</a>
      <a href="#">Контакты</a>

      {/* Контакты и язык для меню (будут видны только при 300px) */}
      <div className={styles.contact + " " + styles.menuContact}>
        <a href="tel:+996(223)810-104" className={styles.phone}>
          <img className={styles.telImg} src={telImg} alt="tel" /> +996(223)810-104
        </a>
      </div>

      <div className={styles.langSwitch + " " + styles.menuLang}>
        <button
          className={`${styles.langButton} ${lang === "RU" ? styles.active : ""}`}
          onClick={() => setLang("RU")}
        >
          RU
        </button>
        <button
          className={`${styles.langButton} ${lang === "KG" ? styles.active : ""}`}
          onClick={() => setLang("KG")}
        >
          KG
        </button>
        <span
          className={styles.underline}
          style={{ transform: `translateX(${underlinePos}px)` }}
        />
      </div>
    </nav>
  {/* Контакты и язык для шапки */}
    <div className={styles.contact + " " + styles.headerContact}>
      <a href="tel:+996(223)810-104" className={styles.phone}>
        <img className={styles.telImg} src={telImg} alt="tel" /> +996(223)810-104
      </a>
    </div>

    <div className={styles.langSwitch + " " + styles.headerLang}>
      <button
        ref={ruRef}
        className={`${styles.langButton} ${lang === "RU" ? styles.active : ""}`}
        onClick={() => setLang("RU")}
      >
        RU
      </button>
      <button
        ref={kgRef}
        className={`${styles.langButton} ${lang === "KG" ? styles.active : ""}`}
        onClick={() => setLang("KG")}
      >
        KG
      </button>
      <span
        className={styles.underline}
        style={{ transform: `translateX(${underlinePos}px)` }}
      />
    </div> 
    {/* Бургер */}
    <div
      className={`${styles.burger} ${menuOpen ? styles.open : ""}`}
      onClick={toggleMenu}
    >
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
</header>


  )
}

export default Header;

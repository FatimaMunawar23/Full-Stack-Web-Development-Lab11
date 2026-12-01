
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Developer Profiles</h1>
      <p className={styles.subtitle}>
        Meet Our Amazing Developers
      </p>
    </header>
  );
}

export default Header;

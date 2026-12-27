import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <h3>Fikirte Cinema Demo</h3>

        <p>Educational Evangadi team project. Not affiliated with Netflix.</p>

        <h4>Credits</h4>

        <a href="https://www.themoviedb.org">
          <img
            src="/tmdb-logo.svg"
            alt="TMDB"
            style={{ width: "90px", height: "auto", margin: "10px 0" }}
          />
        </a>

        <p>
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>

        <p className={styles.copyright}>
          &copy; 2026 | Fikirte Molla — Portfolio Demo
        </p>
      </div>
    </footer>
  );
}

export default Footer;

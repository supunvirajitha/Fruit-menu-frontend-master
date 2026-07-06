import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Welcome to our shop </h1>
      <p className={styles.description}>
        Your fresh online marketplace for the finest, hand-picked produce. Whether you’re stocking up on your daily vitamins or planning a weekend fruit feast, Fruit makes it effortless to discover, select, and order nature’s best—all from the comfort of your home.
      </p>
      
    </div>
  );
}

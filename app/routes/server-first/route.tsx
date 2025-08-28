import styles from "./styles.module.css";

export function ServerComponent() {
  return (
    <div className={styles.root}>
      <h1>Server-first route</h1>
      <input type="text" placeholder="Type here to test HMR" />
      <p>
        Edit the styles in 'app/routes/server-first/styles.module.css' to test
        HMR
      </p>
    </div>
  );
}

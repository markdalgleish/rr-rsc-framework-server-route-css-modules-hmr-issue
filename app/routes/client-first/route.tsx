import styles from "./styles.module.css";

export default function ClientFirstRoute() {
  return (
    <div className={styles.root}>
      <h1>Client-first route</h1>
      <input type="text" placeholder="Type here to test HMR" />
      <p>
        Edit the styles in 'app/routes/client-first/styles.module.css' to test
        HMR
      </p>
    </div>
  );
}

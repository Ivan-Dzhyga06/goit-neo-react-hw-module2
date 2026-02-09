import styles from "./Options.module.css";

export default function Options({ options, onLeaveFeedback, onReset, total }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.buttons}>
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={styles.button}
            onClick={() => onLeaveFeedback(opt)}
          >
            {opt}
          </button>
        ))}

        {total > 0 && (
          <button
            type="button"
            className={`${styles.button} ${styles.reset}`}
            onClick={onReset}
          >
            reset
          </button>
        )}
      </div>
    </div>
  );
}

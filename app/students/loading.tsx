
import styles from "./loading.module.css";
export default function Loading() {
    return (
        <div className={styles.loadingContainer} role="status" aria-live="polite">
            <div className={styles.spinner} aria-hidden="true" />
            <h2>Loading student list...</h2>
            <p>Please wait...</p>
        </div>
    );
} 
import React from "react";
import styles from "./loader.module.scss";

const Loader: React.FC = () => {
  return (
    <div className={styles.loading}>
      <span className={styles.loading__dot}></span>
      <span className={styles.loading__dot}></span>
      <span className={styles.loading__dot}></span>
    </div>
  );
};

export default Loader;

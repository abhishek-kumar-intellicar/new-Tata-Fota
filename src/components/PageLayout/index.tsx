import Navbar from "../Navbar";
import { motion } from "framer-motion";
import Sidebar from "../Sidebar";
import styles from "./pageLayout.module.scss";

const PageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.sidebarContainer}>
        <Sidebar />
      </div>
      <div className={styles.pageLayoutContentContainer}>
        <Navbar />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
          className={styles.contentContainer}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default PageLayout;

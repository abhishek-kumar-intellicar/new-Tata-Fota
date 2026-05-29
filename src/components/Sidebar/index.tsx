import { sidebarList } from "../../utils/constants/sidebar/constants";
import styles from "./sidebar.module.scss";
import logo from "../../assets/tatawhitelogo.png";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <div className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <img src={logo} alt="logo" />
      </div>

      <div className={styles.sidebarListContainer}>
        {sidebarList?.map((item, index) => {
          return (
            <div
              key={index}
              className={styles.sidebarItem}
              onClick={() => navigate(item?.path)}
            >
              <div
                className={`${styles.sidebarItemText} ${
                  item?.nestedPath.some(
                    (path) =>
                      path === location.pathname ||
                      (path !== "/" && location.pathname.startsWith(path)),
                  )
                    ? styles.sidebarItemTextActive
                    : ""
                }`}
              >
                {item?.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;

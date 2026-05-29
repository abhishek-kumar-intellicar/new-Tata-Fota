import React, { type ReactNode } from "react";
import styles from "./checkBox.module.scss";

interface CheckboxProps {
  isChecked?: boolean;
  click?: (e: React.MouseEvent<HTMLDivElement>) => void;
  parentContainerClass?: string;
  childContainerClass?: string;
  children?: ReactNode;
}

const CheckBox: React.FC<CheckboxProps> = ({
  isChecked = false,
  click,
  parentContainerClass = "",
  childContainerClass = "",
  children,
}) => {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    click?.(e);
  };

  return (
    <div onClick={handleClick}>
      <div className={`${childContainerClass} ${styles.innerContainer}`}>
        {isChecked ? (
          children
        ) : (
          <div className={`${styles.outerContainer} ${parentContainerClass}`} />
        )}
      </div>
    </div>
  );
};

export default CheckBox;

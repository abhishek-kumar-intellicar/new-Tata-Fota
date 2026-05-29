import React, { type ReactNode, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./customDropDown.module.scss";
import Arrow from "../../assets/Arrow";

interface Option {
  label: string;
  value: string;
}

interface DropDown {
  options?: Option[];
  value?: Option | null;
  onChange?: (selected: Option | null) => void;
  topContainerClassName?: string;
  placeHolder?: string | ReactNode;
  childContainerClassName?: string;
  isError?: boolean;
  errorMessage?: string;
  isTrue?: boolean;
  onClick?: () => void;
  label?: string;
}

const CustomDropDown: React.FC<DropDown> = ({
  options,
  label,
  value,
  onChange,
  topContainerClassName,
  placeHolder,
  childContainerClassName,
  onClick,
  ...rest
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [openListContainer, setOpenListContainer] = useState<boolean>(false);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenListContainer(false);
      }
    };

    document.body.addEventListener("click", handleClick);
    return () => {
      document.body.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className={styles.containerWrapper} onClick={onClick}>
      {label && <label className="text-lg font-bold">{label}</label>}
      <motion.div
        className={`${styles.topContainer} ${topContainerClassName || ""}`}
        ref={dropdownRef}
        onClick={() => setOpenListContainer((prev) => !prev)}
        initial={false}
        animate={{
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: rest.isError ? "rgb(248, 146, 146)" : "transparent",
          backgroundColor: rest.isError ? "#FFF1F0" : "#F4F4F4",
        }}
        transition={{ duration: 0.3 }}
      >
        <div className={styles.selectContainer}>
          {value?.label ? (
            <p>{value?.label}</p>
          ) : (
            <p className={styles.placeholderClass}>{placeHolder}</p>
          )}
          <motion.div
            animate={{ rotate: openListContainer ? 0 : 180 }}
            transition={{ duration: 0.3 }}
          >
            <Arrow />
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {openListContainer && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`${childContainerClassName} ${styles.childContainer}`}
          >
            {options?.map((item: Option, index: number) => (
              <p
                key={index}
                onMouseDown={() => {
                  onChange?.(item);
                  setTimeout(() => setOpenListContainer(false), 80);
                }}
                onTouchStart={() => {
                  onChange?.(item);
                  setTimeout(() => setOpenListContainer(false), 80);
                }}
              >
                {item.label}
              </p>
            ))}
            {/* 
            {options?.map((item: Option, index: number) => (
              <p
                key={index}
                onClick={() => {
                  onChange?.(item);
                  setOpenListContainer(false);
                }}
              >
                {item.label}
              </p>
            ))} */}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {rest.errorMessage && rest.isError && (
          <motion.p
            key="error-msg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={styles.errorMessage}
          >
            {typeof rest?.errorMessage === "string" ? rest?.errorMessage : ""}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomDropDown;

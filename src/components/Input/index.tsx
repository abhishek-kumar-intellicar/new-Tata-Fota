import React, { type ReactNode, useState } from "react";
import styles from "./input.module.scss";
import { type FormikErrors } from "formik";
import SkeletonLoader from "../SkeletonLoader";
import { motion, AnimatePresence } from "framer-motion";

type InputType = React.InputHTMLAttributes<HTMLInputElement>["type"];
type ValueForType<T extends InputType> = T extends "number" | "range"
  ? number | string
  : string;

interface InputProps<T extends InputType = "text"> extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "value"
> {
  type?: T;
  value?: ValueForType<T>;
  isLoading?: boolean;
  className?: string;
  ariaLabel?: string;
  children?: ReactNode;
  isError?: boolean | undefined | "";
  errorMessage?:
    | boolean
    | string
    | string[]
    | FormikErrors<unknown>
    | FormikErrors<unknown>[];
  isTrue?: boolean;
  disabled?: boolean;
}

function CustomInput<T extends InputType = "text">({
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  onFocus,
  disabled,
  name,
  ariaLabel,
  isLoading,
  children,
  className,
  ...rest
}: InputProps<T>) {
  const [isFocused, setIsFocused] = useState(false);
  const displayValue = value != null ? String(value) : "";
  const shouldFloat = isFocused || displayValue.length > 0;

  if (isLoading) {
    return <SkeletonLoader height="72px" />;
  }

  return (
    <div className={styles.inputWrapper}>
      <motion.div
        className={`${styles.inputContainer} ${className ? className : ""} ${
          rest.isError ? styles.err : ""
        }`}
        initial={false}
        animate={{
          borderColor: rest.isError ? "rgb(248, 146, 146)" : "transparent",
          backgroundColor: rest.isError
            ? "#FFF1F0"
            : rest.isTrue
              ? "#F4F4F4"
              : "#fff",
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.p
          initial={false}
          animate={shouldFloat ? "floating" : "base"}
          variants={{
            base: {
              top: "50%",
              left: "24px",
              fontSize: "18px",
              color: "#9c9ea0",
              transform: "translateY(-50%)",
            },
            floating: {
              top: "10px",
              left: "24px",
              fontSize: "12px",
              color: "#606266",
              transform: "translateY(0%)",
            },
          }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className={styles.placeholder}
        >
          {placeholder}
        </motion.p>

        <input
          type={type}
          value={displayValue}
          autoComplete="asdsadasdasdasd"
          onChange={onChange}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          disabled={disabled}
          name={name}
          aria-label={ariaLabel || placeholder}
          {...rest}
        />
        {children}
      </motion.div>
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
}

export default CustomInput;

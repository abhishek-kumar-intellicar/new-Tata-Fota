import styles from "./login.module.scss";
import vehicleLogo from "../../assets/tataSigna.png";
import CustomInput from "../../components/Input";
import googleLogo from "../../assets/google.png";
import tataLogo from "../../assets/logo.png";
import { useFormik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";

const Login = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formik = useFormik<any>({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object().shape({
      email: Yup.string()
        .trim()
        .email("Invalid email")
        .required("Email is required"),
      password: Yup.string()
        .trim()
        .required("Please enter password!")
        .min(3, "password must be at least 3 characters")
        .max(250, "password can't exceed 250 characters"),
    }),

    onSubmit: (values) => {
      console.log(values);
    },
  });

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    // resetForm,
    // isSubmitting,
    // setTouched,
    touched,
    // setSubmitting,
    // setFieldValue,
  } = formik;

  return (
    <div className={styles.loginContainer}>
      <div className={styles.leftSide}>
        <motion.img
          src={vehicleLogo}
          alt="logo"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* <motion.div
       
        // className="min-h-screen flex flex-col items-center justify-center"
      > */}
      <motion.div
        className={styles.rightSide}
        initial={{ opacity: 1, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 50 }}
        transition={{ duration: 0.4 }}
      >
        <img src={tataLogo} alt="logo" />
        <form onSubmit={handleSubmit} className={styles.loginFormContainer}>
          <div className={styles.loginFormInput}>
            <CustomInput
              type="text"
              placeholder="Email"
              value={values.email}
              onChange={handleChange}
              errorMessage={errors.email}
              isError={!!errors.email && !!touched.email}
              name="email"
              onBlur={handleBlur}
            />

            <CustomInput
              type="password"
              placeholder="Password"
              value={values.password}
              onChange={handleChange}
              errorMessage={errors.password}
              isError={!!errors.password && !!touched.password}
              onBlur={handleBlur}
              name="password"
            />

            <span>Forgot Password ?</span>

            <button type="submit" className={styles.loginButton}>
              Login
            </button>

            <p className={styles.orSeparator}>---- or sign in with ----</p>

            <button
              type="button"
              className={styles.ssoButton}
              onClick={() => {}}
              disabled={false}
            >
              <img
                src={googleLogo}
                alt="google"
                className={styles.googleLogo}
              />
              Google
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;

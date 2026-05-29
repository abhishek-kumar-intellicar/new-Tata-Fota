import styles from "./login.module.scss";
import vehicleLogo from "../../assets/tataSigna.png";
import CustomInput from "../../components/Input";
import googleLogo from "../../assets/google.png";
import tataLogo from "../../assets/logo.png";
import { useFormik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";

const CLIENT_ID =
  "864557358753-u9r7am0vkqc7j7a7dhc3e41iq3vbhl1p.apps.googleusercontent.com";
const REDIRECT_URI = "https://tatatmlcv.intellicar.io/login";

const generateCodeVerifier = (length = 128) => {
  const charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
  let result = "";
  const values = crypto.getRandomValues(new Uint8Array(length));
  values.forEach((v) => (result += charset[v % charset.length]));
  return result;
};

const base64UrlEncode = (buffer: ArrayBuffer) => {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};

const generateCodeChallenge = async (verifier: string) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return base64UrlEncode(digest);
};

const Login = () => {
  const [codeVerifierData, setCodeVerifierData] = useState(null);
  const handleGoogleLogin = async () => {
    try {
      const codeVerifier = generateCodeVerifier();
      const codeChallenge = await generateCodeChallenge(codeVerifier);
      // localStorage.setItem("code_verifier", codeVerifier);
      setCodeVerifierData(codeVerifier);

      const authUrl =
        "https://accounts.google.com/o/oauth2/v2/auth?" +
        new URLSearchParams({
          client_id: CLIENT_ID,
          redirect_uri: REDIRECT_URI,
          response_type: "code",
          scope: "openid email profile",
          code_challenge: codeChallenge,
          code_challenge_method: "S256",
          access_type: "offline",
          prompt: "consent",
        });

      window.location.href = authUrl;
    } catch (err) {
      console.error("Google login init failed:", err);
    }
  };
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

  const { action: signinAction } = usePostApi<unknown, SigninResponse>({
    path: "https://lafcmddebug.intellicar.io/api/v1/login/gsso/signin",
    onSuccess: (data) => {
      dispatch(setSigninLoading(false));
      if (data?.userprofile) {
        dispatch(setUser(data.userprofile));
        navigate("/", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }
    },
    onError: (err) => {
      console.error("Google login error:", err);
      navigate("/login", { replace: true });
    },
  });

  useEffect(() => {
    if (codeVerifierData !== null) {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      const error = params.get("error");
      if (error) {
        console.error("Google OAuth Error:", error);
        navigate("/login", { replace: true });
        return;
      }
      if (!code || !codeVerifierData) {
        console.error("Missing code or code_verifier");
        navigate("/login", { replace: true });
        return;
      }
      signinAction({
        code: codeVerifierData?.code,
        codeVerifier: codeVerifierData?.codeVerifier,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [codeVerifierData]);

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
              onClick={handleGoogleLogin}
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

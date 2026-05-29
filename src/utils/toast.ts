import { toast } from "react-hot-toast";

export const successToast = (toastMessage: string): void => {
  toast.remove();
  toast.success(toastMessage, {
    position: "top-center",
    duration: 5000,
    style: {
      borderRadius: "10px",
      background: "#1f4921",
      color: "#fff",
      fontSize: "1.2rem",
    },
  });
};

export const pendingToast = (toastMessage: string): void => {
  toast.remove();
  toast.loading(toastMessage, {
    position: "top-center",
    duration: 3000,
    style: {
      borderRadius: "10px",
      background: "#1d3a5a",
      color: "#fff",
      fontSize: "1.2rem",
    },
  });
};

export const warningToast = (toastMessage: string): void => {
  toast.remove();
  toast.error(toastMessage, {
    position: "top-center",
    duration: 5000,
    style: {
      borderRadius: "10px",
      background: "#5a1b1b",
      color: "#fff",
      fontSize: "1.2rem",
    },
  });
};

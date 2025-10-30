import { toast, ToastOptions } from "react-toastify";

export type ToastType = "success" | "error" | "warning" | "info";
export const showToast = (
  message: string,
  type: ToastType,
  options?: ToastOptions
) => {
  toast[type](message, options);
};

export const showSuccessToast = (message: string, options?: ToastOptions) => {
  showToast(message, "success", options ?? {});
};

export const showErrorToast = (message: string, options?: ToastOptions) => {
  showToast(message, "error", options ?? {});
};

export const showWarningToast = (message: string, options?: ToastOptions) => {
  showToast(message, "warning", options ?? {});
};

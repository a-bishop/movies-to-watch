import { useState } from "react";
import { Toast } from "../models/Toast";

export const useToast = () => {
  const [toast, setToast] = useState<Toast | null>(null);

  const handleSetToast = (toast: Toast) => {
    setToast(toast);
    setTimeout(() => {
      setToast(null);
    }, 2500);
  };

  return { toast, handleSetToast };
};

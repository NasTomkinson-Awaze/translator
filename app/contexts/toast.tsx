import { createContext, useContext, useState, ReactNode, useMemo } from "react";
import { Toast } from "../components/toast";

interface ToastContext {
  toast: string;
  handleToast: (toast: string) => void;
}

const ToastContext = createContext<ToastContext | undefined>(undefined);

export function ToastProvider({ children }: { readonly children: ReactNode }) {
  const [toast, setToast] = useState<string>("");

  const handleToast = (text: string) => {
    setToast(text);
    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  const value = useMemo(() => ({ toast, handleToast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast && <Toast id={toast} message={toast} />}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("Toast must be used within a ToastProvider");
  }
  return context;
}

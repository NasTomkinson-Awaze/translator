import { AnimatePresence, motion } from "motion/react";

type ToastProps = {
  id: string;
  message: string;
};

export const Toast = ({ id, message }: ToastProps) => {
  return (
    <AnimatePresence mode="wait">
      {message && (
        <motion.div
          key={`${id}-${message}`} // key must change per message for exit to run
          className="fixed bottom-4 right-4 bg-gray-800 text-white px-4 py-2 rounded shadow-lg"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import { motion } from 'framer-motion';

const MiniSpinner = () => (
  <motion.div
    className="w-4 h-4 border-2 border-t-transparent border-text-secondary rounded-full"
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
  />
);

export default MiniSpinner;
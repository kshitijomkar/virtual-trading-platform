import { motion } from 'framer-motion';

const Spinner = () => (
  <motion.div
    className="w-5 h-5 border-2 border-t-transparent border-white rounded-full"
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
  />
);

export default Spinner;
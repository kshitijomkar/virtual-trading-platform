'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

interface AnimatedBalanceProps {
  value: number;
}

const AnimatedBalance: React.FC<AnimatedBalanceProps> = ({ value }) => {
  const motionValue = useMotionValue(value);

  // This transform now formats the number as INR currency
  const transformedValue = useTransform(
    motionValue,
    (latest) =>
      latest.toLocaleString('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
  );

  useEffect(() => {
    animate(motionValue, value, {
      duration: 0.5,
      ease: 'easeOut',
    });
  }, [value, motionValue]);

  return <motion.span>{transformedValue}</motion.span>;
};

export default AnimatedBalance;
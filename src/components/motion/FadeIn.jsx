import { motion } from 'framer-motion';

export const FadeIn = ({ children, delay = 0.2, duration = 0.5 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

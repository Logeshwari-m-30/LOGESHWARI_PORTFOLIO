import { ReactNode } from "react";
import { motion } from "framer-motion";
import Navigation from "./Navigation";
import ParticlesBackground from "./ParticlesBackground";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen relative">
      <ParticlesBackground />
      <Navigation />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="pt-20"
      >
        {children}
      </motion.main>
    </div>
  );
};

export default Layout;

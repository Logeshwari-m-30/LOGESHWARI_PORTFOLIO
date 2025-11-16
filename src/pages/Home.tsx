import { motion } from "framer-motion";
import { Download, ChevronRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThreeDIcon from "@/components/ThreeDIcon";
import { Link } from "react-router-dom";

const Home = () => {
  const roles = [
    "ECE Student",
    "Aspiring Full Stack Developer",
    "UI/UX Enthusiast",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl text-foreground/70 mb-2">
              Hi, I'm
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-4">
              Logeshwari M
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-2"
          >
            {roles.map((role, index) => (
              <motion.p
                key={role}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.2 }}
                className="text-xl md:text-2xl text-primary font-medium"
              >
                {role}
              </motion.p>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="text-lg text-foreground/70 max-w-lg"
          >
            Passionate about creating visually appealing, problem-solving web applications.
            Turning ideas into elegant digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/projects">
              <Button className="bg-primary hover:bg-primary/90 text-background font-semibold group">
                View Projects
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 font-semibold"
              asChild
            >
              <a
                href="https://drive.google.com/your-resume-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2" size={18} />
                Download Resume
              </a>
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="flex gap-4"
          >
            <motion.a
              href="https://github.com/Logeshwari-m-30"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 glass-card rounded-full hover:bg-primary/20 transition-colors"
            >
              <Github className="text-primary" size={24} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/logeshwari-m-41b7a8272/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 glass-card rounded-full hover:bg-primary/20 transition-colors"
            >
              <Linkedin className="text-primary" size={24} />
            </motion.a>
            <motion.a
              href="mailto:logeshwari.ec22@bitsathy.ac.in"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 glass-card rounded-full hover:bg-primary/20 transition-colors"
            >
              <Mail className="text-primary" size={24} />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Content - 3D Icon */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center items-center"
        >
          <ThreeDIcon />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;

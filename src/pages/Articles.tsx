import { motion } from "framer-motion";
import { BookOpen, FileText, PenTool } from "lucide-react";
import { Card } from "@/components/ui/card";

const Articles = () => {
  const placeholderArticles = [
    {
      icon: "📝",
      title: "Technical Article Placeholder",
      description: "In-depth technical articles and tutorials coming soon...",
    },
    {
      icon: "💡",
      title: "Project Insights",
      description: "Behind-the-scenes of my development projects...",
    },
    {
      icon: "🚀",
      title: "Learning Journey",
      description: "Sharing my experiences and lessons learned...",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
            Articles & Blogs
          </h1>
          <p className="text-xl text-foreground/70">
            Sharing knowledge and experiences through writing
          </p>
        </motion.div>

        {/* Coming Soon Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <Card className="glass-card p-16 border-primary/20 text-center">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="inline-block mb-6"
            >
              <BookOpen className="text-primary" size={80} />
            </motion.div>
            <h2 className="text-4xl font-bold gradient-text mb-4">
              Articles Coming Soon!
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-8">
              I'm currently working on creating valuable content about web development,
              UI/UX design, and my project experiences. Stay tuned for insightful articles
              and technical tutorials!
            </p>
            <div className="flex items-center justify-center gap-6 text-foreground/60">
              <div className="flex items-center gap-2">
                <PenTool size={20} />
                <span>In Progress</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText size={20} />
                <span>Drafts Ready</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Placeholder Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {placeholderArticles.map((article, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glass-card p-8 border-secondary/20 hover:border-secondary/40 transition-all h-full">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-6xl mb-6"
                >
                  {article.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {article.title}
                </h3>
                <p className="text-foreground/70">{article.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Topics Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <Card className="glass-card p-12 border-accent/20">
            <h3 className="text-2xl font-bold text-accent mb-6 text-center">
              Upcoming Topics
            </h3>
            <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {[
                "React Best Practices",
                "UI/UX Design Principles",
                "Full Stack Development Tips",
                "Database Optimization",
                "Project Case Studies",
                "Learning Resources",
              ].map((topic, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 text-foreground/70"
                >
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  {topic}
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Articles;
